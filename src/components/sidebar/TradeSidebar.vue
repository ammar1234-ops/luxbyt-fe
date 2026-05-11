<template>
  <div v-if="isAuthenticated" class="trades-shell">
    <aside
      id="trades"
      class="trades-sidebar"
      v-bind:class="{ 'trades-hidden': !show }"
    >
      <div class="trades-header">
        <div class="trades-header-top">
          <h3>
            <i class="fas fa-exchange-alt"></i>
            <span>ACTIVE TRADES</span>
          </h3>
          <button class="icon-btn" v-on:click="$emit('toggle')" aria-label="Close trades">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="trade-tabs">
          <button
            class="trade-tab-btn"
            v-bind:class="{ active: tab === 'deposits' }"
            v-on:click="tab = 'deposits'"
          >
            DEPOSITS
            <span v-if="deposits.length > 0" class="tab-count">{{ deposits.length }}</span>
          </button>
          <button
            class="trade-tab-btn"
            v-bind:class="{ active: tab === 'withdrawals' }"
            v-on:click="tab = 'withdrawals'"
          >
            WITHDRAWALS
            <span v-if="withdrawals.length > 0" class="tab-count">{{ withdrawals.length }}</span>
          </button>
        </div>
      </div>

      <!-- DEPOSITS TAB -->
      <div v-if="tab === 'deposits'" class="trades-content">
        <div v-if="deposits.length === 0" class="trades-empty">
          <i class="fas fa-inbox"></i>
          <div>No active deposits</div>
          <div class="trades-empty-hint">Open the cashier to start a Steam deposit.</div>
        </div>
        <div v-for="trx in deposits" v-bind:key="trx._id" class="trade-card">
          <div class="trade-card-header">
            <div class="trade-card-name">{{ skinName(trx) }}</div>
            <!-- Deposits have no Skinify-imposed expiry — the URL stays valid
                 until the user pays or abandons it. Show elapsed time instead. -->
            <div class="trade-card-meta-pill">Started {{ elapsedLabel(trx.createdAt) }}</div>
          </div>
          <div class="trade-card-body">
            <div class="trade-card-img-wrapper">
              <img v-if="imageFor(trx)" :src="imageFor(trx)" :alt="skinName(trx)" class="trade-card-img" />
              <span v-else class="trade-card-img-placeholder">{{ initialFor(trx) }}</span>
            </div>
            <div class="trade-card-info">
              <div class="trade-card-meta">Via: <span>Skinify</span></div>
              <div class="trade-card-price" v-if="Number(trx.amount) > 0">
                <img v-bind:src="gemIcon" alt="Gem" class="gem-icon-xs" />
                <span>{{ coinsLabel(trx) }}</span>
              </div>
            </div>
          </div>
          <div class="trade-card-instruction">Open the Skinify page and send your skins to complete this deposit.</div>
          <button
            class="trade-action-btn btn-deposit"
            :disabled="!trx.data || !trx.data.providerUrl"
            v-on:click="openProviderUrl(trx)"
          >
            OPEN OFFER PAGE
          </button>
        </div>
      </div>

      <!-- WITHDRAWALS TAB -->
      <div v-else class="trades-content">
        <div v-if="withdrawals.length === 0" class="trades-empty">
          <i class="fas fa-inbox"></i>
          <div>No active withdrawals</div>
          <div class="trades-empty-hint">Buy a skin from the marketplace to start one.</div>
        </div>
        <div v-for="trx in withdrawals" v-bind:key="trx._id" class="trade-card">
          <div class="trade-card-header">
            <div class="trade-card-name">{{ skinName(trx) }}</div>
            <!-- Countdown only for the two states where a real deadline exists:
                 reserved → reservedUntil; waiting_accept → updatedAt + 5min.
                 Otherwise show a status pill (no fake timer). -->
            <div
              v-if="withdrawDeadline(trx) !== null"
              class="trade-card-timer"
              v-bind:class="{ expired: withdrawTimer(trx).expired }"
            >{{ withdrawTimer(trx).label }}</div>
            <div v-else class="trade-card-meta-pill">{{ withdrawStatusPill(trx) }}</div>
          </div>
          <div class="trade-card-body">
            <div class="trade-card-img-wrapper">
              <img v-if="imageFor(trx)" :src="imageFor(trx)" :alt="skinName(trx)" class="trade-card-img" />
              <span v-else class="trade-card-img-placeholder">{{ initialFor(trx) }}</span>
            </div>
            <div class="trade-card-info">
              <div class="trade-card-meta">Status: <span>{{ withdrawStatusLabel(trx) }}</span></div>
              <div class="trade-card-price">
                <img v-bind:src="gemIcon" alt="Gem" class="gem-icon-xs" />
                <span>{{ coinsLabel(trx) }}</span>
              </div>
            </div>
          </div>
          <div class="trade-card-instruction">{{ withdrawInstruction(trx) }}</div>
          <button
            class="trade-action-btn btn-withdraw"
            :disabled="!canAcceptWithdraw(trx)"
            v-on:click="openTradeOffer(trx)"
          >
            {{ withdrawButtonLabel(trx) }}
          </button>
        </div>
      </div>
    </aside>

    <button
      v-show="!show"
      class="open-trades-btn"
      v-on:click="$emit('toggle')"
      aria-label="Open trades"
    >
      <img src="@/assets/img/trade.png" alt="Trades" class="open-trades-icon" />
      <span v-if="totalActive > 0" class="open-trades-badge">{{ totalActive }}</span>
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

