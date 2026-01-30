<template>
  <div class="crash-controls">
    <div class="title">Welcome!</div>
    <!-- <div class="controls-mode">
      <button
        v-on:click="crashSetMode('manual')"
        v-bind:class="{ 'button-active': crashMode === 'manual' }"
      >
        <div class="button-inner">
          <span>MANUAL</span>
        </div>
      </button>
      <button
        v-on:click="crashSetMode('auto')"
        v-bind:class="{ 'button-active': crashMode === 'auto' }"
      >
        <div class="button-inner">
          <span>AUTO</span>
        </div>
      </button>
    </div> -->
    <div class="controls-amount-title">Bet Amount</div>
    <div class="controls-amount">
      <input v-model="crashAmount" v-on:input="crashValidateInput" v-on:change="crashFormatInput" type="text"
        placeholder="Bet Amount" v-bind:disabled="crashAutoRunning === true" />
      <img src="@/assets/img/coins.webp" alt="icon" />
      <div class="cashout-buttons">
        <button v-on:click="crashSetInput('crashAmount', '2x')" v-bind:disabled="crashAutoRunning === true">
          <div class="button-inner">2x</div>
        </button>
        <button v-on:click="crashSetInput('crashAmount', 'max')" class="button-max"
          v-bind:disabled="crashAutoRunning === true">
          <div class="button-inner">Max</div>
        </button>
      </div>
    </div>
    <div class="controls-cashout-title">Multiplier</div>
    <div class="controls-cashout">
      <input v-model="crashAutoCashout" v-on:input="crashValidateInputCashout" v-on:change="crashFormatInputCashout"
        type="text" placeholder="Auto Cashout" v-bind:disabled="crashAutoRunning === true" />
      <div class="cashout-buttons">
        <button v-on:click="crashSetInput('crashAutoCashout', 'increase')" v-bind:disabled="crashAutoRunning === true">
          <img src="@/assets/img/iconup.png" alt="up" />
        </button>
        <button v-on:click="crashSetInput('crashAutoCashout', 'decrease')" v-bind:disabled="crashAutoRunning === true">
          <img src="@/assets/img/icondown.png" alt="up" />
        </button>
      </div>
    </div>
    <div v-if="crashMode === 'manual'" class="controls-manual">
      <button v-if="
        authUser.user !== null &&
        crashGame !== null &&
        crashGame.state !== 'completed' &&
        crashBets.some(
          (element) =>
            element.user._id === authUser.user._id &&
            element.multiplier === undefined
        ) === true
      " v-on:click="crashBetCashout" class="button-cashout" v-bind:disabled="crashGame.state !== 'rolling'">
        <div class="button-inner">
          {{ crashGame.state !== "rolling" ? "Starting..." : "Cashout" }}
        </div>
      </button>
      <button v-else v-on:click="crashBetButton" class="button-bet">
        <div class="button-inner">
          <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M37.185 37.0719C28.8979 45.359 15.4593 45.359 7.17213 37.0719C-1.11499 28.7847 -1.11499 15.3461 7.17213 7.05897C15.4593 -1.22815 28.8979 -1.22815 37.185 7.05897C45.4721 15.3461 45.4721 28.7847 37.185 37.0719Z"
              fill="url(#paint0_linear_213_8454)" />
            <path
              d="M22.1798 0.842839C26.8709 0.842839 31.5639 2.38696 35.4252 5.479C36.4161 6.27285 36.4843 7.76014 35.5862 8.6582L8.77526 35.4691C7.87721 36.3672 6.38992 36.3009 5.59606 35.3081C2.50402 31.4468 0.958008 26.7557 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942L22.1798 0.842839Z"
              fill="#9D6B26" />
            <path
              d="M29.3964 4.79314L4.90831 29.2813C3.97805 30.2115 2.38467 29.8402 1.98111 28.5878C1.29905 26.4715 0.958008 24.2681 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942C24.3851 0.840942 26.5886 1.18198 28.7049 1.86405C29.9553 2.26761 30.3267 3.86098 29.3983 4.79125L29.3964 4.79314Z"
              fill="url(#paint1_linear_213_8454)" />
            <path
              d="M7.17139 37.072C15.4585 45.361 28.8971 45.361 37.1842 37.072C45.4714 28.7849 45.4714 15.3463 37.1842 7.05914L7.17139 37.072Z"
              fill="url(#paint2_linear_213_8454)" />
            <path
              d="M43.4023 22.0645C43.4023 27.4964 41.3296 32.9264 37.186 37.0719C30.2744 43.9835 19.782 45.1316 11.6824 40.5144C10.5759 39.8835 10.3637 38.3792 11.2637 37.4792L37.5953 11.1476C38.4839 10.259 39.9863 10.4409 40.6097 11.5322C42.4702 14.7853 43.4005 18.423 43.4005 22.0626L43.4023 22.0645Z"
              fill="url(#paint3_linear_213_8454)" />
            <path
              d="M16.1305 39.8022C15.2078 40.7249 15.6398 42.3031 16.9054 42.6271C23.9288 44.4213 31.6892 42.5702 37.1874 37.0739C42.6838 31.5776 44.5348 23.8153 42.7406 16.7919C42.4166 15.5263 40.8403 15.0943 39.9157 16.017L16.1305 39.8022Z"
              fill="url(#paint4_linear_213_8454)" />
            <path
              d="M11.4636 11.3505C17.3805 5.43361 26.975 5.43361 32.8919 11.3505C38.8088 17.2675 38.8088 26.8619 32.8919 32.7788C26.975 38.6958 17.3805 38.6958 11.4636 32.7788C5.54664 26.8619 5.54664 17.2675 11.4636 11.3505Z"
              fill="#3D2A14" />
            <mask id="mask0_213_8454" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12" width="22"
              height="19">
              <path d="M11.6035 12.5526H32.8973V30.7025H11.6035V12.5526Z" fill="white" />
            </mask>
            <g mask="url(#mask0_213_8454)">
              <mask id="mask1_213_8454" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12" width="22"
                height="19">
                <path fill-rule="evenodd" clip-rule="evenodd"
                  d="M20.8749 20.5271L21.9537 18.6586H25.5628L27.2775 21.6287L25.563 24.5983H23.0771C22.9152 22.9583 22.0901 21.5107 20.8749 20.5271ZM29.8392 28.4098H27.7635L26.7168 30.2225C27.8808 29.8305 28.9395 29.208 29.8392 28.4098ZM32.608 23.8987L31.4592 21.9092H27.7635L26.0491 24.8787L27.7638 27.8488H30.4184C31.4534 26.7534 32.2189 25.4011 32.608 23.8987ZM32.7804 20.1825L31.9454 21.6287L32.78 23.0742C32.856 22.603 32.896 22.1199 32.896 21.6275C32.896 21.1358 32.856 20.6532 32.7804 20.1825ZM30.4204 15.4084C31.4546 16.504 32.2198 17.856 32.6083 19.3581L31.4592 21.348L27.7634 21.348L26.0488 18.3782L27.7635 15.4084H30.4204ZM26.7154 13.0318C27.881 13.4244 28.9412 14.0477 29.8418 14.8474H27.7636L26.7154 13.0318ZM21.5264 12.8594L20.1565 15.1277L21.9501 18.0975H25.5628L27.2775 15.1277L25.9388 12.8092C25.2616 12.6471 24.5553 12.5608 23.829 12.5608C23.0363 12.5608 22.2643 12.6646 21.5264 12.8594ZM17.8192 14.8471C18.6631 14.1 19.6448 13.5085 20.7167 13.1147L19.6702 14.8471H17.8192ZM14.9963 19.5756C15.3661 17.9787 16.1571 16.5516 17.2393 15.4083H19.6702L19.8292 15.6716L21.4658 18.3815L20.42 20.1928C19.4699 19.5611 18.3303 19.1924 17.1062 19.1924C16.364 19.1924 15.653 19.3282 14.9963 19.5756ZM16.8792 22.7855V24.9399L16.5213 24.7672C16.1509 24.5884 16.048 24.2947 16.048 23.8991C16.048 23.5407 16.1874 23.219 16.4973 23.0248L16.8792 22.7855ZM17.3332 27.6139V25.4287L17.691 25.6013C18.0614 25.7799 18.1643 26.0736 18.1643 26.4692C18.1643 26.808 18.0027 27.1241 17.7299 27.3237L17.3332 27.6139ZM16.8792 27.9763L16.6973 27.9251C16.0465 27.7422 15.594 27.1456 15.594 26.4692C15.594 26.3436 15.6955 26.2421 15.8211 26.2421C15.9466 26.2421 16.048 26.3436 16.048 26.4692C16.048 26.808 16.2098 27.124 16.4824 27.3235L16.8792 27.614V25.3666L16.7 25.314C15.9578 25.096 15.594 24.7049 15.594 23.8991C15.594 23.1859 16.0009 22.6334 16.6916 22.4564L16.8792 22.4083V21.6619C16.8792 21.5363 16.9807 21.4349 17.1062 21.4349C17.2317 21.4349 17.3332 21.5363 17.3332 21.6619V22.4083L17.5206 22.4564C18.2116 22.6336 18.6183 23.1857 18.6183 23.8991C18.6183 24.0246 18.5168 24.1262 18.3913 24.1262C18.2658 24.1262 18.1643 24.0246 18.1643 23.8991C18.1643 23.5407 18.025 23.2192 17.7152 23.025L17.3332 22.7855V25.0018L17.5124 25.0545C18.2545 25.2724 18.6182 25.6636 18.6182 26.4692C18.6182 27.1456 18.1659 27.7422 17.5151 27.9251L17.3332 27.9763V28.7236C17.3332 28.8491 17.2317 28.9505 17.1062 28.9505C16.9807 28.9505 16.8792 28.849 16.8792 28.7234V27.9763ZM17.1062 30.6941C20.1397 30.6941 22.6076 28.2262 22.6076 25.1928C22.6076 22.1595 20.1399 19.6913 17.1062 19.6913C14.0726 19.6913 11.6047 22.1595 11.6047 25.1928C11.6047 28.2262 14.0727 30.6941 17.1062 30.6941ZM23.8292 30.6941C22.6981 30.6941 21.6049 30.4914 20.5691 30.0906C22.1034 29.0025 23.1066 27.2129 23.1066 25.1928C23.1066 25.1817 23.1062 25.1707 23.1062 25.1595H25.5628L27.2774 28.1291L25.94 30.4456C25.2622 30.6077 24.5556 30.6941 23.8292 30.6941Z"
                  fill="white" />
              </mask>
              <g mask="url(#mask1_213_8454)">
                <path d="M11.6047 12.5608V30.6941H32.896V12.5608H11.6047Z" fill="url(#paint5_linear_213_8454)" />
              </g>
            </g>
            <defs>
              <linearGradient id="paint0_linear_213_8454" x1="22.1786" y1="0.843628" x2="22.1786" y2="43.2872"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint1_linear_213_8454" x1="15.4374" y1="0.840942" x2="15.4374" y2="29.801"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint2_linear_213_8454" x1="25.2855" y1="7.05914" x2="25.2855" y2="43.2888"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint3_linear_213_8454" x1="27.0522" y1="10.5823" x2="27.0522" y2="43.2878"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint4_linear_213_8454" x1="29.5196" y1="15.5227" x2="29.5196" y2="43.2894"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint5_linear_213_8454" x1="22.2503" y1="12.5608" x2="22.2503" y2="30.6941"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
            </defs>
          </svg>
          <div>Place Bet</div>
        </div>
      </button>
      <div class="manual-bets">
        <div class="bets-header">
          <div class="header-player">
            <IconUsers />
            Players
            <span>{{ crashGetPlayerCount }}</span>
          </div>
          <div class="header-amount">
            <img src="@/assets/img/coins.webp" alt="icon" />
            <div class="amount-value">
              <span>{{
                crashFormatValue(crashGetBetsAmount).split(".")[0]
              }}</span>.{{ crashFormatValue(crashGetBetsAmount).split(".")[1] }}
            </div>
          </div>
        </div>
        <div class="bets-content">
          <div class="content-list">
            <CrashBetElement v-for="bet of crashBets" v-bind:key="bet._id" v-bind:bet="bet" />
          </div>
        </div>
      </div>
    </div>
    <div v-else class="controls-auto">
      <div class="auto-adjust">
        <div class="adjust-win">
          <input v-model="crashAutoPercentageWin" type="text" placeholder="% ON WIN"
            v-bind:disabled="crashAutoRunning === true" />
        </div>
        <div class="adjust-lose">
          <input v-model="crashAutoPercentageLoss" type="text" placeholder="% ON LOSS"
            v-bind:disabled="crashAutoRunning === true" />
        </div>
      </div>
      <div class="auto-stop">
        <div class="stop-profit">
          <input v-model="crashAutoStopProfit" type="text" placeholder="STOP ON PROFIT"
            v-bind:disabled="crashAutoRunning === true" />
          <img src="@/assets/img/coins.webp" alt="icon" />
        </div>
        <div class="stop-lose">
          <input v-model="crashAutoStopLoss" type="text" placeholder="STOP ON LOSS"
            v-bind:disabled="crashAutoRunning === true" />
          <img src="@/assets/img/coins.webp" alt="icon" />
        </div>
      </div>
      <div class="auto-count">
        <input v-model="crashAutoBetCount" type="text" placeholder="TOTAL BETS" />
      </div>
      <button v-if="crashAutoRunning === true" v-on:click="crashAutoStopButton" class="button-stop">
        <div class="button-inner">STOP AUTO BETTING</div>
      </button>
      <button v-else v-on:click="crashAutoStartButton" class="button-auto">
        <div class="button-inner">START AUTO BETTING</div>
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconUsers from "@/components/icons/IconUsers";
import CrashBetElement from "@/components/crash/CrashBetElement";

