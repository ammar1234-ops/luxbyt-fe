<template>
  <div class="roll-controls">
    <div class="controls-bet-amount-title">Bet Amount</div>
    <div class="controls-amount">
      <input v-model="rollAmount" v-on:input="rollValidateInput" type="text" placeholder="Enter Amount" />
      <img src="@/assets/img/coins.webp" alt="icon" />
      <div class="amount-buttons">
        <button v-on:click="rollSetAmount('clear')">
          <div class="button-inner">CLEAR</div>
        </button>
        <button v-on:click="rollSetAmount('+10')" class="button-add">
          <div class="button-inner">+10</div>
        </button>
        <button v-on:click="rollSetAmount('1/2')">
          <div class="button-inner">1/2</div>
        </button>
        <button v-on:click="rollSetAmount('2x')">
          <div class="button-inner">2x</div>
        </button>
        <button v-on:click="rollSetAmount('max')" class="button-max">
          <div class="button-inner">MAX</div>
        </button>
      </div>
    </div>
    <div class="controls-multiplier">Multiplier</div>
    <div class="controls-bet">
      <div class="bet-multiplier">
        <input v-model="rollMultiplier" v-on:input="rollValidateMulti" type="text" placeholder="Enter Multiplier" />
        <div class="multiplier-buttons">
          <button v-on:click="rollSetMultiplier('increase')">
            <img src="@/assets/img/iconup.png" alt="up" />
          </button>
          <button v-on:click="rollSetMultiplier('decrease')">
            <img src="@/assets/img/icondown.png" alt="up" />
          </button>
        </div>
      </div>
      <button v-on:click="rollBetButton" class="button-bet">
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M36.838 37.2984C28.5016 45.6347 14.9832 45.6347 6.64681 37.2984C-1.68956 28.962 -1.68956 15.4435 6.64681 7.10713C14.9832 -1.22923 28.5016 -1.22923 36.838 7.10713C45.1744 15.4435 45.1744 28.962 36.838 37.2984Z"
            fill="url(#paint0_linear_456_73353)" />
          <path
            d="M21.7444 0.85405C26.4634 0.85405 31.1843 2.40735 35.0685 5.51776C36.0652 6.31633 36.1339 7.81246 35.2305 8.71585L8.26019 35.6861C7.3568 36.5895 5.86067 36.5228 5.0621 35.5241C1.95169 31.6399 0.396484 26.9209 0.396484 22.2019C0.396484 16.7377 2.48154 11.2755 6.64972 7.10538C10.8179 2.93529 16.2821 0.852142 21.7463 0.852142L21.7444 0.85405Z"
            fill="#ffbc00" />
          <path
            d="M29.0039 4.82783L4.37026 29.4615C3.43447 30.3973 1.83162 30.0237 1.42567 28.7639C0.739549 26.635 0.396484 24.4185 0.396484 22.2019C0.396484 16.7377 2.48154 11.2755 6.64972 7.10538C10.8179 2.93529 16.2821 0.852142 21.7463 0.852142C23.9628 0.852142 26.1794 1.19521 28.3082 1.88133C29.5661 2.28728 29.9397 3.89013 29.0058 4.82592L29.0039 4.82783Z"
            fill="url(#paint1_linear_456_73353)" />
          <path
            d="M6.64648 37.2985C14.9829 45.6368 28.5013 45.6368 36.8377 37.2985C45.1741 28.9622 45.1741 15.4437 36.8377 7.1073L6.64648 37.2985Z"
            fill="url(#paint2_linear_456_73353)" />
          <path
            d="M43.0918 22.2018C43.0918 27.6659 41.0067 33.1282 36.8385 37.2983C29.8858 44.251 19.331 45.406 11.1833 40.7613C10.0703 40.1267 9.85685 38.6134 10.7621 37.7081L37.2502 11.22C38.1441 10.3262 39.6555 10.5091 40.2825 11.6069C42.1541 14.8793 43.0899 18.5386 43.0899 22.1999L43.0918 22.2018Z"
            fill="url(#paint3_linear_456_73353)" />
          <path
            d="M15.6593 40.0449C14.7311 40.9731 15.1657 42.5607 16.4388 42.8866C23.504 44.6915 31.3105 42.8294 36.8414 37.3004C42.3704 31.7714 44.2324 23.963 42.4275 16.8979C42.1016 15.6247 40.5159 15.1902 39.5859 16.1183L15.6593 40.0449Z"
            fill="url(#paint4_linear_456_73353)" />
          <path
            d="M10.9621 11.4242C16.9142 5.47209 26.5657 5.47209 32.5178 11.4242C38.4699 17.3763 38.4699 27.0277 32.5178 32.9798C26.5657 38.9319 16.9142 38.9319 10.9621 32.9798C5.01002 27.0277 5.01002 17.3763 10.9621 11.4242Z"
            fill="#3D2A14" />
          <mask id="mask0_456_73353" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12" width="22"
            height="19">
            <path d="M11.1035 12.6333H32.5238V30.8911H11.1035V12.6333Z" fill="white" />
          </mask>
          <g mask="url(#mask0_456_73353)">
            <mask id="mask1_456_73353" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12" width="22"
              height="19">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M20.4288 20.6551L21.514 18.7755H25.1445L26.8694 21.7633L25.1447 24.7505H22.6441C22.4812 23.1007 21.6512 21.6446 20.4288 20.6551ZM29.4463 28.5847H27.3583L26.3054 30.4081C27.4763 30.0138 28.5413 29.3876 29.4463 28.5847ZM32.2315 24.0468L31.0759 22.0454H27.3583L25.6338 25.0325L27.3586 28.0203H30.0289C31.0701 26.9184 31.8402 25.5581 32.2315 24.0468ZM32.405 20.3085L31.565 21.7633L32.4046 23.2173C32.4811 22.7433 32.5212 22.2574 32.5212 21.7621C32.5212 21.2674 32.4811 20.7819 32.405 20.3085ZM30.031 15.506C31.0714 16.6081 31.8411 17.9681 32.2319 19.4791L31.0759 21.4809L27.3582 21.4808L25.6334 18.4935L27.3583 15.506H30.031ZM26.304 13.1153C27.4765 13.5102 28.543 14.1372 29.4489 14.9416H27.3584L26.304 13.1153ZM21.0841 12.9418L19.7061 15.2236L21.5103 18.2111H25.1445L26.8694 15.2236L25.5227 12.8914C24.8416 12.7283 24.131 12.6414 23.4005 12.6414C22.603 12.6414 21.8264 12.7458 21.0841 12.9418ZM17.3549 14.9414C18.2038 14.1898 19.1913 13.5948 20.2696 13.1986L19.2169 14.9414H17.3549ZM14.5152 19.698C14.8872 18.0915 15.6829 16.6559 16.7716 15.5058H19.2169L19.3768 15.7707L21.0232 18.4967L19.9712 20.3188C19.0154 19.6834 17.869 19.3124 16.6377 19.3124C15.891 19.3124 15.1758 19.4491 14.5152 19.698ZM16.4094 22.9269V25.0941L16.0493 24.9203C15.6767 24.7405 15.5732 24.4451 15.5732 24.0471C15.5732 23.6866 15.7134 23.363 16.0252 23.1677L16.4094 22.9269ZM16.866 27.784V25.5858L17.2259 25.7594C17.5986 25.9391 17.7021 26.2345 17.7021 26.6325C17.7021 26.9733 17.5395 27.2913 17.2651 27.4921L16.866 27.784ZM16.4094 28.1486L16.2263 28.097C15.5716 27.9131 15.1165 27.3129 15.1165 26.6325C15.1165 26.5062 15.2186 26.4041 15.3449 26.4041C15.4712 26.4041 15.5732 26.5062 15.5732 26.6325C15.5732 26.9733 15.736 27.2912 16.0102 27.4919L16.4094 27.7841V25.5234L16.229 25.4704C15.4825 25.2512 15.1165 24.8577 15.1165 24.0471C15.1165 23.3297 15.5258 22.7739 16.2206 22.5959L16.4094 22.5475V21.7966C16.4094 21.6703 16.5114 21.5683 16.6377 21.5683C16.764 21.5683 16.866 21.6703 16.866 21.7966V22.5475L17.0546 22.5959C17.7496 22.7741 18.1588 23.3295 18.1588 24.0471C18.1588 24.1734 18.0567 24.2756 17.9305 24.2756C17.8042 24.2756 17.7021 24.1734 17.7021 24.0471C17.7021 23.6866 17.5619 23.3632 17.2503 23.1678L16.866 22.9269V25.1564L17.0463 25.2094C17.7928 25.4286 18.1587 25.8221 18.1587 26.6325C18.1587 27.3129 17.7036 27.9131 17.049 28.097L16.866 28.1486V28.9003C16.866 29.0266 16.7639 29.1285 16.6377 29.1285C16.5114 29.1285 16.4094 29.0264 16.4094 28.9001V28.1486ZM16.6377 30.8825C19.6892 30.8825 22.1718 28.4 22.1718 25.3486C22.1718 22.2972 19.6894 19.8144 16.6377 19.8144C13.586 19.8144 11.1035 22.2972 11.1035 25.3486C11.1035 28.4 13.5862 30.8825 16.6377 30.8825ZM23.4006 30.8825C22.2628 30.8825 21.1631 30.6786 20.1211 30.2754C21.6646 29.1809 22.6737 27.3806 22.6737 25.3486C22.6737 25.3374 22.6734 25.3263 22.6734 25.3151H25.1445L26.8693 28.3023L25.5239 30.6325C24.8422 30.7956 24.1314 30.8825 23.4006 30.8825Z"
                fill="white" />
            </mask>
            <g mask="url(#mask1_456_73353)">
              <path d="M11.1035 12.6414V30.8825H32.5212V12.6414H11.1035Z" fill="url(#paint5_linear_456_73353)" />
            </g>
          </g>
          <defs>
            <linearGradient id="paint0_linear_456_73353" x1="21.7424" y1="0.854858" x2="21.7424" y2="43.5506"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
            <linearGradient id="paint1_linear_456_73353" x1="14.9619" y1="0.852142" x2="14.9619" y2="29.9843"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
            <linearGradient id="paint2_linear_456_73353" x1="24.8682" y1="7.1073" x2="24.8682" y2="43.5522"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
            <linearGradient id="paint3_linear_456_73353" x1="26.6445" y1="10.6514" x2="26.6445" y2="43.5512"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
            <linearGradient id="paint4_linear_456_73353" x1="29.128" y1="15.6212" x2="29.128" y2="43.5529"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
            <linearGradient id="paint5_linear_456_73353" x1="21.8124" y1="12.6414" x2="21.8124" y2="30.8825"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
          </defs>
        </svg>
        <div class="button-inner">Place Bet</div>
      </button>
    </div>
    <!-- <div class="controls-multiplier">Previous</div> -->
    <!-- <div class="controls-recent">
      <div class="recent-title">RECENT BETS</div>
      <div class="recent-list">
        <RollRecentElement
          v-for="bet of rollGetRecentBets"
          v-bind:key="bet._id"
          v-on:click.native="rollSetBet(bet)"
          v-bind:bet="bet"
        />
      </div>
    </div> -->
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import RollRecentElement from "@/components/roll/RollRecentElement";

