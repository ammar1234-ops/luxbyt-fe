<template>
  <div class="cashier-page">
    <div class="cashier-hero">
      <div class="hero-left">
        <div class="hero-eyebrow">Cashier</div>
        <h1 class="hero-title">Fund your account</h1>
        <p class="hero-sub">
          Deposit instantly with crypto or Steam skins. Withdraw straight to your wallet — no holds, no fuss.
        </p>
      </div>
      <div class="hero-right">
        <div class="hero-balance">
          <div class="balance-label">Available balance</div>
          <div class="balance-amount">
            <img src="@/assets/img/coins.webp" alt="coins" />
            <AmountNumber v-bind:amount="authUser.user.balance" />
          </div>
        </div>
        <button v-on:click="openVault" class="hero-vault">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="12" cy="12" r="4" />
            <path d="M12 8v.01M12 16v.01M8 12h.01M16 12h.01" />
          </svg>
          <div class="vault-text">
            <span class="vault-label">Vault</span>
            <span class="vault-amount">
              <AmountNumber v-bind:amount="authUser.user.vault.amount" />
            </span>
          </div>
        </button>
      </div>
    </div>

    <div class="cashier-redeem">
      <div class="redeem-icon">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 12V8H4a2 2 0 0 1 0-4h12v4" />
          <path d="M4 6v14a2 2 0 0 0 2 2h14v-4" />
          <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
        </svg>
      </div>
      <input v-model="rewardsCode" type="text" placeholder="Have a creator code? Paste it here…" />
      <button v-on:click="rewardsClaimButton" class="redeem-btn">REDEEM</button>
    </div>

    <div class="cashier-card">
      <div class="card-tabs">
        <button class="card-tab" v-bind:class="{ active: tab === 'deposit' }" v-on:click="setTab('deposit')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
          Deposit
        </button>
        <button class="card-tab" v-bind:class="{ active: tab === 'withdraw' }" v-on:click="setTab('withdraw')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
          Withdraw
        </button>
      </div>

      <div v-if="tab === 'deposit'" class="method-strip">
        <button class="method-pill" v-bind:class="{ active: method === 'crypto' }" v-on:click="setMethod('crypto')">
          <span class="pill-dot"></span>Crypto
        </button>
        <button class="method-pill" v-bind:class="{ active: method === 'steam' }" v-on:click="setMethod('steam')">
          <span class="pill-dot"></span>Steam Skins
        </button>
      </div>

      <div v-if="tab === 'withdraw'" class="withdraw-hint">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
        <span>
          Want skins instead? Spend your balance directly on the
          <router-link to="/marketplace">Marketplace</router-link>.
        </span>
      </div>

      <transition name="fade" mode="out-in">
        <div class="card-content" v-bind:key="tab + '-' + method">
          <DepositCrypto v-if="tab === 'deposit' && method === 'crypto'" v-bind:tab="tab" />
          <DepositSteam v-else-if="tab === 'deposit' && method === 'steam'" v-bind:tab="tab" />
          <WithdrawCrypto v-else-if="tab === 'withdraw'" v-bind:tab="tab" />
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AmountNumber from "@/components/AmountNumber";
import DepositCrypto from "@/components/modalCashier/DepositCrypto.vue";
import DepositSteam from "@/components/modalCashier/DepositSteam.vue";
import WithdrawCrypto from "@/components/modalCashier/WithdrawCrypto.vue";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Cashier",
  components: { AmountNumber, DepositCrypto, DepositSteam, WithdrawCrypto },
  metaInfo: seoMeta({
    title: "Cashier",
    path: "/cashier",
    noindex: true,
  }),
  data() {
    return {
      tab: "deposit",
      method: "crypto",
      rewardsCode: null,
    };
  },
  computed: {
    ...mapGetters(["authUser"]),
  },
  methods: {
    ...mapActions(["notificationShow", "modalsSetShow", "modalsSetData"]),
    setTab(value) {
      this.tab = value;
      this.$router.replace({ query: { ...this.$route.query, tab: value } }).catch(() => { });
    },
    setMethod(value) {
      this.method = value;
    },
    openVault() {
      this.modalsSetShow("Vault");
    },
    rewardsClaimButton() {
      if (this.rewardsCode === null || this.rewardsCode.trim() === "") {
        this.notificationShow({ type: "error", message: "Your entered code is invalid." });
        return;
      }
      this.modalsSetData({ typeCaptcha: "affiliatesClaim", data: { code: this.rewardsCode } });
      this.modalsSetShow("Captcha");
    },
  },
  mounted() {
    const queryTab = this.$route && this.$route.query ? this.$route.query.tab : null;
    if (queryTab === "withdraw" || queryTab === "deposit") {
      this.tab = queryTab;
    }
    if (this.$route && this.$route.query && this.$route.query.ref) {
      this.rewardsCode = this.$route.query.ref;
    }
  },
};
</script>

<style scoped>
.cashier-page {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px 64px 24px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* ===== HERO ===== */
.cashier-hero {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: center;
  padding: 28px 30px;
  border-radius: 16px;
  background:
    radial-gradient(circle at 10% 0%, rgba(255, 188, 0, 0.18), transparent 55%),
    linear-gradient(135deg, #161616 0%, #0f0f0f 100%);
  border: 1px solid #1f1f1f;
  overflow: hidden;
}

.cashier-hero::after {
  content: "";
  position: absolute;
  top: -40px;
  right: -40px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 188, 0, 0.18), transparent 70%);
  pointer-events: none;
}

