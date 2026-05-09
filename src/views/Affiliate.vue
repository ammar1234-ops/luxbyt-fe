<template>
  <div class="page-affiliates">
    <div class="container-header">
      <div class="content-title">AFFILIATE DASHBOARD</div>
    </div>
    <div class="affiliates-container">
      <div class="content-stats">
        <div class="stats-element element-affiliates">
          <div class="element-title">AFFILIATES</div>
          <div class="element-value">
            <div class="value-content">
              <div v-if="
                affiliatesData.data !== null &&
                affiliatesData.loading === false
              " class="value-content">
                <span>{{ affiliatesData.referred.length }}</span>
              </div>
              <span v-else>0</span>
            </div>
          </div>
        </div>

        <div class="stats-element">
          <div class="element-title">TOTAL DEPOSITED</div>
          <div class="element-value">
            <div class="value-content">
              <img src="@/assets/img/coins.webp" alt="coins-image" />
              <div v-if="
                affiliatesData.data !== null &&
                affiliatesData.loading === false
              " class="content-amount">
                <span>{{ affiliatesFormatValue(totalDepositValue()).split('.')[0] }}</span>.{{
                  affiliatesFormatValue(totalDepositValue()).split('.')[1] }}
              </div>
              <span v-else>0</span>
            </div>
          </div>
        </div>

        <div class="stats-element">
          <div class="element-title">TOTAL BALANCE</div>
          <div class="element-value">
            <div class="value-content">
              <img src="@/assets/img/coins.webp" alt="coins-image" />
              <div v-if="
                affiliatesData.data !== null &&
                affiliatesData.loading === false
              " class="content-amount">
                <span>{{ affiliatesFormatValue(totalBalanceValue()).split('.')[0] }}</span>.{{
                  affiliatesFormatValue(totalBalanceValue()).split('.')[1] }}
              </div>
              <span v-else>0</span>
            </div>
          </div>
        </div>

        <div class="stats-element">
          <div class="element-title">TOTAL WITHDRAWN</div>
          <div class="element-value">
            <div class="value-content">
              <img src="@/assets/img/coins.webp" alt="coins-image" />
              <div v-if="
                affiliatesData.data !== null &&
                affiliatesData.loading === false
              " class="content-amount">
                <span>{{ affiliatesFormatValue(totalWithdrawValue()).split('.')[0] }}</span>.{{
                  affiliatesFormatValue(totalWithdrawValue()).split('.')[1] }}
              </div>
              <span v-else>0</span>
            </div>
          </div>
        </div>
        <div class="stats-element">
          <div class="element-title">TOTAL REVENUE</div>
          <div class="element-value">
            <div class="value-content">
              <img src="@/assets/img/coins.webp" alt="coins-image" />
              <div v-if="
                affiliatesData.data !== null &&
                affiliatesData.loading === false
              " class="content-amount">
                <span>{{ affiliatesFormatValue(totalDepositValue() - totalBalanceValue() -
                  totalWithdrawValue()).split('.')[0] }}</span>.{{
                    affiliatesFormatValue(totalDepositValue() - totalBalanceValue() - totalWithdrawValue()).split('.')[1] }}
              </div>
              <span v-else>0</span>
            </div>
          </div>
        </div>
        <div class="stats-element">
          <div class="element-title">TOTAL WAGERED</div>
          <div class="element-value">
            <div class="value-content">
              <img src="@/assets/img/coins.webp" alt="coins-image" />
              <div v-if="
                affiliatesData.data !== null &&
                affiliatesData.loading === false
              " class="content-amount">
                <span>{{
                  affiliatesFormatValue(
                    totalWagerValue()
                  ).split(".")[0]
                }}</span>.{{
                    affiliatesFormatValue(
                      totalWagerValue()
                    ).split(".")[1]
                  }}
              </div>
              <span v-else>0</span>
            </div>
          </div>
        </div>
        <div class="stats-element">
          <div class="element-title">TOTAL EARNINGS</div>
          <div class="element-value">
            <div class="value-content">
              <img src="@/assets/img/coins.webp" alt="coins-image" />
              <div v-if="
                affiliatesData.data !== null &&
                affiliatesData.loading === false
              " class="content-amount">
                <span>{{
                  affiliatesFormatValue(affiliatesData.data.earned).split(
                    "."
                  )[0]
                }}</span>.{{
                    affiliatesFormatValue(affiliatesData.data.earned).split(
                      "."
                    )[1]
                  }}
              </div>
              <span v-else>0</span>
            </div>
          </div>
        </div>
      </div>
      <div class="content-middle">
        <div class="affiliate-content">
          <div class="growth-header">
            <div class="header-title">CODE & PARTNER API</div>
          </div>
          <div class="affiliate-content-wrapper">
            <div class="code-inner">

              <input v-model="affiliatesCode" type="text" placeholder="Set Affiliate Code..." />

            </div>
            <button v-on:click="affiliatesCodeButton" v-bind:disabled="socketSendLoading !== null" class="button-save">
              <transition name="fade" mode="out-in">
                <ButtonLoading v-if="socketSendLoading === 'AffiliatesCode'" key="loading" />
                <div v-else class="button-content" key="content">SAVE CODE</div>
              </transition>
            </button>


            <div class="link-inner">
              <span class="inner-value">
                {{ host_url }}/?ref={{
                  affiliatesData.data !== null &&
                    affiliatesData.data.code !== undefined
                    ? affiliatesData.data.code
                    : ""
                }}</span>
            </div>
            <button v-on:click="affiliatesCopyButton" class="button-copy">
              COPY AFFILIATION LINK
            </button>
            <div class="link-inner" v-if="authUser?.user?.rank !== 'user'">
              <span class="inner-value">{{ host_url }}/api/leaderboard/getrank?affiliate={{
                authUser.user !== null ? authUser.user._id.toString() : ''
              }}</span><!--VIRTUAL-->
            </div>
            <div class="api-button-group" v-if="authUser?.user?.rank !== 'user'">
              <button v-on:click="affiliatesApiLinkCopyButton" class="button-copy"><!--VIRTUAL-->
                COPY API Link
              </button>
            </div>
            <div class="link-inner" v-if="authUser?.user?.rank === 'user'">
              <input v-model="rewardsCode" type="text" placeholder="Enter refererr's code..."
                style="color: white; width: 100%;" />
            </div>
            <div class="api-button-group" v-if="authUser?.user?.rank === 'user'">
              <button v-on:click="rewardsClaimButton()" class="button-copy"><!--VIRTUAL-->
                Redeem code
              </button>
            </div>
          </div>
        </div>
        <div class="growth-wrapper">
          <div class="growth-header">
            <div class="header-title">STATISTICS</div><!--VIRTUAL-->
            <div class="header-actions">
              <button v-on:click="affiliateSetMode('daily')"
                v-bind:class="{ 'button-active': adminMode === 'daily' }">DAY</button>
              <button v-on:click="affiliateSetMode('weekly')"
                v-bind:class="{ 'button-active': adminMode === 'weekly' }">WEEK</button>
              <button v-on:click="affiliateSetMode('monthly')"
                v-bind:class="{ 'button-active': adminMode === 'monthly' }">MONTH</button>
            </div>
          </div>
          <div class="affiliate-growth">
            <div class="growth-content">
              <div class="content-chart">
                <LineChart class="chart-graph" v-bind:chartOptions="affiliateChartOptions"
                  v-bind:chartData="affiliateGetChartData" v-bind:height="250" /><!--VIRTUAL-->
              </div>
            </div>
          </div>
        </div>
      </div>

      <AffiliateUsers v-if="!affiliatesData.loading && affiliatesData.referred"
        v-bind:users="affiliatesData.referred.slice((currentPage - 1) * itemsPerPage, (currentPage - 1) * itemsPerPage + itemsPerPage)" />
      <div class="list-pagination">
        <button v-on:click="setPrevPage()" class="button-prev" v-bind:disabled="currentPage <= 1">
          <div class="button-inner">
            <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11.2788 4.30337C11.2297 4.2954 11.18 4.29173 11.1302 4.29237H2.66447L2.84907 4.20651C3.02951 4.12111 3.19366 4.00487 3.33417 3.86307L5.70819 1.48906C6.02085 1.19059 6.07339 0.710444 5.83269 0.351417C5.55254 -0.0311676 5.0153 -0.114237 4.63269 0.165907C4.60178 0.188552 4.5724 0.213237 4.54479 0.2398L0.251817 4.53278C-0.0836794 4.8679 -0.0839745 5.41152 0.251146 5.74702C0.251361 5.74723 0.251602 5.74747 0.251817 5.74769L4.54479 10.0407C4.88056 10.3755 5.42418 10.3747 5.75903 10.039C5.78538 10.0125 5.80999 9.98443 5.83269 9.95481C6.07339 9.59578 6.02085 9.11564 5.70819 8.81717L3.33847 6.43886C3.21249 6.31275 3.06766 6.20701 2.90917 6.12547L2.65159 6.00956H11.083C11.5216 6.02585 11.9064 5.71946 11.9888 5.28834C12.0647 4.82027 11.7468 4.3793 11.2788 4.30337Z" />
            </svg>
          </div>
        </button>
        <div class="pagination-info">
          PAGE <span class="text-green-gradient">{{ currentPage }}</span> /
          {{ Math.ceil(affiliatesData?.referred?.length / itemsPerPage) <= 0 ? '1' :
            Math.ceil(affiliatesData?.referred?.length / itemsPerPage) }} </div>
            <button v-on:click="setNextPage()" class="button-next"
              v-bind:disabled="currentPage >= Math.ceil(affiliatesData?.referred?.length / itemsPerPage)">
              <div class="button-inner">
                <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M0.721245 4.30337C0.770346 4.2954 0.820037 4.29173 0.869755 4.29237H9.33553L9.15093 4.20651C8.97049 4.12111 8.80634 4.00487 8.66583 3.86307L6.29181 1.48906C5.97915 1.19059 5.92661 0.710444 6.16731 0.351417C6.44746 -0.0311676 6.9847 -0.114237 7.36731 0.165907C7.39822 0.188552 7.4276 0.213237 7.45521 0.2398L11.7482 4.53278C12.0837 4.8679 12.084 5.41152 11.7489 5.74702C11.7486 5.74723 11.7484 5.74747 11.7482 5.74769L7.45521 10.0407C7.11944 10.3755 6.57582 10.3747 6.24097 10.039C6.21462 10.0125 6.19001 9.98443 6.16731 9.95481C5.92661 9.59578 5.97915 9.11564 6.29181 8.81717L8.66153 6.43886C8.78751 6.31275 8.93234 6.20701 9.09083 6.12547L9.34841 6.00956H0.917005C0.478396 6.02585 0.0935841 5.71946 0.0111866 5.28834C-0.0647192 4.82027 0.253177 4.3793 0.721245 4.30337Z" />
                </svg>
              </div>
            </button>
        </div>
      </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ButtonLoading from "@/components/ButtonLoading";
