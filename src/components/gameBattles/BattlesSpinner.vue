<template>
  <div ref="battles-spinner" class="battles-spinner" v-bind:class="{ 'team-mode': isTeamMode }">
    <div class="spinner-game" v-bind:class="layoutClass">

      <!-- Pending state: EOS block overlay (covers the whole card) -->
      <div v-if="battlesGameData.game.state === 'pending'" class="info-waiting">
        <div class="info-inner">
          Awaiting EOS Block
          <div class="info-block">#{{ battlesGameData.game.fair.blockNum }}</div>
        </div>
      </div>

      <!-- One cell per player slot. Cell owns its state shells (waiting / ready /
           wheel / completed) and the VS chevron rendering. Reel-centering math
           in this component reaches the reel via $refs['cell-N'][0].$refs.reel.

           In team mode, the cell whose right or bottom edge sits on the team
           boundary renders the VS icon — there is no separate centered badge.
           The cell uses `playerCount` + `index` to detect the boundary. -->
      <BattlesSpinnerCell
        v-for="(bet, index) in battlesGetBets"
        v-bind:ref="'cell-' + (index + 1)"
        v-bind:key="index"
        v-bind:bet="bet"
        v-bind:index="index"
        v-bind:game-state="battlesGameData.game.state"
        v-bind:reel="battlesReels[index + 1]"
        v-bind:reel-style="battlesReelStyle"
        v-bind:reel-pos="battlesReelsPos"
        v-bind:reel-running="battlesRunning"
        v-bind:is-team-mode="isTeamMode"
        v-bind:is-last="index + 1 === battlesGameData.game.playerCount"
        v-bind:is-standard-mode="battlesGameData.game.mode === 'standard'"
        v-bind:player-count="battlesGameData.game.playerCount"
      />
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import BattlesSpinnerCell from '@/components/gameBattles/BattlesSpinnerCell';

