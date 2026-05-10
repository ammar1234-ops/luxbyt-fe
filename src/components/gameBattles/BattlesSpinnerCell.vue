<template>
  <div class="game-element" v-bind:class="{ 'cell-team': isTeamMode }">
    <transition name="fade" mode="out-in">
      <!-- Empty slot waiting for player -->
      <div v-if="isWaiting" class="element-waiting">
        <svg width="25" height="27" viewBox="0 0 25 27" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.2869 6.62293C14.9566 6.62293 16.3102 5.26943 16.3102 3.5998C16.3102 1.93016 14.9566 0.57666 13.2869 0.57666C11.6172 0.57666 10.2637 1.93016 10.2637 3.5998C10.2637 5.26943 11.6172 6.62293 13.2869 6.62293Z" />
          <path d="M13.2864 26.4238C14.2881 26.4238 15.1002 25.6117 15.1002 24.6101C15.1002 23.6084 14.2881 22.7964 13.2864 22.7964C12.2847 22.7964 11.4727 23.6084 11.4727 24.6101C11.4727 25.6117 12.2847 26.4238 13.2864 26.4238Z" />
          <path d="M5.85686 9.39614C7.3597 9.39614 8.57799 8.1779 8.57799 6.67512C8.57799 5.17234 7.3597 3.9541 5.85686 3.9541C4.35403 3.9541 3.13574 5.17234 3.13574 6.67512C3.13574 8.1779 4.35403 9.39614 5.85686 9.39614Z" />
          <path d="M20.7148 23.0434C21.5496 23.0434 22.2264 22.3666 22.2264 21.5318C22.2264 20.697 21.5496 20.0203 20.7148 20.0203C19.8799 20.0203 19.2031 20.697 19.2031 21.5318C19.2031 22.3666 19.8799 23.0434 20.7148 23.0434Z" />
          <path d="M2.78032 16.5219C4.11575 16.5219 5.19833 15.4393 5.19833 14.104C5.19833 12.7686 4.11575 11.686 2.78032 11.686C1.44489 11.686 0.362305 12.7686 0.362305 14.104C0.362305 15.4393 1.44489 16.5219 2.78032 16.5219Z" />
          <path d="M23.7915 15.3134C24.459 15.3134 25 14.7724 25 14.105C25 13.4375 24.459 12.8965 23.7915 12.8965C23.1241 12.8965 22.583 13.4375 22.583 14.105C22.583 14.7724 23.1241 15.3134 23.7915 15.3134Z" />
          <path d="M4.36239 20.0367C3.53545 20.8636 3.53545 22.2015 4.36239 23.0284C5.18834 23.8553 6.5283 23.8553 7.35425 23.0284C8.18118 22.2015 8.18118 20.8636 7.35425 20.0367C6.5283 19.2088 5.18932 19.201 4.36239 20.0367Z" />
          <path d="M20.714 7.58346C21.2146 7.58346 21.6204 7.17767 21.6204 6.6771C21.6204 6.17654 21.2146 5.77075 20.714 5.77075C20.2134 5.77075 19.8076 6.17654 19.8076 6.6771C19.8076 7.17767 20.2134 7.58346 20.714 7.58346Z" />
        </svg>
        <div class="waiting-text">
          <div class="text-box"></div>
          WAITING
        </div>
      </div>

      <!-- Player joined, ready to start -->
      <div v-else-if="isReady" class="element-ready">
        <div class="ready-avatar">
          <AvatarImage v-bind:image="avatarSrc" />
        </div>
        <div class="ready-name">{{ displayName }}</div>
      </div>

      <!-- Spinning reel -->
      <div v-else-if="isSpinning" class="element-wheel">
        <BattlesReel
          ref="reel"
          v-bind:style="reelStyle"
          v-bind:reel="reel"
          v-bind:pos="reelPos"
          v-bind:running="reelRunning"
        />
      </div>

      <!-- Completed: winner / lost result -->
      <div
        v-else-if="isCompleted"
        class="element-completed"
        v-bind:class="{ 'completed-winner': isWinner }"
      >
        <div class="completed-avatar">
          <AvatarImage v-bind:image="avatarSrc" />
        </div>
        <div class="completed-text">
          {{ isWinner ? 'WINNER' : 'LOST' }}
        </div>
        <div class="completed-amount">
          <img src="@/assets/img/gem.png" alt="icon" />
          <div class="amount-value">
            <span>{{ formattedPayout.int }}</span>.{{ formattedPayout.dec }}
          </div>
        </div>
      </div>
    </transition>

    <!-- VS chevron on right border. Used by:
           - Standard FFA mode: every non-last cell (between adjacent players)
           - Team mode (single-row layout, i.e. desktop): the cell whose right
             edge sits on the team boundary (cell index playerCount/2 - 1).
           Hidden on mobile 2-row layouts via parent CSS — the .vs-bottom
           variant takes over there. -->
    <IconBattles
      v-if="showVsRight"
      v-bind:class="['vs-icon', 'vs-right', { 'icon-dim': gameState === 'pending' }]"
    />

    <!-- VS chevron on bottom border. Team mode only, mobile-only (hidden by
         default; revealed via container query). Rendered by the cell whose
         bottom edge sits on the team boundary in the 2-row mobile layout:
           - 3v3: cell index 1 (middle of top row) → centered on bottom edge
           - 2v2: cell index 0 (top-left)         → bottom-right corner -->
    <IconBattles
      v-if="showVsBottom"
      v-bind:class="['vs-icon', 'vs-bottom', vsBottomVariant, { 'icon-dim': gameState === 'pending' }]"
    />
  </div>
