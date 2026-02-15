<template>
  <div class="rain-tip">
    <div class="rain-system" v-on:click="modalsSetShow('RainSystem')">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 36 36">
        <path fill="#8767AC" d="M36 1C16.118 1 1 16.118 1 36h17.042c0-9.917 8.042-17.958 17.958-17.958V1z" />
        <path fill="#EB2027" d="M0 35.999h3.042c0-18.189 14.734-32.935 32.917-32.957V0C16.095.023 0 16.131 0 35.999z" />
        <path fill="#F19020"
          d="M3.083 36h3C6.083 19.468 19.473 6.065 36 6.043v-3C17.817 3.065 3.083 17.811 3.083 36z" />
        <path fill="#FFCB4C" d="M6.083 36h3C9.083 21.125 21.13 9.065 36 9.043v-3C19.473 6.065 6.083 19.468 6.083 36z" />
        <path fill="#5C903F"
          d="M9.083 36h3c0-13.217 10.705-23.935 23.917-23.957v-3C21.13 9.065 9.083 21.125 9.083 36z" />
        <path fill="#226798"
          d="M12.083 36h3c0-11.56 9.362-20.934 20.917-20.956v-3.001C22.788 12.065 12.083 22.783 12.083 36z" />
      </svg>
    </div>
    <div class="rain-layout">
      <div class="rain-background-pattern"></div>
      <div class="rain-content">
        <div class="rain-amount">
          <div class="amount-number">
            <img src="@/assets/img/coins.webp" class="amount-icon" />
            <span>{{
              rainFormatValue(generalRain.site.amount).split(".")[0]
            }}</span>.{{ rainFormatValue(generalRain.site.amount).split(".")[1] }}
          </div>
          <div class="amount-title">RAIN POOL</div>
        </div>
        <div class="rain-controls">
          <div class="rain-buttons">
            <button v-on:click="rainTipModalButton" class="button-tip">
              <div class="button-inner">
                <svg width="20" height="18" viewBox="0 0 20 18" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19.3823 0.5L0.617671 0.5C0.475984 0.500077 0.340129 0.544337 0.239941 0.623059C0.139754 0.701781 0.0834259 0.80853 0.0833282 0.91986L0.0833282 5.74681C0.0834259 5.85814 0.139754 5.96489 0.239941 6.04361C0.340129 6.12233 0.475984 6.16659 0.617671 6.16667L3.72423 6.16667C3.90317 5.67178 4.21057 5.21137 4.62709 4.81443L2.45655 4.81443C2.28806 4.81454 2.12637 4.7622 2.00689 4.66886C1.8874 4.57551 1.81985 4.44877 1.81902 4.31639L1.81902 2.35028C1.81908 2.21744 1.88626 2.09005 2.00581 1.99611C2.12536 1.90218 2.28748 1.84939 2.45655 1.84934L17.4771 1.84934C17.6462 1.84939 17.8083 1.90218 17.9278 1.99611C18.0474 2.09005 18.1146 2.21744 18.1146 2.35028V4.31639C18.1138 4.44877 18.0463 4.57551 17.9268 4.66886C17.8073 4.7622 17.6456 4.81454 17.4771 4.81443H15.3729C15.7892 5.21194 16.0977 5.6721 16.2794 6.16667H19.3823C19.524 6.16659 19.6599 6.12233 19.76 6.04361C19.8602 5.96489 19.9166 5.85814 19.9167 5.74681V0.91986C19.9166 0.80853 19.8602 0.701781 19.76 0.623059C19.6599 0.544337 19.524 0.500077 19.3823 0.5Z" fill="white"/>
                  <path d="M10 15.0431C13.7916 15.0431 16.8654 13.0561 16.8654 10.6049C16.8654 8.15372 13.7916 6.16666 10 6.16666C6.20835 6.16666 3.13461 8.15372 3.13461 10.6049C3.13461 13.0561 6.20835 15.0431 10 15.0431Z" fill="white"/>
                  <path d="M16.8654 12.9969V13.0618C16.8654 15.515 13.7939 17.5 10 17.5C6.20609 17.5 3.13461 15.515 3.13461 13.0618V12.9969C4.43323 14.6396 7.02603 15.7636 10 15.7636C12.974 15.7636 15.5668 14.6396 16.8654 12.9969Z" fill="white"/>
                </svg>
              </div>
            </button>
            <button v-on:click="rainJoinButton" class="button-join" v-bind:disabled="generalRain.active === null">
              <div class="button-inner">Join</div>
            </button>
          </div>
        </div>
      </div>
      <div class="rain-progress-bar">
        <div class="progress-fill" v-bind:style="{ width: rainProgressPercentage + '%' }"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconRain from "@/components/icons/IconRain";