// Skinify gives the user 5 minutes to accept a trade offer after the bot
// has sent it (purchase_status = waiting_accept). Matches the doc:
// "5. timeout — waiting time for accepting trade has ended (5 minutes)"
const WAITING_ACCEPT_TTL_MS = 5 * 60 * 1000;

const STEAM_APP_ID = { csgo: 730, cs2: 730, dota2: 570, rust: 252490, tf2: 440 };

export default {
  name: 'TradeSidebar',
  props: {
    show: { type: Boolean, default: true }
  },
  data() {
    return {
      tab: 'deposits',
      gemIcon: require('@/assets/img/gem.png'),
      now: Date.now(),
      tickInterval: null,
      fetched: false
    };
  },
  computed: {
    ...mapGetters(['authUser', 'socketCashier', 'cashierActiveTradesData']),
    isAuthenticated() {
      return !!(this.authUser && this.authUser.user);
    },
    deposits() {
      return this.cashierActiveTradesData.items.filter((t) => t.type === 'deposit');
    },
    withdrawals() {
      return this.cashierActiveTradesData.items.filter((t) => t.type === 'withdraw');
    },
    totalActive() {
      return this.cashierActiveTradesData.items.length;
    }
  },
  watch: {
    isAuthenticated: {
      immediate: true,
      handler(val) {
        if (val) { this.tryFetch(); }
      }
    },
    socketCashier(val) {
      if (val !== null && this.isAuthenticated) { this.tryFetch(); }
    }
  },
  mounted() {
    this.tickInterval = setInterval(() => { this.now = Date.now(); }, 1000);
  },
  beforeDestroy() {
    if (this.tickInterval !== null) { clearInterval(this.tickInterval); }
  },
  methods: {
    ...mapActions(['cashierGetActiveSteamTradesSocket']),
    tryFetch() {
      if (this.fetched) { return; }
      if (this.socketCashier === null) { return; }
      this.cashierGetActiveSteamTradesSocket();
      this.fetched = true;
    },
    skinName(trx) {
      return (trx.data && trx.data.skinName) || (trx.type === 'deposit' ? 'Steam Deposit' : 'Skin Withdraw');
    },
    initialFor(trx) {
      return (this.skinName(trx) || '?').replace(/^★\s*/, '').charAt(0).toUpperCase();
    },
    // The BE stores the Steam classid in data.skinImage (see steam controller).
    // We use the same CDN URL the marketplace uses.
    imageFor(trx) {
      const classid = trx.data && trx.data.skinImage;
      if (!classid) { return null; }
      const game = (trx.data && trx.data.game) || 'csgo';
      const appId = STEAM_APP_ID[game] || 730;
      return `https://steamcommunity-a.akamaihd.net/economy/image/class/${appId}/${classid}/96fx96f`;
    },
    coinsLabel(trx) {
      const coins = Number(trx.amount || 0) / 1000;
      return coins.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    elapsedLabel(createdAt) {
      const elapsedMs = this.now - new Date(createdAt).getTime();
      const secs = Math.max(0, Math.floor(elapsedMs / 1000));
      if (secs < 60) { return `${secs}s ago`; }
      const mins = Math.floor(secs / 60);
      if (mins < 60) { return `${mins}m ago`; }
      const hours = Math.floor(mins / 60);
      return `${hours}h ago`;
    },
    // Returns the deadline timestamp (ms) for a withdrawal, or null if no
    // user-actionable deadline applies in the current state.
    withdrawDeadline(trx) {
      const reservedUntil = trx.data && trx.data.reservedUntil;
      if (reservedUntil !== undefined && reservedUntil !== null && Number(reservedUntil) > 0) {
        return Number(reservedUntil) * 1000;
      }
      // The 5-min accept window starts when Skinify flips status to waiting_accept;
      // the BE bumps updatedAt at that point.
      const purchaseStatus = trx.data && trx.data.purchaseStatus;
      if (purchaseStatus === 'waiting_accept') {
        return new Date(trx.updatedAt).getTime() + WAITING_ACCEPT_TTL_MS;
      }
      return null;
    },
    withdrawTimer(trx) {
      const deadline = this.withdrawDeadline(trx);
      if (deadline === null) { return { label: '', expired: false }; }
      const remainingMs = deadline - this.now;
      if (remainingMs <= 0) { return { label: 'EXPIRED', expired: true }; }
      const totalSec = Math.floor(remainingMs / 1000);
      const mins = Math.floor(totalSec / 60);
      const secs = totalSec % 60;
      return { label: `${mins}:${secs.toString().padStart(2, '0')}`, expired: false };
    },
    withdrawStatusPill(trx) {
      const status = trx.data && trx.data.purchaseStatus;
      // Friendly labels for the no-deadline states.
      if (status === 'processing' || trx.state === 'pending') { return 'Preparing trade'; }
      return this.withdrawStatusLabel(trx) || 'In progress';
    },
    withdrawStatusLabel(trx) {
      const status = (trx.data && trx.data.purchaseStatus) || trx.state || '';
      return status.replace(/_/g, ' ');
    },
    withdrawInstruction(trx) {
      const tradeOfferId = trx.data && trx.data.tradeOfferId;
      const purchaseStatus = trx.data && trx.data.purchaseStatus;
      if (purchaseStatus === 'waiting_accept' && tradeOfferId) {
        return 'Open Steam and accept the trade offer within 5 minutes.';
      }
      if (trx.state === 'reserved') {
        return 'Item is on trade hold. It will be sent automatically once the hold expires.';
      }
      return 'Skinify is preparing your skin. The trade offer will appear here when ready.';
    },
    canAcceptWithdraw(trx) {
      const purchaseStatus = trx.data && trx.data.purchaseStatus;
      const tradeOfferId = trx.data && trx.data.tradeOfferId;
      if (purchaseStatus !== 'waiting_accept' || !tradeOfferId) { return false; }
      return !this.withdrawTimer(trx).expired;
    },
    withdrawButtonLabel(trx) {
      if (this.withdrawTimer(trx).expired) { return 'EXPIRED'; }
      if (this.canAcceptWithdraw(trx)) { return 'ACCEPT IN STEAM'; }
      return 'AWAITING OFFER';
    },
    openProviderUrl(trx) {
      if (!trx.data || !trx.data.providerUrl) { return; }
      window.open(trx.data.providerUrl, '_blank', 'noopener');
    },
    openTradeOffer(trx) {
      const tradeOfferId = trx.data && trx.data.tradeOfferId;
      if (!tradeOfferId) { return; }
      window.open(`https://steamcommunity.com/tradeoffer/${tradeOfferId}/`, '_blank', 'noopener');
    }
  }
};
</script>

<style scoped>
/* ============ Sidebar shell ============ */
aside#trades.trades-sidebar {
  width: 320px;
  height: calc(100% - 80px);
  position: fixed;
  top: 80px;
  right: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: rgba(10, 10, 10, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-left: 1px solid var(--glass-border);
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
  transition: transform 0.3s ease;
}

aside#trades.trades-hidden { transform: translateX(100%); }

/* ============ Header ============ */
.trades-header {
  padding: 18px 20px;
  border-bottom: 1px solid var(--glass-border);
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex-shrink: 0;
}

.trades-header-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.trades-header-top h3 {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--text-dim);
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}

