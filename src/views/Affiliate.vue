<template>
  <div class="page-affiliates">
    <!-- ===== Shared header ===== -->
    <div class="affiliate-hero">
      <div class="hero-left">
        <div class="hero-eyebrow">Affiliate program</div>
        <h1 class="hero-title">Refer &amp; earn</h1>
        <p class="hero-sub">
          Share your code, grow your network, and earn a slice of every wager from your referrals.
        </p>
      </div>
      <div class="hero-right">
        <div class="earnings-card">
          <div class="earnings-label">Available to claim</div>
          <div class="earnings-amount">
            <img src="@/assets/img/coins.webp" alt="coins" />
            <span class="amount-whole">{{
              affiliatesFormatValue(affiliatesData.data ? affiliatesData.data.available : 0).split(".")[0]
            }}</span><span class="amount-decimal">.{{
                affiliatesFormatValue(affiliatesData.data ? affiliatesData.data.available : 0).split(".")[1]
              }}</span>
          </div>
        </div>
        <button class="earnings-claim" v-on:click="affiliatesClaimButton" v-bind:disabled="socketSendLoading !== null">
          <transition name="fade" mode="out-in">
            <ButtonLoading v-if="socketSendLoading === 'AffiliatesClaim'" key="loading" />
            <span v-else key="content">CLAIM EARNINGS</span>
          </transition>
        </button>
      </div>
    </div>

    <!-- ===== Tab nav ===== -->
    <div class="affiliate-tabs">
      <button class="affiliate-tab" v-bind:class="{ active: tab === 'overview' }" v-on:click="tab = 'overview'">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
        Overview
      </button>
      <button class="affiliate-tab" v-bind:class="{ active: tab === 'share' }" v-on:click="tab = 'share'">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
        </svg>
        Share
      </button>
      <button class="affiliate-tab" v-bind:class="{ active: tab === 'referrals' }" v-on:click="tab = 'referrals'">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
        Referrals
        <span v-if="affiliatesData.data !== null && affiliatesData.referred" class="tab-badge">{{
          affiliatesData.referred.length
        }}</span>
      </button>
    </div>

    <!-- ===== Tab content ===== -->
    <transition name="fade" mode="out-in">
      <!-- OVERVIEW -->
      <div v-if="tab === 'overview'" key="overview" class="tab-panel">
        <div class="stats-grid">
          <div class="stat-card stat-primary">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <div class="stat-label">Affiliates</div>
            <div class="stat-value">
              {{ affiliatesData.data !== null ? affiliatesData.referred.length : 0 }}
            </div>
          </div>
          <div v-for="stat in overviewStats" v-bind:key="stat.label" class="stat-card">
            <div class="stat-label">{{ stat.label }}</div>
            <div class="stat-value stat-value-amount">
              <img src="@/assets/img/coins.webp" alt="coins" />
              <span class="amount-whole">{{ affiliatesFormatValue(stat.value).split(".")[0] }}</span><span
                class="amount-decimal">.{{ affiliatesFormatValue(stat.value).split(".")[1] }}</span>
            </div>
          </div>
        </div>

        <div class="growth-card">
          <div class="growth-head">
            <div class="growth-title">New referrals over time</div>
            <div class="growth-toggle">
              <button v-for="mode in ['daily', 'weekly', 'monthly']" v-bind:key="mode"
                v-bind:class="{ active: adminMode === mode }" v-on:click="affiliateSetMode(mode)">
                {{ mode === 'daily' ? 'DAY' : mode === 'weekly' ? 'WEEK' : 'MONTH' }}
              </button>
            </div>
          </div>
          <div class="growth-chart">
            <LineChart class="chart-canvas" v-bind:chartOptions="affiliateChartOptions"
              v-bind:chartData="affiliateGetChartData" v-bind:height="280" />
          </div>
        </div>
      </div>

      <!-- SHARE -->
      <div v-else-if="tab === 'share'" key="share" class="tab-panel">
        <div class="share-grid">
          <div class="share-card">
            <div class="share-head">
              <div class="share-eyebrow">Your code</div>
              <div class="share-title">Affiliate code</div>
            </div>
            <p class="share-blurb">
              Pick a short, memorable code. New users entering it will be tagged to you for life.
            </p>
            <div class="share-input">
              <input v-model="affiliatesCode" type="text" placeholder="my-cool-code" />
              <button class="share-action" v-on:click="affiliatesCodeButton"
                v-bind:disabled="socketSendLoading !== null">
                <transition name="fade" mode="out-in">
                  <ButtonLoading v-if="socketSendLoading === 'AffiliatesCode'" key="loading" />
                  <span v-else key="content">SAVE</span>
                </transition>
              </button>
            </div>
          </div>

          <div class="share-card">
            <div class="share-head">
              <div class="share-eyebrow">Share link</div>
              <div class="share-title">Referral URL</div>
            </div>
            <p class="share-blurb">
              Paste this anywhere — Discord, Twitter, YouTube descriptions. Every click attributes back to you.
            </p>
            <div class="share-input share-input-readonly">
              <span class="share-link-value">{{ shareLink }}</span>
              <button class="share-action" v-on:click="affiliatesCopyButton">COPY</button>
            </div>
          </div>

          <div v-if="authUser && authUser.user && authUser.user.rank !== 'user'" class="share-card">
            <div class="share-head">
              <div class="share-eyebrow">Partners only</div>
              <div class="share-title">API endpoint</div>
            </div>
            <p class="share-blurb">
              Fetch your referral leaderboard programmatically. Use this on your stream overlay or analytics dashboard.
            </p>
            <div class="share-input share-input-readonly">
              <span class="share-link-value">{{ apiLink }}</span>
              <button class="share-action" v-on:click="affiliatesApiLinkCopyButton">COPY</button>
            </div>
          </div>

          <div v-if="authUser && authUser.user && authUser.user.rank === 'user'" class="share-card">
            <div class="share-head">
              <div class="share-eyebrow">Got a code?</div>
              <div class="share-title">Redeem a referrer</div>
            </div>
            <p class="share-blurb">
              Were you referred by someone? Enter their code here to link your account to them.
            </p>
            <div class="share-input">
              <input v-model="rewardsCode" type="text" placeholder="Enter referrer's code…" />
              <button class="share-action" v-on:click="rewardsClaimButton">REDEEM</button>
            </div>
          </div>
        </div>
      </div>

      <!-- REFERRALS -->
      <div v-else key="referrals" class="tab-panel">
        <AffiliateUsers v-if="!affiliatesData.loading && affiliatesData.referred" v-bind:users="paginatedUsers" />
        <div class="referrals-pagination" v-if="affiliatesData.referred && affiliatesData.referred.length > itemsPerPage">
          <button v-on:click="setPrevPage" v-bind:disabled="currentPage <= 1" class="page-btn">
            <svg viewBox="0 0 12 11" width="11" height="10" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M11.2788 4.30337C11.2297 4.2954 11.18 4.29173 11.1302 4.29237H2.66447L2.84907 4.20651C3.02951 4.12111 3.19366 4.00487 3.33417 3.86307L5.70819 1.48906C6.02085 1.19059 6.07339 0.710444 5.83269 0.351417C5.55254 -0.0311676 5.0153 -0.114237 4.63269 0.165907C4.60178 0.188552 4.5724 0.213237 4.54479 0.2398L0.251817 4.53278C-0.0836794 4.8679 -0.0839745 5.41152 0.251146 5.74702C0.251361 5.74723 0.251602 5.74747 0.251817 5.74769L4.54479 10.0407C4.88056 10.3755 5.42418 10.3747 5.75903 10.039C5.78538 10.0125 5.80999 9.98443 5.83269 9.95481C6.07339 9.59578 6.02085 9.11564 5.70819 8.81717L3.33847 6.43886C3.21249 6.31275 3.06766 6.20701 2.90917 6.12547L2.65159 6.00956H11.083C11.5216 6.02585 11.9064 5.71946 11.9888 5.28834C12.0647 4.82027 11.7468 4.3793 11.2788 4.30337Z" />
            </svg>
          </button>
          <div class="page-info">
            Page <span class="page-current">{{ currentPage }}</span> of
            <span class="page-total">{{ totalPages }}</span>
          </div>
          <button v-on:click="setNextPage" v-bind:disabled="currentPage >= totalPages" class="page-btn">
            <svg viewBox="0 0 12 11" width="11" height="10" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M0.721245 4.30337C0.770346 4.2954 0.820037 4.29173 0.869755 4.29237H9.33553L9.15093 4.20651C8.97049 4.12111 8.80634 4.00487 8.66583 3.86307L6.29181 1.48906C5.97915 1.19059 5.92661 0.710444 6.16731 0.351417C6.44746 -0.0311676 6.9847 -0.114237 7.36731 0.165907C7.39822 0.188552 7.4276 0.213237 7.45521 0.2398L11.7482 4.53278C12.0837 4.8679 12.084 5.41152 11.7489 5.74702C11.7486 5.74723 11.7484 5.74747 11.7482 5.74769L7.45521 10.0407C7.11944 10.3755 6.57582 10.3747 6.24097 10.039C6.21462 10.0125 6.19001 9.98443 6.16731 9.95481C5.92661 9.59578 5.97915 9.11564 6.29181 8.81717L8.66153 6.43886C8.78751 6.31275 8.93234 6.20701 9.09083 6.12547L9.34841 6.00956H0.917005C0.478396 6.02585 0.0935841 5.71946 0.0111866 5.28834C-0.0647192 4.82027 0.253177 4.3793 0.721245 4.30337Z" />
            </svg>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ButtonLoading from "@/components/ButtonLoading";
