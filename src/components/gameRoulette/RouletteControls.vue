<template>
  <div class="roulette-controls">
    <!-- Round ID and Hash hidden -->
    <!-- <div class="controls-fair">
      ROUND ID: {{ rouletteGetRoundId }} - ROUND HASH:
      {{ rouletteGetRoundHash }}
    </div> -->
    <div class="controls-amount">
      <img src="@/assets/img/coins.webp" alt="coins-image" />
      <input
        v-model="rouletteAmount"
        v-on:input="rouletteValidateInput(rouletteAmount)"
        type="text"
      />
      <div class="amount-buttons">
        <button v-on:click="rouletteSetAmount('clear')" class="button-amount">
          Clear
        </button>
        <button v-on:click="rouletteSetAmount('+1')" class="button-amount">
          +1
        </button>
        <button v-on:click="rouletteSetAmount('+10')" class="button-amount">
          +10
        </button>
        <button v-on:click="rouletteSetAmount('+100')" class="button-amount">
          +100
        </button>
        <button v-on:click="rouletteSetAmount('1/2')" class="button-amount">
          1/2
        </button>
        <button v-on:click="rouletteSetAmount('x2')" class="button-amount">
          x2
        </button>
        <button v-on:click="rouletteSetAmount('max')" class="button-amount">
          Max
        </button>
      </div>
    </div>
    <div class="controls-bet">
      <div class="bet-section section-red">
        <button
          v-on:click="rouletteBetButton('red')"
          class="button-bet"
          v-click-sound
          v-bind:disabled="socketSendLoading !== null"
        >
          <div class="button-info">Place Bet</div>
          <div class="button-multiplier">2x</div>
        </button>
      </div>
      <div class="bet-section section-black">
        <button
          v-on:click="rouletteBetButton('black')"
          class="button-bet"
          v-click-sound
          v-bind:disabled="socketSendLoading !== null"
        >
          <div class="button-info">Place Bet</div>
          <div class="button-multiplier">2x</div>
        </button>
      </div>
      <div class="bet-section section-green">
        <button
          v-on:click="rouletteBetButton('green')"
          class="button-bet"
          v-click-sound
          v-bind:disabled="socketSendLoading !== null"
        >
          <div class="button-info">Place Bet</div>
          <div class="button-multiplier">14x</div>
        </button>
      </div>
      <div class="bet-section section-bait">
        <button
          v-on:click="rouletteBetButton('bait')"
          class="button-bet"
          v-click-sound
          v-bind:disabled="socketSendLoading !== null"
        >
          <div class="button-info">Place Bet</div>
          <div class="button-multiplier">7x</div>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
// import mixins from '@/mixins';
import { mapGetters, mapActions } from "vuex";

export default {
  name: "RouletteControls",
  // mixins: [
  //     mixins
  // ],
  data() {
    return {
      rouletteAmount: "0.00",
    };
  },
  methods: {
    ...mapActions(["notificationShow", "rouletteSendBetSocket"]),
    rouletteValidateInput() {
      this.rouletteAmount = this.rouletteAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.rouletteAmount =
        this.rouletteAmount.indexOf(".") >= 0
          ? this.rouletteAmount.substr(0, this.rouletteAmount.indexOf(".")) +
          "." +
          this.rouletteAmount
            .substr(this.rouletteAmount.indexOf(".") + 1, 2)
            .replace(".", "")
          : this.rouletteAmount;
    },
    rouletteSetAmount(action) {
      let amount = Math.floor(this.rouletteAmount * 1000);

      if (action === "clear") {
        amount = 0;
      } else if (action === "1/2") {
        amount = Math.floor(amount / 2);
      } else if (action === "x2") {
        amount = Math.floor(amount * 2);
      } else if (action === "max") {
        amount =
          this.authUser.user.balance <= 300000
            ? this.authUser.user.balance
            : 300000;
      } else {
        amount = Math.floor(amount + Number(action.replace("+", "") * 1000));
      }

      amount =
        amount >= this.authUser.user.balance
          ? this.authUser.user.balance
          : amount;
      this.rouletteAmount = (Math.floor(amount / 10) / 100).toFixed(2);
    },
    rouletteBetButton(color) {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      if (
        isNaN(this.rouletteAmount) === true ||
        Number(this.rouletteAmount) <= 0
      ) {
        this.notificationShow({
          type: "error",
          message: "Your provided bet amount is invalid.",
        });
        return;
      }

      this.rouletteSendBetSocket({
        amount: Math.floor(this.rouletteAmount * 1000),
        color: color,
      });
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "authUser", "rouletteData"]),
    rouletteGetRoundId() {
      let id = "";

      if (this.rouletteData.game !== null) {
        id = this.rouletteData.game._id;
      }

      return id;
    },
    rouletteGetRoundHash() {
      let hash = "";

      if (this.rouletteData.game !== null) {
        hash = this.rouletteData.game.fair.hash;
      }

      return hash;
    },
  },
};
</script>

<style scoped>
.roulette-controls {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 16px;
}

