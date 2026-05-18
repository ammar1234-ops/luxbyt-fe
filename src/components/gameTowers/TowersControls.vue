<template>
  <div class="towers-controls">
    <div class="title">Place Your Bet</div>

    <div class="field-label">Bet Amount</div>
    <div class="field field-amount">
      <img class="field-icon" src="@/assets/img/coins.webp" alt="coin" />
      <input
        v-model="towersAmount"
        v-on:input="towersValidateInput"
        type="text"
        placeholder="0.00"
        v-bind:disabled="isGameActive"
      />
      <div class="field-buttons">
        <button v-on:click="towersSetAmount('1/2x')" v-bind:disabled="isGameActive">½</button>
        <button v-on:click="towersSetAmount('2x')" v-bind:disabled="isGameActive">2×</button>
        <button v-on:click="towersSetAmount('max')" v-bind:disabled="isGameActive">Max</button>
      </div>
    </div>

    <div class="field-label spacer">Risk Level</div>
    <div class="risk-selector">
      <button
        v-for="risk in ['easy', 'medium', 'hard']"
        v-bind:key="risk"
        v-on:click="towersSetRisk(risk)"
        v-bind:class="['risk-' + risk, { active: towersRisk === risk }]"
        v-bind:disabled="isGameActive"
      >{{ risk.charAt(0).toUpperCase() + risk.slice(1) }}</button>
    </div>

    <button
      v-if="!isGameActive"
      v-on:click="towersBetButton()"
      v-click-sound
      v-bind:disabled="socketSendLoading !== null"
      class="button-primary"
    >
      <transition name="fade" mode="out-in">
        <ButtonLoading v-if="socketSendLoading === 'TowersBet'" />
        <span v-else>Place Bet</span>
      </transition>
    </button>
    <button
      v-else
      v-on:click="towersCashoutButton()"
      v-click-sound
      v-bind:disabled="socketSendLoading !== null"
      class="button-cashout"
    >
      <transition name="fade" mode="out-in">
        <ButtonLoading v-if="socketSendLoading === 'TowersCashout'" />
        <span v-else class="cashout-inner">
          <span class="cashout-label">Cashout</span>
          <span class="cashout-amount">
            <img src="@/assets/img/coins.webp" alt="coin" />
            <span class="amount-value">
              <strong>{{ towersFormatValue(towersGetCashoutAmount).split(".")[0] }}</strong>.{{
                towersFormatValue(towersGetCashoutAmount).split(".")[1]
              }}
            </span>
          </span>
        </span>
      </transition>
    </button>

    <div class="actions-info">
      <router-link to="/fair/towers" class="info-button">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="12" viewBox="0 0 16 13">
          <path fill="currentColor" fill-opacity="0.85" d="M9.79985 1.05457H12.7998C13.2147 1.05457 13.5498 1.38972 13.5498 1.80457C13.5498 2.21941 13.2147 2.55457 12.7998 2.55457H10.1373C10.0155 3.15925 9.60063 3.65847 9.04985 3.89753V10.8046H12.7998C13.2147 10.8046 13.5498 11.1397 13.5498 11.5546C13.5498 11.9694 13.2147 12.3046 12.7998 12.3046H8.29985H3.79985C3.385 12.3046 3.04985 11.9694 3.04985 11.5546C3.04985 11.1397 3.385 10.8046 3.79985 10.8046H7.54985V3.89753C6.99907 3.65613 6.58422 3.15691 6.46235 2.55457H3.79985C3.385 2.55457 3.04985 2.21941 3.04985 1.80457C3.04985 1.38972 3.385 1.05457 3.79985 1.05457H6.79985C7.14203 0.599878 7.68578 0.304565 8.29985 0.304565C8.91391 0.304565 9.45766 0.599878 9.79985 1.05457ZM11.103 7.80457H14.4967L12.7998 4.89363L11.103 7.80457ZM12.7998 10.0546C11.3256 10.0546 10.0998 9.25769 9.84672 8.20535C9.78578 7.94753 9.87016 7.68269 10.0038 7.453L12.235 3.628C12.3522 3.42644 12.5678 3.30457 12.7998 3.30457C13.0319 3.30457 13.2475 3.42878 13.3647 3.628L15.5959 7.453C15.7295 7.68269 15.8139 7.94753 15.753 8.20535C15.4998 9.25769 14.2741 10.0546 12.7998 10.0546ZM3.77172 4.89363L2.07485 7.80457H5.47094L3.77172 4.89363ZM0.82094 8.20535C0.760003 7.94753 0.844378 7.68269 0.977972 7.453L3.20922 3.628C3.32641 3.42644 3.54203 3.30457 3.77407 3.30457C4.0061 3.30457 4.22172 3.42878 4.33891 3.628L6.57016 7.453C6.70375 7.68269 6.78813 7.94753 6.72719 8.20535C6.47172 9.25769 5.24594 10.0546 3.77172 10.0546C2.2975 10.0546 1.07407 9.25769 0.82094 8.20535Z"/>
        </svg>
        Fairness
      </router-link>
      <button v-on:click="towersMuteButton()" class="info-button">
        <svg v-if="soundTowers === 1" xmlns="http://www.w3.org/2000/svg" height="13" width="14" viewBox="0 0 576 512">
          <path fill="currentColor" d="M301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"/>
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" height="13" width="16" viewBox="0 0 640 512">
          <path fill="currentColor" d="M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"/>
        </svg>
        {{ soundTowers === 1 ? "Mute" : "Unmute" }}
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ButtonLoading from "@/components/ButtonLoading";