import IconDropdown from "@/components/icons/IconDropdown";
import IconTimer from "@/components/icons/IconTimer";

export default {
  name: "RainTipDropdown",
  components: {
    IconRain,
    IconDropdown,
    IconTimer,
  },
  data() {
    return {
      rainTimerInterval: null,
      rainTimer: "00:00",
      rainAmount: "",
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "modalsSetShow",
      "modalsSetData",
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
    rainStartTimer() {
      const endingTime =
        new Date(this.generalRain.site.updatedAt).getTime() +
        1000 * 60 * (this.generalRain.site.state === "running" ? 2 : 30);
      let timeLeft = Math.floor(
        (endingTime - (new Date().getTime() + this.generalTimeDiff)) / 1000
      );
      timeLeft =
        this.generalRain.site.state === "pending"
          ? 60 * 2
          : timeLeft <= 0
            ? 0
            : timeLeft;

      let timeMinutes = Math.floor((timeLeft % (60 * 60)) / 60);
      timeMinutes = timeMinutes < 10 ? "0" + timeMinutes : timeMinutes;
      let timeSeconds = Math.floor(timeLeft % 60);
      timeSeconds = timeSeconds < 10 ? "0" + timeSeconds : timeSeconds;

      this.rainTimer = timeMinutes.toString() + ":" + timeSeconds.toString();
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

      this.rainAmount = null;
      this.modalsSetShow(null);
    },
    rainTipModalButton() {
      this.modalsSetData({ type: "rainTip", data: {} });
      this.modalsSetShow("RainTip");
    },
    rainJoinButton() {
      if (this.generalRain.active === null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      this.modalsSetData({ typeCaptcha: "rainJoin", data: {} });
      this.modalsSetShow("Captcha");
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "authUser",
      "generalTimeDiff",
      "generalRain",
    ]),
    rainProgressPercentage() {
      const endingTime =
        new Date(this.generalRain.site.updatedAt).getTime() +
        1000 * 60 * (this.generalRain.site.state === "running" ? 2 : 30);
      const totalTime = this.generalRain.site.state === "running" ? 2 * 60 : 30 * 60;
      let timeLeft = Math.floor(
        (endingTime - (new Date().getTime() + this.generalTimeDiff)) / 1000
      );
      timeLeft =
        this.generalRain.site.state === "pending"
          ? 60 * 2
          : timeLeft <= 0
            ? 0
            : timeLeft;
      
      const elapsed = totalTime - timeLeft;
      const percentage = Math.max(0, Math.min(100, (elapsed / totalTime) * 100));
      return percentage;
    },
  },
  created() {
    this.rainTimerInterval = setInterval(() => {
      this.rainStartTimer();
    }, 500);
  },
  beforeDestroy() {
    if (this.rainTimerInterval !== null) {
      clearInterval(this.rainTimerInterval);
    }
  },
};
</script>

<style scoped>
.rain-tip {
  width: 100%;
  min-height: 100px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 6px;
}

.rain-system {
  position: absolute;
  cursor: pointer;
  z-index: 15;
  left: 32%;
  height: 0%;
  transition: transform 0.3s ease;
  display: none;
}

.rain-system svg {
  transform: scale(1.15);
  animation: sparkle 1.5s infinite;
  /* Animation effect */
}

@keyframes sparkle {
  0% {
    filter: drop-shadow(0 0 5px #FFFFFF80);
    transform: scale(1);
  }

  100% {
    filter: drop-shadow(0 0 15px #FFFFFF);
    transform: scale(1.05);
    /* Slightly increase size */
  }
}

.rain-layout {
  width: calc(100% - 20px);
  min-height: 96px;
  padding: 14px 16px 10px 16px;
  display: flex;
  flex-direction: column;
  position: relative;
  background: rgba(21, 26, 35, 1);
  z-index: 12;
  box-shadow: 2px 2px 4px 2px #00000080;
  overflow: hidden;
}

.rain-background-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.12;
  background-image: 
    radial-gradient(circle at 15% 25%, rgba(255, 215, 0, 0.2) 0%, transparent 40%),
    radial-gradient(circle at 85% 75%, rgba(255, 215, 0, 0.15) 0%, transparent 40%);
  pointer-events: none;
}

.rain-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  position: relative;
  z-index: 1;
}

.rain-layout .rain-amount {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  position: relative;
  flex: 1;
}

.rain-amount .amount-number {
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1;
  color: #fff;
}

.rain-amount .amount-number .amount-icon {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.3);
}

