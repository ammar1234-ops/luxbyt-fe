<template>
  <div v-bind:class="{
    'crypto-deposit-element': true,
    'element-open': cryptoElement === currency,
  }">
    <!-- <button class="element-toggle" v-on:click="$parent.setCryptoElement(currency)">
      <div class="button-info">
        <img v-bind:src="require('@/assets/img/cashier/' + currency + '.png')" />
        {{ cashierGetName }}
      </div>
      <svg width="11" height="8" viewBox="0 0 11 9" xmlns="http://www.w3.org/2000/svg" class="icon-toggle">
        <path d="M5.5 9L10.2631 0.75H0.73686L5.5 9Z"></path>
      </svg>
    </button> -->
    <div class="element-accordion">
      <div class="accordion-inner">

        <div class="inner-info">
          <div class="info-title">
            Your {{ cashierGetName }} deposit address
          </div>
          <div class="inner-barcode">
            <transition name="fade" mode="out-in">
              <div v-if="cashierCryptoData.loading === true" class="qrcode-loading" key="loading"></div>
              <div v-else class="qrcode-content" key="data">
                <QRCode v-bind:value="cashierCryptoData.addresses[currency]"
                  v-bind:options="{ width: 140, height: 140, margin: 0 }" />
              </div>
            </transition>
          </div>

          <transition name="fade" mode="out-in">
            <div v-if="cashierCryptoData.loading === true" class="input-loading" key="loading"></div>
            <div v-else class="info-address" key="data">
              <div class="address-value">
                {{ cashierCryptoData.addresses[currency] }}
              </div>
              <button class="button-copy" v-on:click="addressCopyButton()">
                <svg width="30px" height="30px" viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"
                  stroke="#fff">
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                  <g id="SVGRepo_iconCarrier">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                      d="M17.676 14.248C17.676 15.8651 16.3651 17.176 14.748 17.176H7.428C5.81091 17.176 4.5 15.8651 4.5 14.248V6.928C4.5 5.31091 5.81091 4 7.428 4H14.748C16.3651 4 17.676 5.31091 17.676 6.928V14.248Z"
                      stroke="#fff" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M10.252 20H17.572C19.1891 20 20.5 18.689 20.5 17.072V9.75195" stroke="#fff"
                      stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"></path>
                  </g>
                </svg>
              </button>
            </div>
          </transition>

          <div v-if="currency === 'sol'" class="info-text">
            Only transfer SOL to this wallet using the Solana network. You will
            receive your funds after 30 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <div v-else-if="currency === 'btc'" class="info-text">
            Only transfer BTC to this wallet using the BTC network. You will
            receive your funds after 2 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <div v-else-if="currency === 'eth'" class="info-text">
            Only transfer ETH to this wallet using the ERC20 network. You will
            receive your funds after 10 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <div v-else-if="currency === 'ltc'" class="info-text">
            Only transfer LTC to this wallet using the LTC network. You will
            receive your funds after 3 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <div v-else-if="currency === 'doge'" class="info-text">
            Only transfer DOGE to this wallet using the DOGE network. You will
            receive your funds after 12 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <div v-else-if="currency === 'trx'" class="info-text">
            Only transfer TRX to this wallet using the TRX network. You will
            receive your funds after 10 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <div v-else-if="currency === 'usdt_trc20'" class="info-text">
            Only transfer USDT to this wallet using the ERC20 network. You will
            receive your funds after 15 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <div v-else-if="currency === 'usdt_erc20'" class="info-text">
            Only transfer USDT to this wallet using the ERC20 network. You will
            receive your funds after 15 confirmations. Pay attention to transaction fees. Any transaction below fee will
            result in a permanent loss of your funds.
          </div>
          <!-- <div class="info-exchange">
            <input v-model="tokenValue" placeholder="Enter token value" class="token-value" />
            <div class="usd-value">{{ usdValue }}1</div>
            <div class="crypto-value">{{ cryptoValue }}1<button class="button-copy" v-on:click="cryptoCopyButton()">
                <svg width="30px" height="30px" viewBox="0 -0.5 25 25" fill="none" xmlns="http://www.w3.org/2000/svg"
                  stroke="#fff">
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                  <g id="SVGRepo_iconCarrier">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                      d="M17.676 14.248C17.676 15.8651 16.3651 17.176 14.748 17.176H7.428C5.81091 17.176 4.5 15.8651 4.5 14.248V6.928C4.5 5.31091 5.81091 4 7.428 4H14.748C16.3651 4 17.676 5.31091 17.676 6.928V14.248Z"
                      stroke="#fff" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"></path>
                    <path d="M10.252 20H17.572C19.1891 20 20.5 18.689 20.5 17.072V9.75195" stroke="#fff"
                      stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"></path>
                  </g>
                </svg>
              </button></div>


          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import QRCode from "@/components/QRCode";

