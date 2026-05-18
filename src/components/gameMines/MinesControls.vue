<template>
  <div class="mines-controls">
    <div class="title">Place Your Bet</div>

    <div class="field-label">Bet Amount</div>
    <div class="field field-amount">
      <img class="field-icon" src="@/assets/img/coins.webp" alt="coin" />
      <input
        v-model="minesAmount"
        v-on:input="minesValidateInput"
        type="text"
        placeholder="0.00"
        v-bind:disabled="isGameActive"
      />
      <div class="field-buttons">
        <button v-on:click="minesSetAmount('1/2x')" v-bind:disabled="isGameActive">½</button>
        <button v-on:click="minesSetAmount('2x')" v-bind:disabled="isGameActive">2×</button>
        <button v-on:click="minesSetAmount('max')" v-bind:disabled="isGameActive">Max</button>
      </div>
    </div>

    <div class="field-label spacer">Number of Mines</div>
    <div class="field field-mines">
      <input
        v-model="minesCount"
        type="text"
        v-bind:disabled="isGameActive"
      />
      <div class="field-buttons">
        <button
          v-for="preset in [1, 3, 5, 10]"
          v-bind:key="preset"
          v-on:click="minesSetCount(preset)"
          v-bind:disabled="isGameActive"
          v-bind:class="{ active: minesIsCount(preset) }"
        >{{ preset }}</button>
      </div>
    </div>

    <button
      v-if="!isGameActive"
      v-on:click="minesBetButton()"
      v-click-sound
      v-bind:disabled="socketSendLoading !== null"
      class="button-primary"
    >
      <transition name="fade" mode="out-in">
        <ButtonLoading v-if="socketSendLoading === 'MinesBet'" />
        <span v-else>Place Bet</span>
      </transition>
    </button>
    <button
      v-else
      v-on:click="minesCashoutButton()"
      v-click-sound
      v-bind:disabled="socketSendLoading !== null"
      class="button-cashout"
    >
      <transition name="fade" mode="out-in">
        <ButtonLoading v-if="socketSendLoading === 'MinesCashout'" />
        <span v-else class="cashout-inner">
          <span class="cashout-label">Cashout</span>
          <span class="cashout-amount">
            <img src="@/assets/img/coins.webp" alt="coin" />
            <span class="amount-value">
              <strong>{{ minesFormatValue(minesGetCashoutAmount).split(".")[0] }}</strong>.{{
                minesFormatValue(minesGetCashoutAmount).split(".")[1]
              }}
            </span>
          </span>
        </span>
      </transition>
    </button>

    <div class="actions-info">
      <router-link to="/fair/mines" class="info-button">
        <svg xmlns="http://www.w3.org/2000/svg" height="13" width="16" viewBox="0 0 640 512">
          <path fill="currentColor" d="M384 32H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H398.4c-5.2 25.8-22.9 47.1-46.4 57.3V448H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H320 128c-17.7 0-32-14.3-32-32s14.3-32 32-32H288V153.3c-23.5-10.3-41.2-31.6-46.4-57.3H128c-17.7 0-32-14.3-32-32s14.3-32 32-32H256c14.6-19.4 37.8-32 64-32s49.4 12.6 64 32zm55.6 288H584.4L512 195.8 439.6 320zM512 416c-62.9 0-115.2-34-126-78.9c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C627.2 382 574.9 416 512 416zM126.8 195.8L54.4 320H199.3L126.8 195.8zM.9 337.1c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C242 382 189.7 416 126.8 416S11.7 382 .9 337.1z"/>
        </svg>
        Fairness
      </router-link>
      <button v-on:click="minesMuteButton()" class="info-button">
        <svg v-if="soundMines === 1" xmlns="http://www.w3.org/2000/svg" height="13" width="14" viewBox="0 0 576 512">
          <path fill="currentColor" d="M301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"/>
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" height="13" width="16" viewBox="0 0 640 512">
          <path fill="currentColor" d="M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"/>
        </svg>
        {{ soundMines === 1 ? "Mute" : "Unmute" }}
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ButtonLoading from "@/components/ButtonLoading";

