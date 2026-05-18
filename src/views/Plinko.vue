<template>
  <div class="plinko">
    <h1 class="sr-only">Plinko — Provably-Fair Crypto Game on Luxbyt</h1>
    <div class="plinko-container">
      <PlinkoGame v-bind:risk="plinkoRisk" />
      <div class="plinko-controls">
        <div class="mode-selector">
          <button
            v-on:click="plinkoSetMode('manual')"
            v-bind:class="{ active: plinkoMode === 'manual' }"
          >Manual</button>
          <button
            v-on:click="plinkoSetMode('auto')"
            v-bind:class="{ active: plinkoMode === 'auto' }"
          >Auto</button>
        </div>

        <div class="field-label spacer">Bet Amount</div>
        <div class="field field-amount">
          <img class="field-icon" src="@/assets/img/coins.webp" alt="coin" />
          <input
            v-model="plinkoAmount"
            v-on:input="plinkoValidateInput"
            v-on:change="plinkoFormatInput"
            v-bind:disabled="plinkoGames.length >= 1"
            type="text"
            placeholder="0.00"
          />
          <div class="field-buttons">
            <button v-on:click="plinkoSetAmount('1/2')" v-bind:disabled="plinkoGames.length >= 1">½</button>
            <button v-on:click="plinkoSetAmount('x2')" v-bind:disabled="plinkoGames.length >= 1">2×</button>
            <button v-on:click="plinkoSetAmount('max')" v-bind:disabled="plinkoGames.length >= 1">Max</button>
          </div>
        </div>

        <div class="field-label spacer">Rows</div>
        <PlinkoFilterRows />

        <div class="field-label spacer">Risk Level</div>
        <div class="risk-selector">
          <button
            v-for="risk in ['easy', 'medium', 'hard']"
            v-bind:key="risk"
            v-on:click="plinkoSetRisk(risk)"
            v-bind:class="['risk-' + risk, { active: plinkoRisk === risk }]"
            v-bind:disabled="plinkoGames.length >= 1"
          >{{ risk.charAt(0).toUpperCase() + risk.slice(1) }}</button>
        </div>

        <div v-if="plinkoMode === 'auto'" class="field-label spacer">Number of Bets</div>
        <div v-if="plinkoMode === 'auto'" class="field field-count">
          <input
            v-model="plinkoCount"
            type="number"
            min="0"
            max="1000"
            placeholder="∞ (0 = infinite)"
          />
          <div v-if="Number(plinkoCount) === 0" class="field-suffix">∞</div>
        </div>

        <button
          v-if="plinkoMode !== 'auto' || plinkoAutoActive === false"
          v-on:click="plinkoCreateButton"
          v-click-sound
          v-bind:disabled="socketSendLoading !== null"
          class="button-primary"
        >{{ plinkoMode === "auto" ? "Start Autobet" : "Place Bet" }}</button>
        <button
          v-else
          v-on:click="plinkoStopAuto"
          v-click-sound
          class="button-danger"
        >Stop Autobet</button>

        <div class="actions-info">
          <router-link to="/fair/plinko" class="info-button">
            <svg xmlns="http://www.w3.org/2000/svg" height="13" width="16" viewBox="0 0 640 512">
              <path fill="currentColor" d="M384 32H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H398.4c-5.2 25.8-22.9 47.1-46.4 57.3V448H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H320 128c-17.7 0-32-14.3-32-32s14.3-32 32-32H288V153.3c-23.5-10.3-41.2-31.6-46.4-57.3H128c-17.7 0-32-14.3-32-32s14.3-32 32-32H256c14.6-19.4 37.8-32 64-32s49.4 12.6 64 32zm55.6 288H584.4L512 195.8 439.6 320zM512 416c-62.9 0-115.2-34-126-78.9c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C627.2 382 574.9 416 512 416zM126.8 195.8L54.4 320H199.3L126.8 195.8zM.9 337.1c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C242 382 189.7 416 126.8 416S11.7 382 .9 337.1z"/>
            </svg>
            Fairness
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import PlinkoFilterRows from "@/components/gamePlinko/PlinkoFilterRows";
import PlinkoGame from "@/components/gamePlinko/PlinkoGame";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Plinko",
  metaInfo: seoMeta({
    title: "Plinko — Provably-Fair Crypto Game",
    description: "Play Plinko on Luxbyt — drop the ball, hit the multiplier. Provably-fair crypto gaming with real-skin payouts.",
    path: "/plinko",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Plinko", path: "/plinko" },
    ],
  }),
  components: {
    PlinkoFilterRows,
    PlinkoGame,
  },
  data() {
    return {
      plinkoMode: "manual",
      plinkoAutoActive: false,
      plinkoAutoInfinite: false,
      plinkoAmount: "0.00",
      plinkoRisk: "easy",
      plinkoCount: 0,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "plinkoSendCreateSocket",
      "plinkoClearGames",
      "soundSetPlinko",
      "socketConnectPlinko",
    ]),
    plinkoValidateInput() {
      this.plinkoAmount = this.plinkoAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.plinkoAmount =
        this.plinkoAmount.indexOf(".") >= 0
          ? this.plinkoAmount.substr(0, this.plinkoAmount.indexOf(".")) +
          "." +
          this.plinkoAmount
            .substr(this.plinkoAmount.indexOf(".") + 1, 2)
            .replace(".", "")
          : this.plinkoAmount;
    },
    plinkoFormatInput() {
      this.plinkoAmount = Number(this.plinkoAmount).toFixed(2);
    },
    plinkoSetMode(mode) {
      if (mode === "manual") {
        this.plinkoAutoInfinite = false;
        this.plinkoAutoActive = false;
      }

      this.plinkoMode = mode;
    },
    plinkoSetAmount: function (action) {
      if (this.plinkoGames.length >= 1) {
        return;
      }

      let amount = Math.floor(this.plinkoAmount * 1000);

      if (action === "1/2") {
        amount = Math.floor(amount / 2);
      } else if (action === "x2") {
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

      this.plinkoAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);
    },
    plinkoSetRisk(risk) {
      if (this.plinkoGames.length >= 1) {
        return;
      }

      this.plinkoRisk = risk;
    },
    plinkoCreateButton() {
      if (this.plinkoMode === "auto") {
        if (Math.floor(this.plinkoCount) === 0) {
          this.plinkoAutoInfinite = true;
        }

        this.plinkoAutoActive = true;
      }

      this.plinkoSendCreate();
    },
    plinkoStopAuto() {
      this.plinkoAutoInfinite = false;
      this.plinkoAutoActive = false;
    },
    async plinkoSendCreate() {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        this.plinkoStopAuto();
        return;
      }

      const amount = Math.floor(Number(this.plinkoAmount).toFixed(2) * 1000);
      this.plinkoAmount = Number(this.plinkoAmount).toFixed(2);
      this.plinkoCount = Math.floor(this.plinkoCount);

      if (amount === null || isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Please enter a valid bet amount.",
        });
        this.plinkoStopAuto();
        return;
      }

      if (
        this.plinkoMode === "auto" &&
        (this.plinkoCount === null ||
          isNaN(this.plinkoCount) === true ||
          this.plinkoCount < 0)
      ) {
        this.notificationShow({
          type: "error",
          message: "Please enter a valid bet number.",
        });
        this.plinkoStopAuto();
        return;
      }

      const data = {
        amount: amount,
        rows: this.plinkoFilterRows,
        risk: this.plinkoRisk,
      };
      await this.plinkoSendCreateSocket(data);

      if (this.plinkoMode === "auto") {
        if (this.plinkoAutoInfinite === false)
          this.plinkoCount = this.plinkoCount - 1;

        if (this.plinkoCount >= 1 || this.plinkoAutoInfinite === true) {
          setTimeout(() => {
            if (this.plinkoAutoActive === true) {
              this.plinkoSendCreate();
            }
          }, 750);
        } else {
          this.plinkoStopAuto();
        }
      }
    },
    plinkoMuteButton() {
      if (this.soundPlinko === 1) {
        this.soundSetPlinko(0);
      } else {
        this.soundSetPlinko(1);
      }
    },
  },
  computed: {
    ...mapGetters([
      "generalSettings",
      "authUser",
      "plinkoGames",
      "soundPlinko",
      "plinkoFilterRows",
      "socketSendLoading",
    ]),
  },
  beforeRouteLeave(to, from, next) {
    this.plinkoAutoInfinite = false;
    this.plinkoAutoActive = false;

    this.plinkoClearGames();
    next();
  },
  created() {
    this.socketConnectPlinko();
  },
  // created() {
  //     if(this.generalSettings.games.plinko.enabled === false) {
  //         // this.$router.push({ name: 'Blackjack' });
  //     }
  // }
};
</script>