export default {
  name: "RollControls",
  components: {
    RollRecentElement,
  },
  data() {
    return {
      rollAmount: null,
      rollMultiplier: null,
      rollRepeat: false,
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
    rollSetBet(bet) {
      this.rollAmount = parseFloat(bet.amount / 1000).toFixed(2);
      this.rollMultiplier = parseFloat(bet.multiplier / 100).toFixed(2);
    },
    rollToggleRepeat() {
      this.rollRepeat = !this.rollRepeat;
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
    ...mapGetters(["socketSendLoading", "rollRecent", "authUser"]),
    rollGetRecentBets() {
      let bets = [];

      for (let bet of this.rollRecent) {
        const index = bets.findIndex(
          (element) =>
            element.baseAmount === bet.amount &&
            element.multiplier === bet.multiplier
        );

        if (index !== -1) {
          bets[index].amount = bets[index].amount + bet.amount;
        } else {
          bet = { ...bet, baseAmount: bet.amount };
          bets.push(bet);
        }
      }

      bets.sort(function (a, b) {
        return +b.amount - +a.amount;
      });

      return bets;
    },
  },
};
</script>

<style scoped>
.roll-controls {
  width: 100%;
  padding: 18px 20px;
  border-radius: 16px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
}

.roll-controls .controls-bet-amount-title,
.roll-controls .controls-multiplier {
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.roll-controls .controls-multiplier {
  margin-top: 18px;
}

.roll-controls .controls-amount {
  width: 100%;
  height: 46px;
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  transition: border-color 0.2s ease;
}

.roll-controls .controls-amount:focus-within {
  border-color: var(--primary);
}

.roll-controls .controls-amount input {
  width: 100%;
  height: 100%;
  padding: 0 280px 0 35px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
  background: transparent;
  border: none;
  outline: none;
}

.roll-controls .controls-amount input::placeholder {
  color: var(--text-dim);
  opacity: 0.6;
}

.roll-controls .controls-amount img {
  width: 17px;
  height: 17px;
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translate(0, -50%);
}

.roll-controls .amount-buttons {
  position: absolute;
  top: 50%;
  right: 5px;
  transform: translate(0, -50%);
  display: flex;
  align-items: center;
  gap: 5px;
}

.roll-controls .multiplier-buttons {
  position: absolute;
  top: 50%;
  right: 5px;
  transform: translate(0, -50%);
  display: flex;
  align-items: center;
  gap: 5px;
}

.roll-controls .amount-buttons button,
.roll-controls .multiplier-buttons button {
  min-width: 44px;
  height: 34px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  color: var(--text-main);
  font-size: 12px;
  font-weight: 600;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: all 0.15s ease;
}

.roll-controls .amount-buttons button:hover,
.roll-controls .multiplier-buttons button:hover {
  background: var(--bg-active);
  border-color: var(--primary);
  color: var(--primary);
}

.roll-controls .amount-buttons button.button-max {
  background: var(--grad-primary);
  border-color: transparent;
  color: #1a1208;
}

.roll-controls .amount-buttons button.button-max:hover {
  filter: brightness(1.1);
  color: #1a1208;
}

.roll-controls .multiplier-buttons button img {
  width: 12px;
  filter: brightness(0) invert(1);
  opacity: 0.85;
}

.roll-controls .amount-buttons button .button-inner {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 4px;
  font-size: 12px;
  font-weight: 600;
}

.roll-controls .controls-bet {
  width: 100%;
  display: flex;
  align-items: stretch;
  gap: 12px;
}

.roll-controls .bet-multiplier {
  flex: 1 1 50%;
  height: 56px;
  position: relative;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  transition: border-color 0.2s ease;
}

.roll-controls .bet-multiplier:focus-within {
  border-color: var(--primary);
}

.roll-controls .bet-multiplier input {
  width: 100%;
  height: 100%;
  padding: 0 110px 0 14px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-main);
  background: transparent;
  border: none;
  outline: none;
}

.roll-controls .bet-multiplier input::placeholder {
  color: var(--text-dim);
  opacity: 0.6;
}

.roll-controls button.button-bet {
  flex: 1 1 50%;
  height: 56px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--grad-primary);
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: #1a1208;
  cursor: pointer;
  transition: all 0.25s ease;
  gap: 10px;
  box-shadow: 0 6px 18px rgba(255, 188, 0, 0.25);
}

.roll-controls button.button-bet:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(255, 188, 0, 0.4);
  filter: brightness(1.05);
}