export default {
  name: "MinesControls",
  components: {
    ButtonLoading,
  },
  data() {
    return {
      minesAmount: null,
      minesCount: 1,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "soundSetMines",
      "modalsSetShow",
      "minesSendBetSocket",
      "minesSendRevealSocket",
      "minesSendCashoutSocket",
    ]),
    minesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    minesValidateInput() {
      this.minesAmount = this.minesAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.minesAmount =
        this.minesAmount.indexOf(".") >= 0
          ? this.minesAmount.substr(0, this.minesAmount.indexOf(".")) +
            "." +
            this.minesAmount
              .substr(this.minesAmount.indexOf(".") + 1, 2)
              .replace(".", "")
          : this.minesAmount;
    },
    minesIsCount(count) {
      return Number(this.minesCount) === count;
    },
    minesSetAmount(action) {
      let amount = Math.floor(this.minesAmount * 1000);
      if (action === "1/2x") {
        amount = Math.floor(amount / 2);
      }
      if (action === "2x") {
        amount = Math.floor(amount * 2);
      } else if (action === "max") {
        amount =
          this.authUser.user.balance <= 300000
            ? this.authUser.user.balance
            : 300000;
      }
      if (amount >= Math.floor(this.authUser.user.balance)) {
        amount = Math.floor(this.authUser.user.balance);
      }
      this.minesAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);
    },
    minesSetCount(value) {
      this.minesCount = value;
    },
    minesBetButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      const amount = Math.floor(this.minesAmount * 1000);
      const minesCount = Math.floor(this.minesCount);

      if (isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Your entered bet amount is invalid.",
        });
        return;
      }

      if (isNaN(minesCount) === true || minesCount < 1 || minesCount > 24) {
        this.notificationShow({
          type: "error",
          message: "Your entered mines count is invalid.",
        });
        return;
      }

      const data = { amount: amount, minesCount: minesCount };
      this.minesSendBetSocket(data);
    },
    minesCashoutButton() {
      this.minesSendCashoutSocket({});
    },
    minesMuteButton() {
      this.soundSetMines(this.soundMines === 1 ? 0 : 1);
    },
    minesFactorialNumber(number) {
      let value = number;
      for (let i = number; i > 1; i--) {
        value = value * (i - 1);
      }
      return value;
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "soundMines", "authUser", "minesGame"]),
    isGameActive() {
      return this.minesGame !== null && this.minesGame.state !== "completed";
    },
    minesGetCashoutAmount() {
      let multiplier = 0;

      if (this.minesGame !== null && this.minesGame.revealed.length >= 1) {
        const first =
          25 === this.minesGame.revealed.length
            ? 1
            : this.minesFactorialNumber(25) /
              (this.minesFactorialNumber(this.minesGame.revealed.length) *
                this.minesFactorialNumber(25 - this.minesGame.revealed.length));
        const second =
          25 - this.minesGame.minesCount === this.minesGame.revealed.length
            ? 1
            : this.minesFactorialNumber(25 - this.minesGame.minesCount) /
              (this.minesFactorialNumber(this.minesGame.revealed.length) *
                this.minesFactorialNumber(
                  25 -
                    this.minesGame.minesCount -
                    this.minesGame.revealed.length
                ));

        multiplier = 0.95 * (first / second);
        multiplier = multiplier < 1 ? 1.01 : multiplier;
        multiplier = Math.round(multiplier * 100) / 100;
      }

      return Math.floor(this.minesGame.amount * multiplier);
    },
  },
};
</script>

<style scoped>
.mines-controls {
  width: 320px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
}

.mines-controls .title {
  font-family: "Poppins", "Inter", sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: var(--text-main);
  letter-spacing: -0.2px;
  margin-bottom: 16px;
}

.mines-controls .field-label {
  color: var(--text-dim);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.mines-controls .field-label.spacer {
  margin-top: 16px;
}

.mines-controls .field {
  width: 100%;
  height: 44px;
  position: relative;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
  transition: border-color 0.15s ease;
}

.mines-controls .field:focus-within {
  border-color: rgba(255, 188, 0, 0.4);
}

.mines-controls .field input {
  width: 100%;
  height: 100%;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
  background: transparent;
  border: none;
  outline: none;
}

.mines-controls .field input::placeholder {
  color: #4a4d5e;
  font-weight: 500;
}

.mines-controls .field input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mines-controls .field-amount input {
  padding: 0 150px 0 36px;
}

.mines-controls .field-mines input {
  padding: 0 180px 0 14px;
}

.mines-controls .field-icon {
  width: 16px;
  height: 16px;
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  pointer-events: none;
}

.mines-controls .field-buttons {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 4px;
  top: 50%;
  right: 5px;
  transform: translateY(-50%);
}

.mines-controls .field-buttons button {
  min-width: 40px;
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

.mines-controls .field-buttons button:hover:not(:disabled) {
  background: rgba(255, 188, 0, 0.12);
  color: var(--primary);
}

.mines-controls .field-buttons button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mines-controls .field-mines .field-buttons button.active {
  background: rgba(255, 188, 0, 0.18);
  color: var(--primary);
  box-shadow: inset 0 0 0 1px rgba(255, 188, 0, 0.35);
}

.mines-controls .button-primary {
  width: 100%;
  height: 52px;
  margin-top: 20px;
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

.mines-controls .button-primary:hover:not(:disabled) {
  background: var(--secondary);
}

.mines-controls .button-primary:active:not(:disabled) {
  transform: scale(0.99);
}

.mines-controls .button-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.mines-controls .button-cashout {
  width: 100%;
  height: 52px;
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #0a0a0a;
  background: var(--win);
  cursor: pointer;
  box-shadow: 0 0 20px rgba(46, 213, 115, 0.25);
  transition: filter 0.15s ease, transform 0.1s ease;
}

.mines-controls .button-cashout:hover:not(:disabled) {
  filter: brightness(1.06);
}

.mines-controls .button-cashout:active:not(:disabled) {
  transform: scale(0.99);
}

.mines-controls .cashout-inner {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mines-controls .cashout-amount {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.18);
}

.mines-controls .cashout-amount img {
  width: 13px;
  height: 13px;
}

.mines-controls .cashout-amount .amount-value {
  font-size: 12px;
  font-weight: 600;
}

.mines-controls .cashout-amount .amount-value strong {
  font-size: 13px;
  font-weight: 700;
}

.mines-controls .actions-info {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  /* Pin Fairness / Mute to the bottom of the panel. The parent
     mines-container is `display: flex` with default align-items: stretch,
     so this panel fills the full 633px height — without margin-top: auto
     the buttons would sit right after the CTA with ~200px of empty space
     below them. */
  margin-top: auto;
  padding-top: 16px;
}

.mines-controls .info-button {
  flex: 1;
  height: 34px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--hairline);
  border-radius: 8px;
  background: var(--bg-dark);
  color: var(--text-dim);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease;
  text-decoration: none;
}

.mines-controls .info-button:hover {
  color: var(--primary);
  border-color: rgba(255, 188, 0, 0.3);
}

.mines-controls .info-button svg {
  flex-shrink: 0;
}

@container main (max-width: 768px) {
  .mines-controls {
    width: 100%;
    padding: 16px;
  }
}
</style>