.trades-header-top h3 i {
  color: var(--primary);
  font-size: 14px;
}

.icon-btn {
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 14px;
  cursor: pointer;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.icon-btn:hover {
  color: var(--primary);
  background: rgba(255, 255, 255, 0.05);
}

/* Tabs */
.trade-tabs {
  display: flex;
  background: var(--bg-dark);
  padding: 4px;
  border-radius: 10px;
  gap: 5px;
  border: 1px solid var(--glass-border);
}

.trade-tab-btn {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-dim);
  padding: 8px 0;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}

.trade-tab-btn:hover { color: var(--text-main); }

.trade-tab-btn.active {
  background: var(--primary);
  color: #000;
}

.tab-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  font-size: 10px;
  font-weight: 800;
  background: rgba(255, 255, 255, 0.1);
}

.trade-tab-btn.active .tab-count {
  background: rgba(0, 0, 0, 0.2);
  color: #000;
}

/* ============ Trades content list ============ */
.trades-content {
  flex: 1;
  padding: 14px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 188, 0, 0.25) transparent;
}

.trades-content::-webkit-scrollbar { width: 4px; }
.trades-content::-webkit-scrollbar-track { background: transparent; }
.trades-content::-webkit-scrollbar-thumb {
  background: rgba(255, 188, 0, 0.25);
  border-radius: 4px;
}