export default {
  name: "TowersControls",
  components: {
    ButtonLoading,
  },
  data() {
    return {
      towersAmount: null,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "soundSetTowers",
      "modalsSetShow",
      "towersSetRisk",
      "towersSendBetSocket",
      "towersSendCashoutSocket",
      "towersSetBetAmount",
    ]),
    towersFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    towersValidateInput() {
      this.towersAmount = this.towersAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.towersAmount =
        this.towersAmount.indexOf(".") >= 0
          ? this.towersAmount.substr(0, this.towersAmount.indexOf(".")) +
            "." +
            this.towersAmount
              .substr(this.towersAmount.indexOf(".") + 1, 2)
              .replace(".", "")
          : this.towersAmount;

      this.validateAndSetBetAmount();
    },
    validateAndSetBetAmount() {
      const amount = Math.floor(this.towersAmount * 1000);
      if (isNaN(amount) === true || amount <= 0) this.towersSetBetAmount(0);
      else this.towersSetBetAmount(amount);
    },
    towersSetAmount(action) {
      let amount = Math.floor(this.towersAmount * 1000);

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
      this.towersAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);

      this.validateAndSetBetAmount();
    },
    towersBetButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      const amount = Math.floor(this.towersAmount * 1000);

      if (isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Your entered bet amount is invalid.",
        });
        return;
      }

      const data = { amount: amount, risk: this.towersRisk };
      this.towersSendBetSocket(data);
    },
    towersCashoutButton() {
      this.towersSendCashoutSocket({});
    },
    towersMuteButton() {
      this.soundSetTowers(this.soundTowers === 1 ? 0 : 1);
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "soundTowers",
      "authUser",
      "towersRisk",
      "towersGame",
    ]),
    isGameActive() {
      return this.towersGame !== null && this.towersGame.state !== "completed";
    },
    towersGetCashoutAmount() {
      const multiplierPerRow =
        this.towersGame.risk === "easy"
          ? 1.425
          : this.towersGame.risk === "medium"
            ? 1.9
            : 2.85;
      return Math.floor(
        this.towersGame.amount *
          Math.pow(multiplierPerRow, this.towersGame.revealed.length)
      );
    },
  },
};
</script>

<style scoped>
.towers-controls {
  width: 320px;
  height: 580px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
}

/* Pin Fairness / Mute to the bottom — title + inputs + CTA cluster at the
   top, the info row drops to the panel floor. */