export default {
  name: "CashierCryptoDepositItem",
  components: {
    QRCode,
  },
  props: ["currency", "cryptoElement"],
  methods: {
    ...mapActions(["notificationShow", "cashierGetCryptoDataSocket"]),
    setCryptoElement(value) {
      this.cryptoElement = this.cryptoElement === value ? null : value;
    },
    addressCopyButton() {
      const el = document.createElement("textarea");
      el.value = this.cashierCryptoData.addresses[this.currency];
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);

      this.notificationShow({
        type: "success",
        message: "Copied to your clipboard.",
      });
    },
  },
  computed: {
    ...mapGetters(["cashierCryptoData"]),
    cashierGetName() {
      let name = this.currency.toUpperCase();

      if (this.currency === "sol") {
        name = "Solana";
      } else if (this.currency === "btc") {
        name = "Bitcoin";
      } else if (this.currency === "eth") {
        name = "Ethereum";
      } else if (this.currency === "ltc") {
        name = "Litecoin";
      } else if (this.currency === "usdt") {
        name = "Tether";
      } else if (this.currency === "trx") {
        name = "TRX";
      } else if (this.currency === "usdt_erc20") {
        name = "USDT (ERC20)";
      } else if (this.currency === "usdt_trc20") {
        name = "USDT (TRC20)";
      }

      return name;
    },
  },
};
</script>

<style scoped>
.crypto-deposit-element {
  width: 100%;
}

.crypto-deposit-element button.element-toggle {
  width: 100%;
  height: 66px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #212732;
}

.crypto-deposit-element button.element-toggle svg {
  height: 9px;
  fill: #626c7e;
  transition: all 0.3s ease;
}

.crypto-deposit-element.element-open button.element-toggle svg {
  fill: #fff;
  transform: rotate(180deg);
}

.crypto-deposit-element button.element-toggle .button-info {
  display: flex;
  align-items: center;

  font-size: 16px;

  color: #9c94aa;
  transition: all 0.3s ease;
}

.crypto-deposit-element.element-open button.element-toggle .button-info {
  color: #fff;
}

.crypto-deposit-element button.element-toggle .button-info img {
  width: 34px;
  height: 34px;
  margin-right: 12px;
  transition: all 0.3s ease;
  opacity: 0.5;
}

.crypto-deposit-element.element-open button.element-toggle .button-info img {
  opacity: 1;
}

.crypto-deposit-element .element-accordion {
  width: 100%;
  /* height: 0px; */
  overflow: hidden;
  transition: all 0.3s ease;
}

.crypto-deposit-element .element-accordion.slide-enter-active,
.crypto-deposit-element .element-accordion.slide-leave-active {
  overflow: hidden;
  transition: height 0.2s ease;
}

.crypto-deposit-element .element-accordion.slide-enter-to,
.crypto-deposit-element .element-accordion.slide-leave {
  height: 168px;
}

.crypto-deposit-element .element-accordion.slide-enter,
.crypto-deposit-element .element-accordion.slide-leave-to {
  height: 0;
}

.crypto-deposit-element .accordion-inner {
  width: 100%;
  max-width: 768px;
  display: flex;
  align-items: center;
}

.crypto-deposit-element .inner-barcode {
  width: 152px;
  height: 152px;
  display: flex;
  border-radius: 12px;
  background: #fff;
  padding: 7px;
  margin: 5px;
}

.crypto-deposit-element .inner-barcode .qrcode-content {
  width: 100%;
  height: 100%;

}

.crypto-deposit-element .inner-barcode .qrcode-content canvas {
  width: 100% !important;
  height: 100% !important;
}

.crypto-deposit-element .inner-info {
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

}

.crypto-deposit-element .info-title {
  font-size: 14px;

  color: #fff;
}