import AffiliateUsers from "../components/affiliate/AffiliateUsers.vue";
import LineChart from "../components/LineChart.vue";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Affiliate",
  components: { ButtonLoading, AffiliateUsers, LineChart },
  metaInfo: seoMeta({
    title: "Affiliate Program — Earn Commissions",
    description: "Join the Luxbyt affiliate program. Earn commission on every player you refer to the skin marketplace and crypto gaming hub.",
    path: "/affiliate",
  }),
  data() {
    return {
      tab: "overview",
      affiliatesCode: "",
      rewardsCode: null,
      host_url: process.env.VUE_APP_HOST_URL,
      adminMode: "daily",
      itemsPerPage: 10,
      currentPage: 1,
      affiliateChartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: false },
        hover: { mode: null },
        tooltips: { enabled: false, mode: null },
        layout: { padding: { top: 25 } },
        scales: {
          yUsers: { type: "linear", display: false, grid: { display: false } },
          yWagered: { type: "linear", display: false, grid: { display: false } },
          x: { display: false },
        },
      },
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
    affiliatesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    affiliatesCopyButton() {
      this.copyToClipboard(this.shareLink, "Referral link copied.");
    },
    affiliatesApiLinkCopyButton() {
      this.copyToClipboard(this.apiLink, "API link copied.");
    },
    copyToClipboard(value, message) {
      const el = document.createElement("textarea");
      el.value = value;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      this.notificationShow({ type: "success", message });
    },
    affiliatesCodeButton() {
      if (this.affiliatesCode === null || this.affiliatesCode.trim() === "" || this.affiliatesCode.trim().length < 2) {
        this.notificationShow({ type: "error", message: "Your entered affiliate code is invalid." });
        return;
      }
      this.affiliatesSendCodeSocket({ code: this.affiliatesCode });
    },
    affiliatesClaimButton() {
      if (this.socketSendLoading !== null) return;
      if (this.affiliatesData.data === null || this.affiliatesData.data.available < 100) {
        this.notificationShow({
          type: "error",
          message: "You’ll need a minimum of 0.1 coins in earnings to claim.",
        });
        return;
      }
      this.affiliatesSendClaimEarningsSocket({});
    },
    affiliateSetMode(mode) { this.adminMode = mode; },
    rewardsClaimButton() {
      if (this.rewardsCode === null || this.rewardsCode.trim() === "") {
        this.notificationShow({ type: "error", message: "Your entered code is invalid." });
        return;
      }
      this.modalsSetData({ typeCaptcha: "affiliatesClaim", data: { code: this.rewardsCode } });
      this.modalsSetShow("Captcha");
    },
    setPrevPage() { if (this.currentPage > 1) this.currentPage -= 1; },
    setNextPage() { if (this.currentPage < this.totalPages) this.currentPage += 1; },
    sumReferred(reducer) {
      if (!this.affiliatesData.referred) return 0;
      return this.affiliatesData.referred.reduce((sum, entry) => sum + (reducer(entry) || 0), 0);
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "affiliatesData", "authUser", "generalTimeDiff"]),
    shareLink() {
      const code =
        this.affiliatesData.data !== null && this.affiliatesData.data.code !== undefined
          ? this.affiliatesData.data.code
          : "";
      return `${this.host_url}/?ref=${code}`;
    },
    apiLink() {
      const id = this.authUser.user !== null ? this.authUser.user._id.toString() : "";
      return `${this.host_url}/api/leaderboard/getrank?affiliate=${id}`;
    },
    totalDeposit() { return this.sumReferred((e) => e.user && e.deposit); },
    totalBalance() { return this.sumReferred((e) => e.user && e.user.balance ? e.user.balance + e.user.vault.amount : 0); },
    totalWithdraw() { return this.sumReferred((e) => e.user && e.withdraw); },
    totalWager() { return this.sumReferred((e) => e.user && e.bet); },
    totalRevenue() { return this.totalDeposit - this.totalBalance - this.totalWithdraw; },
    overviewStats() {
      return [
        { label: "Total Deposited", value: this.totalDeposit },
        { label: "Total Balance", value: this.totalBalance },
        { label: "Total Withdrawn", value: this.totalWithdraw },
        { label: "Total Revenue", value: this.totalRevenue },
        { label: "Total Wagered", value: this.totalWager },
        { label: "Total Earnings", value: this.affiliatesData.data ? this.affiliatesData.data.earned : 0 },
      ];
    },
    paginatedUsers() {
      if (!this.affiliatesData.referred) return [];
      const start = (this.currentPage - 1) * this.itemsPerPage;
      return this.affiliatesData.referred.slice(start, start + this.itemsPerPage);
    },
    totalPages() {
      if (!this.affiliatesData.referred || this.affiliatesData.referred.length === 0) return 1;
      return Math.ceil(this.affiliatesData.referred.length / this.itemsPerPage);
    },
    affiliateGetChartData() {
      let data = {
        labels: [],
        datasets: [{
          label: "USERS",
          yAxisID: "yUsers",
          data: [],
          fill: true,
          backgroundColor: "rgba(255, 188, 0, 0.18)",
          borderColor: "#ffbc00",
          pointRadius: 5,
          pointBorderColor: "#ffffff",
        }],
      };

      if (this.affiliatesData.referred !== null) {
        const reports = this.adminMode === "weekly" ? 7 : this.adminMode === "monthly" ? 30 : 1;
        const dateStart = new Date(new Date().getTime() + this.generalTimeDiff).getTime();

        for (let p = 0; p < 14; p++) {
          let users = 0;
          for (let r = 0; r < reports; r++) {
            const secondsPerDay = 1000 * 60 * 60 * 24;
            const dateReport = new Date(dateStart - secondsPerDay * reports * p - secondsPerDay * r).toLocaleDateString("en-US");
            if (r === 0) data.labels.unshift(dateReport);
            const index = this.affiliatesData.referred.findIndex(
              (element) => new Date(element.user?.createdAt).toLocaleDateString("en-US") === dateReport
            );
            if (index !== -1) {
              const count = this.affiliatesData.referred.filter(
                (element) => new Date(element.user?.createdAt).toLocaleDateString("en-US") === dateReport
              ).length;
              users += count;
            }
          }
          data.datasets[0].data.unshift(users);
        }
      }

      return data;
    },
  },
  watch: {
    "affiliatesData.data": {
      handler() {
        if (this.affiliatesData.data !== null) {
          this.affiliatesCode = this.affiliatesData.data.code !== undefined ? this.affiliatesData.data.code : "";
        }
      },
      deep: true,
    },
    "affiliatesData.referred": {
      handler() {
        if (this.affiliatesData.referrer && this.affiliatesData.referrer.affiliates) {
          this.rewardsCode = this.affiliatesData.referrer.affiliates.code;
        }
      },
      deep: true,
    },
  },
  created() {
    if (this.affiliatesData.loading === false && this.authUser.user !== null) {
      this.affiliatesGetDataSocket({});
    }
  },
};
</script>

