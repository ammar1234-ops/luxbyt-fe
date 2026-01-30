<template>
  <div class="rain-tip" v-bind:class="{ 'dropdown-open': rainDropdownTip === true }">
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
      <div class="rain-amount">
        <div class="amount-title">RAIN AMOUNT</div>
        <div class="amount-number">
          <img src="@/assets/img/coins.webp" />
          <span>{{
            rainFormatValue(generalRain.site.amount).split(".")[0]
          }}</span>.{{ rainFormatValue(generalRain.site.amount).split(".")[1] }}
        </div>
      </div>
      <div class="rain-controls">
        <div class="rain-remain">
          <div class="rain-time-span">
            {{ parseInt(rainTimer.split(":")[0] / 10) }}
          </div>
          <div class="rain-time-span">{{ rainTimer.split(":")[0] % 10 }}</div>
          <span>:</span>
          <div class="rain-time-span">
            {{ parseInt(rainTimer.split(":")[1] / 10) }}
          </div>
          <div class="rain-time-span">{{ rainTimer.split(":")[1] % 10 }}</div>
        </div>
        <button v-on:click="rainSetDropdownTip(!rainDropdownTip)" class="button-toggle">
          <div class="button-inner">
            <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_113_286)">
                <path
                  d="M8.67843 2.05854C8.62017 2.05854 8.56182 2.0603 8.50351 2.06381C8.02515 0.933685 6.87739 0.167603 5.61161 0.167603C3.88612 0.167603 2.48233 1.5436 2.48233 3.23491C2.48233 3.24087 2.48233 3.24678 2.48238 3.25273C1.32501 3.33975 0.410278 4.29169 0.410278 5.44931C0.410278 6.66402 1.41745 7.65229 2.6554 7.65229H8.67838C10.2512 7.65229 11.5309 6.39759 11.5309 4.85541C11.5309 3.31319 10.2513 2.05854 8.67843 2.05854ZM8.67843 6.9198H2.65544C1.82139 6.9198 1.14281 6.26012 1.14281 5.44931C1.14281 4.63845 1.82139 3.97872 2.65544 3.97872C2.70691 3.97872 2.76415 3.98263 2.83549 3.99093C2.94854 4.00431 3.06129 3.96408 3.14064 3.88243C3.22 3.80083 3.25681 3.68695 3.24041 3.5743C3.22346 3.45812 3.21487 3.3439 3.21487 3.23486C3.21482 1.94749 4.29001 0.900088 5.61161 0.900088C6.66346 0.900088 7.60778 1.5855 7.90805 2.56683C7.96186 2.74258 8.13756 2.85143 8.31883 2.82086C8.437 2.80103 8.55796 2.79102 8.67838 2.79102C9.84733 2.79102 10.7984 3.71713 10.7984 4.85541C10.7984 5.99374 9.84738 6.9198 8.67843 6.9198Z"
                  fill="white" />
                <path
                  d="M2.20112 9.77541L3.25033 8.7262C3.39336 8.58317 3.39336 8.35127 3.25033 8.20829C3.1073 8.06526 2.87539 8.06526 2.73241 8.20829L1.6832 9.2575C1.54017 9.40053 1.54017 9.63243 1.6832 9.77546C1.75469 9.84695 1.84845 9.88275 1.94216 9.88275C2.03587 9.88265 2.12958 9.84691 2.20112 9.77541Z"
                  fill="white" />
                <path
                  d="M4.43948 9.77538L5.48859 8.72617C5.63162 8.58314 5.63157 8.35123 5.48854 8.2082C5.34546 8.06517 5.11361 8.06522 4.97058 8.20825L3.92146 9.25746C3.77843 9.40049 3.77848 9.6324 3.92146 9.77543C3.993 9.84692 4.08671 9.88266 4.18042 9.88266C4.27423 9.88261 4.36799 9.84687 4.43948 9.77538Z"
                  fill="white" />
                <path
                  d="M6.67771 9.77538L7.72682 8.72617C7.86985 8.58314 7.86981 8.35123 7.72682 8.2082C7.58375 8.06517 7.35189 8.06522 7.20886 8.20825L6.15974 9.25746C6.01671 9.40049 6.01676 9.6324 6.15974 9.77543C6.23128 9.84692 6.32499 9.88266 6.4187 9.88266C6.51246 9.88261 6.60622 9.84687 6.67771 9.77538Z"
                  fill="white" />
                <path
                  d="M9.44738 8.20822L8.39817 9.25743C8.25514 9.40046 8.25514 9.63237 8.39817 9.7754C8.46966 9.84689 8.56342 9.88268 8.65712 9.88268C8.75083 9.88268 8.84459 9.84694 8.91608 9.7754L9.96529 8.72618C10.1083 8.58315 10.1083 8.35125 9.96529 8.20827C9.82231 8.06519 9.59041 8.06519 9.44738 8.20822Z"
                  fill="white" />
                <path
                  d="M2.88611 9.89994L1.83699 10.9492C1.69396 11.0922 1.69401 11.3241 1.83699 11.4671C1.90853 11.5386 2.00224 11.5744 2.09595 11.5744C2.18971 11.5744 2.28342 11.5386 2.35496 11.4671L3.40407 10.4179C3.5471 10.2748 3.54705 10.0429 3.40402 9.89989C3.26104 9.75691 3.02914 9.75691 2.88611 9.89994Z"
                  fill="white" />
                <path
                  d="M5.13097 9.89994L4.08186 10.9492C3.93883 11.0922 3.93888 11.3241 4.08191 11.4671C4.15345 11.5386 4.24716 11.5744 4.34086 11.5744C4.43457 11.5744 4.52833 11.5386 4.59987 11.4671L5.64899 10.4179C5.79202 10.2748 5.79197 10.0429 5.64899 9.89989C5.50586 9.75691 5.274 9.75691 5.13097 9.89994Z"
                  fill="white" />
                <path
                  d="M7.37585 9.89994L6.32674 10.9492C6.18371 11.0922 6.18376 11.3241 6.32674 11.4671C6.39828 11.5386 6.49199 11.5744 6.5857 11.5744C6.6794 11.5744 6.77316 11.5386 6.8447 11.4671L7.89382 10.4179C8.03685 10.2748 8.0368 10.0429 7.89377 9.89989C7.75074 9.75691 7.51888 9.75691 7.37585 9.89994Z"
                  fill="white" />
              </g>
              <defs>
                <clipPath id="clip0_113_286">
                  <rect width="11.4068" height="11.4068" fill="white" transform="translate(0.267212 0.167603)" />
                </clipPath>
              </defs>
            </svg>

            Tip Rain
            <svg width="13" height="9" viewBox="0 0 13 9" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.2142 0.361328L6.5 5.07555L1.78577 0.361328L0 2.1471L6.5 8.6471L13 2.1471L11.2142 0.361328Z">
              </path>
            </svg>
          </div>
        </button>
      </div>
    </div>
    <div class="rain-window">
      <div class="window-content">
        Half of the rain pot is split evenly amongst players while the other
        half is split amongst levels
      </div>
      <div class="window-input">
        <input v-model="rainAmount" v-on:input="rainValidateInput" type="text" placeholder="Tip Amount" />
        <img src="@/assets/img/coins.webp" />
        <button v-on:click="rainTipButton" class="button-tip">
          <div class="button-content" key="content">Tip</div>
        </button>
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
      rainDropdownTip: false,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "modalsSetShow",
      "rainSetDropdownTip",
      "generalSendRainTipSocket",
    ]),
    rainSetDropdownTip(value) {
      this.rainDropdownTip = value;
    },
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
      this.rainSetDropdownTip(false);
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "authUser",
      "generalTimeDiff",
      "generalRain",
    ]),
  },
  created() {
    let self = this;
    document.addEventListener("click", function (event) {
      if (
        !self.$el.contains(event.target) &&
        event.path !== undefined &&
        event.path.some((element) => element._prevClass === "button-tip") ===
        false &&
        self.rainDropdownTip === true
      ) {
        self.rainSetDropdownTip(false);
      }
    });

    this.rainTimerInterval = setInterval(() => {
      this.rainStartTimer();
    }, 500);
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
  height: 100%;

  padding: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  border-radius: 13px;

  background: #151A23;
  background-size: cover;
  background-position: center;
  z-index: 12;
  box-shadow: 2px 2px 4px 2px #00000080;
}