.roulette-controls .controls-fair {
  width: 1000px;
  display: flex;
  justify-content: center;
  text-align: center;
  font-size: 11px;
  font-weight: 500;
  color: var(--text-main);
}

.roulette-controls .controls-amount {
  width: 100%;
  position: relative;
  margin-top: 16px;
  border-radius: 8px;
  background: var(--bg-card);
}

.roulette-controls .controls-amount img {
  width: 20px;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate(0, -50%);
}

.roulette-controls .controls-amount input {
  width: 100%;
  height: 48px;
  padding: 0 160px 0 49px;
  font-size: 15px;

  color: var(--text-main);
}

.roulette-controls .amount-buttons {
  height: 100%;

  position: absolute;
  display: flex;
  align-items: center;
  top: 0;
  right: 5px;
  gap: 4px;
}

.roulette-controls button.button-amount {
  padding: 8px;
  min-width: 35px;
  border-radius: 3px;
  /* margin: 0 15px; */
  font-size: 14px;
  font-weight: 300;
  background: var(--bg-dark);
  color: var(--text-main);
}

.roulette-controls button.button-amount:hover {
  color: var(--text-main);
}

.roulette-controls .controls-bet {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 24px;
}

.roulette-controls .bet-section {
  flex: 1 1 calc(25% - 10px);
  min-width: calc(25% - 10px);
  padding: 8px 8px 6px;
  border-radius: 12px 12px 8px 8px;
  background: rgba(13, 13, 13, 0.6);
  border: 1px solid var(--glass-border);
}

.roulette-controls button.button-bet {
  width: 100%;
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 14px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-family: inherit;
  letter-spacing: 0.3px;
  transition: transform 0.15s ease, filter 0.15s ease, box-shadow 0.15s ease;
}

.roulette-controls button.button-bet:hover:not(:disabled) {
  transform: translateY(-1px);
  filter: brightness(1.08);
}

.roulette-controls button.button-bet:active:not(:disabled) {
  transform: translateY(0);
}

.roulette-controls button.button-bet:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.roulette-controls .section-red button.button-bet {
  background: linear-gradient(135deg, #d04b4b, #a62224);
  box-shadow: 0 4px 12px rgba(166, 34, 36, 0.25);
}

.roulette-controls .section-black button.button-bet {
  background: linear-gradient(135deg, #1c2a3d, #02131f);
  box-shadow: 0 4px 12px rgba(2, 19, 31, 0.4);
}

.roulette-controls .section-green button.button-bet {
  background: linear-gradient(135deg, #82c40e, #649a08);
  box-shadow: 0 4px 12px rgba(100, 154, 8, 0.3);
}

.roulette-controls .section-bait button.button-bet {
  background: linear-gradient(135deg, #8a8a8e, #6a6a6e);
  box-shadow: 0 4px 12px rgba(106, 106, 110, 0.25);
}

.roulette-controls button.button-bet .button-info {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
}

.roulette-controls button.button-bet .button-multiplier {
  font-size: 14px;
  font-weight: 800;
  color: var(--text-main);
  background: rgba(0, 0, 0, 0.25);
  padding: 3px 10px;
  border-radius: 6px;
}

@container main (max-width: 1024px) {

  .roulette-controls .controls-fair,
  .roulette-controls .controls-amount {
    width: 100%;
    overflow: hidden;
  }

  .roulette-controls .controls-bet {
    margin-top: 18px;
    gap: 10px;
  }

  .roulette-controls .bet-section {
    flex: 1 1 calc(50% - 5px);
    min-width: calc(50% - 5px);
    padding: 6px 6px 4px;
  }
}

@container main (max-width: 640px) {
  .roulette-controls .controls-amount {
    margin-top: 10px;
  }

  .roulette-controls .controls-amount input {
    height: 45px;
    padding: 0 160px 0 40px;
    font-size: 14px;
  }

  .roulette-controls .controls-amount img {
    width: 17px;
    top: 50%;
    left: 16px;
  }

  .roulette-controls .controls-bet {
    margin-top: 14px;
    gap: 8px;
  }

  .roulette-controls .bet-section {
    flex: 1 1 calc(50% - 4px);
    min-width: calc(50% - 4px);
  }

  .roulette-controls button.button-bet {
    height: 42px;
    padding: 0 12px;
  }

  .roulette-controls button.button-bet .button-info {
    font-size: 12px;
  }

  .roulette-controls button.button-bet .button-info img {
    width: 27px;
    height: 27px;
    margin-right: 12px;
  }

  .roulette-controls button.button-bet .button-multiplier {
    font-size: 13px;
    padding: 2px 8px;
  }
}

@container main (max-width: 600px) {

  .roulette-controls button.button-amount:nth-child(2),
  .roulette-controls button.button-amount:nth-child(3),
  .roulette-controls button.button-amount:nth-child(4) {
    display: none;
  }
}

@container main (max-width: 450px) {

  .roulette-controls button.button-amount:nth-child(5),
  .roulette-controls button.button-amount:nth-child(6) {
    display: none;
  }
}
</style>