<style scoped>
.page-affiliates {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 28px 24px 64px 24px;
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* ===== HERO ===== */
.affiliate-hero {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 24px;
  align-items: center;
  padding: 26px 28px;
  border-radius: 16px;
  background:
    radial-gradient(circle at 8% 0%, rgba(255, 188, 0, 0.18), transparent 55%),
    linear-gradient(135deg, #161616 0%, #0f0f0f 100%);
  border: 1px solid #1f1f1f;
  position: relative;
  overflow: hidden;
}

.affiliate-hero::after {
  content: "";
  position: absolute;
  top: -50px;
  right: -50px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 188, 0, 0.18), transparent 70%);
  pointer-events: none;
}

.hero-left { position: relative; z-index: 1; }

.hero-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #ffbc00;
}

.hero-title {
  margin: 6px 0 8px 0;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -0.3px;
  color: #fff;
}

.hero-sub {
  margin: 0;
  font-size: 14px;
  color: #aaa;
  max-width: 480px;
  line-height: 1.5;
}

.hero-right {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 240px;
}

.earnings-card {
  padding: 12px 16px;
  border-radius: 12px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
}

.earnings-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #888;
}

.earnings-amount {
  margin-top: 4px;
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: #ffbc00;
}

.earnings-amount img {
  width: 22px;
  height: 22px;
  align-self: center;
}