.roll-controls button.button-bet svg {
  width: 28px;
  height: 28px;
}

.roll-controls button.button-bet .button-inner {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  font-weight: 700;
  color: #1a1208;
}

.roll-controls .controls-recent {
  width: 100%;
  display: flex;
  margin-top: 20px;
  gap: 16px;
}

.roll-controls .recent-title {
  height: 48px;
  display: flex;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.roll-controls .recent-list {
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}

@media only screen and (max-width: 950px) {
  .roll-controls .controls-amount input {
    padding-right: 250px;
  }
}

@media only screen and (max-width: 768px) {
  .roll-controls {
    padding: 16px;
    border-radius: 12px;
  }

  .roll-controls .controls-bet-amount-title,
  .roll-controls .controls-multiplier {
    font-size: 12px;
  }

  .roll-controls .controls-multiplier {
    margin-top: 16px;
  }

  .roll-controls .controls-amount {
    height: 52px;
  }

  .roll-controls .amount-buttons button.button-add {
    display: none;
  }

  .roll-controls .amount-buttons button {
    min-width: 42px;
    height: 38px;
    font-size: 12px;
    border-radius: 8px;
  }

  .roll-controls .controls-amount input {
    padding: 0 220px 0 32px;
    font-size: 13px;
  }

  .roll-controls .controls-bet {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  /* Reset flex shorthand: desktop's `flex: 1 1 50%` makes flex-basis act
     on the VERTICAL axis once flex-direction flips to column, which fights
     the explicit `height` below. `flex: 0 0 auto` lets `height` win. */
  .roll-controls .bet-multiplier {
    flex: 0 0 auto;
    width: 100%;
    height: 56px;
    margin-bottom: 15px;
  }

  .roll-controls .bet-multiplier input {
    font-size: 14px;
  }

  .roll-controls button.button-bet {
    flex: 0 0 auto;
    width: 100%;
    height: 60px;
    font-size: 17px;
    border-radius: 14px;
  }

  .roll-controls button.button-bet svg {
    width: 30px;
    height: 30px;
  }

  .roll-controls button.button-bet .button-inner {
    font-size: 17px;
  }

  .roll-controls .multiplier-buttons button {
    min-width: 40px;
    height: 40px;
  }

  .roll-controls .controls-recent {
    flex-direction: column;
    gap: 8px;
  }
}

@media only screen and (max-width: 380px) {
  .roll-controls .amount-buttons button:not(.button-max) {
    min-width: 36px;
    font-size: 11px;
  }

  .roll-controls .controls-amount input {
    padding-right: 180px;
  }

  .roll-controls .bet-multiplier {
    margin-bottom: 10px;
  }

  .roll-controls button.button-bet {
    flex: 0 0 auto;
    height: 48px;
    font-size: 16px;
  }
}
</style>
