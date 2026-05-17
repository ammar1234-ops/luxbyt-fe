<template>
  <div class="blackjack-controls-bet">
    PLACE YOUR BETS
    <div class="bet-timer">
      STARTING IN <span>{{ parseFloat(blackjackTimer).toFixed(2) }}s</span>
    </div>
    <div class="bet-container">
      <div class="container-amount">
        <button v-on:click="$parent.blackjackSetChip(0)" class="button-red"
          v-bind:class="{ 'button-active': blackjackChip === 0 }">
          {{ table.game.type === "standard" ? "0.25" : "2.5" }}
        </button>
        <button v-on:click="$parent.blackjackSetChip(1)" class="button-purple"
          v-bind:class="{ 'button-active': blackjackChip === 1 }">
          {{ table.game.type === "standard" ? "0.5" : "10" }}
        </button>
        <button v-on:click="$parent.blackjackSetChip(2)" class="button-blue"
          v-bind:class="{ 'button-active': blackjackChip === 2 }">
          {{ table.game.type === "standard" ? "1" : "25" }}
        </button>
        <button v-on:click="$parent.blackjackSetChip(3)" class="button-orange"
          v-bind:class="{ 'button-active': blackjackChip === 3 }">
          {{ table.game.type === "standard" ? "2.5" : "50" }}
        </button>
      </div>
      <div class="container-buttons">
        <button v-on:click="blackjackClearButton()" class="button-clear" v-bind:disabled="socketSendLoading !== null">
          <div class="button-inner">CLEAR</div>
        </button>
        <button v-on:click="blackjackRedoButton()" class="button-redo" v-bind:disabled="socketSendLoading !== null">
          <div class="button-inner">REDO BET</div>
        </button>
        <button v-on:click="blackjackMaxButton()" class="button-max" v-bind:disabled="socketSendLoading !== null">
          <div class="button-inner">MAX BET</div>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "BlackjackControlsBet",
  props: ["table", "blackjackChip"],
  data() {
    return {
      blackjackTimerRepeater: null,
      blackjackTimer: 10,
    };
  },
  methods: {
    ...mapActions(["blackjackSendClearSocket", "blackjackSendBetSocket"]),
    blackjackStartTimer() {
      const timeEnding =
        new Date(this.table.game.updatedAt).getTime() + 1000 * 10;
      this.blackjackTimer =
        (timeEnding - (new Date().getTime() + this.generalTimeDiff)) / 1000;

      if (this.blackjackTimer <= 0) {
        this.blackjackTimer = 0;
      } else {
        this.blackjackTimerRepeater = requestAnimationFrame(
          this.blackjackStartTimer
        );
      }
    },
    blackjackClearButton() {
      const data = { table: this.table.table };
      this.blackjackSendClearSocket(data);
    },
    blackjackRedoButton() {
      const data = { table: this.table.table, bets: this.blackjackRecent };
      this.blackjackSendBetSocket(data);
    },
    blackjackMaxButton() {
      let bets = [];

      for (const player of this.table.players.filter(
        (element) => element.user._id === this.authUser.user._id
      )) {
        const amountCurrent =
          player.bet !== null
            ? player.bet.amount.main +
            player.bet.amount.sideLeft +
            player.bet.amount.sideRight
            : 0;
        const amountBet = Math.floor(
          (this.table.game.type === "standard" ? 300 : 1000) * 1000 -
          amountCurrent
        );
        if (amountBet >= 10) {
          bets.push({
            seat: player.seat,
            amount: { main: amountBet, sideLeft: 0, sideRight: 0 },
          });
        }
      }

      const data = { table: this.table.table, bets: bets };
      this.blackjackSendBetSocket(data);
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "generalTimeDiff",
      "authUser",
      "blackjackRecent",
    ]),
  },
  watch: {
    table: {
      handler(data, oldData) {
        if (
          this.table.game.state === "countdown" ||
          (this.table.game.state === "running" && this.table.playerPos !== null)
        ) {
          this.blackjackStartTimer();
        }
      },
      deep: true,
    },
  },
  beforeUnmount() {
    cancelAnimationFrame(this.blackjackTimerRepeater);
  },
  created() {
    if (
      this.table.game.state === "countdown" ||
      (this.table.game.state === "running" && this.table.playerPos !== null)
    ) {
      this.blackjackStartTimer();
    }
  },
};
</script>

<style scoped>
.blackjack-controls-bet {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 160px;
  /* font-family: 'Rubik'; */
  text-align: center;
  font-size: 34px;

  color: #fff;
  text-shadow: 0px 2px 2px #000000AB;
  z-index: 1;
}


.blackjack-controls-bet .bet-timer {
  display: flex;
  margin-top: 5px;
  font-size: 24px;
  font-weight: 600;
  color: #fff;
  text-shadow: 0px 2px 2px #000000AB;
}

.blackjack-controls-bet .bet-timer span {
  width: 72px;
  display: flex;
  margin-left: 5px;
  color: #fa0505;
  text-shadow: 0px 0px 10px #FFFFFF9F;
}

