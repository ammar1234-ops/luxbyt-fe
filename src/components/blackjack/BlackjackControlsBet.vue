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

@container main (min-width: 769px) {
  /* =====================================================================
   * DESKTOP — horizontal neon bet panel anchored beneath seat 3.
   * Row 1: "PLACE YOUR BETS" + timer.
   * Row 2: 4 chip selectors (left)  ·  CLEAR / REDO / MAX (right).
   * ===================================================================== */
  .blackjack-controls-bet {
    position: relative;
    margin: 0;
    padding: 12px 18px 12px;
    border-radius: 14px;
    background: #000;
    border: 1.5px solid var(--card-accent, #22e06a);
    box-shadow:
      0 0 18px -2px color-mix(in srgb, var(--card-accent, #22e06a) 33%, transparent),
      inset 0 0 24px -8px color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent);
    text-shadow: none;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.7);
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    column-gap: 16px;
    row-gap: 8px;
    min-width: 540px;
  }
  .blackjack-controls-bet > .bet-container {
    flex-basis: 100%;
  }

  /* Corner glints */
  .blackjack-controls-bet::before,
  .blackjack-controls-bet::after {
    content: "";
    position: absolute;
    width: 12px;
    height: 12px;
    pointer-events: none;
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--card-accent, #22e06a) 67%, transparent));
  }
  .blackjack-controls-bet::before {
    top: -1px;
    left: -1px;
    border-top: 2px solid var(--card-accent, #22e06a);
    border-left: 2px solid var(--card-accent, #22e06a);
    border-top-left-radius: 14px;
  }
  .blackjack-controls-bet::after {
    bottom: -1px;
    right: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-right: 2px solid var(--card-accent, #22e06a);
    border-bottom-right-radius: 14px;
  }

  .blackjack-controls-bet .bet-timer {
    margin: 0;
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1.5px;
    color: rgba(255, 255, 255, 0.45);
    text-shadow: none;
    display: inline-flex;
    align-items: baseline;
  }
  .blackjack-controls-bet .bet-timer span {
    width: auto;
    min-width: 52px;
    margin-left: 6px;
    color: var(--card-accent, #22e06a);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    text-shadow: 0 0 10px color-mix(in srgb, var(--card-accent, #22e06a) 50%, transparent);
  }

  .blackjack-controls-bet .bet-container {
    width: 100%;
    max-width: 100%;
    height: auto;
    padding: 0;
    margin: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    border: none;
    backdrop-filter: none;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }

  .blackjack-controls-bet .container-amount {
    width: auto;
    height: auto;
    padding: 6px 10px;
    gap: 12px;
    background: rgba(0, 0, 0, 0.55);
    border: 1px solid color-mix(in srgb, var(--card-accent, #22e06a) 18%, transparent);
    border-radius: 10px;
    flex-shrink: 0;
    justify-content: flex-start;
  }
  .blackjack-controls-bet .container-amount button {
    width: 48px;
    height: 48px;
    margin: 0;
    font-size: 12px;
    opacity: 0.5;
    transition: opacity 0.2s ease, transform 0.2s ease, filter 0.2s ease;
  }
  .blackjack-controls-bet .container-amount button:hover {
    opacity: 0.85;
  }
  .blackjack-controls-bet .container-amount button.button-active {
    opacity: 1;
    transform: translateY(-2px);
    filter: drop-shadow(0 4px 10px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent));
  }

  .blackjack-controls-bet .container-buttons {
    width: auto;
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }
  .blackjack-controls-bet .container-buttons button {
    width: auto;
    height: 36px;
  }
  .blackjack-controls-bet .container-buttons button.button-clear .button-inner,
  .blackjack-controls-bet .container-buttons button.button-redo .button-inner,
  .blackjack-controls-bet .container-buttons button.button-max .button-inner {
    padding: 0 16px;
    height: 100%;
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    background: var(--card-accent, #22e06a);
    color: #0a0a0a;
    border: none;
    border-radius: 8px;
    box-shadow: 0 0 10px -2px color-mix(in srgb, var(--card-accent, #22e06a) 50%, transparent);
    text-shadow: none;
    text-transform: uppercase;
  }
}

@container main (max-width: 768px) {
  /* =====================================================================
   * NEON REDESIGN — Bet controls slide-down panel
   * Matches the seat NeonCard aesthetic: dark bg, neon-accent border,
   * corner glints, JetBrains Mono labels.
   * ===================================================================== */
  .blackjack-controls-bet {
    position: relative;
    bottom: auto;
    left: auto;
    right: auto;
    width: 100%;
    margin: 0;
    padding: 8px 14px 12px;
    border-radius: 0 0 18px 18px;
    background: linear-gradient(180deg, rgba(255, 255, 255, 0.012), rgba(255, 255, 255, 0) 60%), #0b0f0c;
    border: 1.5px solid var(--card-accent, #22e06a);
    border-top: none;
    backdrop-filter: blur(14px);
    box-shadow:
      0 18px 40px -10px rgba(0, 0, 0, 0.7),
      0 0 36px color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent);
    z-index: 1;
    text-shadow: none;
    font-family: "JetBrains Mono", ui-monospace, monospace;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1.2px;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.78);
    /* Title text node + .bet-timer share one row; bet-container wraps below */
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    column-gap: 10px;
    row-gap: 0;
  }
  .blackjack-controls-bet > .bet-container {
    flex-basis: 100%;
  }

  .blackjack-controls-bet::before,
  .blackjack-controls-bet::after {
    content: "";
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--card-accent, #22e06a) 67%, transparent));
  }
  .blackjack-controls-bet::before {
    bottom: -1px;
    left: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-left: 2px solid var(--card-accent, #22e06a);
    border-bottom-left-radius: 18px;
  }
  .blackjack-controls-bet::after {
    bottom: -1px;
    right: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-right: 2px solid var(--card-accent, #22e06a);
    border-bottom-right-radius: 18px;
  }

  .blackjack-controls-bet .bet-timer {
    margin-top: 0;
    font-family: "JetBrains Mono", monospace;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 1.2px;
    color: rgba(255, 255, 255, 0.45);
    text-shadow: none;
    display: inline-flex;
    align-items: baseline;
  }

  .blackjack-controls-bet .bet-timer span {
    width: auto;
    min-width: 40px;
    margin-left: 4px;
    justify-content: flex-start;
    color: var(--card-accent, #22e06a);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    text-shadow: 0 0 12px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent);
  }

  .blackjack-controls-bet .bet-container {
    width: 100%;
    max-width: 100%;
    height: auto;
    padding: 0;
    margin-top: 4px;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
    border: none;
    backdrop-filter: none;
    gap: 6px;
  }

  .blackjack-controls-bet .container-amount {
    height: auto;
    padding: 10px 8px;
    gap: 14px;
    justify-content: space-evenly;
    background: rgba(0, 0, 0, 0.55);
    border: 1px solid color-mix(in srgb, var(--card-accent, #22e06a) 13%, transparent);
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
    filter: drop-shadow(0 4px 10px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent));
  }

  .blackjack-controls-bet .container-buttons {
    gap: 6px;
  }

  .blackjack-controls-bet .container-buttons button {
    width: calc(33.33% - 4px);
    height: 36px;
  }

  .blackjack-controls-bet .container-buttons button.button-clear .button-inner,
  .blackjack-controls-bet .container-buttons button.button-redo .button-inner,
  .blackjack-controls-bet .container-buttons button.button-max .button-inner {
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    box-shadow: 0 0 12px -2px color-mix(in srgb, var(--card-accent, #22e06a) 47%, transparent);
    background: var(--card-accent, #22e06a);
    color: #0a0a0a;
    border-radius: 8px;
  }
}
</style>