.crypto-deposit-element .info-address {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: space-between;
  background: #0d0d0d;
  padding: 5px;
  font-size: small;
  border-radius: 10px;


}

.crypto-deposit-element button.button-copy {
  padding: 3px;
  margin-left: 2px;
  /* padding: 0 30px; */
  border-radius: 3px;

  font-size: 12px;
  display: flex;
  justify-content: center;
  align-content: center;
  color: #fff;
  background: #060606;
  border-radius: 9.583px;
}

.crypto-deposit-element .address-value {
  -ms-word-break: break-all;
  word-break: break-all;
  word-break: break-word;
  text-decoration: underline;
  font-weight: 300;
  color: #ffffff;
}

.crypto-deposit-element .info-text {
  padding: 0 10px;
  font-size: 14px;
  font-weight: 300;
  color: #ccc;
}

.crypto-deposit-element .info-exchange {
  width: 100%;
  height: 46px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #fff;
}


.crypto-deposit-element .info-exchange .token-value,
.crypto-deposit-element .info-exchange .usd-value,
.crypto-deposit-element .info-exchange .crypto-value {
  background: #060606;
  height: 100%;
  padding: 5px;
  height: 100%;
  border-radius: 10px;
  width: 30%;
  align-items: center;
  text-align: center;
  color: #fff;
}

.crypto-deposit-element .info-exchange .token-value {
  background: #0d0d0d;
}

.crypto-deposit-element .info-exchange .crypto-value {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

.deposit-crypto {
  width: 100%;
  margin-top: 35px;
}

.deposit-crypto .crypto-title {
  display: flex;
  align-items: center;
}

.deposit-crypto .title-value {
  font-size: 20px;

  color: #323743;
}

.deposit-crypto .title-value span {
  font-size: 26px;
}

.deposit-crypto .title-bonus {
  height: 26px;
  display: flex;
  align-items: center;
  margin-left: 12px;
  padding: 0 8px;
  border-radius: 5px;
  font-size: 12px;

  color: #fff;
  background: #fd3b31;
}

.deposit-crypto .crypto-loading {
  width: 100%;
}

.deposit-crypto .crypto-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.deposit-crypto .crypto-loading.fade-leave-to {
  opacity: 0;
}

.deposit-crypto .loading-element {
  width: 100%;
  height: 66px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #212732;
}

.deposit-crypto .element-image {
  width: 34px;
  height: 34px;
  position: relative;
  margin-right: 12px;
  border-radius: 50%;
  background: #0d0d0d;
  overflow: hidden;
}

.deposit-crypto .element-name {
  width: 80px;
  height: 20px;
  position: relative;
  border-radius: 3px;
  background: #0d0d0d;
  overflow: hidden;
}

.deposit-crypto .element-image:after,
.deposit-crypto .element-name:after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation-f970d946;
  animation-duration: 1s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(90deg,
      hsla(0, 0%, 100%, 0) 0,
      hsla(0, 0%, 100%, 0.1) 50%,
      hsla(0, 0%, 100%, 0));
}

@keyframes loading_animation-f970d946 {
  0% {
    transform: translateX(-100%);
  }

  50% {
    transform: translateX(100%);
  }

  to {
    transform: translateX(100%);
  }
}

.deposit-crypto .crypto-content {
  width: 100%;
}

.deposit-crypto .crypto-content.fade-enter-active {
  transition: opacity 0.5s;
}

.deposit-crypto .crypto-content.fade-enter-from {
  opacity: 0;
}


.inner-barcode .qrcode-loading {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
}

.inner-barcode .qrcode-loading::after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation;
  animation-duration: 1s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(to right, #dddddd 0%, #aaaaaa 50%, #dddddd 100%);
}

.inner-barcode .qrcode-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.inner-barcode .qrcode-loading.fade-leave-to {
  opacity: 0;
}

.inner-info .input-loading {
  width: 100%;
  height: 100%;
  min-height: 30px;
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  clip-path: polygon(13px 0,
      calc(100% - 13px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 13px) 100%,
      13px 100%,
      0 75%,
      0 25%);
}

.inner-info .input-loading::after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation;
  animation-duration: 1s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(to right,
      #ffffff00 0%,
      #FFFFFF1A 50%,
      #ffffff00 100%);
}

.inner-info .input-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.inner-info .input-loading.fade-leave-to {
  opacity: 0;
}
</style>