.trades-empty {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--text-dim);
  font-size: 13px;
  text-align: center;
}

.trades-empty i {
  font-size: 28px;
  color: var(--text-dim);
  opacity: 0.4;
  margin-bottom: 4px;
}

.trades-empty-hint { font-size: 11px; opacity: 0.7; }

/* ============ Trade card ============ */
.trade-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
  transition: all 0.3s ease;
}

.trade-card:hover {
  border-color: rgba(255, 188, 0, 0.2);
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.05);
}

.trade-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.trade-card-name {
  font-size: 13px;
  font-weight: 700;
  color: #eee;
  line-height: 1.2;
  flex: 1;
  min-width: 0;
}

.trade-card-timer {
  background: rgba(0, 0, 0, 0.5);
  color: var(--primary);
  padding: 3px 8px;
  border-radius: 6px;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 11px;
  font-weight: 700;
  border: 1px solid rgba(255, 188, 0, 0.3);
  white-space: nowrap;
  flex-shrink: 0;
}

.trade-card-timer.expired {
  color: var(--accent);
  border-color: var(--accent);
}

.trade-card-meta-pill {
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-dim);
  padding: 3px 8px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.3px;
  border: 1px solid var(--glass-border);
  white-space: nowrap;
  flex-shrink: 0;
  text-transform: capitalize;
}

.trade-card-body {
  display: flex;
  gap: 12px;
  align-items: center;
}

.trade-card-img-wrapper {
  width: 60px;
  height: 60px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px;
  flex-shrink: 0;
}

.trade-card-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.1));
}

.trade-card-img-placeholder {
  font-size: 24px;
  font-weight: 800;
  color: var(--primary);
  opacity: 0.8;
}

.trade-card-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.trade-card-meta {
  font-size: 11px;
  color: var(--text-dim);
  text-transform: capitalize;
}

.trade-card-meta span {
  color: var(--primary);
  font-weight: 600;
}

.trade-card-price {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  color: var(--text-main);
}

.gem-icon-xs { width: 14px; height: 14px; }

.trade-card-instruction {
  font-size: 11px;
  color: var(--text-dim);
  background: rgba(0, 0, 0, 0.2);
  padding: 8px 10px;
  border-radius: 8px;
  text-align: center;
  line-height: 1.4;
}

.trade-action-btn {
  width: 100%;
  padding: 10px;
  border-radius: 10px;
  border: none;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;
}

.btn-deposit {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #000;
}

.btn-deposit:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: scale(1.02);
}

.btn-deposit:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-withdraw {
  background: var(--win);
  color: #000;
}

.btn-withdraw:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: scale(1.02);
}

.btn-withdraw:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  background: rgba(46, 213, 115, 0.4);
}

/* ============ Floating reopen button ============ */
.open-trades-btn {
  position: fixed;
  right: 16px;
  bottom: 16px;
  width: 38px;
  height: 38px;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: transform 0.2s ease;
}

.open-trades-icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.open-trades-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: var(--accent);
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.open-trades-btn:hover { transform: scale(1.05); }
.open-trades-btn:active { transform: scale(0.95); }

@media only screen and (max-width: 1024px) {
  aside#trades.trades-sidebar {
    width: 100%;
    height: calc(100% - 60px - 64px);
    top: 60px;
  }

  .open-trades-btn { display: none !important; }
}
</style>