.hero-left {
  position: relative;
  z-index: 1;
}

.hero-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  color: #ffbc00;
  text-transform: uppercase;
}

.hero-title {
  margin: 6px 0 10px 0;
  font-size: 30px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.3px;
}

.hero-sub {
  margin: 0;
  font-size: 14px;
  color: #aaa;
  max-width: 460px;
  line-height: 1.5;
}

.hero-right {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: stretch;
  min-width: 220px;
}

.hero-balance {
  padding: 12px 16px;
  border-radius: 12px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
}

.balance-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #888;
}

.balance-amount {
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 22px;
  font-weight: 700;
  color: #ffbc00;
}

.balance-amount img {
  width: 22px;
  height: 22px;
}

.hero-vault {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 12px;
  background: rgba(255, 188, 0, 0.08);
  border: 1px solid rgba(255, 188, 0, 0.3);
  color: #ffbc00;
  cursor: pointer;
  transition: all 0.2s ease;
}

.hero-vault:hover {
  background: rgba(255, 188, 0, 0.14);
  border-color: rgba(255, 188, 0, 0.55);
  transform: translateY(-1px);
}

.vault-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.2;
}

.vault-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #ffbc00;
}

.vault-amount {
  font-size: 14px;
  font-weight: 700;
  color: #fff;
}

/* ===== REDEEM ===== */
.cashier-redeem {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 8px 8px 16px;
  border-radius: 12px;
  background: #141414;
  border: 1px solid #1f1f1f;
}

.redeem-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(255, 188, 0, 0.1);
  color: #ffbc00;
  flex-shrink: 0;
}

.cashier-redeem input {
  flex: 1;
  min-width: 0;
  height: 44px;
  background: transparent;
  border: none;
  color: #fff;
  font-size: 14px;
  outline: none;
}

.cashier-redeem input::placeholder {
  color: #666;
}

.redeem-btn {
  height: 44px;
  padding: 0 22px;
  border-radius: 8px;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  color: #1a1300;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.6px;
  border: none;
  cursor: pointer;
  transition: filter 0.2s ease, transform 0.2s ease;
}

.redeem-btn:hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
}

/* ===== CARD ===== */
.cashier-card {
  background: #141414;
  border: 1px solid #1f1f1f;
  border-radius: 16px;
  padding: 22px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.card-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
  padding: 6px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  border-radius: 12px;
}

.card-tab {
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 8px;
  background: transparent;
  color: #888;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.card-tab svg {
  fill: none;
  stroke: currentColor;
}

.card-tab:hover {
  color: #ffbc00;
  background: rgba(255, 188, 0, 0.06);
}

.card-tab.active {
  color: #1a1300;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.25);
}

.method-strip {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.method-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 16px;
  border-radius: 8px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  color: #999;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pill-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #444;
  transition: background 0.2s ease;
}

.method-pill:hover {
  border-color: rgba(255, 188, 0, 0.4);
  color: #fff;
}

.method-pill.active {
  background: rgba(255, 188, 0, 0.1);
  border-color: rgba(255, 188, 0, 0.55);
  color: #ffbc00;
}

.method-pill.active .pill-dot {
  background: #ffbc00;
  box-shadow: 0 0 8px rgba(255, 188, 0, 0.7);
}

.withdraw-hint {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: 10px;
  background: rgba(255, 188, 0, 0.06);
  border: 1px solid rgba(255, 188, 0, 0.2);
  color: #ddd;
  font-size: 13px;
  line-height: 1.5;
}

.withdraw-hint svg {
  flex-shrink: 0;
  color: #ffbc00;
}

.withdraw-hint a {
  color: #ffbc00;
  font-weight: 600;
  text-decoration: none;
}

.withdraw-hint a:hover {
  text-decoration: underline;
}

.card-content {
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  border-radius: 12px;
  padding: 18px;
  min-height: 240px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

/* ===== RESPONSIVE ===== */
@container main (max-width: 780px) {
  .cashier-hero {
    grid-template-columns: 1fr;
    padding: 24px 22px;
  }

  .hero-title {
    font-size: 26px;
  }

  .hero-right {
    flex-direction: row;
    min-width: 0;
  }

  .hero-balance,
  .hero-vault {
    flex: 1;
  }
}

@container main (max-width: 560px) {
  .cashier-page {
    padding: 18px 12px 48px 12px;
    gap: 16px;
  }

  .cashier-hero {
    padding: 20px 18px;
  }

  .hero-title {
    font-size: 22px;
  }

  .hero-sub {
    font-size: 13px;
  }

  .hero-right {
    flex-direction: column;
  }

  .cashier-redeem {
    padding: 6px 6px 6px 12px;
  }

  .redeem-btn {
    padding: 0 14px;
    font-size: 12px;
  }

  .cashier-card {
    padding: 16px;
  }

  .card-tab {
    height: 42px;
    font-size: 12px;
  }

  .card-content {
    padding: 14px;
  }
}
</style>