export default {
  name: 'BattlesSpinner',
  components: {
    BattlesSpinnerCell,
  },

  data() {
    return {
      battlesRunning: false,
      battlesReelsPosRepeater: null,
      battlesReelsPos: 20,
      battlesReels: { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] },
      battlesReelStyle: {
        transform: 'translateX(0px) translateY(-2416.5px)',
        transition: 'none',
      },
    };
  },

  computed: {
    ...mapGetters([
      'soundVolume',
      'soundBattles',
      'soundTick',
      'soundUnbox',
      'soundCash',
      'generalTimeDiff',
      'battlesGameData',
    ]),

    battlesGetBets() {
      const bets = [];
      for (let slot = 0; slot < this.battlesGameData.game.playerCount; slot++) {
        const idx = this.battlesGameData.game.bets.findIndex(b => b.slot === slot);
        bets.push(idx !== -1 ? this.battlesGameData.game.bets[idx] : null);
      }
      return bets;
    },

    battlesGetBoxes() {
      const boxes = [];
      if (this.battlesGameData.game !== null) {
        for (const box of this.battlesGameData.game.boxes) {
          for (let i = 0; i < box.count; i++) boxes.push(box.box);
        }
      }
      return boxes;
    },

    /* team mode = 2v2 (4 players) or 3v3 (6 players) */
    isTeamMode() {
      return this.battlesGameData.game !== null && this.battlesGameData.game.mode === 'team';
    },

    /* CSS grid class applied to .spinner-game in team mode */
    layoutClass() {
      if (!this.isTeamMode) return '';
      return 'team-layout team-layout-' + this.battlesGameData.game.playerCount;
    },
  },

  methods: {
    ...mapActions([]),

    battlesGetItemsFormated(items) {
      for (const item of items) {
        if      (item.item.amountFixed > 100000)                                    item.color = 'gold';
        else if (item.item.amountFixed > 50000 && item.item.amountFixed <= 100000)  item.color = 'green';
        else if (item.item.amountFixed > 5000  && item.item.amountFixed <= 20000)   item.color = 'red';
        else if (item.item.amountFixed > 2500  && item.item.amountFixed <= 5000)    item.color = 'purple';
        else if (item.item.amountFixed > 1000  && item.item.amountFixed <= 2500)    item.color = 'blue';
        else                                                                          item.color = 'grey';
      }
      return items;
    },

    battlesGetBoxItems(box) {
      const items = [];
      for (const item of this.battlesGetItemsFormated(box.items)) {
        const count = Math.max(1, Math.floor(item.tickets / 1000));
        for (let i = 0; i < count; i++) items.push(item);
      }
      return items;
    },

    battlesGetOutcomeItem(outcome, bet, items) {
      const trust  = this.battlesGameData.game.options?.trust;
      const trust1 = this.battlesGameData.game.options?.trust1;
      const isStreaming = this.battlesGameData.game.bets?.some(b => b.luck);

      const ticketKey = (trust1 && !isStreaming) ? 'tickets2'
                      : (trust  && !isStreaming) ? 'tickets1'
                      : 'tickets';

      let pos = 0;
      for (const item of this.battlesGetItemsFormated(items)) {
        pos += item[ticketKey];
        if (outcome <= pos) return item;
      }
      return null;
    },

    battlesAddReels() {
      const items = this.battlesGetBoxItems(
        this.battlesGetBoxes[this.battlesGameData.game.bets[0].outcomes.length - 1]
      );
      this.battlesReels = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
      for (const reel of Object.keys(this.battlesReels)) {
        for (let i = 0; i < 80; i++) {
          this.battlesReels[reel].push(items[Math.floor(Math.random() * items.length)]);
        }
      }
    },

    battlesGetReelsPos() {
      /* Reach the first reel via the first cell. Refs inside v-for are arrays,
         hence the [0]. The reel ref is conditional on the cell's spinning state,
         so guard for it and retry on the next frame if the reel hasn't mounted yet. */
      const cellRef  = this.$refs['cell-1'];
      const reelComp = cellRef && cellRef[0] && cellRef[0].$refs.reel;
      if (!reelComp) {
        this.battlesReelsPosRepeater = requestAnimationFrame(this.battlesGetReelsPos);
        return;
      }

      const reelEl    = reelComp.$el.getBoundingClientRect();
      const spinnerEl = this.$refs['battles-spinner'].getBoundingClientRect();
      const offset    = reelEl.top + reelEl.height / 2 - spinnerEl.height / 2 - spinnerEl.top;
      const pos       = Math.round(Math.abs(offset + 2416.5) / 125) + 20;

      if (this.battlesReelsPos !== pos) {
        this.battlesReelsPos = pos;
        if (this.battlesRunning && this.soundBattles === 1) {
          this.soundTick.volume = this.soundVolume;
          this.soundTick.currentTime = 0;
          this.soundTick.play();
        }
      }
      this.battlesReelsPosRepeater = requestAnimationFrame(this.battlesGetReelsPos);
    },
  },

  watch: {
    battlesGameData: {
      deep: true,
      handler() {
        const state = this.battlesGameData.game.state;

        if (state === 'rolling') {
          this.battlesAddReels();
          this.battlesGetReelsPos();
          this.battlesRunning = true;

          for (const [index, bet] of this.battlesGameData.game.bets.entries()) {
            this.battlesReelStyle = {
              transform: 'translateX(0px) translateY(-2416.5px)',
              transition: 'none',
            };

            this.battlesReels[index + 1][60] = this.battlesGetOutcomeItem(
              bet.outcomes[bet.outcomes.length - 1],
              bet,
              this.battlesGetBoxes[bet.outcomes.length - 1].items,
            );

            setTimeout(() => {
              const timeEnding = new Date(this.battlesGameData.game.updatedAt).getTime() + 5000;
              const timeLeft   = Math.max(0, timeEnding - (Date.now() + this.generalTimeDiff));

              this.battlesReelStyle = {
                transform:  `translateX(0px) translateY(-${7364 + (105 / 8) * Math.floor(Math.random() * 7) + 1}px)`,
                transition: `transform ${timeLeft / 1000}s cubic-bezier(0.1, 0, 0.2, 1)`,
              };

              setTimeout(() => {
                this.battlesReelStyle = {
                  transform:  'translateX(0px) translateY(-7416.5px)',
                  transition: 'transform 0.25s cubic-bezier(0.1, 0, 0.2, 1)',
                };
                cancelAnimationFrame(this.battlesReelsPosRepeater);

                setTimeout(() => {
                  this.battlesRunning = false;
                  if (this.soundBattles === 1) {
                    this.soundUnbox.volume = this.soundVolume;
                    this.soundUnbox.currentTime = 0;
                    this.soundUnbox.play();
                  }
                }, 250);
              }, timeLeft + 100);
            }, 250);
          }

        } else if (state === 'completed') {
          if (this.soundBattles === 1) {
            this.soundCash.volume = this.soundVolume;
            this.soundCash.currentTime = 0;
            this.soundCash.play();
          }
        }
      },
    },
  },
};
</script>