import AffiliateUsers from "../components/affiliate/AffiliateUsers.vue";
import LineChart from "../components/LineChart.vue";
import affiliates from "../store/modules/affiliates";

export default {
  name: "Affiliate",
  components: {
    ButtonLoading,
    AffiliateUsers,
    LineChart
  },
  data() {
    return {
      affiliatesCode: "",
      host_url: process.env.VUE_APP_HOST_URL,
      adminMode: 'daily',
      rewardsCode: null,
      affiliateChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: false
        },
        hover: {
          mode: null
        },
        tooltips: {
          enabled: false,
          mode: null
        },
        layout: {
          padding: {
            top: 25
          }
        },
        scales: {
          yUsers: {
            type: 'linear',
            display: false,
            grid: { display: false }
          },
          yWagered: {
            type: 'linear',
            display: false,
            grid: { display: false }
          },
          x: {
            display: false
          }
        }
      },
      itemsPerPage: 10,
      currentPage: 1
    };
  },
  methods: {
    ...mapActions([
      "modalsSetShow",
      "modalsSetData",
      "notificationShow",
      "affiliatesSendCodeSocket",
      "affiliatesSendClaimEarningsSocket",
      "affiliatesGetDataSocket",
    ]),
    affiliatesCopyButton() {
      const el = document.createElement("textarea");
      el.value =
        this.host_url +
        "/?ref=" +
        (this.affiliatesData.data !== null &&
          this.affiliatesData.data.code !== undefined
          ? this.affiliatesData.data.code
          : "");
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
    affiliatesApiLinkCopyButton() {
      const el = document.createElement("textarea");
      el.value =
        this.host_url +
        "/api/leaderboard/getrank?affiliate=" +
        (this.authUser.user !== null ? this.authUser.user._id.toString() : '');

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
    affiliatesCodeButton() {
      if (
        this.affiliatesCode === null ||
        this.affiliatesCode.trim() === "" ||
        this.affiliatesCode.trim().length < 2
      ) {
        this.notificationShow({
          type: "error",
          message: "Your entered affiliate code is invalid.",
        });
        return;
      }

      const data = { code: this.affiliatesCode };
      this.affiliatesSendCodeSocket(data);
    },
    affiliatesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    affiliatesClaimButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (
        this.affiliatesData.data === null ||
        this.affiliatesData.data.available < 100
      ) {
        this.notificationShow({
          type: "error",
          message:
            "You’ll need a minimum of 0.1 coins in earnings to claim.",
        });
        return;
      }

      const data = {};
      this.affiliatesSendClaimEarningsSocket(data);
    },
    affiliateSetMode(mode) {
      this.adminMode = mode;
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
    setPrevPage() {
      this.currentPage = this.currentPage - 1;
    },
    setNextPage() {
      this.currentPage = this.currentPage + 1;
    },
    totalWagerValue() {
      let totalWager = 0;
      this.affiliatesData.referred.forEach(entry => {
        if (entry.user && entry.bet) {
          totalWager += entry.bet || 0;
        }
      });
      return totalWager;

    },
    totalDepositValue() {
      let totalDeposit = 0;
      this.affiliatesData.referred.forEach(entry => {
        if (entry.user && entry.deposit) {
          totalDeposit += entry.deposit || 0;
        }
      });
      return totalDeposit;
    },
    totalBalanceValue() {
      let totalBalance = 0;
      this.affiliatesData.referred.forEach(entry => {
        if (entry.user && entry.user.balance) {
          totalBalance += entry.user.balance + entry.user.vault.amount || 0;
        }
      });
      return totalBalance;
    },
    totalWithdrawValue() {
      let totalWithdraw = 0;
      this.affiliatesData.referred.forEach(entry => {
        if (entry.user && entry.withdraw) {
          totalWithdraw += entry.withdraw || 0;
        }
      });
      return totalWithdraw;
    }
  },
  computed: {
    ...mapGetters(["socketSendLoading", "affiliatesData", "authUser", "generalTimeDiff"]),
    affiliateGetChartData() {
      let data = {
        labels: [],
        datasets: [{
          label: 'USERS',
          yAxisID: 'yUsers',
          data: [],
          fill: true,
          backgroundColor: 'rgba(255, 188, 0, 0.18)',
          borderColor: '#ffbc00',
          pointRadius: 5,
          pointBorderColor: '#ffffff'
        }
        ]
      };

      if (this.affiliatesData.referred !== null) {
        const reports = this.adminMode === 'weekly' ? 7 : this.adminMode === 'monthly' ? 30 : 1;
        const dateStart = new Date(new Date().getTime() + this.generalTimeDiff).getTime();

        for (let p = 0; p < 14; p++) {
          let users = 0;
          for (let r = 0; r < reports; r++) {
            const secondsPerDay = 1000 * 60 * 60 * 24;
            const dateReport = new Date(dateStart - secondsPerDay * reports * p - secondsPerDay * r).toLocaleDateString('en-US');

            if (r === 0) { data.labels.unshift(dateReport); }
            const index = this.affiliatesData.referred.findIndex((element) => new Date(element.user?.createdAt).toLocaleDateString('en-US') === dateReport);
            if (index !== -1) {
              const count = this.affiliatesData.referred.filter((element) =>
                new Date(element.user?.createdAt).toLocaleDateString('en-US') === dateReport
              ).length;
              users = users + count;
            }
            // }
          }

          data.datasets[0].data.unshift(users);
        }
      }

      return data;
    }
  },
  watch: {
    "affiliatesData.data": {
      handler(data, oldData) {
        if (this.affiliatesData.data !== null) {
          this.affiliatesCode =
            this.affiliatesData.data.code !== undefined
              ? this.affiliatesData.data.code
              : "";
        }
      },
      deep: true,
    },
    "affiliatesData.referred": {
      handler(data, oldData) {
        this.rewardsCode = this.affiliatesData.referrer.affiliates.code
        // console.log(this.affiliatesData.referrer)
      },
      deep: true,
    },
  },
  created() {
    if (this.affiliatesData.loading === false && this.authUser.user !== null) {
      const data = {};
      this.affiliatesGetDataSocket(data);
    }
  },
};
</script>

<style scoped>
.page-affiliates {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;

  border-radius: 18px;
  width: 100%;
  padding: 10px;
}

.page-affiliates .affiliates-container {
  width: 100%;
  max-width: 100%;
  margin-top: 10px;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.page-affiliates .container-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-affiliates .content-title {
  font-weight: 600;
  font-size: 32px;
  text-align: center;
  color: #ffbc00;
}

.page-affiliates .content-middle {
  width: 100%;
  display: flex;
  gap: 10px;
  width: 100%;
}

.page-affiliates .affiliate-content {
  width: 400px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: #141414;
  border-radius: 10px;
  padding: 10px;
}

.page-affiliates .affiliate-content-wrapper {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

.page-affiliates .code-inner {
  position: relative;
}

.page-affiliates .code-inner input {
  width: 100%;
  height: 45px;
  padding: 0 126px 0 17px;
  font-family: Inter;
  font-weight: 700;
  font-size: 13px;
  border-radius: 8px;
  color: #fff;
  background: #0d0d0d;
}

.page-affiliates .code-inner input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-affiliates .code-inner input::-moz-placeholder {
  font-size: 13px;

  color: #515457;
}

.page-affiliates .code-inner input::placeholder {
  font-size: 13px;
  font-weight: 700;
  color: #b0b8c0;
}

.page-affiliates .content-link {
  width: 100%;
  display: flex;
  margin-top: 18px;
  padding: 0 44px;
}

.page-affiliates .link-inner {
  width: 100%;
  height: 45px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 18px;
  border-radius: 8px;
  background: #0d0d0d;
}

.page-affiliates .link-inner span.inner-value {
  text-decoration: underline;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 13px;
  color: #fff;
}

.page-affiliates button {
  width: 100%;
  height: 45px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;
  font-size: 14px;
  color: #ffbc00;
  background: #1a1a1a;
  justify-content: center;
  transition: all 0.3s ease;
}

.page-affiliates button:hover {
  color: #fff;
}

.page-affiliates .api-button-group {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 8px;
}

.page-affiliates .content-stats {
  display: grid;
  grid-template-columns: 10.4% 14.3% 14.3% 14.3% 14.3% 14.3% 14.3%;
  gap: 0.8%;
  border-radius: 10px;
  padding: 10px 20px 10px 10px;
  background:#141414;
}

.page-affiliates .stats-element {
  width: 100%;
  height: 130px;
  flex-direction: column;
  align-items: center;
  border-radius: 5px;
  overflow: hidden;
  background: #0d0d0d;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
}

.page-affiliates .stats-element:last-of-type {
  margin-right: 0;
}

.page-affiliates .element-title {
  width: 100%;
  height: 50%;
  font-family: ADLaM Display;
  font-size: 13px;
  align-content: center;
  font-weight: 400;
  color: #ffbc00;
  text-align: center;
  border-bottom: 1px solid rgba(255, 188, 0, 0.18);
  margin-bottom: 5px;
}

.page-affiliates .element-value {
  width: calc(100% - 10px);
  height: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #060606;
  margin: 0 5px 5px 5px;
  border-bottom-left-radius: 3px;
  border-bottom-right-radius: 3px;
  position: relative;
}


.page-affiliates .value-loading {
  display: flex;
}

.page-affiliates .value-content {
  display: flex;
  font-weight: 600;
  color: #fff;
}

.page-affiliates .value-content img {
  width: 23px;
  margin-right: 10px;
}

.page-affiliates .stats-element.element-affiliates .value-content img {
  width: 30px;
}

.page-affiliates .value-content .content-amount {
  font-size: 12px;

  color: #fff;
}

.page-affiliates .value-content .content-amount span {
  font-size: 15px;

  color: #fff;
}

.page-affiliates .growth-wrapper {
  width: calc(100% - 410px);
  border-radius: 15px;
  background: #141414;
  padding: 10px;
  overflow: hidden;
  box-shadow: 0 16px 50px rgba(0, 0, 0, 0.4);
}

.page-affiliates .affiliate-growth {
  width: 100%;
  height: 310px;
  border-radius: 10px;
  background: radial-gradient(180% 125% at 50% 15%, rgba(255, 188, 0, 0.04) 0%, #0d0d0d 100%);
  border: 1px solid rgba(255, 188, 0, 0.18);
  overflow: hidden;
}

.page-affiliates .growth-header {
  width: 100%;
  height: 45px;
  display: flex;
  position: relative;
  justify-content: space-between;
  align-items: center;
}

.page-affiliates .header-title {
  font-size: 24px;
  color: #ffbc00;
}

.page-affiliates .header-actions {
  display: flex;
  align-items: center;
}

.page-affiliates .header-actions button {
  font-size: 16px;
  background-color: transparent;
  color: #908e92;
  transition: color 0.3s ease;
}

.page-affiliates .header-actions button:last-of-type {
  margin-right: 0;
}

.page-affiliates .header-actions button.button-active {
  color: #ffffff;
}

.page-affiliates .growth-content {
  width: 100%;
  height: 310px;
  border-radius: 5px;
  background: radial-gradient(180% 125% at 50% 15%, rgba(255, 188, 0, 0.04) 0%, #0d0d0d 100%);
  overflow: hidden;
}

.page-affiliates .content-chart {
  width: 100%;
  height: 100%;
  position: relative;
  background: repeating-linear-gradient(rgba(255, 188, 0, 0.08) 0 1px, transparent 1px 100%),
    repeating-linear-gradient(90deg, rgba(255, 188, 0, 0.08) 0 1px, transparent 1px 100%);
  background-size: 7.69% 41.66px;
}

.page-affiliates .chart-graph {
  position: absolute;
  top: 0;
  bottom: -6px;
  left: -6px;
  right: -6px;
}

.list-pagination {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
}

.list-pagination button {
  width: 52px;
  height: 37px;
  position: relative;
  padding: 1px;
  z-index: 1;
}

.list-pagination button:disabled {
  cursor: not-allowed;
}

.list-pagination button .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #0d0d0d;
}

.list-pagination button:disabled .button-inner {
  background: #060606;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.6);
}

.list-pagination button .button-inner svg {
  fill: #ffbc00;
}

.list-pagination button:disabled .button-inner svg {
  fill: #5f6779;
}

.pagination-info {
  font-size: 12px;

  color: #5f6779;
}

@container main (max-width: 1024px) {
  .page-affiliates .content-stats {
    /* grid-template-columns: calc(25% - 5px) calc(25% - 5px) calc(25% - 5px) calc(25% - 5px); */
    grid-template-columns: 24.45% 24.45% 24.45% 24.45%;
    column-gap: 7px;
    row-gap: 5px;
    grid-template-rows: 50% 50%;
  }
}

@container main (max-width: 768px) {
  .page-affiliates .content-stats {
    grid-template-columns: calc(50% - 3.5px) calc(50% - 3.5px);
    grid-template-rows: calc(25% - 4px) calc(25% - 4px) calc(25% - 4px);
    row-gap: 6px;
  }

  .page-affiliates .content-middle {
    flex-direction: column;
    width: 100%;
  }

  .page-affiliates .affiliate-content {
    width: 100%;
  }

  .page-affiliates .growth-wrapper {
    width: 100%;
  }

  .page-affiliates .affiliate-growth {
    width: 100%;
  }

  .page-affiliates .stats-element:nth-child(5),
  .page-affiliates .stats-element:nth-child(6) {
    grid-column: span 1;
    grid-row: span 1;
  }
}

</style>