.rain-amount .amount-number span {
  color: #fff;
  font-family: Poppins, sans-serif;
  font-size: 36px;
  font-style: normal;
  font-weight: 700;
  line-height: 1;
  letter-spacing: -1px;
  text-shadow: 0px 2px 6px rgba(0, 0, 0, 0.5);
}

.rain-amount .amount-title {
  color: #9D6B26;
  font-family: ADLaM Display, sans-serif;
  font-size: 13px;
  font-style: normal;
  font-weight: 400;
  line-height: 1.2;
  margin-top: 4px;
  letter-spacing: 0.5px;
}

.rain-layout .rain-controls {
  display: flex;
  align-items: center;
  margin-top: 4px;
}

.rain-controls .rain-buttons {
  display: flex;
  gap: 10px;
  align-items: center;
}

.rain-controls .rain-buttons button {
  height: 36px;
  position: relative;
  border-radius: 8px;
  z-index: 12;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.4);
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.rain-controls .rain-buttons button.button-tip {
  background: #2A2A2A;
  width: 36px;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.rain-controls .rain-buttons button.button-tip:hover {
  background: #3A3A3A;
  transform: scale(1.05);
}

.rain-controls .rain-buttons button.button-join {
  background: #00C74D;
  padding: 0 18px;
  min-width: 70px;
}

.rain-controls .rain-buttons button.button-join:hover:not(:disabled) {
  background: #00A03D;
  transform: scale(1.05);
}

.rain-controls .rain-buttons button.button-join:disabled {
  background: #006B2E;
  cursor: not-allowed;
}

.rain-controls .rain-buttons button.button-join:disabled:hover {
  transform: none;
  background: #006B2E;
  cursor: not-allowed;
}

.rain-controls .rain-buttons button .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 13px;
  color: #fff;
  font-weight: 600;
  font-family: Poppins, sans-serif;
}

.rain-controls .rain-buttons button .button-inner svg {
  width: 20px;
  height: 18px;
}

.rain-progress-bar {
  width: 100%;
  height: 3px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0;
  overflow: hidden;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 2;
}

.rain-progress-bar .progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #FFD700 0%, #FFA500 50%, #FFD700 100%);
  background-size: 200% 100%;
  border-radius: 0;
  transition: width 0.3s ease;
  box-shadow: 
    0px 0px 8px rgba(255, 215, 0, 0.8),
    0px 0px 12px rgba(255, 165, 0, 0.6),
    0px 0px 16px rgba(255, 215, 0, 0.4);
  animation: progressGlow 2s ease-in-out infinite;
}

@keyframes progressGlow {
  0%, 100% {
    box-shadow: 
      0px 0px 8px rgba(255, 215, 0, 0.8),
      0px 0px 12px rgba(255, 165, 0, 0.6),
      0px 0px 16px rgba(255, 215, 0, 0.4);
  }
  50% {
    box-shadow: 
      0px 0px 12px rgba(255, 215, 0, 1),
      0px 0px 18px rgba(255, 165, 0, 0.8),
      0px 0px 24px rgba(255, 215, 0, 0.6);
  }
}


/* 
@media only screen and (max-width: 640px) {
  .rain-tip {
    margin-top: 0px;
  }

  .rain-layout {
    padding: 7px 9px;
  }

  .rain-layout .rain-amount {
    gap: 5px;
  }

  .rain-amount .amount-title {
    font-size: 12px;
  }

  .rain-amount .amount-number {
    gap: 5px;
    font-size: 10px;
  }

  .rain-amount .amount-number img {
    width: 13px;
    height: 13px;
    margin-bottom: 1px;
  }

  .rain-amount .amount-number span {
    font-size: 12px;
  }

  .rain-layout .rain-controls {
    gap: 5px;
  }

  .rain-controls .rain-remain {
    padding: 2px 3px;
  }

  .rain-remain .rain-time-span {
    font-size: 10px;
    width: 16px;
    height: 21px;
  }

  .rain-controls button.button-toggle {
    width: 100%;
    height: 31px;
  }

  .rain-controls button.button-toggle .button-inner {
    font-size: 12px;
  }

  .rain-tip.dropdown-open .rain-window {
    height: 135px;
    padding: 20px 10px 0px 10px;
    gap: 7px;
  }

  .rain-tip .rain-window .window-input {
    height: 42px;
  }

  .rain-tip .rain-window .window-input button {
    width: 50px;
    height: 28px;
    font-size: 11px;
  }
} */
</style>