.blackjack-controls-bet .bet-container {
  width: 400px;
  height: 160px;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 10px;
  border-radius: 10px;
  background: #0d0d0d;
  backdrop-filter: blur(3px);
  box-shadow: 0 0 30px 3px black;
  padding: 10px;
  gap: 7px;
}

.blackjack-controls-bet .container-amount {
  width: 100%;
  height: 96px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 10px;
  background: #060606;
}

.blackjack-controls-bet .container-amount button {
  width: 63px;
  height: 63px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 25px;
  border-radius: 50%;
  font-size: 15px;

  color: #ffffff;
  filter: drop-shadow(0px 4px 15px #000000BF);
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  transition: opacity 0.3s ease;
  opacity: 0.4;
}

.blackjack-controls-bet .container-amount button:last-of-type {
  margin-right: 0;
}

.blackjack-controls-bet .container-amount button.button-active {
  opacity: 1;
}

.blackjack-controls-bet .container-amount button.button-red {
  background-image: url("~@/assets/img/blackjack/chip-red.webp");
}

.blackjack-controls-bet .container-amount button.button-purple {
  background-image: url("~@/assets/img/blackjack/chip-purple.webp");
}

.blackjack-controls-bet .container-amount button.button-blue {
  background-image: url("~@/assets/img/blackjack/chip-blue.webp");
}

.blackjack-controls-bet .container-amount button.button-orange {
  background-image: url("~@/assets/img/blackjack/chip-orange.webp");
}

.blackjack-controls-bet .container-buttons {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.blackjack-controls-bet .container-buttons button {
  width: 32%;
  height: 41px;
}

.blackjack-controls-bet .container-buttons button .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;

}

.blackjack-controls-bet .container-buttons button.button-clear .button-inner,
.blackjack-controls-bet .container-buttons button.button-redo .button-inner {
  border-radius: 10px;
  background: #ffbc00;
  box-shadow: 0 0 20px 3px #0000009F;
  transition: color 0.3s ease;
  color: #ffffff;
  font-family: Poppins;
  font-size: 15px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.45px;
}

.blackjack-controls-bet .container-buttons button.button-max .button-inner {
  border-radius: 10px;
  background: #ffbc00;
  box-shadow: 0 0 20px 3px #0000009F;
  color: #fff;
  font-family: Poppins;
  font-size: 15px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.45px;
}

.blackjack-controls-bet .container-buttons button:hover.button-clear .button-inner,
.blackjack-controls-bet .container-buttons button:hover.button-redo .button-inner {
  color: #ffffff;
}

@container main (max-width: 768px) {
  .blackjack-controls-bet {
    position: relative;
    bottom: auto;
    left: auto;
    right: auto;
    width: 100%;
    margin: 0;
    padding: 12px 16px 14px;
    border-radius: 0 0 18px 18px;
    background: rgba(6, 6, 6, 0.94);
    backdrop-filter: blur(14px);
    box-shadow:
      0 18px 40px -10px rgba(0, 0, 0, 0.7),
      0 0 36px var(--card-accent-soft);
    z-index: 1;
    text-shadow: none;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--text-dim);
    gap: 6px;
  }

  .blackjack-controls-bet .bet-timer {
    margin-top: 0;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.8px;
    color: var(--text-dim);
    text-shadow: none;
  }

  .blackjack-controls-bet .bet-timer span {
    width: auto;
    min-width: 48px;
    margin-left: 6px;
    justify-content: flex-start;
    color: var(--primary);
    font-variant-numeric: tabular-nums;
    text-shadow: 0 0 8px var(--card-accent-glow);
  }

  .blackjack-controls-bet .bet-container {
    width: 100%;
    max-width: 100%;
    height: auto;
    padding: 0;
    margin-top: 6px;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    border: none;
    backdrop-filter: none;
    gap: 6px;
  }

  .blackjack-controls-bet .container-amount {
    height: auto;
    padding: 6px 4px;
    gap: 6px;
    background: rgba(0, 0, 0, 0.35);
    border-radius: 10px;
  }

  .blackjack-controls-bet .container-amount button {
    width: 44px;
    height: 44px;
    margin-right: 0;
    font-size: 11px;
    flex-shrink: 1;
    min-width: 0;
    opacity: 0.45;
    transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease;
  }

  .blackjack-controls-bet .container-amount button:hover {
    opacity: 0.8;
  }

  .blackjack-controls-bet .container-amount button.button-active {
    opacity: 1;
    transform: translateY(-2px);
    filter: drop-shadow(0 4px 10px var(--card-accent-glow));
  }

  .blackjack-controls-bet .container-buttons {
    gap: 6px;
  }

  .blackjack-controls-bet .container-buttons button {
    width: calc(33.33% - 4px);
    height: 34px;
  }

  .blackjack-controls-bet .container-buttons button.button-clear .button-inner,
  .blackjack-controls-bet .container-buttons button.button-redo .button-inner,
  .blackjack-controls-bet .container-buttons button.button-max .button-inner {
    font-size: 11px;
    letter-spacing: 0.6px;
    box-shadow: none;
    color: #0a0a0a;
    border-radius: 8px;
  }
}
</style>
