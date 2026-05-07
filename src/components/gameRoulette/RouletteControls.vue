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
  color: #eee;
}

.roulette-controls .controls-amount {
  width: 100%;
  position: relative;
  margin-top: 16px;
  border-radius: 8px;
  background: #0d0d0d;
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

  color: #ffffff;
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
  background: #060606;
  color: #ffffff;
}

.roulette-controls button.button-amount:hover {
  color: #ffffff;
}

.roulette-controls .controls-bet {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 50px;
}

.roulette-controls .bet-section {
  width: calc(25% - 15px);
  padding: 8px 8px 3px 8px;
  border-radius: 7px 7px 0 0;
  background: #151B21;
}

.roulette-controls button.button-bet {
  width: 100%;
  height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 4px;
  border-radius: 5px;

  background: #0d0d0d;
  box-shadow: 0px 0px 2px 1px #161A221A, 0px 1px 0px 0px #131c20e1;
}

.roulette-controls .section-red button.button-bet {
  background: #a62224;
}

.roulette-controls .section-black button.button-bet {
  background: #02131f;
}

.roulette-controls .section-green button.button-bet {
  background: #649a08;
}

.roulette-controls .section-bait button.button-bet {
  background: rgb(106, 106, 110);
}

.roulette-controls button.button-bet .button-info {
  font-size: 15px;
  font-weight: 300;
  color: #ffffff;
}

.roulette-controls button.button-bet .button-multiplier {
  font-size: 16px;
  font-weight: 300;
  color: #ffffff;
}

@container main (max-width: 1024px) {

  .roulette-controls .controls-fair,
  .roulette-controls .controls-amount {
    width: 100%;
    overflow: hidden;
  }

  .roulette-controls .controls-bet {
    margin-top: 25px;
  }

  .roulette-controls .bet-section {
    width: calc(50% - 7.5px);
    padding: 0;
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
    margin-top: 2px;
  }

  .roulette-controls button.button-bet {
    height: 40px;
    padding: 0 10px;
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
    font-size: 14px;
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
