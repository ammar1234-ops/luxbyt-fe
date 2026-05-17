<template>
  <div class="blackjack-seat-element" v-bind:class="[`pos-${blackjackGridPosition}`, `state-${blackjackSeatState}`, ...blackjackSeatVariantClasses, { 'is-active': blackjackIsActive, 'is-own-seat': blackjackIsOwnSeat, 'actions-visible': blackjackActionsVisible }]">
    <div class="element-user">
      <button v-if="player === undefined" v-on:click="$parent.blackjackJoinButton(seat)" class="button-join">
        Join {{ seat + 1 }}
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
          <div class="split-left">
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
          <div class="split-right">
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
      <button v-if="this.table.game.type === 'standard'" v-on:click="$parent.blackjackBetButton(seat, 'sideLeft')"
        class="button-side">
          <transition name="slide-fade" mode="in-out">
            <div v-if="blackjackGetAmount.sideLeft >= 2.5 * 1000" class="button-chip" key="orange-chip">
              <img src="@/assets/img/blackjack/chip-orange.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideLeft >= 1 * 1000" class="button-chip" key="blue-chip">
              <img src="@/assets/img/blackjack/chip-blue.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideLeft >= 0.5 * 1000" class="button-chip" key="purple-chip">
              <img src="@/assets/img/blackjack/chip-purple.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideLeft >= 0.25 * 1000" class="button-chip" key="red-chip">
              <img src="@/assets/img/blackjack/chip-red.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
          </transition>
        </button>
        <button v-else v-on:click="$parent.blackjackBetButton(seat, 'sideLeft')" class="button-side">
          <transition name="slide-fade" mode="in-out">
            <div v-if="blackjackGetAmount.sideLeft >= 50 * 1000" class="button-chip" key="orange-chip">
              <img src="@/assets/img/blackjack/chip-orange.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideLeft >= 25 * 1000" class="button-chip" key="blue-chip">
              <img src="@/assets/img/blackjack/chip-blue.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideLeft >= 10 * 1000" class="button-chip" key="purple-chip">
              <img src="@/assets/img/blackjack/chip-purple.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideLeft >= 2.5 * 1000" class="button-chip" key="red-chip">
              <img src="@/assets/img/blackjack/chip-red.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideLeft / 1000) }}
              </div>
            </div>
          </transition>
        </button>
        <button v-if="this.table.game.type === 'standard'" v-on:click="$parent.blackjackBetButton(seat, 'main')"
          class="button-main">
          <transition name="slide-fade" mode="in-out">
            <div v-if="blackjackGetAmount.main >= 2.5 * 1000" class="button-chip" key="orange-chip">
              <img src="@/assets/img/blackjack/chip-orange.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.main >= 1 * 1000" class="button-chip" key="blue-chip">
              <img src="@/assets/img/blackjack/chip-blue.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.main >= 0.5 * 1000" class="button-chip" key="purple-chip">
              <img src="@/assets/img/blackjack/chip-purple.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.main >= 0.25 * 1000" class="button-chip" key="red-chip">
              <img src="@/assets/img/blackjack/chip-red.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
          </transition>
        </button>
        <button v-else v-on:click="$parent.blackjackBetButton(seat, 'main')" class="button-main">
          <transition name="slide-fade" mode="in-out">
            <div v-if="blackjackGetAmount.main >= 50 * 1000" class="button-chip" key="orange-chip">
              <img src="@/assets/img/blackjack/chip-orange.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.main >= 25 * 1000" class="button-chip" key="blue-chip">
              <img src="@/assets/img/blackjack/chip-blue.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.main >= 10 * 1000" class="button-chip" key="purple-chip">
              <img src="@/assets/img/blackjack/chip-purple.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.main >= 2.5 * 1000" class="button-chip" key="red-chip">
              <img src="@/assets/img/blackjack/chip-red.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.main / 1000) }}
              </div>
            </div>
          </transition>
        </button>
        <button v-if="this.table.game.type === 'standard'" v-on:click="$parent.blackjackBetButton(seat, 'sideRight')"
          class="button-side">
          <transition name="slide-fade" mode="in-out">
            <div v-if="blackjackGetAmount.sideRight >= 2.5 * 1000" class="button-chip" key="orange-chip">
              <img src="@/assets/img/blackjack/chip-orange.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideRight >= 1 * 1000" class="button-chip" key="blue-chip">
              <img src="@/assets/img/blackjack/chip-blue.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideRight >= 0.5 * 1000" class="button-chip" key="purple-chip">
              <img src="@/assets/img/blackjack/chip-purple.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideRight >= 0.25 * 1000" class="button-chip" key="red-chip">
              <img src="@/assets/img/blackjack/chip-red.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
            </div>
          </transition>
        </button>
        <button v-else v-on:click="$parent.blackjackBetButton(seat, 'sideRight')" class="button-side">
          <transition name="slide-fade" mode="in-out">
            <div v-if="blackjackGetAmount.sideRight >= 50 * 1000" class="button-chip" key="orange-chip">
              <img src="@/assets/img/blackjack/chip-orange.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideRight >= 25 * 1000" class="button-chip" key="blue-chip">
              <img src="@/assets/img/blackjack/chip-blue.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideRight >= 10 * 1000" class="button-chip" key="purple-chip">
              <img src="@/assets/img/blackjack/chip-purple.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
            </div>
            <div v-else-if="blackjackGetAmount.sideRight >= 2.5 * 1000" class="button-chip" key="red-chip">
              <img src="@/assets/img/blackjack/chip-red.webp" />
              <div class="chip-amount">
                {{ blackjackFormatAmount(blackjackGetAmount.sideRight / 1000) }}
              </div>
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
    blackjackOwnSeatIndex() {
      if (this.authUser === null || this.authUser.user === null) {
        return null;
      }
      const own = this.table.players.find(
        (p) => p.user._id === this.authUser.user._id
      );
      return own !== undefined ? own.seat : null;
    },
    blackjackGridPosition() {
      const ownSeat = this.blackjackOwnSeatIndex;
      if (ownSeat === null) {
        return `s${this.seat + 1}`;
      }
      const rotated = (this.seat - ownSeat + 2 + 5) % 5;
      return `s${rotated + 1}`;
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
  /* ============================================================
   * Mobile seat â€” token-driven layout
   *
   * Two variants:
   *   .seat-side    â€” narrow tile (4 of these), avatar top-left,
   *                   actions top-right, cards bottom
   *   .seat-center  â€” large prominent tile (1 of these = your seat),
   *                   avatar+name horizontal, cards centered,
   *                   bet under avatar in playing state
   *
   * Layout is driven by:
   *   - CSS custom properties (--avatar-size, --slot-w, etc) per variant
   *   - State classes (.state-empty / -joined / -playing)
   *   - .actions-visible toggles the bet slot row
   *   - .is-active glows the seat amber (their turn)
   *   - .is-own-seat removes pointer-events:none on the slot buttons
   *
   * .pos-sN classes drive grid placement only (in BlackjackGame's grid)
   * ============================================================ */

  /* Reset desktop absolute positioning */
  .blackjack-seat-element {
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

  /* Grid placement in BlackjackGame's grid (dynamic pivot puts your seat at s3) */
  .blackjack-seat-element.pos-s1 { grid-area: s1; }
  .blackjack-seat-element.pos-s2 { grid-area: s2; }
  .blackjack-seat-element.pos-s3 { grid-area: s3; }
  .blackjack-seat-element.pos-s4 { grid-area: s4; }
  .blackjack-seat-element.pos-s5 { grid-area: s5; }

  /* ============================================================
   * Design tokens â€” sizes per variant
   * ============================================================ */
  .blackjack-seat-element.seat-side {
    --avatar-size: 30px;
    --avatar-gap: 2px;
    --name-size: 8px;
    --name-width: 56px;
    --name-color: var(--text-dim);
    --slot-w: 18px;
    --slot-h: 24px;
    --slot-chip: 14px;
    --slot-amount: 5px;
    --slot-gap: 2px;
    --card-min: 60px;
    --seat-padding: 6px 6px 8px;
    --seat-radius: 12px;
    --seat-bg: rgba(13, 13, 13, 0.55);
    --seat-border: var(--hairline);
  }

  .blackjack-seat-element.seat-center {
    --avatar-size: 44px;
    --avatar-gap: 10px;
    --name-size: 11px;
    --name-width: 120px;
    --name-color: var(--text-main);
    --slot-w: 100%;
    --slot-h: 56px;
    --slot-chip: 28px;
    --slot-amount: 9px;
    --slot-gap: 4px;
    --card-min: 110px;
    --seat-padding: 14px 16px;
    --seat-radius: 16px;
    --seat-bg: var(--bg-dark);
    --seat-border: var(--card-accent);
  }

  /* ============================================================
   * Active state (any variant, any seat) â€” amber glow
   * ============================================================ */
  .blackjack-seat-element.is-active {
    border-color: var(--primary) !important;
    box-shadow:
      0 0 0 1px var(--primary),
      0 0 18px rgba(255, 188, 0, 0.32);
  }

  /* ============================================================
   * SIDE SEAT â€” narrow tile (the 4 side positions)
   * ============================================================ */
  .blackjack-seat-element.seat-side {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-rows: auto 1fr;
    grid-template-areas:
      "user bet"
      "cards cards";
    gap: 4px;
    padding: var(--seat-padding);
    height: 100%;
    border-radius: var(--seat-radius);
    background: var(--seat-bg);
    border: 1px solid var(--seat-border);
    backdrop-filter: blur(4px);
    scroll-margin-bottom: 24px;
    scroll-margin-top: 80px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
    overflow: hidden;
  }

  /* Empty side seat â€” center the Join button */
  .blackjack-seat-element.seat-side.state-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    grid-template-columns: none;
    grid-template-rows: none;
    grid-template-areas: none;
  }

  .blackjack-seat-element.seat-side.state-empty .element-user button.button-join {
    width: 48px;
    height: 48px;
    font-size: 10px;
    line-height: 1;
  }

  /* Avatar + name â€” top-left, vertical stack */
  .blackjack-seat-element.seat-side .element-user {
    grid-area: user;
    width: auto;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    align-self: start;
    justify-self: start;
  }

  .blackjack-seat-element.seat-side .user-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: var(--name-width);
    height: auto;
    background: transparent;
    border: none;
    border-radius: 0;
  }

  .blackjack-seat-element.seat-side .user-info .user-avatar {
    width: var(--avatar-size);
    height: var(--avatar-size);
    flex-shrink: 0;
  }

  .blackjack-seat-element.seat-side .user-info .user-avatar .avatar-image {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  .blackjack-seat-element.seat-side .user-info span {
    position: relative;
    bottom: auto;
    left: auto;
    transform: none;
    width: var(--name-width);
    margin: var(--avatar-gap) 0 0;
    font-size: var(--name-size);
    line-height: 1.1;
    text-align: center;
    color: var(--name-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: block;
    line-clamp: 1;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
  }

  /* Cards â€” bottom row, full width, rotated toward dealer */
  .blackjack-seat-element.seat-side .element-game {
    grid-area: cards;
    position: relative;
    width: 100%;
    min-height: var(--card-min);
    align-self: end;
  }

  .blackjack-seat-element.seat-side .game-stack {
    position: absolute;
    top: 50%;
    left: 50%;
    bottom: auto;
    transform-origin: center;
  }

  /* Rotation direction (cards face the dealer at the top of screen) */
  .blackjack-seat-element.seat-side-left .game-stack {
    transform: translate(-50%, -50%) rotate(90deg);
  }
  .blackjack-seat-element.seat-side-right .game-stack {
    transform: translate(-50%, -50%) rotate(-90deg);
  }

  /* Value badge counter-rotated back to upright */
  .blackjack-seat-element.seat-side-left .game-stack .blackjack-value {
    transform: rotate(-90deg) translate(50%, 50%) !important;
    transform-origin: top right !important;
  }
  .blackjack-seat-element.seat-side-right .game-stack .blackjack-value {
    transform: rotate(90deg) translate(-50%, 50%) !important;
    transform-origin: top left !important;
  }

  /* ============================================================
   * CENTER SEAT â€” large prominent tile (your seat)
   * ============================================================ */
  .blackjack-seat-element.seat-center {
    display: grid;
    border-radius: var(--seat-radius);
    background:
      radial-gradient(ellipse 80% 100% at 0% 50%, var(--card-accent-soft), transparent 60%),
      var(--seat-bg);
    border: 1px solid var(--seat-border);
    box-shadow:
      0 0 0 1px rgba(255, 188, 0, 0.08),
      0 0 32px var(--card-accent-glow),
      inset 0 0 24px rgba(0, 0, 0, 0.5);
    scroll-margin-bottom: 24px;
    scroll-margin-top: 80px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
    overflow: hidden;
    min-height: 168px;
    padding: var(--seat-padding);
  }

  /* Empty center â€” big centered Join */
  .blackjack-seat-element.seat-center.state-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    grid-template-columns: none;
    grid-template-rows: none;
    grid-template-areas: none;
    min-height: 132px;
  }

  .blackjack-seat-element.seat-center.state-empty .element-user,
  .blackjack-seat-element.seat-center.state-empty .user-info {
    width: auto;
    height: auto;
  }

  .blackjack-seat-element.seat-center.state-empty .element-user button.button-join {
    width: 88px;
    height: 88px;
    font-size: 14px;
    letter-spacing: 0;
  }

  /* Joined â€” avatar+name | bet horizontal */
  .blackjack-seat-element.seat-center.state-joined {
    grid-template-columns: 1fr auto;
    grid-template-rows: auto;
    grid-template-areas: "user bet";
    align-items: center;
    gap: 16px;
    min-height: 0;
    padding: 12px 16px;
  }

  /* Playing â€” avatar+name (L) | cards (R) | bet under avatar */
  .blackjack-seat-element.seat-center.state-playing {
    grid-template-columns: 124px 1fr;
    grid-template-rows: auto auto;
    grid-template-areas:
      "user  cards"
      "bet   cards";
    align-items: start;
    gap: 12px;
  }

  /* Cards hidden until state-playing */
  .blackjack-seat-element.seat-center.state-empty .element-game,
  .blackjack-seat-element.seat-center.state-joined .element-game {
    display: none;
  }

  /* Avatar + name â€” horizontal (avatar left, name right, truncated) */
  .blackjack-seat-element.seat-center .element-user {
    grid-area: user;
    width: auto;
    height: auto;
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-self: start;
    align-self: center;
  }

  .blackjack-seat-element.seat-center .user-info {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: var(--avatar-gap);
    width: auto;
    height: auto;
    background: transparent;
    border: none;
    border-radius: 0;
  }

  .blackjack-seat-element.seat-center .user-info .user-avatar {
    width: var(--avatar-size);
    height: var(--avatar-size);
    flex-shrink: 0;
  }

  .blackjack-seat-element.seat-center .user-info .user-avatar .avatar-image {
    width: 100%;
    height: 100%;
    border-radius: 50%;
  }

  .blackjack-seat-element.seat-center .user-info span {
    position: static;
    bottom: auto;
    left: auto;
    transform: none;
    width: auto;
    max-width: var(--name-width);
    margin: 0;
    text-align: left;
    font-size: var(--name-size);
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.1px;
    color: var(--name-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    display: block;
    line-clamp: unset;
    -webkit-line-clamp: unset;
    -webkit-box-orient: unset;
  }

  /* Cards â€” center the rotated stack at bottom */
  .blackjack-seat-element.seat-center .element-game {
    grid-area: cards;
    align-self: center;
    height: var(--card-min);
    position: relative;
    min-width: 0;
    overflow: visible;
  }

  .blackjack-seat-element.seat-center .game-stack {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
  }

  .blackjack-seat-element.seat-center .stack-split {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 180px;
    height: 100%;
  }

  .blackjack-seat-element.seat-center .split-left { left: 0; bottom: 0; }
  .blackjack-seat-element.seat-center .split-right { right: auto; left: 95px; bottom: 0; }

  /* Value badge â€” top-right of cards, slight overhang for emphasis */
  .blackjack-seat-element.seat-center .element-game .blackjack-value {
    position: absolute !important;
    top: -2px !important;
    right: -2px !important;
    left: auto !important;
    bottom: auto !important;
    transform: none !important;
    z-index: 5;
  }

  /* ============================================================
   * ACTION SLOTS â€” shared shell, position varies by variant
   * ============================================================ */

  /* Hidden until betting opens (countdown / running / completed) */
  .blackjack-seat-element .game-actions {
    display: none;
  }

  /* Base shell when visible (overridden by variant for positioning) */
  .blackjack-seat-element.actions-visible .game-actions {
    grid-area: bet;
    display: grid;
    grid-template-columns: repeat(3, var(--slot-w));
    gap: var(--slot-gap);
    padding: 0;
    background: transparent;
    border: none;
    width: auto;
    margin: 0;
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    bottom: auto;
    transform: none;
  }

  /* Side: corner-pin top-right */
  .blackjack-seat-element.seat-side.actions-visible .game-actions {
    align-self: start;
    justify-self: end;
  }

  /* Center: fixed 124px width, fills its column equally */
  .blackjack-seat-element.seat-center.actions-visible .game-actions {
    grid-template-columns: repeat(3, 1fr);
    width: 124px;
    justify-self: center;
  }

  .blackjack-seat-element.seat-center.state-joined.actions-visible .game-actions {
    align-self: center;
  }

  .blackjack-seat-element.seat-center.state-playing.actions-visible .game-actions {
    align-self: start;
  }

  /* Non-own seats: read-only chip display, no clicks */
  .blackjack-seat-element:not(.is-own-seat) .game-actions {
    pointer-events: none;
  }

  /* Each slot â€” empty state (dashed), label at top */
  .blackjack-seat-element.actions-visible .game-actions button.button-side,
  .blackjack-seat-element.actions-visible .game-actions button.button-main {
    width: var(--slot-w);
    height: var(--slot-h);
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border-radius: 4px;
    background: rgba(13, 13, 13, 0.55);
    border: 1px dashed rgba(255, 255, 255, 0.1);
    transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
  }

  /* Center variant slots are taller â€” column layout with label on top */
  .blackjack-seat-element.seat-center.actions-visible .game-actions button.button-side,
  .blackjack-seat-element.seat-center.actions-visible .game-actions button.button-main {
    flex-direction: column;
    justify-content: flex-end;
    padding: 4px 2px 6px;
    border-radius: 8px;
  }

  /* MAIN slot accent border (subtle amber tint to distinguish from side bets) */
  .blackjack-seat-element.actions-visible .game-actions button.button-main {
    border-color: rgba(255, 188, 0, 0.2);
  }

  /* Hover (interactive seats only) */
  .blackjack-seat-element.is-own-seat.actions-visible .game-actions button:hover {
    border-color: var(--primary);
    background: rgba(255, 188, 0, 0.05);
  }

  /* Filled slot â€” solid amber + glow */
  .blackjack-seat-element.actions-visible .game-actions button:has(.button-chip) {
    border-style: solid;
    border-color: var(--primary);
    background: var(--bg-active);
    box-shadow: 0 0 6px rgba(255, 188, 0, 0.22);
  }

  .blackjack-seat-element.seat-center.actions-visible .game-actions button:has(.button-chip) {
    box-shadow: 0 0 14px rgba(255, 188, 0, 0.22);
  }

  /* Chip image inside slot */
  .blackjack-seat-element.actions-visible .game-actions button .button-chip {
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    width: var(--slot-chip);
    height: var(--slot-chip);
    flex-shrink: 0;
  }

  .blackjack-seat-element.actions-visible .game-actions button .chip-amount {
    font-size: var(--slot-amount);
  }

  /* Center variant â€” labels (21+3 / MAIN / PAIR) on top of slot */
  .blackjack-seat-element.seat-center.actions-visible .game-actions button::before {
    position: absolute;
    top: 5px;
    left: 0;
    right: 0;
    text-align: center;
    font-family: "Inter", "Poppins", sans-serif;
    font-size: 7px;
    font-weight: 700;
    letter-spacing: 0.6px;
    color: var(--text-dim);
    text-transform: uppercase;
    pointer-events: none;
  }

  .blackjack-seat-element.seat-center.actions-visible .game-actions button.button-side:first-of-type::before {
    content: "21+3";
  }
  .blackjack-seat-element.seat-center.actions-visible .game-actions button.button-main::before {
    content: "MAIN";
    color: var(--primary);
  }
  .blackjack-seat-element.seat-center.actions-visible .game-actions button.button-side:last-of-type::before {
    content: "PAIR";
  }
}
</style>
