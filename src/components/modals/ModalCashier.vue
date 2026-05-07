<template>
  <div class="modal-cashier">
    <div class="top-container">
      <div class="cashier-close">
        <button v-on:click="modalsSetShow(null)">
          <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z">
            </path>
          </svg>
          CLOSE
        </button>
      </div>
    </div>
    <div class="cashier-header">
      <div class="modal-cashier-title">CASHIER</div>
    </div>
    <div class="cashier-redeem">
      <input v-model="rewardsCode" type="text" class="cashier-redeem-input"
        placeholder="Enter your creator code here" />
      <button v-on:click="rewardsClaimButton()" class="cashier-redeem-button">REDEEM</button>
    </div>

    <div class="cashier-option-tabs">
      <button v-on:click="modalSetTab('deposit')" class="cashier-option-tab"
        v-bind:class="{ active: modalTab === 'deposit' }">DEPOSIT</button>
      <button v-on:click="modalSetTab('withdraw')" class="cashier-option-tab"
        v-bind:class="{ active: modalTab === 'withdraw' }">WITHDRAW</button>
      <button v-on:click="modalSetTab('vault')" class="cashier-option-tab"
        v-bind:class="{ active: modalTab === 'vault' }">Vault</button>
      <!-- <button v-on:click="modalSetTab('promo')" class="cashier-option-tab"
        v-bind:class="{ active: modalTab === 'promo' }">PROMO</button> -->
    </div>
    <div v-if="modalTab === 'deposit'" class="cashier-method-tabs">
      <button
        type="button"
        class="cashier-method-tab"
        :class="{ active: modalMethod === 'crypto' }"
        v-on:click="modalSetMethod('crypto')"
      >Crypto</button>
      <button
        type="button"
        class="cashier-method-tab"
        :class="{ active: modalMethod === 'steam' }"
        v-on:click="modalSetMethod('steam')"
      >Steam Skins</button>
    </div>
    <div v-if="modalTab === 'withdraw'" class="cashier-marketplace-hint">
      Looking to withdraw skins? Browse the
      <router-link to="/marketplace" v-on:click.native="modalsSetShow(null)">Marketplace</router-link>
      and pay directly with your balance.
    </div>
    <div class="cashier-content">
      <DepositCrypto v-if="modalTab === 'deposit' && modalMethod === 'crypto'" v-bind:tab="modalTab" />
      <DepositSteam v-else-if="modalTab === 'deposit' && modalMethod === 'steam'" v-bind:tab="modalTab" />
      <WithdrawCrypto v-else-if="modalTab === 'withdraw'" v-bind:tab="modalTab" />
      <vault v-else-if="modalTab === 'vault'" v-bind:tab="modalTab" />
      <!-- <PromoClaim v-else-if="modalTab === 'promo'" v-bind:tab="modalTab" /> -->
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

import DepositCrypto from "../modalCashier/DepositCrypto.vue";
import WithdrawCrypto from "../modalCashier/WithdrawCrypto.vue";
import DepositSteam from "../modalCashier/DepositSteam.vue";
import PromoClaim from "../modalCashier/PromoClaim.vue";
import Vault from "../modalCashier/Vault.vue";

export default {
  name: "ModalCashier",
  components: {
    DepositCrypto,
    WithdrawCrypto,
    DepositSteam,
    PromoClaim,
    Vault
  },
  data() {
    return {
      modalTab: "deposit",
      modalMethod: "crypto",
      rewardsCode: null,
    };
  },
  methods: {
    ...mapActions(["notificationShow", "modalsSetShow", "modalsSetData"]),
    modalSetTab(tab) {
      this.modalTab = tab;
    },
    modalSetMethod(method) {
      this.modalMethod = method;
    },
    rewardsClaimButton() {
      if (this.rewardsCode === null || this.rewardsCode.trim() === "") {
        this.notificationShow({
          type: "error",
          message: "Your entered code is invalid.",
        });
        return;
      }

      this.modalsSetData({
        typeCaptcha: "affiliatesClaim",
        data: { code: this.rewardsCode },
      });
      this.modalsSetShow("Captcha");
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "modalsData"]),
  },
  mounted() {
    // Get the query parameter 'a' using Vue Router
    if (this.$route && this.$route.query) {
      this.rewardsCode = this.$route.query.ref || "";
      // console.log(this.rewardsCode);
    }
  },
};
</script>