export default {
  name: "CrashControls",
  components: {
    IconUsers,
    CrashBetElement,
  },
  data() {
    return {
      crashMode: "manual",
      crashAutoRunning: false,
      crashAutoInfinite: false,
      crashAmount: null,
      crashAutoCashout: null,
      crashAutoPercentageWin: null,
      crashAutoPercentageLoss: null,
      crashAutoStopProfit: null,
      crashAutoStopLoss: null,
      crashAutoBetCount: null,
      crashAutoTotalBet: 0,
      crashAutoTotalWon: 0,
      tempimage: "dfa",
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "crashSendBetSocket",
      "crashSendCashoutSocket",
    ]),
    crashFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString();
    },
    crashSetMode(mode) {
      if (mode === "manual") {
        this.crashAutoStopButton();
      }
      this.crashMode = mode;
    },
    crashValidateInput() {
      this.crashAmount = this.crashAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.crashAmount =
        this.crashAmount.indexOf(".") >= 0
          ? this.crashAmount.substr(0, this.crashAmount.indexOf(".")) +
          "." +
          this.crashAmount
            .substr(this.crashAmount.indexOf(".") + 1, 2)
            .replace(".", "")
          : this.crashAmount;
    },
    crashValidateInputCashout() {
      this.crashAutoCashout = this.crashAutoCashout
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.crashAutoCashout =
        this.crashAutoCashout.indexOf(".") >= 0
          ? this.crashAutoCashout.substr(
            0,
            this.crashAutoCashout.indexOf(".")
          ) +
          "." +
          this.crashAutoCashout
            .substr(this.crashAutoCashout.indexOf(".") + 1, 2)
            .replace(".", "")
          : this.crashAutoCashout;
    },
    crashFormatInput() {
      this.crashAmount = Number(this.crashAmount).toFixed(2);
    },
    crashFormatInputCashout() {
      this.crashAutoCashout = Number(this.crashAutoCashout).toFixed(2);
    },
    crashSetInput(value, action) {
      let amount = Math.floor(this[value] * 1000);

      if (action === "2x") {
        amount = Math.floor(amount * 2);
      } else if (action === "10x") {
        amount = Math.floor(amount * 10);
      } else if (action === "max") {
        amount =
          this.authUser.user.balance <= 300000
            ? this.authUser.user.balance
            : 300000;
      } else if (action === "increase") {
        amount = Math.floor(amount) + 1000;
      } else if (action === "decrease") {
        amount = Math.floor(amount - 1000);
      }
      if (amount < 200) {
        amount = 200;
      } else if (amount >= Math.floor(this.authUser.user.balance)) {
        amount = Math.floor(this.authUser.user.balance);
      }
      this[value] = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);
    },
    crashAutoStartButton() {
      const percentageWin = Math.floor(this.crashAutoPercentageWin);
      const percentageLoss = Math.floor(this.crashAutoPercentageLoss);

      if (
        isNaN(percentageWin) === true ||
        percentageWin < 0 ||
        percentageWin > 100
      ) {
        this.notificationShow({
          type: "error",
          message: "Your entered auto bet win percentage is invalid.",
        });
        return;
      }

      if (
        isNaN(percentageLoss) === true ||
        percentageLoss < 0 ||
        percentageLoss > 100
      ) {
        this.notificationShow({
          type: "error",
          message: "Your entered auto bet loss percentage is invalid.",
        });
        return;
      }

      if (isNaN(Math.floor(this.crashAutoStopProfit)) === true) {
        this.notificationShow({
          type: "error",
          message: "Your entered auto bet profit stop is invalid.",
        });
        return;
      }

      if (isNaN(Math.floor(this.crashAutoStopLoss)) === true) {
        this.notificationShow({
          type: "error",
          message: "Your entered auto bet loss stop is invalid.",
        });
        return;
      }

      if (isNaN(Math.floor(this.crashAutoBetCount)) === true) {
        this.notificationShow({
          type: "error",
          message: "Your entered auto bet count is invalid.",
        });
        return;
      }

      if (Math.floor(this.crashAutoBetCount) === 0) {
        this.crashAutoInfinite = true;
      }

      this.crashAutoRunning = true;
      if (this.crashGame.state === "created") {
        this.crashBetButton();
      }
    },
    crashAutoStopButton() {
      this.crashAutoTotalBet = 0;
      this.crashAutoTotalWon = 0;
      this.crashAutoInfinite = false;
      this.crashAutoRunning = false;
    },
    crashBetButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        this.crashAutoStopButton();
        return;
      }

      const amount = Math.floor(this.crashAmount * 1000);
      const autoCashout =
        this.crashAutoCashout === null || this.crashAutoCashout.trim() === ""
          ? 0
          : Math.round(this.crashAutoCashout * 100);

      if (amount === null || isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Your entered bet amount is invalid.",
        });
        this.crashAutoStopButton();
        return;
      }

      if (
        autoCashout === null ||
        isNaN(autoCashout) === true ||
        ((autoCashout !== 0 || this.crashMode === "auto") && autoCashout <= 100)
      ) {
        this.notificationShow({
          type: "error",
          message: "Your entered bet auto cashout is invalid.",
        });
        this.crashAutoStopButton();
        return;
      }

      const data = { amount: amount, autoCashout: autoCashout };
      this.crashSendBetSocket(data);
    },
    crashBetCashout() {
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

      const data = {};
      this.crashSendCashoutSocket(data);
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "authUser", "crashGame", "crashBets"]),
    crashGetPlayerCount() {
      let players = [];

      for (const bet of this.crashBets) {
        if (players.includes(bet.user._id) === false) {
          players.push(bet.user._id);
        }
      }

      return players.length;
    },
    crashGetBetsAmount() {
      let amount = 0;

      for (const bet of this.crashBets) {
        amount = Math.floor(amount + bet.amount);
      }

      return amount;
    },
  },
  watch: {
    crashGame: {
      handler(data, dataOld) {
        if (data.state === "created" && this.crashAutoRunning === true) {
          const profit = Math.floor(
            this.crashAutoTotalWon - this.crashAutoTotalBet
          );

          if (
            (this.crashAutoInfinite === true || this.crashAutoBetCount > 0) &&
            (Math.floor(this.crashAutoStopProfit) === 0 ||
              profit <= 0 ||
              profit < this.crashAutoStopProfit) &&
            (Math.floor(this.crashAutoStopLoss) === 0 ||
              profit >= 0 ||
              Math.abs(profit) < this.crashAutoStopLoss)
          ) {
            this.crashBetButton();
          } else {
            this.crashAutoStopButton();
          }
        }
      },
      deep: true,
    },
    crashBets: {
      deep: true,
      handler(data, dataOld) {
        const index = data.findIndex(
          (element) => element.user._id === this.authUser.user._id
        );
        if (index !== -1 && this.crashMode === "auto") {
          const bet = data[index];

          if (bet.payout !== undefined) {
            this.crashAutoTotalWon = Math.floor(
              this.crashAutoTotalWon + bet.payout
            );
          } else {
            if (Math.floor(this.crashAutoBetCount) > 0) {
              this.crashAutoBetCount = this.crashAutoBetCount - 1;
            }
            this.crashAutoTotalBet = Math.floor(
              this.crashAutoTotalBet + bet.amount
            );
          }
        }
      },
    },
  },
};
</script>

