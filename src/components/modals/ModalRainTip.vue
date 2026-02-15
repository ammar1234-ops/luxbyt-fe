<template>
  <div class="modal-rain-tip">
    <div class="tip-close">
      <button v-on:click="modalsSetShow(null)">
        <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z">
          </path>
        </svg>
        CLOSE
      </button>
    </div>
    <div class="tip-content">
      <div class="content-title">TIP RAIN</div>
      <div class="content-info">
        Half of the rain pot is split evenly amongst players while the other half is split amongst levels.
      </div>
      <div class="content-input">
        <img src="@/assets/img/coins.webp" alt="coins-image" class="input-icon" />
        <input v-model="rainAmount" v-on:input="rainValidateInput" type="text" placeholder="Tip Amount" />
        <button v-on:click="rainTipButton" class="button-tip">
          <div class="button-content">Tip</div>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "ModalRainTip",
  data() {
    return {
      rainAmount: "",
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "modalsSetShow",
      "generalSendRainTipSocket",
    ]),
    rainFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    rainValidateInput() {
      this.rainAmount = this.rainAmount.replace(/[^\d.]/g, "");
    },
    rainTipButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const amount = Math.floor(this.rainAmount * 1000);

      if (amount === undefined || isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Your entered rain tip amount is invalid.",
        });
        return;
      }

      const data = { amount: amount };
      this.generalSendRainTipSocket(data);

      this.rainAmount = "";
      this.modalsSetShow(null);
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading"]),
  },
};
</script>

<style scoped>
.modal-rain-tip {
  width: 620px;
  position: relative;
  display: flex;
  justify-content: center;
  padding: 25px 0 44px 0;
  border-radius: 18px;
  background: #222835;
  border-top: 32px solid #222835;
  border-bottom: 32px solid #222835;
}

.modal-rain-tip .tip-close {
  position: absolute;
  top: -14px;
  right: 12px;
}

.modal-rain-tip .tip-close button {
  height: 27px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;
  font-size: 12px;
  color: #9D6B26;
}

.modal-rain-tip .tip-close button:hover {
  color: #fff;
}

.modal-rain-tip .tip-close button svg {
  margin-right: 8px;
  fill: #9D6B26;
  transition: all 0.3s ease;
}

.modal-rain-tip .tip-close button:hover svg {
  fill: #fff;
}

.modal-rain-tip .tip-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 30px;
}

.modal-rain-tip .content-title {
  font-size: 26px;
  color: #9D6B26;
  font-family: ADLaM Display;
  font-weight: 400;
}

.modal-rain-tip .content-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 15px;
  font-size: 13px;
  color: #eee;
  text-align: center;
  line-height: 1.5;
}

.modal-rain-tip .content-input {
  width: 100%;
  max-width: 370px;
  height: 48px;
  border-radius: 5px;
  background: #151A23;
  position: relative;
  margin-top: 25px;
  display: flex;
  align-items: center;
}

.modal-rain-tip .content-input input {
  flex: 1;
  height: 100%;
  padding: 0 70px 0 35px;
  background: transparent;
  color: white;
  border: none;
  font-size: 13px;
}

.modal-rain-tip .content-input input::-moz-placeholder {
  font-size: 13px;
  color: #596076;
}

.modal-rain-tip .content-input input::placeholder {
  font-size: 13px;
  color: #596076;
}

.modal-rain-tip .content-input img.input-icon {
  width: 17.525px;
  height: 17.525px;
  position: absolute;
  left: 10px;
}

.modal-rain-tip .content-input button.button-tip {
  position: absolute;
  right: 5px;
  width: 50px;
  height: 30px;
  border-radius: 11px;
  background: #9D6B26;
  box-shadow: 0px 1.472px 0px 0px #382d0c88;
  color: #fff;
  text-shadow: 0px 2.821px 2.821px #0000003B;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.331px;
  border: none;
  cursor: pointer;
}

.modal-rain-tip .content-input button.button-tip:hover {
  background: #3D2A14;
}

@media only screen and (max-width: 650px) {
  .modal-rain-tip {
    width: 100%;
  }
}

@media only screen and (max-width: 450px) {
  .modal-rain-tip .tip-content {
    padding: 0 20px;
  }

  .modal-rain-tip .content-input {
    width: 100%;
  }
}
</style>

