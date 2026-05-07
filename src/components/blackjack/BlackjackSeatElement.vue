<template>
  <div class="blackjack-seat-element">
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
    <div class="element-win"></div>
  </div>
</template>

<script>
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
  computed: {
    blackjackIsActive() {
      return this.table.playersPos === this.seat;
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
  background: #ffbc00;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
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

.blackjack-seat-element .element-user button.button-join::after {
  content: "";
  position: absolute;
  top: 4px;
  right: 4px;
  bottom: 4px;
  left: 4px;
  background: #1a1a1a;
  z-index: 1;
  border-radius: 50%;
}

.blackjack-seat-element .user-info {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  border-radius: 50%;
  /* background-color: #0d1019; */
  border: 4px solid transparent;
  background: #ffbc00;
  z-index: 0;
}

.blackjack-seat-element .user-info::after {
  padding: 4px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  border-radius: 50%;
  /* background-color: #0d1019; */

  z-index: 1;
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
  background-image: url("~@/assets/img/blackjack/blackjack-bet.png");
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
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

@container main (max-width: 670px) {
  .blackjack-seat-element {
    width: 11.7%;
    height: 14.3%;
    position: absolute;
    scale: 1.2;

  }

  .blackjack-seat-element:nth-child(1) {
    top: 48%;
    left: -12%;

    transform: translate(-40%, 0);
  }

  .blackjack-seat-element:nth-child(2) {
    top: 92%;
    left: 5%;
  }

  .blackjack-seat-element:nth-child(3) {
    top: 100%;
    left: 50%;
    transform: translate(-50%, 50%);
  }

  .blackjack-seat-element:nth-child(4) {
    top: 92%;
    right: 5%;
  }

  .blackjack-seat-element:nth-child(5) {
    top: 48%;
    right: -12%;
    transform: translate(40%, 0);
  }

  .blackjack-seat-element .user-info span {
    font-size: 28px;
    bottom: -47px;
  }

  .blackjack-seat-element .element-game {
    scale: 1.2;
  }

  .blackjack-seat-element:nth-child(1) .element-game {
    top: 80%;
    left: 90%;
    transform: rotate(80deg);
  }

  .blackjack-seat-element:nth-child(2) .element-game {
    top: 50%;
    right: 0%;
    transform: rotate(35deg);
  }

  .blackjack-seat-element:nth-child(3) .element-game {
    top: 15%;
    left: 30%;
  }

  .blackjack-seat-element:nth-child(4) .element-game {
    top: 50%;
    left: 0%;
    transform: rotate(-35deg);
  }

  .blackjack-seat-element:nth-child(5) .element-game {
    top: 80%;
    right: -30%;
    transform: rotate(-80deg);
  }

  .blackjack-seat-element:nth-child(1) .game-actions {
    top: 8%;
    left: 85%;
    transform: rotate(90deg);
  }

  .blackjack-seat-element:nth-child(2) .game-actions {
    top: -70%;
    left: 55%;
    transform: rotate(35deg);
  }

  .blackjack-seat-element:nth-child(3) .game-actions {
    top: -95%;
    left: 5%;
  }

  .blackjack-seat-element:nth-child(4) .game-actions {
    top: -70%;
    right: 55%;
    transform: rotate(-35deg);
  }

  .blackjack-seat-element:nth-child(5) .game-actions {
    top: 8%;
    right: 85%;
    transform: rotate(-90deg);
  }

  .blackjack-seat-element .game-actions button.button-main .chip-amount,
  .blackjack-seat-element .game-actions button.button-side .chip-amount {
    font-size: 18px;
  }
}
</style>