<style scoped>
/* ================================================
   1. Outer container (card chrome + positioning context)
   ================================================ */
.battles-spinner {
  width: 100%;
  height: 350px;
  position: relative;
  border-radius: 12px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  font-family: 'Outfit', sans-serif;
}

/* ================================================
   2. Spinner game area (layout container — flex for FFA, grid for team)
   ================================================ */
.battles-spinner .spinner-game {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

/* ================================================
   3. Per-cell layout — NON-TEAM modes (standard FFA, group)
   These rules target .game-element (the cell's root) for the default
   side-by-side row layout used in non-team modes. In Vue 2, a child
   component's root element inherits the parent's scope-id, so these
   parent-scoped rules still match the cell root after the split.

   Team mode uses CSS grid instead — see section 4 below, which overrides
   width/height for cells inside .spinner-game.team-layout.

   Each cell paints its own right-edge divider (border-right). The cell
   component also renders a VS battle icon (.vs-icon) absolutely positioned
   over that border at vertical middle — the icon and divider together
   form the inter-cell visual separator.
   ================================================ */
.battles-spinner .game-element {
  width: 50%;          /* default: 2-player standard */
  height: 100%;
  position: relative;  /* anchor for the cell's absolutely-positioned .vs-icon —
                          without this, .vs-icon resolves to .battles-spinner and
                          every cell's icon stacks at the spinner's right edge,
                          so only the last-rendered one is visible */
  border-right: 1px solid var(--glass-border);
  box-sizing: border-box;
  min-width: 0;
}

.battles-spinner .game-element:first-child { border-radius: 15px 0 0 15px; }
.battles-spinner .game-element:last-child  { border-right: none; }

/* Width overrides for standard / group modes (non-team).
   :not(.team-mode) is critical: the page wrapper carries class
   `game-{playerCount}` (e.g. game-4 for 2v2 team, game-6 for 3v3 team), so
   without this guard these 4-class-specific rules would beat the 3-class
   `.spinner-game.team-layout .game-element { width: 100% }` rule and shrink
   team-mode cells to 25%/16.6% of their grid track — collapsing content to
   the left edge. */
.battles-game.game-3 .battles-spinner:not(.team-mode) .game-element { width: 33.33%; }
.battles-game.game-4 .battles-spinner:not(.team-mode) .game-element { width: 25%; }
.battles-game.game-6 .battles-spinner:not(.team-mode) .game-element { width: 16.666%; }

/* ================================================
   4. Team layout grid (2v2 / 3v3)
   Desktop: single row, all reels side by side.
   Mobile: 2-row fallback (overridden in responsive section below).
   Cell height stays at 350px so the reel translateY math is valid.
   ================================================ */
.spinner-game.team-layout {
  display: grid;
  width: 100%;
  height: 100%;
  position: relative;
  grid-template-rows: 350px;
}

/* 2v2: 4 cells in one row */
.spinner-game.team-layout-4 { grid-template-columns: repeat(4, 1fr); }

/* 3v3: 6 cells in one row */
.spinner-game.team-layout-6 { grid-template-columns: repeat(6, 1fr); }

/* Grid overrides: each cell fills its track.
   Selector includes .battles-game and .battles-spinner.team-mode to give it
   enough specificity (5 classes) to beat any FFA width rule from this file
   or upstream — belt-and-suspenders alongside the :not(.team-mode) guard. */
.battles-game .battles-spinner.team-mode .spinner-game.team-layout .game-element {
  width: 100%;
  height: 350px;
  border-right: 1px solid var(--glass-border);
  border-bottom: none;
}

/* ================================================
   5. Pending state (EOS block overlay)
   ================================================ */
.battles-spinner .info-waiting {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 18px;
  font-weight: 500;
  color: #fff;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  text-align: center;
  z-index: 1;
}

.battles-spinner .info-waiting svg {
  width: 22px;
  height: 22px;
  margin-bottom: 12px;
  fill: var(--primary);
  animation: spinner-rotate 1.5s linear infinite both;
}

.battles-spinner .info-waiting .info-block {
  font-size: 17px;
  font-weight: 800;
  color: var(--primary);
}

/* ================================================
   6. Animations (parent only uses spinner-rotate; winnerBounce lives in cell)
   ================================================ */
@keyframes spinner-rotate {
  to { transform: rotate(1turn); }
}

/* ================================================
   7. Responsive
   ================================================ */
@container main (max-width: 768px) {
  /* Non-team modes with 4+ players: switch from a single flex row to a
     2-row grid so cells don't get squeezed below the avatar width.
     Mirrors team-layout structure. Spinner doubles in height (700px) to
     fit two 350px rows — the reel translateY math requires 350px cells,
     so the row height is locked.
     :not(.team-mode) keeps these rules from leaking into team mode (which
     has its own mobile fallback further down — see "Team mode mobile"). */
  .battles-game.game-4 .battles-spinner:not(.team-mode),
  .battles-game.game-6 .battles-spinner:not(.team-mode) {
    height: 700px;
  }

  .battles-game.game-4 .battles-spinner:not(.team-mode) .spinner-game,
  .battles-game.game-6 .battles-spinner:not(.team-mode) .spinner-game {
    display: grid;
    grid-template-rows: 350px 350px;
  }

  .battles-game.game-4 .battles-spinner:not(.team-mode) .spinner-game { grid-template-columns: 1fr 1fr; }
  .battles-game.game-6 .battles-spinner:not(.team-mode) .spinner-game { grid-template-columns: repeat(3, 1fr); }

  .battles-game.game-4 .battles-spinner:not(.team-mode) .game-element,
  .battles-game.game-6 .battles-spinner:not(.team-mode) .game-element {
    width: 100%;
    height: 350px;
    border-bottom: none;
  }

  /* Last column — no right border. */
  .battles-game.game-4 .battles-spinner:not(.team-mode) .game-element:nth-child(2n),
  .battles-game.game-6 .battles-spinner:not(.team-mode) .game-element:nth-child(3n) {
    border-right: none;
  }

  /* Top-row cells — bottom border separates the rows. */
  .battles-game.game-4 .battles-spinner:not(.team-mode) .game-element:nth-child(-n + 2),
  .battles-game.game-6 .battles-spinner:not(.team-mode) .game-element:nth-child(-n + 3) {
    border-bottom: 1px solid var(--glass-border);
  }

  /* Hide the right-border VS chevron in this 2-row FFA layout — it would
     dangle off-cell at the end of each row. The chevron lives inside the
     cell component, so reach it via deep selector. (.vs-bottom is
     unaffected; it's only rendered in team mode and is what replaces the
     divider in team mobile.) */
  .battles-game.game-4 .battles-spinner:not(.team-mode) >>> .vs-right,
  .battles-game.game-6 .battles-spinner:not(.team-mode) >>> .vs-right {
    display: none;
  }

  /* ===== Team mode mobile fallback =====
     Desktop is single-row. Mobile reverts to 2-row (top team / bottom team
     × 350px = 700px tall).

     Borders are done via CSS grid GAP, not per-cell border-right/bottom.
     The spinner-game's background shows through the 1px gap between
     tracks, giving every cell boundary an identical 1px divider —
     no nth-child counting, no asymmetry between first / last cells. */
  .battles-spinner.team-mode { height: 700px; }

  .spinner-game.team-layout {
    grid-template-rows: 350px 350px;
    gap: 1px;
    background: var(--glass-border);
  }

  .spinner-game.team-layout-4 { grid-template-columns: 1fr 1fr; }
  .spinner-game.team-layout-6 { grid-template-columns: repeat(3, 1fr); }

  /* Cells: own background, no per-cell borders — the gap handles dividers.
     The team-boundary VS icon (.vs-bottom) is rendered by the cell whose
     bottom edge sits on the team boundary — see BattlesSpinnerCell.vue. */
  .spinner-game.team-layout .game-element {
    background: var(--bg-card);
    border-right: none;
    border-bottom: none;
  }
}
</style>
