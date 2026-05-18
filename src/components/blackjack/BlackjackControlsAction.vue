<template>
  <div class="blackjack-controls-action">
    MAKE A DECISION
    <div class="action-timer">
      TIME REMAINING <span>{{ parseFloat(blackjackTimer).toFixed(2) }}s</span>
    </div>
    <div class="action-container">
      <div v-if="table.playersPos === 'all'" class="container-insurance">
        <button v-on:click="$parent.blackjackInsuranceButton(true)" v-click-sound>
          <div class="button-inner">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="22" viewBox="0 0 18 22" fill="none">
              <path
                d="M9.00689 0.719257L9.00221 0.710938L0.264648 5.75598L0.284408 5.7903V11.7425H0.288048C0.362408 16.7113 4.15139 20.7788 9.00299 21.2892C13.8546 20.779 17.6438 16.7116 17.7179 11.7425V5.7877L17.7351 5.75806L9.00689 0.719257ZM9.00299 18.6845V11.4359H2.87297V7.26918L9.00299 3.73032V11.4359H15.1294V11.7425H15.1338C15.0615 15.2767 12.4196 18.19 9.00299 18.6845Z"
                fill="#00C74D" />
            </svg>
            INSURANCE
          </div>
        </button>
        <button v-on:click="$parent.blackjackInsuranceButton(false)" v-click-sound>
          <div class="button-inner">
            <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path
                d="M13.0069 2.71926L13.0022 2.71094L4.26465 7.75598L4.28441 7.7903V13.7425H4.28805C4.36241 18.7113 8.15139 22.7788 13.003 23.2892C17.8546 22.779 21.6438 18.7116 21.7179 13.7425V7.7877L21.7351 7.75806L13.0069 2.71926ZM13.003 20.6845V13.4359H6.87297V9.26918L13.003 5.73032V13.4359H19.1294V13.7425H19.1338C19.0615 17.2767 16.4196 20.19 13.003 20.6845Z"
                fill="#FD3B31" />
            </svg>
            NO INSURANCE
          </div>
        </button>
      </div>
      <div v-else class="container-normal">
        <button v-on:click="$parent.blackjackHitButton()" v-click-sound>
          <div class="button-inner">
            <img src="@/assets/img/blackjack/hit.png" alt="blackjack" />
            HIT
          </div>
        </button>
        <button v-on:click="$parent.blackjackStandButton()" v-click-sound>
          <div class="button-inner">
            <img src="@/assets/img/blackjack/stand.png" alt="blackjack" />
            STAND
          </div>
        </button>
        <button v-on:click="$parent.blackjackSplitButton()" v-click-sound v-bind:disabled="blackjackGetPlayer(table.playersPos).bet.actions.includes(
          'split'
        ) === true ||
          blackjackGetPlayer(table.playersPos).bet.cards.length !== 2 ||
          blackjackGetPlayer(table.playersPos).bet.cards[0].rank !==
          blackjackGetPlayer(table.playersPos).bet.cards[1].rank
          ">
          <div class="button-inner">
            <img src="@/assets/img/blackjack/split.png" alt="blackjack" />
            SPLIT
          </div>
        </button>
        <button v-on:click="$parent.blackjackDoubleButton()" v-click-sound v-bind:disabled="blackjackGetPlayer(table.playersPos).bet.actions.includes(
          'split'
        ) === true ||
          blackjackGetPlayer(table.playersPos).bet.cards.length !== 2 ||
          blackjackGetCardValue(
            blackjackGetPlayer(table.playersPos).bet.cards
          ) < 9 ||
          blackjackGetCardValue(
            blackjackGetPlayer(table.playersPos).bet.cards
          ) > 11
          ">
          <div class="button-inner">
            <img src="@/assets/img/blackjack/double.png" alt="blackjack" />
            DOUBLE
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "BlackjackControlsAction",
  props: ["table"],
  data() {
    return {
      blackjackTimerRepeater: null,
      blackjackTimer: 10,
    };
  },
  methods: {
    blackjackGetPlayer(seat) {
      return this.table.players[
        this.table.players.findIndex((element) => element.seat === seat)
      ];
    },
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
  },
  computed: {
    ...mapGetters(["generalTimeDiff"]),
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
.blackjack-controls-action {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 550px;
  text-align: center;
  font-size: 30px;

  color: #fff;
  text-shadow: 0px 2px 2px #000000AB;
  z-index: 1;
}

.blackjack-controls-action .action-timer {
  display: flex;
  margin-top: 5px;
  font-size: 22px;
  font-weight: 600;
  color: #fff;
  text-shadow: 0px 2px 2px #000000AB;
}

.blackjack-controls-action .action-timer span {
  width: 38px;
  display: flex;
  margin-left: 5px;
  color: #fa0505;
  text-shadow: 0px 0px 10px #FFFFFF9F;
}

.blackjack-controls-action .action-container {
  width: fit-content;
  height: 60px;
  position: absolute;
  top: 100px;
  left: 50%;
  transform: translate(-50%, 0);
  padding: 0 5px;
  border-radius: 10px;
  background: #0d0d0d;
  box-shadow: 0 0 20px 3px #0000009F;
  z-index: -1;
  display: flex;
  justify-content: center;
}

.blackjack-controls-action .container-insurance {
  width: 390px;
  height: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.blackjack-controls-action .container-normal {
  width: 420px;
  height: 58px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.blackjack-controls-action .container-insurance button {
  height: 50px;
  position: relative;
  padding: 1px;
  z-index: 1;
}

.blackjack-controls-action .container-normal button {
  height: 45px;
  position: relative;
  padding: 1px;
  z-index: 1;
}

.blackjack-controls-action .container-insurance button {
  width: calc(50% - 2px);
}

.blackjack-controls-action .container-normal button {
  width: calc(25% - 3px);
}

.blackjack-controls-action .container-insurance button .button-inner,
.blackjack-controls-action .container-normal button .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 10px;
  color: #000;
  font-family: Poppins;
  font-size: 14px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.45px;
  border-radius: 10px;

  transition: background 0.3s ease;
  background: #0d0d0d;
}

.blackjack-controls-action .container-normal button:disabled .button-inner {
  color: #353f47;
}

.blackjack-controls-action .container-insurance button .button-inner svg {
  margin-right: 10px;
  width: 23px;
  height: 23px;
}

.blackjack-controls-action .container-normal button .button-inner img {
  margin-right: 10px;
  width: 15px;
  height: 15px;
}

.blackjack-controls-action .container-normal button:disabled .button-inner svg {
  fill: #353f47;
}

@container main (min-width: 769px) {
  /* =====================================================================
   * DESKTOP — horizontal neon decision panel anchored beneath seat 3.
   * Row 1: "MAKE A DECISION" + timer.
   * Row 2: HIT / STAND / SPLIT / DOUBLE  (or INSURANCE / NO INSURANCE).
   * ===================================================================== */
  .blackjack-controls-action {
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
    min-width: 480px;
  }
  .blackjack-controls-action > .action-container {
    flex-basis: 100%;
  }

  /* Corner glints */
  .blackjack-controls-action::before,
  .blackjack-controls-action::after {
    content: "";
    position: absolute;
    width: 12px;
    height: 12px;
    pointer-events: none;
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--card-accent, #22e06a) 67%, transparent));
  }
  .blackjack-controls-action::before {
    top: -1px;
    left: -1px;
    border-top: 2px solid var(--card-accent, #22e06a);
    border-left: 2px solid var(--card-accent, #22e06a);
    border-top-left-radius: 14px;
  }
  .blackjack-controls-action::after {
    bottom: -1px;
    right: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-right: 2px solid var(--card-accent, #22e06a);
    border-bottom-right-radius: 14px;
  }

  .blackjack-controls-action .action-timer {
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
  .blackjack-controls-action .action-timer span {
    width: auto;
    min-width: 52px;
    margin-left: 6px;
    color: var(--card-accent, #22e06a);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    text-shadow: 0 0 10px color-mix(in srgb, var(--card-accent, #22e06a) 50%, transparent);
  }

  .blackjack-controls-action .action-container {
    width: 100%;
    height: auto;
    position: relative;
    top: auto;
    left: auto;
    transform: none;
    padding: 0;
    background: transparent;
    box-shadow: none;
    border-radius: 0;
  }

  .blackjack-controls-action .container-insurance,
  .blackjack-controls-action .container-normal {
    width: 100%;
    height: auto;
    display: flex;
    align-items: stretch;
    gap: 10px;
    justify-content: space-between;
  }

  .blackjack-controls-action .container-insurance button {
    flex: 1;
    width: auto;
    height: 40px;
    padding: 1px;
  }
  .blackjack-controls-action .container-normal button {
    flex: 1;
    width: auto;
    height: 40px;
    padding: 1px;
  }

  .blackjack-controls-action .container-insurance button .button-inner,
  .blackjack-controls-action .container-normal button .button-inner {
    padding: 0 12px;
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    background: rgba(0, 0, 0, 0.6);
    color: #fff;
    border: 1px solid color-mix(in srgb, var(--card-accent, #22e06a) 40%, transparent);
    border-radius: 8px;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
    text-shadow: none;
  }

  .blackjack-controls-action .container-normal button:not(:disabled):hover .button-inner,
  .blackjack-controls-action .container-normal button:not(:disabled):active .button-inner,
  .blackjack-controls-action .container-insurance button:not(:disabled):hover .button-inner,
  .blackjack-controls-action .container-insurance button:not(:disabled):active .button-inner {
    background: color-mix(in srgb, var(--card-accent, #22e06a) 18%, rgba(0, 0, 0, 0.7));
    border-color: var(--card-accent, #22e06a);
    color: var(--card-accent, #22e06a);
    box-shadow: 0 0 12px -2px color-mix(in srgb, var(--card-accent, #22e06a) 50%, transparent);
  }

  .blackjack-controls-action .container-normal button:disabled .button-inner,
  .blackjack-controls-action .container-insurance button:disabled .button-inner {
    color: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.06);
    background: rgba(0, 0, 0, 0.4);
    opacity: 0.5;
  }

  .blackjack-controls-action .container-insurance button .button-inner svg {
    width: 16px;
    height: 16px;
    margin-right: 6px;
  }

  .blackjack-controls-action .container-normal button .button-inner img {
    width: 14px;
    height: 14px;
    margin-right: 6px;
  }

  .blackjack-controls-action .container-normal button:disabled .button-inner svg {
    fill: rgba(255, 255, 255, 0.18);
  }
}

@container main (max-width: 768px) {
  /* =====================================================================
   * NEON REDESIGN — Action controls slide-down panel
   * ===================================================================== */
  .blackjack-controls-action {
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
    /* Title + .action-timer share one row; .action-container wraps below */
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    column-gap: 10px;
    row-gap: 0;
  }
  .blackjack-controls-action > .action-container {
    flex-basis: 100%;
  }

  .blackjack-controls-action::before,
  .blackjack-controls-action::after {
    content: "";
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--card-accent, #22e06a) 67%, transparent));
  }
  .blackjack-controls-action::before {
    bottom: -1px;
    left: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-left: 2px solid var(--card-accent, #22e06a);
    border-bottom-left-radius: 18px;
  }
  .blackjack-controls-action::after {
    bottom: -1px;
    right: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-right: 2px solid var(--card-accent, #22e06a);
    border-bottom-right-radius: 18px;
  }

  .blackjack-controls-action .action-timer {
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

  .blackjack-controls-action .action-timer span {
    width: auto;
    min-width: 40px;
    margin-left: 4px;
    justify-content: flex-start;
    color: var(--card-accent, #22e06a);
    font-variant-numeric: tabular-nums;
    font-weight: 700;
    text-shadow: 0 0 12px color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent);
  }

  .blackjack-controls-action .action-container {
    position: relative;
    top: auto;
    left: auto;
    transform: none;
    width: 100%;
    height: auto;
    margin-top: 4px;
    padding: 0;
    background: transparent;
    box-shadow: none;
    border: none;
  }

  .blackjack-controls-action .container-insurance,
  .blackjack-controls-action .container-normal {
    width: 100%;
    height: auto;
    gap: 6px;
  }

  .blackjack-controls-action .container-insurance button {
    width: calc(50% - 3px);
    height: 42px;
  }

  .blackjack-controls-action .container-normal button {
    width: calc(25% - 5px);
    height: 42px;
  }

  .blackjack-controls-action .container-insurance button .button-inner,
  .blackjack-controls-action .container-normal button .button-inner {
    padding: 0 6px;
    font-family: "JetBrains Mono", monospace;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    background: rgba(13, 13, 13, 0.9);
    color: #fff;
    border: 1px solid color-mix(in srgb, var(--card-accent, #22e06a) 33%, transparent);
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
  }

  .blackjack-controls-action .container-normal button:not(:disabled):hover .button-inner,
  .blackjack-controls-action .container-normal button:not(:disabled):active .button-inner {
    background: color-mix(in srgb, var(--card-accent, #22e06a) 13%, rgba(13, 13, 13, 0.9));
    border-color: var(--card-accent, #22e06a);
    color: var(--card-accent, #22e06a);
    box-shadow: 0 0 12px -2px color-mix(in srgb, var(--card-accent, #22e06a) 47%, transparent);
  }

  .blackjack-controls-action .container-normal button:disabled .button-inner {
    color: rgba(255, 255, 255, 0.3);
    border-color: rgba(255, 255, 255, 0.06);
    opacity: 0.5;
  }

  .blackjack-controls-action .container-insurance button .button-inner svg {
    width: 14px;
    height: 14px;
    margin-right: 5px;
  }

  .blackjack-controls-action .container-normal button .button-inner img {
    width: 12px;
    height: 12px;
    margin-right: 5px;
  }
}
</style>
