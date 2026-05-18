<template>
  <div class="blackjack-seat-element" v-bind:class="[`pos-${blackjackGridPosition}`, `state-${blackjackSeatState}`, ...blackjackSeatVariantClasses, { 'is-active': blackjackIsActive, 'is-own-seat': blackjackIsOwnSeat, 'actions-visible': blackjackActionsVisible }]">
    <span class="corner-glint corner-tl"></span>
    <span class="corner-glint corner-tr"></span>
    <span class="corner-glint corner-bl"></span>
    <span class="corner-glint corner-br"></span>
    <div class="seat-fill-glow"></div>
    <div class="seat-label">SEAT 0{{ seat + 1 }}<span v-if="blackjackIsOwnSeat"> • YOU</span></div>
    <div class="element-user">
      <button v-if="player === undefined" v-on:click="$parent.blackjackJoinButton(seat)" class="button-join">
        <span>Join {{ seat + 1 }}</span>
      </button>
      <div v-else class="user-info">
        <div class="user-avatar">
          <AvatarImage v-bind:image="player.user.avatar" />
        </div>
        <span v-html="player.user.username"></span>
      </div>
    </div>
    <div class="element-game" v-bind:class="{ 'game-completed': table.game.state === 'completed' }">
      <div v-if="
        ['running', 'completed'].includes(table.game.state) === true &&
        player !== undefined
      " class="game-stack">
        <div v-if="player.bet.actions.includes('split') === false" class="stack-single">
          <transition-group name="player" tag="div" class="single-cards">
            <BlackjackCard v-for="(card, index) of player.bet.cards" v-bind:key="index + card.suit + card.rank"
              v-bind:card="card" />
          </transition-group>
          <BlackjackValue v-bind:value="blackjackGetCardValue(player.bet.cards)"
            v-bind:state="blackjackGetCardState(player.bet.cards)" v-bind:class="{
              'value-active': blackjackIsActive,
              'value-blackjack':
                player.bet.cards.length === 2 &&
                blackjackGetCardValue(player.bet.cards) === 21,
            }" />
        </div>
        <div v-else class="stack-split">
          <div class="split-left" v-bind:class="{
            'split-active':
              blackjackIsActive &&
              player.bet.actions.includes('stand') === false &&
              blackjackGetCardValue(player.bet.cardsRight) < 21,
          }">
            <transition-group name="player" tag="div" class="left-cards">
              <BlackjackCard v-for="(card, index) of player.bet.cardsLeft" v-bind:key="index + card.suit + card.rank"
                v-bind:card="card" />
            </transition-group>
            <BlackjackValue v-bind:value="blackjackGetCardValue(player.bet.cardsLeft)"
              v-bind:state="blackjackGetCardState(player.bet.cardsLeft)" v-bind:class="{
                'value-active':
                  blackjackIsActive &&
                  (player.bet.actions.includes('stand') === true ||
                    blackjackGetCardValue(player.bet.cardsRight) >= 21),
                'value-blackjack':
                  player.bet.cardsLeft.length === 2 &&
                  blackjackGetCardValue(player.bet.cardsLeft) === 21,
              }" />
          </div>
          <div class="split-right" v-bind:class="{
            'split-active':
              blackjackIsActive &&
              (player.bet.actions.includes('stand') === true ||
                blackjackGetCardValue(player.bet.cardsRight) >= 21),
          }">
            <transition-group name="player" tag="div" class="right-cards">
              <BlackjackCard v-for="(card, index) of player.bet.cardsRight" v-bind:key="index + card.suit + card.rank"
                v-bind:card="card" />
            </transition-group>
            <BlackjackValue v-bind:value="blackjackGetCardValue(player.bet.cardsRight)"
              v-bind:state="blackjackGetCardState(player.bet.cardsRight)" v-bind:class="{
                'value-active':
                  blackjackIsActive &&
                  player.bet.actions.includes('stand') === false &&
                  blackjackGetCardValue(player.bet.cardsRight) < 21,
                'value-blackjack':
                  player.bet.cardsRight.length === 2 &&
                  blackjackGetCardValue(player.bet.cardsRight) === 21,
              }" />
          </div>
        </div>
      </div>
    </div>
    <div class="game-actions">
      <!-- Side-left slot (21+3) — neon CSS chip on mobile, .webp on desktop -->
      <button v-on:click="$parent.blackjackBetButton(seat, 'sideLeft')" class="button-side button-side-left">
        <div class="slot-label">21+3</div>
        <transition name="slide-fade" mode="in-out">
          <div v-if="blackjackGetAmount.sideLeft > 0" class="neon-chip" v-bind:key="'left-' + blackjackChipTier(blackjackGetAmount.sideLeft)" v-bind:class="`tier-${blackjackChipTier(blackjackGetAmount.sideLeft)}`">
            <span>{{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}</span>
          </div>
        </transition>
        <transition name="slide-fade" mode="in-out">
          <div v-if="blackjackGetAmount.sideLeft >= legacyChipTier('side', 4)" class="button-chip legacy-chip" key="orange-chip">
            <img src="@/assets/img/blackjack/chip-orange.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.sideLeft >= legacyChipTier('side', 3)" class="button-chip legacy-chip" key="blue-chip">
            <img src="@/assets/img/blackjack/chip-blue.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.sideLeft >= legacyChipTier('side', 2)" class="button-chip legacy-chip" key="purple-chip">
            <img src="@/assets/img/blackjack/chip-purple.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.sideLeft >= legacyChipTier('side', 1)" class="button-chip legacy-chip" key="red-chip">
            <img src="@/assets/img/blackjack/chip-red.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}</div>
          </div>
        </transition>
      </button>
      <!-- Main slot -->
      <button v-on:click="$parent.blackjackBetButton(seat, 'main')" class="button-main">
        <div class="slot-label">MAIN</div>
        <transition name="slide-fade" mode="in-out">
          <div v-if="blackjackGetAmount.main > 0" class="neon-chip neon-chip-main" v-bind:key="'main-' + blackjackChipTier(blackjackGetAmount.main)" v-bind:class="`tier-${blackjackChipTier(blackjackGetAmount.main)}`">
            <span>{{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}</span>
          </div>
        </transition>
        <transition name="slide-fade" mode="in-out">
          <div v-if="blackjackGetAmount.main >= legacyChipTier('main', 4)" class="button-chip legacy-chip" key="orange-chip">
            <img src="@/assets/img/blackjack/chip-orange.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.main >= legacyChipTier('main', 3)" class="button-chip legacy-chip" key="blue-chip">
            <img src="@/assets/img/blackjack/chip-blue.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.main >= legacyChipTier('main', 2)" class="button-chip legacy-chip" key="purple-chip">
            <img src="@/assets/img/blackjack/chip-purple.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.main >= legacyChipTier('main', 1)" class="button-chip legacy-chip" key="red-chip">
            <img src="@/assets/img/blackjack/chip-red.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}</div>
          </div>
        </transition>
      </button>
      <!-- Side-right slot (PP) -->
      <button v-on:click="$parent.blackjackBetButton(seat, 'sideRight')" class="button-side button-side-right">
        <div class="slot-label">PP</div>
        <transition name="slide-fade" mode="in-out">
          <div v-if="blackjackGetAmount.sideRight > 0" class="neon-chip" v-bind:key="'right-' + blackjackChipTier(blackjackGetAmount.sideRight)" v-bind:class="`tier-${blackjackChipTier(blackjackGetAmount.sideRight)}`">
            <span>{{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}</span>
          </div>
        </transition>
        <transition name="slide-fade" mode="in-out">
          <div v-if="blackjackGetAmount.sideRight >= legacyChipTier('side', 4)" class="button-chip legacy-chip" key="orange-chip">
            <img src="@/assets/img/blackjack/chip-orange.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.sideRight >= legacyChipTier('side', 3)" class="button-chip legacy-chip" key="blue-chip">
            <img src="@/assets/img/blackjack/chip-blue.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.sideRight >= legacyChipTier('side', 2)" class="button-chip legacy-chip" key="purple-chip">
            <img src="@/assets/img/blackjack/chip-purple.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}</div>
          </div>
          <div v-else-if="blackjackGetAmount.sideRight >= legacyChipTier('side', 1)" class="button-chip legacy-chip" key="red-chip">
            <img src="@/assets/img/blackjack/chip-red.webp" />
            <div class="chip-amount">{{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}</div>
          </div>
        </transition>
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import BlackjackCard from "@/components/blackjack/BlackjackCard";
import BlackjackValue from "@/components/blackjack/BlackjackValue";

export default {
  name: "BlackjackSeatElement",
  components: {
    AvatarImage,
    BlackjackCard,
    BlackjackValue,
  },
  props: ["table", "seat", "player"],
  methods: {
    blackjackGetCardValue(cards) {
      let value = 0;
      let aces = false;

      for (const card of cards) {
        if (card.rank === "A") {
          value = value + 1;
          aces = true;
        } else if (card.rank == "K" || card.rank == "Q" || card.rank == "J") {
          value = value + 10;
        } else if (card.rank != "hidden") {
          value = value + Math.floor(card.rank);
        }
      }

      if (aces == true && value <= 11) {
        value = value + 10;
      }

      return value;
    },
    blackjackGetCardState(cards) {
      let state = "";

      if (
        this.table.game.state === "completed" &&
        (this.blackjackGetCardValue(cards) >
          this.blackjackGetCardValue(this.table.game.dealerCards) ||
          this.blackjackGetCardValue(this.table.game.dealerCards) > 21) &&
        this.blackjackGetCardValue(cards) <= 21
      ) {
        state = "won";
      } else if (
        this.blackjackGetCardValue(cards) > 21 ||
        (this.table.game.state === "completed" &&
          this.blackjackGetCardValue(cards) <
          this.blackjackGetCardValue(this.table.game.dealerCards) &&
          this.blackjackGetCardValue(this.table.game.dealerCards) <= 21)
      ) {
        state = "lose";
      }

      return state;
    },
    blackjackFormatAmount(amount) {
      if (amount >= 1000) {
        amount = parseFloat(amount / 1000) + "K";
      }
      return amount;
    },
    // Map raw bet amount → tier number (1..6) for neon CSS chip color
    blackjackChipTier(amount) {
      // amount is in micro-units (multiplied by 1000)
      const v = amount / 1000;
      if (v >= 100) return 6; // black
      if (v >= 50) return 5;  // green
      if (v >= 25) return 4;  // blue
      if (v >= 10) return 3;  // red
      if (v >= 5) return 2;   // orange
      return 1;               // white
    },
    // Legacy thresholds (in micro-units) for the desktop .webp tier ladders
    legacyChipTier(kind, level) {
      const standard = [0.25, 0.5, 1, 2.5];
      const big = [2.5, 10, 25, 50];
      const arr = this.table.game.type === "standard" ? standard : big;
      return arr[level - 1] * 1000;
    },
  },
  watch: {
    blackjackIsActive(isActive) {
      if (isActive !== true) {
        return;
      }
      this.$nextTick(() => {
        const game = this.$el.closest(".blackjack-game");
        if (game === null || game.offsetWidth > 768) {
          return;
        }
        this.$el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    },
  },
  computed: {
    ...mapGetters(["authUser"]),
    blackjackIsActive() {
      return this.table.playersPos === this.seat;
    },
    blackjackIsOwnSeat() {
      if (this.player === undefined || this.authUser === null || this.authUser.user === null) {
        return false;
      }
      return this.player.user._id === this.authUser.user._id;
    },
    blackjackGridPosition() {
      return `s${this.seat + 1}`;
    },
    blackjackSeatState() {
      if (this.player === undefined) {
        return "empty";
      }
      if (["running", "completed"].includes(this.table.game.state)) {
        return "playing";
      }
      return "joined";
    },
    blackjackActionsVisible() {
      if (this.player === undefined) {
        return false;
      }
      return ["countdown", "running", "completed"].includes(
        this.table.game.state
      );
    },
    blackjackSeatVariantClasses() {
      const pos = this.blackjackGridPosition;
      if (pos === "s3") return ["seat-center"];
      if (pos === "s1" || pos === "s2") return ["seat-side", "seat-side-left"];
      return ["seat-side", "seat-side-right"];
    },
    blackjackGetAmount() {
      let amount = {
        main: 0,
        sideLeft: 0,
        sideRight: 0,
      };

      if (this.player !== undefined && this.player.bet !== null) {
        amount.main = this.player.bet.amount.main;
        amount.sideLeft = this.player.bet.amount.sideLeft;
        amount.sideRight = this.player.bet.amount.sideRight;
      }

      return amount;
    },
  },
};
</script>

<style scoped>
.blackjack-seat-element {
  width: 9%;
  height: 11%;
  position: absolute;
}

.blackjack-seat-element .corner-glint,
.blackjack-seat-element .seat-fill-glow,
.blackjack-seat-element .seat-label {
  display: none;
}

.blackjack-seat-element:nth-child(1) {
  top: 53%;
  left: 25px;
  transform: translate(-50%, 0);
}

.blackjack-seat-element:nth-child(2) {
  top: 85%;
  left: 12%;
}

.blackjack-seat-element:nth-child(3) {
  top: 100%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.blackjack-seat-element:nth-child(4) {
  top: 85%;
  right: 12%;
}

.blackjack-seat-element:nth-child(5) {
  top: 53%;
  right: 25px;
  transform: translate(50%, 0);
}

.blackjack-seat-element .element-user {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.blackjack-seat-element .element-user button.button-join {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  background: var(--bg-card);
  border: 2px solid var(--card-accent, var(--primary));
  color: var(--text-main);
  text-align: center;
  font-family: "Poppins", "Inter", sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.3px;
  transition: background 0.15s ease, color 0.15s ease;
}

.blackjack-seat-element .element-user button.button-join:hover {
  background: var(--card-accent, var(--primary));
  color: #0a0a0a;
}

.blackjack-seat-element .user-info {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  border-radius: 50%;
  border: 2px solid var(--card-accent, var(--primary));
  background: var(--bg-card);
  z-index: 0;
}

.blackjack-seat-element .user-info span {
  position: absolute;
  bottom: -27px;
  font-size: 14px;
  width: 200px;
  text-align: center;
  color: #ffffff;
}

.blackjack-seat-element .user-avatar {
  width: 100%;
  height: 100%;
  color: #767c8b;
  text-align: center;
  text-shadow: 0px 7px 10px #00000026;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.48px;
}

.blackjack-seat-element .user-avatar .avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 50%;
}

.blackjack-seat-element .element-game {
  position: absolute;
}

.blackjack-seat-element:nth-child(1) .element-game {
  top: 35%;
  left: 100%;
  transform: rotate(70deg);
}

.blackjack-seat-element:nth-child(2) .element-game {
  top: 40%;
  right: -20%;
  transform: rotate(37deg);
}

.blackjack-seat-element:nth-child(3) .element-game {
  top: 0%;
  left: 40%;
}

.blackjack-seat-element:nth-child(4) .element-game {
  top: 40%;
  left: -20%;
  transform: rotate(-37deg);
}

.blackjack-seat-element:nth-child(5) .element-game {
  top: 35%;
  left: 0%;
  transform: rotate(-70deg);
}

.blackjack-seat-element .game-stack {
  position: absolute;
  bottom: 80px;
  left: 50%;
  transform: translate(-50%, 0);
}

.blackjack-seat-element .stack-split {
  position: relative;
}

.blackjack-seat-element .split-left {
  position: absolute;
  bottom: 0;
  left: -95px;
}

.blackjack-seat-element .split-right {
  position: absolute;
  bottom: 0;
  right: -70px;
}

.blackjack-seat-element .single-cards {
  position: relative;
  width: 80px;
}

.blackjack-seat-element .left-cards,
.blackjack-seat-element .right-cards {
  position: relative;
  width: 73px;
}

.blackjack-seat-element .player-enter-active {
  transition: all 0.6s;
}

.blackjack-seat-element .player-enter {
  transform: translate(5px, -25px);
  opacity: 0;
}

.blackjack-seat-element .game-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 999px;
  background: var(--bg-active);
  border: 1px solid var(--glass-border);
  position: absolute;
}

/* Hide the neon CSS chip (desktop uses legacy .webp images) */
.blackjack-seat-element .game-actions .neon-chip,
.blackjack-seat-element .game-actions .slot-label {
  display: none;
}

.blackjack-seat-element:nth-child(1) .game-actions {
  top: -25%;
  left: 80%;
  transform: rotate(80deg);
}

.blackjack-seat-element:nth-child(2) .game-actions {
  top: -85%;
  left: 65%;
  transform: rotate(40deg);
}

.blackjack-seat-element:nth-child(3) .game-actions {
  top: -120%;
  left: -10%;
}

.blackjack-seat-element:nth-child(4) .game-actions {
  top: -85%;
  right: 65%;
  transform: rotate(-40deg);
}

.blackjack-seat-element:nth-child(5) .game-actions {
  top: -25%;
  right: 80%;
  transform: rotate(-80deg);
}

.blackjack-seat-element .game-actions button.button-main {
  width: 60px;
  height: 60px;
  position: relative;
  border-radius: 50%;
}

.blackjack-seat-element .game-actions button.button-side {
  width: 20px;
  height: 45px;
  position: relative;
}

.blackjack-seat-element .game-actions button.button-main .button-chip {
  width: 50px;
  height: 50px;
  position: absolute;
  top: 5px;
  left: 5px;
}

.blackjack-seat-element .game-actions button.button-side .button-chip {
  width: 27px;
  height: 27px;
  position: absolute;
  top: 9px;
}

.blackjack-seat-element .game-actions button.button-side:first-of-type .button-chip {
  left: -12.5px;
}

.blackjack-seat-element .game-actions button.button-side:last-of-type .button-chip {
  right: -12.5px;
}

.blackjack-seat-element .game-actions button.button-main .slide-fade-enter-active,
.blackjack-seat-element .game-actions button.button-side .slide-fade-enter-active {
  transition: all 0.5s ease;
}

.blackjack-seat-element .game-actions button.button-main .slide-fade-enter,
.blackjack-seat-element .game-actions button.button-side .slide-fade-enter {
  transform: translateY(-20px);
  opacity: 0;
}

.blackjack-seat-element .game-actions button.button-main .button-chip img,
.blackjack-seat-element .game-actions button.button-side .button-chip img {
  width: 100%;
  height: 100%;
}

.blackjack-seat-element .game-actions button.button-main .chip-amount,
.blackjack-seat-element .game-actions button.button-side .chip-amount {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 12px;
  color: #ffffff;
}

.blackjack-seat-element .game-actions button.button-side .chip-amount {
  font-size: 8px;
}

@container main (max-width: 768px) {
  /* =====================================================================
   * Mobile blackjack seat — NEON REDESIGN
   *
   * Two seat variants: .seat-side (4 narrow tiles, columns) and .seat-center
   * (wide bottom tile = "your" seat). Each tile is a NeonCard with a colored
   * border, corner glints, optional filled-state radial glow, and an active
   * pulse ring when it's that seat's turn. CSS-drawn poker chips replace the
   * .webp art; rank/suit faces on cards are drawn in BlackjackCard.vue.
   *
   * --card-accent comes from BlackjackGame's variant class (yellow/green/red).
   * ===================================================================== */

  /* Reset desktop absolute positioning — explicit nth-child specificity
     because the desktop block uses :nth-child(N) selectors that would
     otherwise win over a plain .blackjack-seat-element selector. */
  .blackjack-seat-element,
  .blackjack-seat-element:nth-child(1),
  .blackjack-seat-element:nth-child(2),
  .blackjack-seat-element:nth-child(3),
  .blackjack-seat-element:nth-child(4),
  .blackjack-seat-element:nth-child(5) {
    width: auto;
    height: auto;
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    bottom: auto;
    transform: none;
    scale: 1;
  }

  .blackjack-seat-element:nth-child(1) .element-game,
  .blackjack-seat-element:nth-child(2) .element-game,
  .blackjack-seat-element:nth-child(3) .element-game,
  .blackjack-seat-element:nth-child(4) .element-game,
  .blackjack-seat-element:nth-child(5) .element-game {
    top: auto;
    left: auto;
    right: auto;
    bottom: auto;
    transform: none;
  }

  .blackjack-seat-element:nth-child(1) .game-actions,
  .blackjack-seat-element:nth-child(2) .game-actions,
  .blackjack-seat-element:nth-child(3) .game-actions,
  .blackjack-seat-element:nth-child(4) .game-actions,
  .blackjack-seat-element:nth-child(5) .game-actions {
    top: auto;
    left: auto;
    right: auto;
    bottom: auto;
    transform: none;
  }

  /* Hide the cards container entirely when there are no cards to show —
     otherwise its flex:1 from the playing-state rules pushes siblings
     off-center in empty/joined seats. */
  .blackjack-seat-element.state-empty .element-game,
  .blackjack-seat-element.state-joined .element-game {
    display: none;
  }

  /* Empty-state JoinButton — absolute center to guarantee placement
     regardless of element-user's flex direction or any sibling sizing. */
  .blackjack-seat-element.state-empty .element-user {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .blackjack-seat-element {
    --bjc-w: 28px;
    --bjc-h: 39px;
    overflow: visible;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.012), rgba(255, 255, 255, 0) 60%), #0b0f0c;
    border: 1.5px solid var(--card-accent, #22e06a);
    border-radius: 18px;
    color: #fff;
    box-shadow:
      0 0 0 1px rgba(34, 224, 106, 0.06),
      0 0 18px -2px color-mix(in srgb, var(--card-accent, #22e06a) 33%, transparent),
      inset 0 0 24px -8px color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent);
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  /* Grid placement in BlackjackGame's grid (dynamic pivot puts your seat at s3) */
  .blackjack-seat-element.pos-s1 { grid-area: s1; }
  .blackjack-seat-element.pos-s2 { grid-area: s2; }
  .blackjack-seat-element.pos-s3 { grid-area: s3; }
  .blackjack-seat-element.pos-s4 { grid-area: s4; }
  .blackjack-seat-element.pos-s5 { grid-area: s5; }

  /* Corner glints (4 L-shaped accents) */
  .blackjack-seat-element .corner-glint {
    display: block;
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--card-accent, #22e06a) 66%, transparent));
    z-index: 1;
  }
  .blackjack-seat-element .corner-glint.corner-tl {
    top: -1px;
    left: -1px;
    border-top: 2px solid var(--card-accent, #22e06a);
    border-left: 2px solid var(--card-accent, #22e06a);
    border-top-left-radius: 18px;
  }
  .blackjack-seat-element .corner-glint.corner-tr {
    top: -1px;
    right: -1px;
    border-top: 2px solid var(--card-accent, #22e06a);
    border-right: 2px solid var(--card-accent, #22e06a);
    border-top-right-radius: 18px;
  }
  .blackjack-seat-element .corner-glint.corner-bl {
    bottom: -1px;
    left: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-left: 2px solid var(--card-accent, #22e06a);
    border-bottom-left-radius: 18px;
  }
  .blackjack-seat-element .corner-glint.corner-br {
    bottom: -1px;
    right: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-right: 2px solid var(--card-accent, #22e06a);
    border-bottom-right-radius: 18px;
  }

  /* Filled glow — appears when state-joined or state-playing */
  .blackjack-seat-element .seat-fill-glow {
    display: none;
    position: absolute;
    inset: 0;
    background: radial-gradient(120% 80% at 50% 0%, color-mix(in srgb, var(--card-accent, #22e06a) 11%, transparent), transparent 60%);
    pointer-events: none;
    border-radius: 18px;
  }
  .blackjack-seat-element.state-joined .seat-fill-glow,
  .blackjack-seat-element.state-playing .seat-fill-glow {
    display: block;
  }

  /* Seat label — corner */
  .blackjack-seat-element .seat-label {
    display: block;
    position: absolute;
    top: 10px;
    left: 12px;
    font-family: "JetBrains Mono", ui-monospace, Menlo, monospace;
    font-size: 10px;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, 0.45);
    z-index: 2;
    pointer-events: none;
  }

  /* Active pulse ring (their turn) */
  .blackjack-seat-element.is-active {
    border-color: var(--card-accent, #22e06a) !important;
  }
  .blackjack-seat-element.is-active::after {
    content: "";
    position: absolute;
    inset: -1px;
    border-radius: 18px;
    border: 2px solid var(--card-accent, #22e06a);
    box-shadow:
      0 0 0 2px color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent),
      0 0 24px color-mix(in srgb, var(--card-accent, #22e06a) 67%, transparent),
      inset 0 0 24px -4px color-mix(in srgb, var(--card-accent, #22e06a) 33%, transparent);
    pointer-events: none;
    animation: blackjack-active-pulse 1.6s ease-in-out infinite;
    z-index: 3;
  }

  @keyframes blackjack-active-pulse {
    0%, 100% { opacity: 0.7; }
    50% { opacity: 1; }
  }

  /* ===================================================================
   * SIDE SEAT — 4 narrow tiles in the 2-column grid
   * State-empty:    JoinButton centered
   * State-joined:   PlayerTag (top) + chip row (bottom)
   * State-playing:  Cards (top, spans both cols) + PlayerTag (BL) + chips (BR)
   * =================================================================== */
  .blackjack-seat-element.seat-side {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 14px 6px 10px;
    min-height: 0;
  }

  .blackjack-seat-element.seat-side.state-joined {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 22px 6px 12px;
  }

  .blackjack-seat-element.seat-side.state-playing {
    display: grid;
    grid-template-rows: 1fr auto;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      "cards cards"
      "user  chips";
    align-items: center;
    column-gap: 6px;
    row-gap: 6px;
    padding: 22px 8px 10px;
  }

  .blackjack-seat-element.seat-side.state-playing .element-user { grid-area: user; }
  .blackjack-seat-element.seat-side.state-playing .element-game { grid-area: cards; }
  .blackjack-seat-element.seat-side.state-playing .game-actions { grid-area: chips; }

  .blackjack-seat-element.seat-side .element-user {
    width: auto;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  /* JoinButton — neon circle (extra specificity to beat desktop's .element-user button.button-join) */
  .blackjack-seat-element.seat-side .element-user button.button-join {
    flex-shrink: 0;
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0) 60%);
    border: 2px solid var(--card-accent, #22e06a);
    color: #fff;
    font-family: Inter, -apple-system, system-ui, sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.2px;
    box-shadow:
      0 0 0 3px rgba(34, 224, 106, 0.05),
      0 0 14px -2px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent),
      inset 0 0 12px -4px color-mix(in srgb, var(--card-accent, #22e06a) 40%, transparent);
    transition: transform 0.15s ease;
  }
  .blackjack-seat-element.seat-side .element-user button.button-join:hover {
    background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--card-accent, #22e06a) 33%, transparent), color-mix(in srgb, var(--card-accent, #22e06a) 13%, transparent) 60%, transparent);
    color: #fff;
  }
  .blackjack-seat-element.seat-side .element-user button.button-join:active {
    transform: scale(0.96);
  }

  /* Joined / Playing — player tag (avatar over name) */
  .blackjack-seat-element.seat-side .user-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    width: auto;
    height: auto;
    background: transparent;
    border: none;
    border-radius: 0;
    position: static;
  }

  .blackjack-seat-element.seat-side .user-avatar {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    border: 1.5px solid var(--card-accent, #22e06a);
    background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent), color-mix(in srgb, var(--card-accent, #22e06a) 7%, transparent) 60%, transparent);
    box-shadow:
      0 0 10px -2px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent),
      inset 0 0 8px -2px color-mix(in srgb, var(--card-accent, #22e06a) 27%, transparent);
    overflow: hidden;
    flex-shrink: 0;
  }
  .blackjack-seat-element.seat-side .user-avatar .avatar-image {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  .blackjack-seat-element.seat-side .user-info span {
    position: static;
    bottom: auto;
    width: 60px;
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.1;
    color: rgba(255, 255, 255, 0.9);
    letter-spacing: 0.2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Side seat in PLAYING state — profile compact at bottom-left */
  .blackjack-seat-element.seat-side.state-playing .user-info {
    flex-direction: column;
    gap: 2px;
    align-items: flex-start;
  }
  .blackjack-seat-element.seat-side.state-playing .user-avatar {
    width: 26px;
    height: 26px;
  }
  .blackjack-seat-element.seat-side.state-playing .user-info span {
    width: auto;
    max-width: 56px;
    font-size: 9px;
    text-align: left;
  }

  /* Cards — centered upright (no rotation) */
  .blackjack-seat-element.seat-side .element-game {
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    transform: none;
    width: auto;
    height: auto;
    order: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    flex-direction: column;
    flex: 1;
    min-height: 0;
  }

  .blackjack-seat-element.seat-side .game-stack {
    position: relative;
    bottom: auto;
    left: auto;
    transform: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .blackjack-seat-element.seat-side .stack-single {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }

  .blackjack-seat-element.seat-side .single-cards,
  .blackjack-seat-element.seat-side .left-cards,
  .blackjack-seat-element.seat-side .right-cards {
    position: relative;
    width: auto;
    display: flex;
    align-items: flex-start;
  }

  .blackjack-seat-element.seat-side .stack-split {
    display: flex;
    flex-direction: row;
    gap: 6px;
    align-items: flex-start;
  }
  .blackjack-seat-element.seat-side .split-left,
  .blackjack-seat-element.seat-side .split-right {
    position: relative;
    bottom: auto;
    left: auto;
    right: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 4px 2px;
    border-radius: 10px;
    border: 1px dashed transparent;
  }
  .blackjack-seat-element.seat-side .split-active {
    background: color-mix(in srgb, var(--card-accent, #22e06a) 9%, transparent);
    border-color: color-mix(in srgb, var(--card-accent, #22e06a) 60%, transparent);
    box-shadow:
      0 0 12px -2px color-mix(in srgb, var(--card-accent, #22e06a) 40%, transparent),
      inset 0 0 8px -2px color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent);
  }

  /* Split mode — extra-small cards */
  .blackjack-seat-element.seat-side .stack-split {
    --bjc-w: 22px;
    --bjc-h: 31px;
  }
  .blackjack-seat-element.seat-side .stack-split .blackjack-card {
    width: var(--bjc-w);
    height: var(--bjc-h);
  }

  /* ===================================================================
   * CENTER SEAT — wide bottom tile ("you")
   * =================================================================== */
  .blackjack-seat-element.seat-center {
    --bjc-w: 38px;
    --bjc-h: 53px;
    position: relative;
    min-height: 128px;
    padding: 22px 18px 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
  }

  .blackjack-seat-element.seat-center.state-empty {
    /* JoinButton centered */
  }

  .blackjack-seat-element.seat-center .element-user {
    width: auto;
    height: auto;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  /* Center JoinButton (empty state) */
  .blackjack-seat-element.seat-center .element-user button.button-join {
    flex-shrink: 0;
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.04), rgba(255, 255, 255, 0) 60%);
    border: 2px solid var(--card-accent, #22e06a);
    color: #fff;
    font-family: Inter, -apple-system, system-ui, sans-serif;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: 0.2px;
    box-shadow:
      0 0 0 3px rgba(34, 224, 106, 0.05),
      0 0 14px -2px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent),
      inset 0 0 12px -4px color-mix(in srgb, var(--card-accent, #22e06a) 40%, transparent);
    transition: transform 0.15s ease;
  }
  .blackjack-seat-element.seat-center .element-user button.button-join:active {
    transform: scale(0.96);
  }

  /* User-info — avatar + name (row layout in betting; row in playing too) */
  .blackjack-seat-element.seat-center .user-info {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
    width: auto;
    height: auto;
    background: transparent;
    border: none;
    border-radius: 0;
    position: static;
  }

  .blackjack-seat-element.seat-center .user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1.5px solid var(--card-accent, #22e06a);
    background: radial-gradient(circle at 30% 30%, color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent), color-mix(in srgb, var(--card-accent, #22e06a) 7%, transparent) 60%, transparent);
    box-shadow:
      0 0 10px -2px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent),
      inset 0 0 8px -2px color-mix(in srgb, var(--card-accent, #22e06a) 27%, transparent);
    overflow: hidden;
    flex-shrink: 0;
  }
  .blackjack-seat-element.seat-center .user-avatar .avatar-image {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  .blackjack-seat-element.seat-center .user-info span {
    position: static;
    bottom: auto;
    width: auto;
    max-width: 80px;
    text-align: left;
    font-size: 13px;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: 0.2px;
    color: rgba(255, 255, 255, 0.9);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Center playing layout — profile+chips (L column) | cards (R) */
  .blackjack-seat-element.seat-center.state-playing {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-rows: auto auto;
    grid-template-areas:
      "user  cards"
      "chips cards";
    align-items: center;
    column-gap: 14px;
    row-gap: 8px;
    justify-content: flex-start;
  }

  .blackjack-seat-element.seat-center.state-playing .element-user { grid-area: user; align-self: end; }
  .blackjack-seat-element.seat-center.state-playing .element-game { grid-area: cards; }
  .blackjack-seat-element.seat-center.state-playing .game-actions { grid-area: chips; align-self: start; }

  .blackjack-seat-element.seat-center.state-playing .element-user {
    align-items: flex-start;
  }

  /* Cards stack on right side of center seat */
  .blackjack-seat-element.seat-center .element-game {
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    transform: none;
    flex: 1;
    height: auto;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 6px;
  }

  .blackjack-seat-element.seat-center .game-stack {
    position: relative;
    bottom: auto;
    left: auto;
    transform: none;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
  }

  .blackjack-seat-element.seat-center .stack-single {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
  }

  .blackjack-seat-element.seat-center .single-cards,
  .blackjack-seat-element.seat-center .left-cards,
  .blackjack-seat-element.seat-center .right-cards {
    position: relative;
    width: auto;
    display: flex;
    align-items: flex-start;
  }

  .blackjack-seat-element.seat-center .stack-split {
    --bjc-w: 32px;
    --bjc-h: 45px;
    display: flex;
    flex-direction: row;
    gap: 10px;
    align-items: flex-start;
  }
  .blackjack-seat-element.seat-center .split-left,
  .blackjack-seat-element.seat-center .split-right {
    position: relative;
    bottom: auto;
    left: auto;
    right: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    padding: 4px 6px;
    border-radius: 10px;
    border: 1px dashed transparent;
  }
  .blackjack-seat-element.seat-center .split-active {
    background: color-mix(in srgb, var(--card-accent, #22e06a) 9%, transparent);
    border-color: color-mix(in srgb, var(--card-accent, #22e06a) 60%, transparent);
    box-shadow:
      0 0 12px -2px color-mix(in srgb, var(--card-accent, #22e06a) 40%, transparent),
      inset 0 0 8px -2px color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent);
  }
  .blackjack-seat-element.seat-center .stack-split .blackjack-card {
    width: var(--bjc-w);
    height: var(--bjc-h);
  }

  /* ===================================================================
   * NEON CHIP SLOTS — three bet slots (21+3 / MAIN / PP)
   * =================================================================== */
  .blackjack-seat-element .game-actions {
    display: none;
  }

  .blackjack-seat-element.actions-visible .game-actions {
    display: flex;
    align-items: flex-end;
    gap: 4px;
    padding: 0;
    background: transparent;
    border: none;
    border-radius: 0;
    box-shadow: none;
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    bottom: auto;
    transform: none;
  }

  /* Side seat — chip row position (joined = below tag; playing = bottom-right) */
  .blackjack-seat-element.seat-side.state-joined.actions-visible .game-actions {
    align-self: center;
    justify-content: center;
  }
  .blackjack-seat-element.seat-side.state-playing.actions-visible .game-actions {
    align-self: end;
    justify-self: end;
  }

  /* Center seat — chip row to right of profile, below cards in playing state */
  .blackjack-seat-element.seat-center.actions-visible .game-actions {
    align-self: flex-end;
    gap: 6px;
  }
  .blackjack-seat-element.seat-center.state-playing.actions-visible .game-actions {
    margin-top: 6px;
  }
  .blackjack-seat-element.seat-center.state-playing.actions-visible .element-user {
    align-items: flex-start;
  }

  /* Non-own seats: read-only (no clicks) */
  .blackjack-seat-element:not(.is-own-seat) .game-actions button {
    pointer-events: none;
    cursor: default;
  }

  /* Slot button shell */
  .blackjack-seat-element.actions-visible .game-actions button {
    position: relative;
    background: transparent;
    border: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    cursor: pointer;
    transition: transform 0.15s ease;
  }
  .blackjack-seat-element.actions-visible .game-actions button:not(:disabled):active {
    transform: scale(0.96);
  }
  .blackjack-seat-element.actions-visible .game-actions button.button-main {
    width: auto;
    height: auto;
    border-radius: 0;
  }
  .blackjack-seat-element.actions-visible .game-actions button.button-side {
    width: auto;
    height: auto;
  }

  /* Hide legacy .webp chip on mobile */
  .blackjack-seat-element.actions-visible .game-actions .legacy-chip {
    display: none !important;
  }

  /* Slot label (PP / MAIN / 21+3) — below the chip */
  .blackjack-seat-element.actions-visible .game-actions .slot-label {
    display: block;
    order: 2;
    font-family: "JetBrains Mono", monospace;
    font-size: 8px;
    letter-spacing: 1px;
    color: rgba(255, 255, 255, 0.5);
  }

  /* Neon CSS chip — circle with dashed accent border + value */
  .blackjack-seat-element.actions-visible .game-actions .neon-chip {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    border-radius: 50%;
    color: #fff;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-weight: 700;
    letter-spacing: 0.3px;
    box-shadow:
      0 0 8px -1px color-mix(in srgb, var(--card-accent, #22e06a) 40%, transparent),
      inset 0 0 0 3px rgba(0, 0, 0, 0.25),
      inset 0 0 6px rgba(255, 255, 255, 0.06);
  }
  .blackjack-seat-element.actions-visible .game-actions .neon-chip {
    width: 22px;
    height: 22px;
    border: 2px dashed var(--card-accent, #22e06a);
    font-size: 9px;
  }
  .blackjack-seat-element.actions-visible .game-actions .neon-chip-main {
    width: 32px;
    height: 32px;
    font-size: 11px;
  }
  .blackjack-seat-element.seat-center.actions-visible .game-actions .neon-chip {
    width: 22px;
    height: 22px;
    font-size: 9px;
  }
  .blackjack-seat-element.seat-center.actions-visible .game-actions .neon-chip-main {
    width: 32px;
    height: 32px;
    font-size: 11px;
  }

  /* Chip tier colors (poker-style) */
  .blackjack-seat-element.actions-visible .game-actions .neon-chip.tier-1 { background: #cfcfcf; color: #222; }
  .blackjack-seat-element.actions-visible .game-actions .neon-chip.tier-2 { background: #d97a3a; }
  .blackjack-seat-element.actions-visible .game-actions .neon-chip.tier-3 { background: #c43a3a; }
  .blackjack-seat-element.actions-visible .game-actions .neon-chip.tier-4 { background: #2a5a9a; }
  .blackjack-seat-element.actions-visible .game-actions .neon-chip.tier-5 { background: #3a7a3a; }
  .blackjack-seat-element.actions-visible .game-actions .neon-chip.tier-6 { background: #1a1a1a; }

  /* Empty slot — dim placeholder */
  .blackjack-seat-element.actions-visible .game-actions button:not(:has(.neon-chip)) .slot-label,
  .blackjack-seat-element.actions-visible .game-actions button:not(:has(.neon-chip))::before {
    opacity: 0.5;
  }
  .blackjack-seat-element.actions-visible .game-actions button:not(:has(.neon-chip))::before {
    content: "";
    display: block;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    border: 2px dashed rgba(255, 255, 255, 0.18);
    box-shadow: inset 0 0 0 3px rgba(0, 0, 0, 0.25);
  }
  .blackjack-seat-element.actions-visible .game-actions button.button-main:not(:has(.neon-chip))::before {
    width: 32px;
    height: 32px;
  }

  .blackjack-seat-element.actions-visible .game-actions button .slot-label {
    text-align: center;
  }

  /* Slide-fade transition for chip swap (keep the original behavior) */
  .blackjack-seat-element.actions-visible .game-actions .slide-fade-enter-active {
    transition: all 0.4s ease;
  }
  .blackjack-seat-element.actions-visible .game-actions .slide-fade-enter,
  .blackjack-seat-element.actions-visible .game-actions .slide-fade-enter-from {
    transform: translateY(-10px);
    opacity: 0;
  }
}
</style>