.rain-layout .rain-back {
  position: absolute;
  left: 0px;
  top: 0px;
  height: 100%;
  fill: #fff;
  mix-blend-mode: overlay;
}

.rain-tip.dropdown-open button.button-toggle .button-inner svg:last-child {
  transform: rotate(180deg);
}

.rain-layout .rain-amount {
  width: 50%;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.rain-amount .amount-title {

  color: #9D6B26;
  font-family: ADLaM Display;
  font-size: 19px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
  /* letter-spacing: -0.48px; */
}

.rain-amount .amount-number {
  display: flex;
  gap: 5px;
  align-items: center;
  overflow: hidden;
  color: #ffffff;
  text-overflow: ellipsis;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.42px;
}

.rain-amount .amount-number img {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  margin-bottom: 2px;
  box-shadow: 0 0 5px 1px #00000081;
}

.rain-amount .amount-number span {
  overflow: hidden;
  color: #fff;
  text-overflow: ellipsis;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  font-family: Poppins;
  font-size: 30px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.33px;
  margin-right: -2px;
}

.rain-layout .rain-controls {
  width: 45%;
  display: flex;
  flex-direction: column;
  align-items: end;
  gap: 10px;
}

.rain-controls .rain-remain {
  width: 90%;
  border-radius: 7px;
  border: 1.5px dashed #9D6B26;
  /* background: linear-gradient(
      180deg,
      #00C74C00 0%,
      #00C74C1A 100%
    ),
    #100d14; */
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  padding: 5px;
}

.rain-remain .rain-time-span {
  background: #9D6B26;
  border-radius: 2.37642px;

  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  text-shadow: 1px 2px 2px #000000;
  font-size: 16px;
  font-weight: 600;
  width: 17px;
  height: 23px;
}

.rain-controls button.button-toggle {
  width: 90%;
  height: 33px;
  position: relative;
  background: #9D6B26;
  border-radius: 13px;
  z-index: 12;
  box-shadow: 2px 2px 4px 2px #00000080;
  /*transition: all 0.3s ease;*/
}

/* Frame 37971 */

.rain-controls button.button-toggle:hover {
  background: #2A1F0E;
}

.rain-controls button.button-toggle .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;

  font-size: 14px;

  color: #fff;
}