.amount-whole { font-size: 24px; font-weight: 700; color: #ffbc00; }
.amount-decimal { font-size: 13px; color: rgba(255, 188, 0, 0.65); }

.earnings-claim {
  height: 44px;
  padding: 0 22px;
  border-radius: 10px;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  color: #1a1300;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.6px;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.25);
  transition: filter 0.2s ease, transform 0.2s ease;
}

.earnings-claim:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.earnings-claim:disabled { opacity: 0.5; cursor: not-allowed; }

/* ===== TAB NAV ===== */
.affiliate-tabs {
  display: flex;
  gap: 6px;
  padding: 6px;
  border-radius: 12px;
  background: #141414;
  border: 1px solid #1f1f1f;
}

.affiliate-tab {
  flex: 1;
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 8px;
  background: transparent;
  border: none;
  color: #888;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.affiliate-tab svg { fill: none; stroke: currentColor; }

.affiliate-tab:hover {
  color: #ffbc00;
  background: rgba(255, 188, 0, 0.06);
}

.affiliate-tab.active {
  color: #1a1300;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.25);
}

.tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 800;
  background: rgba(255, 255, 255, 0.12);
  color: inherit;
}

.affiliate-tab.active .tab-badge {
  background: rgba(26, 19, 0, 0.18);
}

/* ===== TAB PANEL ===== */
.tab-panel {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter, .fade-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

/* ===== OVERVIEW: stats grid ===== */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 12px;
}

.stat-card {
  padding: 18px 18px;
  border-radius: 12px;
  background: #141414;
  border: 1px solid #1f1f1f;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.stat-card:hover {
  border-color: rgba(255, 188, 0, 0.35);
  transform: translateY(-2px);
}

.stat-card.stat-primary {
  background: rgba(255, 188, 0, 0.08);
  border-color: rgba(255, 188, 0, 0.35);
}

.stat-icon {
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9px;
  background: rgba(255, 188, 0, 0.12);
  color: #ffbc00;
}

.stat-icon svg { fill: none; stroke: currentColor; }

.stat-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #888;
}