</template>

<script>
import BattlesReel from '@/components/battles/BattlesReel';
import AvatarImage from '@/components/AvatarImage';
import IconBattles from '@/components/icons/IconBattles';

export default {
  name: 'BattlesSpinnerCell',
  components: {
    BattlesReel,
    AvatarImage,
    IconBattles,
  },

  props: {
    bet:            { type: Object,  default: null },
    index:          { type: Number,  required: true },
    gameState:      { type: String,  required: true },
    reel:           { type: Array,   default: () => [] },
    reelStyle:      { type: Object,  default: () => ({}) },
    reelPos:        { type: Number,  default: 20 },
    reelRunning:    { type: Boolean, default: false },
    isTeamMode:     { type: Boolean, default: false },
    isLast:         { type: Boolean, default: false },
    isStandardMode: { type: Boolean, default: false },
    playerCount:    { type: Number,  default: 2 },
  },

  computed: {
    isWaiting() {
      return ['created', 'countdown'].includes(this.gameState) && this.bet === null;
    },
    isReady() {
      return ['created', 'countdown'].includes(this.gameState) && this.bet !== null;
    },
    isSpinning() {
      return ['pending', 'rolling'].includes(this.gameState);
    },
    isCompleted() {
      return this.gameState === 'completed';
    },
    isWinner() {
      return this.bet !== null && this.bet.payout > 0;
    },
    avatarSrc() {
      if (this.bet === null) return null;
      return this.bet.bot
        ? require(`@/assets/img/avatar/bot${this.index}.webp`)
        : this.bet.user.avatar;
    },
    displayName() {
      if (this.bet === null) return '';
      return this.bet.bot ? 'Bot' : this.bet.user.username;
    },
    formattedPayout() {
      const value = this.bet !== null ? this.bet.payout : 0;
      const str = parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      const [int, dec] = str.split('.');
      return { int, dec };
    },
    /* Right-border VS icon. FFA shows it between every adjacent pair; team
       single-row layout shows it on the cell whose right edge is the team
       boundary (cell index playerCount/2 - 1: cell 2 in 2v2, cell 3 in 3v3). */
    showVsRight() {
      if (this.isTeamMode) {
        return this.index === (this.playerCount / 2) - 1;
      }
      return !this.isLast && this.isStandardMode;
    },

    /* Bottom-border VS icon. Team-mode 2-row mobile layout only — hidden on
       desktop by CSS. Rendered by the cell whose bottom edge sits on the team
       boundary:
         - 3v3 (2×3 grid): cell index 1 (middle column of top row)
         - 2v2 (2×2 grid): cell index 0 (top-left; corner-anchored to land at
           the spinner's geometric center) */
    showVsBottom() {
      if (!this.isTeamMode) return false;
      if (this.playerCount === 6) return this.index === 1;
      if (this.playerCount === 4) return this.index === 0;
      return false;
    },

    /* Positioning class for .vs-bottom — 3v3 centers on the bottom edge,
       2v2 anchors to the corner so it sits at the grid intersection. */
    vsBottomVariant() {
      return this.playerCount === 4 ? 'vs-bottom-corner' : 'vs-bottom-center';
    },
  },
};
</script>

<style scoped>
/* ================================================
   State shells (waiting / ready / completed share these)
   ================================================ */
.element-completed,
.element-ready,
.element-waiting {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

/* ---- Wheel (spinning reel) ---- */
.element-wheel {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

/* ================================================
   Waiting (empty slot)
   ================================================ */
.element-waiting svg {
  width: 20px;
  height: 20px;
  fill: var(--text-dim);
  animation: spinner-rotate 1.5s linear infinite both;
}

.waiting-text {
  display: flex;
  align-items: center;
  text-align: center;
  margin-top: 9px;
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--text-dim);
}

/* ================================================
   Ready (player has joined)
   Belt-and-suspenders centering: align-items + text-align + margin auto.
   Earlier reports had the avatar hugging the cell's left edge despite the
   shared shell rule using flex centering.
   ================================================ */
.element-ready { text-align: center; }

.ready-avatar {
  width: 80px;
  height: 80px;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 12px;
  flex-shrink: 0;
  align-self: center;
}

.ready-avatar .avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 30%;
  border: 2px solid var(--win);
  box-shadow: 0 0 14px rgba(46, 213, 115, 0.4);
}

.ready-name {
  max-width: 90%;
  margin: 0 auto;
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-main);
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ================================================
   Completed (winner / lost)
   ================================================ */