.rain-controls button.button-toggle .button-inner svg {
  fill: white;
  filter: drop-shadow(0px 3.833px 3.833px #0000003B);
  transition: all 0.2s ease;
}

.rain-tip .rain-window {
  position: absolute;
  width: 90%;
  height: 0px;
  top: 70px;
  /* left: 0px; */
  padding: 0 15px;
  transition: height 0.2s ease;
  overflow: hidden;
  border-radius: 15px;

  background: #151A23;
  box-shadow: 0 2px 4px 4px #00000063;
  z-index: 11;
}

.rain-tip.dropdown-open .rain-window {
  height: 190px;
  padding: 25px 10px 5px 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
}



.rain-tip .rain-window .window-content {
  color: #eee;
  font-family: Poppins;
  font-size: 13px;
  font-style: normal;
  /* font-weight: 300; */
  line-height: normal;
}

.rain-tip .rain-window .window-input {
  width: 100%;
  height: 48px;
  border-radius: 5px;

  background: #0E1318;

  position: relative;
}

.rain-tip .rain-window .window-input input {
  display: flex;
  width: 100%;
  height: 100%;
  padding: 9px 70px 9px 35px;
  justify-content: space-between;
  align-items: center;
  flex-shrink: 0;
  background: transparent;
  color: white;
}

.rain-tip .rain-window .window-input button {
  position: absolute;
  right: 5px;
  top: 0px;
  bottom: 0px;
  margin-top: auto;
  margin-bottom: auto;
  width: 50px;
  height: 30px;
  border-radius: 5px;
  background: #9D6B26;
  border-radius: 11px;
  box-shadow: 0px 1.472px 0px 0px #382d0c88;
  color: #fff;
  text-shadow: 0px 2.821px 2.821px #0000003B;
  font-family: Poppins;
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.331px;

}

.rain-tip .rain-window .window-input button:hover {
  background: #3D2A14;
}

.rain-tip .rain-window .window-input img {
  width: 17.525px;
  height: 17.525px;
  position: absolute;
  left: 10px;
  top: 0px;
  bottom: 0px;
  margin-top: auto;
  margin-bottom: auto;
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