.stat-card.stat-primary .stat-label { color: #ffbc00; }

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
}

.stat-value-amount {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 16px;
}

.stat-value-amount img {
  width: 18px;
  height: 18px;
  align-self: center;
}

.stat-value-amount .amount-whole {
  font-size: 22px;
  color: #fff;
}

.stat-value-amount .amount-decimal {
  color: #777;
}

/* ===== OVERVIEW: growth chart ===== */
.growth-card {
  padding: 22px;
  border-radius: 16px;
  background: #141414;
  border: 1px solid #1f1f1f;
}

.growth-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.growth-title {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #fff;
}

.growth-toggle {
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  border-radius: 8px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
}

.growth-toggle button {
  height: 28px;
  padding: 0 12px;
  border-radius: 5px;
  background: transparent;
  border: none;
  color: #888;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.growth-toggle button:hover { color: #ffbc00; }

.growth-toggle button.active {
  background: rgba(255, 188, 0, 0.15);
  color: #ffbc00;
}

.growth-chart {
  height: 280px;
  border-radius: 10px;
  background: radial-gradient(180% 125% at 50% 15%, rgba(255, 188, 0, 0.04) 0%, #0d0d0d 100%);
  border: 1px solid rgba(255, 188, 0, 0.12);
  overflow: hidden;
  position: relative;
}

.chart-canvas {
  position: absolute;
  top: 0;
  left: -6px;
  right: -6px;
  bottom: -6px;
}

/* ===== SHARE ===== */
.share-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 14px;
}

.share-card {
  padding: 22px;
  border-radius: 14px;
  background: #141414;
  border: 1px solid #1f1f1f;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.share-head { display: flex; flex-direction: column; gap: 2px; }

.share-eyebrow {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #ffbc00;
}

.share-title {
  font-size: 17px;
  font-weight: 700;
  color: #fff;
}

.share-blurb {
  margin: 0;
  font-size: 13px;
  color: #999;
  line-height: 1.5;
}

.share-input {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 6px 6px 14px;
  border-radius: 10px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  margin-top: auto;
  transition: border-color 0.2s ease;
}

.share-input:focus-within {
  border-color: rgba(255, 188, 0, 0.55);
}

.share-input input {
  flex: 1;
  min-width: 0;
  height: 38px;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-size: 14px;
  font-weight: 600;
}

.share-input input::placeholder {
  color: #555;
  font-weight: 500;
}

.share-input-readonly { padding-right: 6px; }

.share-link-value {
  flex: 1;
  min-width: 0;
  font-size: 13px;
  color: #ddd;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 10px 0;
}

.share-action {
  height: 38px;
  padding: 0 18px;
  border-radius: 7px;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  color: #1a1300;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  border: none;
  cursor: pointer;
  flex-shrink: 0;
  transition: filter 0.2s ease, transform 0.2s ease;
}

.share-action:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.share-action:disabled { opacity: 0.5; cursor: not-allowed; }

/* ===== REFERRALS PAGINATION ===== */
.referrals-pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-top: 8px;
}

.page-btn {
  width: 40px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #141414;
  border: 1px solid #1f1f1f;
  color: #ffbc00;
  cursor: pointer;
  transition: all 0.2s ease;
}

.page-btn:hover:not(:disabled) {
  border-color: rgba(255, 188, 0, 0.5);
  background: rgba(255, 188, 0, 0.06);
}

.page-btn:disabled {
  color: #555;
  cursor: not-allowed;
}

.page-info {
  font-size: 13px;
  color: #888;
  font-weight: 500;
}

.page-current { color: #ffbc00; font-weight: 700; }
.page-total { color: #fff; font-weight: 700; }

/* ===== RESPONSIVE ===== */
@container main (max-width: 780px) {
  .affiliate-hero {
    grid-template-columns: 1fr;
    padding: 22px 20px;
  }

  .hero-title { font-size: 26px; }

  .hero-right {
    flex-direction: row;
    min-width: 0;
    align-items: stretch;
  }

  .earnings-card { flex: 1; min-width: 0; }
  .earnings-claim { flex-shrink: 0; }

  .stats-grid { grid-template-columns: repeat(3, 1fr); }
}

@container main (max-width: 600px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }

  /* Hide the icon-only labels in the tab buttons would be too harsh;
     instead shrink the inner gap and trim padding so all 3 fit. */
  .affiliate-tab {
    font-size: 12px;
    padding: 0 6px;
    gap: 6px;
  }

  .affiliate-tab svg { width: 14px; height: 14px; }

  .growth-card { padding: 16px; }
  .growth-title { font-size: 14px; }
  .growth-chart { height: 220px; }
}

@container main (max-width: 480px) {
  .page-affiliates {
    padding: 14px 10px 48px 10px;
    gap: 12px;
  }

  .affiliate-hero {
    padding: 20px 16px;
  }

  .hero-title { font-size: 22px; }
  .hero-sub { font-size: 13px; }

  /* Stack earnings + claim again — side-by-side would crush the amount */
  .hero-right { flex-direction: column; align-items: stretch; }
  .earnings-claim { width: 100%; }

  /* Tabs: icon + text gets cramped — drop labels on Referrals badge
     and tighten further. The text alone is enough to recognize. */
  .affiliate-tabs { gap: 4px; padding: 4px; }

  .affiliate-tab {
    height: 42px;
    font-size: 11px;
    letter-spacing: 0.2px;
    padding: 0 4px;
    gap: 5px;
  }

  .affiliate-tab svg { display: none; }

  .tab-badge {
    min-width: 18px;
    height: 17px;
    font-size: 10px;
    padding: 0 4px;
  }

  .stats-grid { grid-template-columns: 1fr 1fr; gap: 8px; }
  .stat-card { padding: 14px; gap: 8px; }
  .stat-card.stat-primary { grid-column: span 2; }
  .stat-value { font-size: 20px; }
  .stat-value-amount .amount-whole { font-size: 18px; }

  .share-card { padding: 18px; gap: 10px; }
  .share-title { font-size: 16px; }
  .share-blurb { font-size: 12px; }

  .share-link-value { font-size: 12px; }

  .referrals-pagination { gap: 10px; }
  .page-info { font-size: 12px; }
}
</style>