.element-completed {
  background: radial-gradient(50% 50% at 50% 50%, rgba(255, 71, 87, 0.06) 0, transparent 100%);
}

.element-completed.completed-winner {
  background: radial-gradient(50% 50% at 50% 50%, rgba(255, 188, 0, 0.1) 0, transparent 100%);
}

.completed-avatar {
  width: 80px;
  height: 80px;
  margin-bottom: 20px;
}

.completed-avatar .avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 30%;
  border: 2px solid var(--accent);
  box-shadow: 0 0 14px rgba(255, 71, 87, 0.4);
}

.element-completed.completed-winner .completed-avatar .avatar-image {
  border: 2px solid var(--primary);
  box-shadow: 0 0 16px rgba(255, 188, 0, 0.5);
}

.completed-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 800;
  letter-spacing: 1px;
  color: var(--accent);
}

.element-completed.completed-winner .completed-text { color: var(--primary); }

.completed-amount {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.completed-amount img { width: 14px; height: 14px; }

.amount-value {
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  font-weight: 800;
  color: var(--text-main);
}

.element-completed.completed-winner .amount-value { color: var(--primary); }

.amount-value span { font-size: inherit; font-weight: inherit; color: inherit; }

/* Winner bounce — alternating delay so winning avatars don't all bounce in sync. */
.game-element:nth-child(odd)  .element-completed.completed-winner .completed-avatar .avatar-image {
  animation: winnerBounce 5s ease-in-out infinite alternate;
}
.game-element:nth-child(even) .element-completed.completed-winner .completed-avatar .avatar-image {
  animation: winnerBounce 5s ease-in-out infinite alternate;
  animation-delay: 2.5s;
}

/* ================================================
   VS battle icon — base + position variants

   The icon is 40px square. To straddle a 1px border (half outside the cell,
   half over the next cell), we offset by half the icon width: -20px on the
   relevant axis. To center on the perpendicular axis we use
   calc(50% - 20px) (half cell − half icon).

   Three position variants:
     .vs-right        — on cell's right border, vertically centered.
                        Used by FFA between adjacent players, and by the
                        team-boundary cell in single-row (desktop) layout.
     .vs-bottom-center — on cell's bottom border, horizontally centered.
                        Used by the middle cell of the top row in 3v3 mobile.
     .vs-bottom-corner — at cell's bottom-right corner (intersection point).
                        Used by the top-left cell in 2v2 mobile so the icon
                        lands at the spinner's geometric center.

   .vs-bottom-* are hidden on desktop (display:none) and revealed on mobile
   via the container query at the bottom of this file.
   ================================================ */
svg.vs-icon {
  position: absolute;
  display: block;
  width: 40px;
  height: 40px;
  z-index: 5;
  pointer-events: none;
  transition: transform 0.3s;
}

svg.vs-icon.icon-dim { opacity: 0.2; }

svg.vs-icon.vs-right {
  right: -20px;
  top: calc(50% - 20px);
}

svg.vs-icon.vs-bottom-center {
  display: none;       /* mobile-only — revealed by container query below */
  left: calc(50% - 20px);
  bottom: -20px;
}

svg.vs-icon.vs-bottom-corner {
  display: none;       /* mobile-only — revealed by container query below */
  right: -20px;
  bottom: -20px;
}

/* ================================================
   Animations
   ================================================ */
@keyframes spinner-rotate {
  to { transform: rotate(1turn); }
}

@keyframes winnerBounce {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-15px); }
  100% { transform: translateY(0); }
}

/* ================================================
   Responsive
   ================================================ */
@container main (max-width: 768px) {
  .completed-avatar,
  .ready-avatar {
    width: 60px;
    height: 60px;
  }

  /* Mobile: icon shrinks to 20px square. All offsets follow the same
     "half-icon" rule (10px instead of 20px). */
  svg.vs-icon {
    width: 20px;
    height: 20px;
  }

  svg.vs-icon.vs-right {
    right: -10px;
    top: calc(50% - 10px);
  }

  /* In team mode mobile, the boundary is horizontal (between row 1 and row 2)
     — handled by the .vs-bottom variants below — so the right-border icon on
     the desktop-boundary cell would be at the spinner's right edge in 2v2
     mobile (cell index 1 = top-right) or at the wrong spot in 3v3 mobile.
     Hide it; the bottom variant takes over. */
  .cell-team svg.vs-icon.vs-right {
    display: none;
  }

  /* Reveal the bottom-border variants on mobile. The team-boundary cell
     renders one of these — see showVsBottom in <script>. */
  svg.vs-icon.vs-bottom-center {
    display: block;
    left: calc(50% - 10px);
    bottom: -10px;
  }

  svg.vs-icon.vs-bottom-corner {
    display: block;
    right: -10px;
    bottom: -10px;
  }
}

@container main (max-width: 450px) {
  .completed-avatar,
  .ready-avatar {
    width: 40px;
    height: 40px;
  }
}
</style>