.towers-controls .actions-info {
  margin-top: auto;
}

.towers-controls .title {
  font-family: "Poppins", "Inter", sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: var(--text-main);
  letter-spacing: -0.2px;
  margin-bottom: 16px;
}

.towers-controls .field-label {
  color: var(--text-dim);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.towers-controls .field-label.spacer {
  margin-top: 16px;
}

.towers-controls .field {
  width: 100%;
  height: 44px;
  position: relative;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
  transition: border-color 0.15s ease;
}

.towers-controls .field:focus-within {
  border-color: rgba(255, 188, 0, 0.4);
}

.towers-controls .field input {
  width: 100%;
  height: 100%;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
  background: transparent;
  border: none;
  outline: none;
}

.towers-controls .field input::placeholder {
  color: #4a4d5e;
  font-weight: 500;
}

.towers-controls .field input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.towers-controls .field-amount input {
  padding: 0 150px 0 36px;
}

.towers-controls .field-icon {
  width: 16px;
  height: 16px;
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  pointer-events: none;
}

.towers-controls .field-buttons {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 4px;
  top: 50%;
  right: 5px;
  transform: translateY(-50%);
}

.towers-controls .field-buttons button {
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

.towers-controls .field-buttons button:hover:not(:disabled) {
  background: rgba(255, 188, 0, 0.12);
  color: var(--primary);
}

.towers-controls .field-buttons button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ---------- Risk selector ----------
 * Three segmented pills sharing a single bordered track. Each risk level has
 * its own active tint via --risk-rgb so easy / medium / hard read green /
 * amber / red at a glance.
 */
.towers-controls .risk-selector {
  width: 100%;
  height: 44px;
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
}

.towers-controls .risk-selector button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
}

.towers-controls .risk-selector button.risk-easy   { --risk-rgb:  46, 213, 115; }
.towers-controls .risk-selector button.risk-medium { --risk-rgb: 255, 188,   0; }
.towers-controls .risk-selector button.risk-hard   { --risk-rgb: 255,  71,  87; }

.towers-controls .risk-selector button:hover:not(:disabled):not(.active) {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.03);
}

.towers-controls .risk-selector button.active {
  background: rgba(var(--risk-rgb), 0.14);
  color: rgb(var(--risk-rgb));
  box-shadow: inset 0 0 0 1px rgba(var(--risk-rgb), 0.35);
}

.towers-controls .risk-selector button:disabled:not(.active) {
  opacity: 0.5;
  cursor: not-allowed;
}

.towers-controls .button-primary {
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

.towers-controls .button-primary:hover:not(:disabled) {
  background: var(--secondary);
}

.towers-controls .button-primary:active:not(:disabled) {
  transform: scale(0.99);
}

.towers-controls .button-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.towers-controls .button-cashout {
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

.towers-controls .button-cashout:hover:not(:disabled) {
  filter: brightness(1.06);
}

.towers-controls .button-cashout:active:not(:disabled) {
  transform: scale(0.99);
}

.towers-controls .cashout-inner {
  display: flex;
  align-items: center;
  gap: 10px;
}

.towers-controls .cashout-amount {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.18);
}

.towers-controls .cashout-amount img {
  width: 13px;
  height: 13px;
}

.towers-controls .cashout-amount .amount-value {
  font-size: 12px;
  font-weight: 600;
}

.towers-controls .cashout-amount .amount-value strong {
  font-size: 13px;
  font-weight: 700;
}

.towers-controls .actions-info {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: 16px;
}

.towers-controls .info-button {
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

.towers-controls .info-button:hover {
  color: var(--primary);
  border-color: rgba(255, 188, 0, 0.3);
}

.towers-controls .info-button svg {
  flex-shrink: 0;
}

@container main (max-width: 1024px) {
  .towers-controls {
    width: 100%;
    max-width: 540px;
    height: auto;
    align-self: center;
  }
}

@container main (max-width: 530px) {
  .towers-controls {
    max-width: 100%;
    padding: 16px;
  }
}
</style>