<style scoped>
.crash-controls {
  width: 335px;
  /* height: 510px; */
  padding: 15px 10px;
  border-bottom-right-radius: 5px;
  border-top-right-radius: 5px;
  background: #141F23;
}

.crash-controls .controls-mode {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.crash-controls .controls-mode button {
  width: calc(50% - 7px);
  height: 45px;
  position: relative;
  filter: drop-shadow(0px 1px 3px #00000059);
  transition: all 0.3s ease;
}

.controls-mode button:hover {
  transition-duration: 0.1s;
  opacity: 0.8;
}

.crash-controls .controls-mode button::before {
  content: "";
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background-color: ##0E1318;
  clip-path: polygon(9px 0,
      calc(100% - 9px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 9px) 100%,
      9px 100%,
      0 75%,
      0 25%);
}

.crash-controls .controls-mode button.button-active::before {
  background: #01e0a3;
}

.crash-controls .controls-mode button::after {
  content: "";
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  position: absolute;
  top: 1px;
  left: 1px;
  background-color: #051f33;
  clip-path: polygon(9px 0,
      calc(100% - 9px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 9px) 100%,
      9px 100%,
      0 75%,
      0 25%);
}

.crash-controls .controls-mode button .button-inner {
  display: flex;
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;

  background-color: #0E1318;
  clip-path: polygon(9px 0,
      calc(100% - 9px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 9px) 100%,
      9px 100%,
      0 75%,
      0 25%);
  z-index: 1;

  width: 168px;
  height: 63.47px;
  display: flex;
  align-items: center;
  border-radius: 20px;
  padding: 0 16px;
  font-size: 14px;
  color: #fff;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  background-image: linear-gradient(to bottom, #0E1318);
  text-align: center;
  box-shadow: 0 0 10px 3px #9D6B2633;
  transition: all 0.3s ease;
}

.crash-controls .controls-mode button.button-active .button-inner {
  background: #0E1318;
}

.crash-controls .controls-mode button .button-inner span {
  font-size: 14px;

  color: #cabfdd;
}

.crash-controls .controls-mode button.button-active .button-inner span {
  background: #9D6B26;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
}

.title {
  /* Welcome! */
  justify-self: center;
  width: 127px;
  height: 37px;
  left: calc(50% - 127px / 2 - 0.38px);
  top: 11.72px;

  font-family: "Poppins";
  font-style: normal;
  font-weight: 600;
  font-size: 24.4879px;
  line-height: 37px;
  /* identical to box height */
  text-transform: capitalize;

  background: #9D6B26;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
}

.crash-controls .controls-amount-title {
  color: #ffffff;
  font-family: Poppins;
  font-size: 13px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -0.45px;
}

.crash-controls .controls-cashout-title {
  margin-top: 15px;
  color: #ffffff;
  font-family: Poppins;
  font-size: 13px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -0.45px;
}

.crash-controls .controls-amount,
.crash-controls .controls-cashout {
  width: 100%;
  height: 43px;
  position: relative;
  margin-top: 5px;
  /* background-color: #181420; */
  border-radius: 5px;
  overflow: hidden;
}

.crash-controls .controls-amount input,
.crash-controls .controls-cashout input {
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  position: absolute;
  top: 1px;
  left: 1px;
  padding: 0 90px 0 15px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background-color: #151A23;
  border-radius: 5px;
}

.crash-controls .controls-amount input {
  padding: 0 110px 0 33px;
}

.crash-controls .controls-amount input::placeholder,
.crash-controls .controls-cashout input::placeholder {
  color: #535d5f;
}

.crash-controls .amount-buttons,
.crash-controls .cashout-buttons {
  position: absolute;
  display: flex;
  align-items: center;
  top: 50%;
  right: 5px;
  transform: translate(0, -50%);
}

.crash-controls .amount-buttons button,
.crash-controls .cashout-buttons button {
  width: 47px;
  height: 33px;
  border-radius: 3px;
  background: #283a42;

  background-blend-mode: plus-lighter, normal;
  transition: all 0.2s;
}

.crash-controls .cashout-buttons button img {
  width: 18px;
  height: 18px;
  margin-top: 4px;
}

.crash-controls .cashout-buttons button:first-of-type img {
  width: 18px;
  height: 18px;
  margin-top: 3px;
}

.crash-controls .amount-buttons button:first-of-type,
.crash-controls .cashout-buttons button:first-of-type {
  margin-right: 5px;
}

.crash-controls .amount-buttons button .button-inner,
.crash-controls .cashout-buttons button .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  border-radius: 3px;
  /* background: linear-gradient(
      302deg,
      #FFFFFF00 50.11%,
      #FFFFFF00 100%
    ),
    #2b2339; */
  /* background-blend-mode: plus-lighter, normal; */
}

.crash-controls .amount-buttons button.button-max .button-inner {
  font-size: 10px;
}

.crash-controls .controls-amount img {
  width: 16px;
  height: 16px;
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translate(0, -50%);
}

.crash-controls .controls-manual {
  display: flex;
  flex-direction: column;
  width: 100%;
  margin-top: 20px;
  justify-content: center;
  align-items: center;
}

.crash-controls .controls-manual button.button-cashout,
.crash-controls .controls-manual button.button-bet {
  min-width: 180px;
  width: calc(100% - 10px);
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #9D6B26;
  border-radius: 19.8742px;
}

.crash-controls .controls-manual button.button-bet:hover {
  background: #9D6B26;
}

.crash-controls .controls-manual button.button-bet svg {
  position: relative;
  display: flex;
}

.crash-controls .controls-manual button.button-bet div {
  margin-left: 10px;
  align-self: center;
  position: relative;
  display: flex;
  color: white;
  font-size: x-large;
  margin-right: 10px;
}

.crash-controls .controls-manual button.button-bet:disabled {
  cursor: not-allowed;
}

.crash-controls .controls-manual button.button-cashout .button-inner {
  width: 290px;

  height: 68.14px;
  color: white;
  font-size: x-large;
  box-shadow: 0px 0px 10.6469px 3.19407px #9D6B2633;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  backdrop-filter: blur(9.93711px);
  /* Note: backdrop-filter has minimal browser support */
  border-radius: 19.8742px;
  align-content: center;
  /* Inside auto layout */
  flex: none;
  order: 0;
  flex-grow: 0;
  /* background: linear-gradient(
    180deg,
    #3BFBF1D9 0%,
    #235495D9 100%
  );
   */
  background: linear-gradient(180deg, #f8fb3b 0%, #956723 100%);
  box-shadow: 0px 0px 10.6469px 3.19407px #F8FB3BAB;
  width: 100%;
  height: 100%;
}

.crash-controls .controls-manual button.button-cashout .button-inner:hover {
  /* background: #dbba56; */
  background: #e4be4c;
}

.crash-controls .manual-bets {
  width: 100%;
  margin-top: 18px;
}

.crash-controls .bets-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 7px;
}

.crash-controls .header-player {
  display: flex;
  align-items: center;
  font-size: 10px;

  color: #f7f8f8;
}

.crash-controls .header-player svg {
  width: 19px;
  height: 17px;
  margin-right: 8px;
  fill: #f7f8f8;
}

.crash-controls .header-player svg path {
  fill: #f7f8f8;
}

.crash-controls .header-player span {
  margin-left: 5px;
  color: #f7f8f8;
  margin-top: 2px;
}

.crash-controls .header-amount {
  display: flex;
  align-items: center;
}

.crash-controls .header-amount img {
  width: 15px;
  height: 15px;
  margin-right: 6px;
  margin-bottom: 2px;
}

.crash-controls .amount-value {
  font-size: 8px;
  font-weight: 600;
  color: #bbbfd0;
}

.crash-controls .amount-value span {
  font-size: 12px;

  color: #ffffff;
}

.crash-controls .bets-content {
  width: 100%;
  position: relative;
  margin-top: 0px;
}

.crash-controls .content-list {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
  overflow-y: scroll;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-behavior: smooth;
}

.crash-controls .content-list::-webkit-scrollbar-track {
  background-color: transparent;
}

.crash-controls .content-list::-webkit-scrollbar {
  width: 0;
  height: 0;
}

.crash-controls .controls-auto {
  width: 100%;
  margin-top: 20px;
}

.crash-controls .auto-adjust,
.crash-controls .auto-stop {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.crash-controls .auto-stop {
  margin-top: 20px;
}

.crash-controls .adjust-win,
.crash-controls .adjust-lose,
.crash-controls .stop-profit,
.crash-controls .stop-lose,
.crash-controls .auto-count {
  width: calc(50% - 3px);
  height: 51px;
  position: relative;
}

.crash-controls .auto-count {
  width: 100%;
  margin-top: 20px;
}

.crash-controls .adjust-win input,
.crash-controls .adjust-lose input,
.crash-controls .stop-profit input,
.crash-controls .stop-lose input,
.crash-controls .auto-count input {
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  position: absolute;
  top: 1px;
  left: 1px;
  padding: 0 0 0 15px;
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
}

.crash-controls .stop-profit input,
.crash-controls .stop-lose input {
  padding: 0 0 0 26px;
}

.crash-controls .adjust-win input::placeholder,
.crash-controls .adjust-lose input::placeholder,
.crash-controls .stop-profit input::placeholder,
.crash-controls .stop-lose input::placeholder,
.crash-controls .auto-count input::placeholder {
  font-size: 11px;
  color: #5e768e;
}

.crash-controls .stop-profit img,
.crash-controls .stop-lose img {
  width: 11px;
  height: 11px;
  position: absolute;
  top: 50%;
  left: 10px;
  transform: translate(0, -50%);
}

.crash-controls .controls-auto button.button-auto,
.crash-controls .controls-auto button.button-stop {
  width: 100%;
  height: 50px;
  margin-top: 26px;
}

.crash-controls .controls-auto button.button-auto .button-inner,
.crash-controls .controls-auto button.button-stop .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;

  color: #ffffff;
}

.crash-controls .controls-auto button.button-stop .button-inner {
  background: linear-gradient(255deg, #fca311 0%, #ffb703 100%);
}

@container main (max-width: 768px) {
  .title {
    display: none;
  }

  .crash-controls {
    width: 100%;
    height: auto;
    margin-top: 15px;
    border-radius: 10px;
    padding: 12px 10px;
  }

  .crash-controls .controls-amount-title {
    font-size: 13px;
  }

  .crash-controls .controls-cashout-title {
    font-size: 13px;
  }

  .crash-controls .controls-amount,
  .crash-controls .controls-cashout {
    height: 38px;
    margin-top: 2px;
  }

  .crash-controls .controls-amount input,
  .crash-controls .controls-cashout input {
    width: calc(100% - 2px);
    height: calc(100% - 2px);
    padding: 0 90px 0 15px;
    font-size: 11px;
  }

  .crash-controls .controls-amount input {
    padding: 0 110px 0 33px;
  }

  .crash-controls .amount-buttons button,
  .crash-controls .cashout-buttons button {
    width: 42px;
    height: 32px;
  }

  .crash-controls .cashout-buttons button img {
    width: 14px;
    height: 14px;
  }

  .crash-controls .cashout-buttons button:first-of-type img {
    width: 14px;
    height: 14px;
  }

  .crash-controls .controls-manual button.button-cashout .button-inner {
    font-size: 12px;
  }

  .crash-controls .controls-manual button.button-bet .button-inner {
    font-size: 12px;
  }
}

@container main (max-width: 768px) {
  .crash-controls .controls-manual button.button-bet {
    min-width: 100%;
  }
}
</style>