<style scoped>
.modal-cashier {
  width: 500px;
  max-width: 100%;
  /* height: 800px; */
  max-height: 80vh;
  padding: 20px 20px 15px 20px;
  border-radius: 15px;
  background: #141414;
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
  box-sizing: border-box;
}

.modal-cashier .top-container {
  display: flex;
  justify-content: flex-end;
  position: absolute;
  width: calc(100% - 40px);
  top: 14px;
}

.top-container .cashier-close button {
  height: 27px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;
  font-size: 12px;
  color: #ffbc00;
}

.top-container .cashier-close button:hover {
  color: #fff;
}

.top-container .cashier-close button svg {
  margin-right: 8px;
  fill: #ffbc00;
  transition: all 0.3s ease;
}

.modal-cashier .cashier-header {
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
}

.modal-cashier .modal-cashier-title {
  font-size: 32px;
  color: #ffbc00;
  margin-bottom: 5px;
  text-align: center;
}

.modal-cashier .cashier-redeem {
  display: flex;
  align-items: center;
  width: 100%;
  /* width: calc(100% - 150px); */
}

.modal-cashier .cashier-redeem-input {
  width: calc(100% - 90px);
  height: 46px;
  border-radius: 5px;
  color: #ffffff;
  background: #0d0d0d;
  font-size: 16px;
  padding: 10px;
  border: none;
}

.modal-cashier button.cashier-redeem-button {
  width: 80px;
  height: 46px;
  font-size: 16px;
  border: none;
  margin-left: 10px;
  color: #ffffff;
  background: #ffbc00;
  border-radius: 9.583px;
}

.modal-cashier .cashier-redeem-button:hover {
  background: #ffbc00;
  cursor: pointer;
}

.modal-cashier .cashier-option-tabs {
  display: flex;
  height: 50px;
  justify-content: space-between;
  /* margin-top: 10px; */
  background: #0d0d0d49;
  border-radius: 10px;
  padding: 5px;
}

.modal-cashier .cashier-option-tabs .cashier-option-tab {
  font-size: 16px;
  color: #eee;
  width: 30%;
  background: #0d0d0d;
  border-radius: 5px;
  text-align: center;
}

.modal-cashier .cashier-option-tabs .cashier-option-tab:hover {
  background: #1a1a1a;
  color: #ccc;
  cursor: pointer;
}

.modal-cashier .cashier-option-tabs .cashier-option-tab.active {
  background: transparent;
  cursor: pointer;
}

.modal-cashier .cashier-content {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.modal-cashier .cashier-method-tabs {
  display: flex;
  gap: 8px;
  margin-top: 4px;
}

.modal-cashier .cashier-method-tabs .cashier-method-tab {
  height: 32px;
  padding: 0 14px;
  border-radius: 5px;
  background: #1a2632;
  color: #cabfdd;
  font-size: 12px;
  font-weight: 600;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.modal-cashier .cashier-marketplace-hint {
  margin-top: 6px;
  padding: 10px 12px;
  background: #0d0d0d49;
  border-radius: 6px;
  color: #cabfdd;
  font-size: 12px;
  line-height: 1.4;
}

.modal-cashier .cashier-marketplace-hint a {
  color: #b4ff00;
  font-weight: 600;
  text-decoration: none;
}

.modal-cashier .cashier-marketplace-hint a:hover {
  text-decoration: underline;
}

.modal-cashier .cashier-method-tabs .cashier-method-tab.active {
  border-color: #b4ff00;
  color: #fff;
}
</style>
