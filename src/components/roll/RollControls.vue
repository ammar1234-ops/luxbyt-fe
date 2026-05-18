<template>
  <div class="roll-controls">
    <div class="title">Place Your Bet</div>

    <div class="field-label">Bet Amount</div>
    <div class="field field-amount">
      <img class="field-icon" src="@/assets/img/coins.webp" alt="coin" />
      <input
        v-model="rollAmount"
        v-on:input="rollValidateInput"
        type="text"
        placeholder="0.00"
      />
      <div class="field-buttons">
        <button v-on:click="rollSetAmount('clear')">Clear</button>
        <button v-on:click="rollSetAmount('1/2')">½</button>
        <button v-on:click="rollSetAmount('2x')">2×</button>
        <button v-on:click="rollSetAmount('max')">Max</button>
      </div>
    </div>

    <div class="field-label spacer">Multiplier</div>
    <div class="field field-multiplier">
      <input
        v-model="rollMultiplier"
        v-on:input="rollValidateMulti"
        type="text"
        placeholder="2.00"
      />
      <div class="field-buttons">
        <button v-on:click="rollSetMultiplier('decrease')" aria-label="decrease">−</button>
        <button v-on:click="rollSetMultiplier('increase')" aria-label="increase">+</button>
      </div>
    </div>

    <button
      v-on:click="rollBetButton"
      v-click-sound
      v-bind:disabled="socketSendLoading !== null"
      class="button-primary"
    >
      Place Bet
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "RollControls",
  data() {
    return {
      rollAmount: null,
      rollMultiplier: null,
    };
  },
  methods: {
    ...mapActions(["notificationShow", "rollSendBetSocket"]),
    rollValidateInput() {
      this.rollAmount = this.rollAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.rollAmount =
        this.rollAmount.indexOf(".") >= 0
          ? this.rollAmount.substr(0, this.rollAmount.indexOf(".")) +
            "." +
            this.rollAmount
              .substr(this.rollAmount.indexOf(".") + 1, 2)
              .replace(".", "")
          : this.rollAmount;
    },
    rollSetAmount(action) {
      let amount = Math.floor(this.rollAmount * 1000);

      if (action === "clear") {
        amount = 0;
      } else if (action === "+10") {
        amount = Math.floor(amount + 10000);
      } else if (action === "1/2") {
        amount = Math.floor(amount / 2);
      } else if (action === "2x") {
        amount = Math.floor(amount * 2);
      } else if (action === "max") {
        amount =
          this.authUser.user.balance <= 300000
            ? this.authUser.user.balance
            : 300000;
      }

      this.rollAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);
    },
    rollValidateMulti() {
      this.rollMultiplier = this.rollMultiplier
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.rollMultiplier =
        this.rollMultiplier.indexOf(".") >= 0
          ? this.rollMultiplier.substr(0, this.rollMultiplier.indexOf(".")) +
            "." +
            this.rollMultiplier
              .substr(this.rollMultiplier.indexOf(".") + 1, 2)
              .replace(".", "")
          : this.rollMultiplier;
    },
    rollSetMultiplier(action) {
      let multi = Math.floor(this.rollMultiplier);

      if (action === "increase") {
        multi = Math.floor(multi + 1);
      } else if (action === "decrease") {
        multi = Math.floor(multi - 1);
      }

      this.rollMultiplier = multi < 2 ? 2 : multi;
    },
    rollBetButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      const amount = Math.floor(this.rollAmount * 1000);
      const multiplier = Math.floor(this.rollMultiplier * 100);

      if (amount === null || isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Your entered bet amount is invalid.",
        });
        return;
      }

      if (
        multiplier === null ||
        isNaN(multiplier) === true ||
        multiplier <= 100
      ) {
        this.notificationShow({
          type: "error",
          message: "Your entered bet multiplier is invalid.",
        });
        return;
      }

      const data = { amount: amount, multiplier: multiplier };
      this.rollSendBetSocket(data);
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "authUser"]),
  },
};
</script>

<style scoped>
.roll-controls {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
}

.roll-controls .title {
  font-family: "Poppins", "Inter", sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: var(--text-main);
  letter-spacing: -0.2px;
  margin-bottom: 16px;
}

.roll-controls .field-label {
  color: var(--text-dim);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.roll-controls .field-label.spacer {
  margin-top: 16px;
}

.roll-controls .field {
  width: 100%;
  height: 44px;
  position: relative;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
  transition: border-color 0.15s ease;
}

.roll-controls .field:focus-within {
  border-color: rgba(255, 188, 0, 0.4);
}

.roll-controls .field input {
  width: 100%;
  height: 100%;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
  background: transparent;
  border: none;
  outline: none;
}

.roll-controls .field input::placeholder {
  color: #4a4d5e;
  font-weight: 500;
}

.roll-controls .field input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.roll-controls .field-amount input {
  padding: 0 200px 0 36px;
}

.roll-controls .field-multiplier input {
  padding: 0 100px 0 14px;
}

.roll-controls .field-icon {
  width: 16px;
  height: 16px;
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  pointer-events: none;
}

.roll-controls .field-buttons {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 4px;
  top: 50%;
  right: 5px;
  transform: translateY(-50%);
}

.roll-controls .field-buttons button {
  min-width: 44px;
  height: 32px;
  padding: 0 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.roll-controls .field-buttons button:hover:not(:disabled) {
  background: rgba(255, 188, 0, 0.12);
  color: var(--primary);
}

.roll-controls .field-multiplier .field-buttons button {
  min-width: 40px;
  font-size: 16px;
  line-height: 1;
}

.roll-controls .button-primary {
  width: 100%;
  height: 52px;
  margin-top: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #0a0a0a;
  background: var(--primary);
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s ease;
}

.roll-controls .button-primary:hover:not(:disabled) {
  background: var(--secondary);
}

.roll-controls .button-primary:active:not(:disabled) {
  transform: scale(0.99);
}

.roll-controls .button-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@container main (max-width: 950px) {
  .roll-controls .field-amount input {
    padding-right: 180px;
  }
}

@container main (max-width: 768px) {
  .roll-controls {
    padding: 16px;
  }

  .roll-controls .field-amount input {
    padding-right: 160px;
    font-size: 13px;
  }

  .roll-controls .field-buttons button {
    min-width: 40px;
    padding: 0 6px;
  }
}

@container main (max-width: 420px) {
  .roll-controls .field-buttons button {
    min-width: 34px;
    padding: 0 4px;
    font-size: 11px;
  }

  .roll-controls .field-amount input {
    padding-right: 150px;
  }
}
</style>