<style scoped>
.plinko {
  width: 100%;
  padding: 40px 16px;
}

.plinko .plinko-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 24px;
  position: relative;
}

/* ---------- Plinko controls panel ----------
 * Same recipe as Crash / Mines / Towers controls: 320px panel, var(--bg-card)
 * surface, 1px hairline border, 14px radius, 20px padding. Plinko has two
 * extra segmented controls (mode + risk) above the inputs.
 */
.plinko-controls {
  width: 320px;
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
}

/* Mode toggle (Manual / Auto) — single-accent segmented control. */
.plinko-controls .mode-selector {
  width: 100%;
  height: 44px;
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
}

.plinko-controls .mode-selector button {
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
  transition: background 0.15s ease, color 0.15s ease;
}

.plinko-controls .mode-selector button:hover:not(.active) {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.03);
}

.plinko-controls .mode-selector button.active {
  background: rgba(255, 188, 0, 0.14);
  color: var(--primary);
  box-shadow: inset 0 0 0 1px rgba(255, 188, 0, 0.35);
}

.plinko-controls .field-label {
  color: var(--text-dim);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.plinko-controls .field-label.spacer {
  margin-top: 16px;
}

.plinko-controls .field {
  width: 100%;
  height: 44px;
  position: relative;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
  transition: border-color 0.15s ease;
}

.plinko-controls .field:focus-within {
  border-color: rgba(255, 188, 0, 0.4);
}

.plinko-controls .field input {
  width: 100%;
  height: 100%;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
  background: transparent;
  border: none;
  outline: none;
}

.plinko-controls .field input::placeholder {
  color: #4a4d5e;
  font-weight: 500;
}

.plinko-controls .field input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.plinko-controls .field-amount input {
  padding: 0 150px 0 36px;
}

.plinko-controls .field-count input {
  padding: 0 36px 0 14px;
  -moz-appearance: textfield;
}

.plinko-controls .field-count input::-webkit-outer-spin-button,
.plinko-controls .field-count input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.plinko-controls .field-icon {
  width: 16px;
  height: 16px;
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  pointer-events: none;
}

.plinko-controls .field-suffix {
  position: absolute;
  top: 50%;
  right: 14px;
  transform: translateY(-50%);
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
  pointer-events: none;
}

.plinko-controls .field-buttons {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 4px;
  top: 50%;
  right: 5px;
  transform: translateY(-50%);
}

.plinko-controls .field-buttons button {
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

.plinko-controls .field-buttons button:hover:not(:disabled) {
  background: rgba(255, 188, 0, 0.12);
  color: var(--primary);
}

.plinko-controls .field-buttons button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Risk selector — risk-tinted segmented control (same recipe as Towers). */
.plinko-controls .risk-selector {
  width: 100%;
  height: 44px;
  display: flex;
  gap: 4px;
  padding: 4px;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
}

.plinko-controls .risk-selector button {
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
  transition: background 0.15s ease, color 0.15s ease;
}

.plinko-controls .risk-selector button.risk-easy   { --risk-rgb:  46, 213, 115; }
.plinko-controls .risk-selector button.risk-medium { --risk-rgb: 255, 188,   0; }
.plinko-controls .risk-selector button.risk-hard   { --risk-rgb: 255,  71,  87; }

.plinko-controls .risk-selector button:hover:not(:disabled):not(.active) {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.03);
}

.plinko-controls .risk-selector button.active {
  background: rgba(var(--risk-rgb), 0.14);
  color: rgb(var(--risk-rgb));
  box-shadow: inset 0 0 0 1px rgba(var(--risk-rgb), 0.35);
}

.plinko-controls .risk-selector button:disabled:not(.active) {
  opacity: 0.5;
  cursor: not-allowed;
}

.plinko-controls .button-primary {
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

.plinko-controls .button-primary:hover:not(:disabled) {
  background: var(--secondary);
}

.plinko-controls .button-primary:active:not(:disabled) {
  transform: scale(0.99);
}

.plinko-controls .button-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.plinko-controls .button-danger {
  width: 100%;
  height: 52px;
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #ffffff;
  background: var(--loss);
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.1s ease;
}

.plinko-controls .button-danger:hover {
  filter: brightness(1.08);
}

.plinko-controls .button-danger:active {
  transform: scale(0.99);
}

.plinko-controls .actions-info {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 8px;
  margin-top: auto;
  padding-top: 16px;
}

.plinko-controls .info-button {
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

.plinko-controls .info-button:hover {
  color: var(--primary);
  border-color: rgba(255, 188, 0, 0.3);
}

.plinko-controls .info-button svg {
  flex-shrink: 0;
}

@container main (max-width: 900px) {
  .plinko {
    padding: 16px 10px;
  }

  .plinko .plinko-container {
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .plinko-controls {
    width: 100%;
    max-width: 540px;
    padding: 16px;
  }
}
</style>
