<template>
  <div class="trades-shell">
    <aside
      id="trades"
      class="trades-sidebar"
      v-bind:class="{ 'trades-hidden': !show }"
    >
      <!-- Header (title + close + tabs) -->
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
          >DEPOSITS</button>
          <button
            class="trade-tab-btn"
            v-bind:class="{ active: tab === 'withdrawals' }"
            v-on:click="tab = 'withdrawals'"
          >WITHDRAWALS</button>
        </div>
      </div>

      <!-- DEPOSITS TAB -->
      <div v-if="tab === 'deposits'" class="trades-content">
        <div v-for="(card, i) in deposits" v-bind:key="`d-${i}`" class="trade-card">
          <div class="trade-card-header">
            <div class="trade-card-name">{{ card.name }}</div>
            <div
              class="trade-card-timer"
              v-bind:class="{ expired: depositTimers[i].expired }"
            >{{ depositTimers[i].label }}</div>
          </div>
          <div class="trade-card-body">
            <div class="trade-card-img-wrapper">
              <img v-bind:src="card.img" v-bind:alt="card.name" class="trade-card-img" />
            </div>
            <div class="trade-card-info">
              <div class="trade-card-meta">Buyer: <span>{{ card.counterparty }}</span></div>
              <div class="trade-card-price">
                <img v-bind:src="gemIcon" alt="Gem" class="gem-icon-xs" />
                <span>{{ card.price }}</span>
              </div>
            </div>
          </div>
          <div class="trade-card-instruction">{{ card.instruction }}</div>
          <button class="trade-action-btn btn-deposit">SEND OFFER</button>
        </div>
      </div>

      <!-- WITHDRAWALS TAB -->
      <div v-else class="trades-content">
        <div v-for="(card, i) in withdrawals" v-bind:key="`w-${i}`" class="trade-card">
          <div class="trade-card-header">
            <div class="trade-card-name">{{ card.name }}</div>
            <div
              class="trade-card-timer"
              v-bind:class="{ expired: withdrawalTimers[i].expired }"
            >{{ withdrawalTimers[i].label }}</div>
          </div>
          <div class="trade-card-body">
            <div class="trade-card-img-wrapper">
              <img v-bind:src="card.img" v-bind:alt="card.name" class="trade-card-img" />
            </div>
            <div class="trade-card-info">
              <div class="trade-card-meta">Seller: <span>{{ card.counterparty }}</span></div>
              <div class="trade-card-price">
                <img v-bind:src="gemIcon" alt="Gem" class="gem-icon-xs" />
                <span>{{ card.price }}</span>
              </div>
            </div>
          </div>
          <div class="trade-card-instruction">{{ card.instruction }}</div>
          <button class="trade-action-btn btn-withdraw" disabled>AWAITING OFFER</button>
        </div>
      </div>
    </aside>

    <!-- Floating reopen button (matches new design's open-trades-btn) -->
    <button
      v-show="!show"
      class="open-trades-btn"
      v-on:click="$emit('toggle')"
      aria-label="Open trades"
    >
      <img src="@/assets/img/trade.png" alt="Trades" class="open-trades-icon" />
    </button>
  </div>
</template>

<script>
const skin = (file) => require(`@/assets/img/skins/${file}`);

export default {
  name: "TradesSidebar",
  props: {
    show: { type: Boolean, default: true },
  },
  data() {
    return {
      tab: "deposits",
      gemIcon: require("@/assets/img/gem.png"),

      // ---- HARDCODED MOCK DATA (see DESIGN_SWAP_PROGRESS.md item #11) ----
      deposits: [
        {
          name: "AWP | Dragon Lore",
          img: skin("awp-dragon-lore.png"),
          counterparty: "SkinKing",
          price: "52,450.00",
          seconds: 240,
          instruction: "You have 4 minutes to send the trade offer to the buyer.",
        },
        {
          name: "AWP | Gungnir",
          img: skin("awp-gungnir.png"),
          counterparty: "TraderPro",
          price: "42,120.00",
          seconds: 540,
          instruction: "You have 9 minutes to send the trade offer to the buyer.",
        },
      ],
      withdrawals: [
        {
          name: "★ M9 Bayonet | Tiger Tooth",
          img: skin("m9-tiger-tooth.png"),
          counterparty: "LuckyTrade",
          price: "4,200.00",
          seconds: 300,
          instruction: "Seller has 5 minutes to send the offer. Be ready to accept.",
        },
      ],

      depositTimers: [],
      withdrawalTimers: [],
      tickInterval: null,
    };
  },
  methods: {
    formatTime(s) {
      const mins = Math.floor(s / 60);
      const secs = s % 60;
      return `${mins}:${secs.toString().padStart(2, "0")}`;
    },
    initTimers() {
      this.depositTimers = this.deposits.map((d) => ({
        remaining: d.seconds,
        label: this.formatTime(d.seconds),
        expired: false,
      }));
      this.withdrawalTimers = this.withdrawals.map((w) => ({
        remaining: w.seconds,
        label: this.formatTime(w.seconds),
        expired: false,
      }));
    },
    tick() {
      this.depositTimers = this.depositTimers.map((t) => {
        if (t.expired) return t;
        const r = t.remaining - 1;
        return r <= 0
          ? { remaining: 0, label: "EXPIRED", expired: true }
          : { remaining: r, label: this.formatTime(r), expired: false };
      });
      this.withdrawalTimers = this.withdrawalTimers.map((t) => {
        if (t.expired) return t;
        const r = t.remaining - 1;
        return r <= 0
          ? { remaining: 0, label: "EXPIRED", expired: true }
          : { remaining: r, label: this.formatTime(r), expired: false };
      });
    },
  },
  created() {
    this.initTimers();
  },
  mounted() {
    this.tickInterval = setInterval(this.tick, 1000);
  },
  beforeDestroy() {
    if (this.tickInterval) clearInterval(this.tickInterval);
  },
};
</script>

<style scoped>
/* ============ Sidebar shell ============ */
aside#trades.trades-sidebar {
  width: 320px;
  height: calc(100% - 90px);
  position: fixed;
  top: 90px;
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
}

.trade-tab-btn:hover {
  color: var(--text-main);
}

.trade-tab-btn.active {
  background: var(--primary);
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
  height: auto;
  max-height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 0 5px rgba(255, 255, 255, 0.1));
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

.gem-icon-xs {
  width: 14px;
  height: 14px;
}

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

.btn-deposit:hover {
  filter: brightness(1.08);
  transform: scale(1.02);
}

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

/* ============ Floating reopen button — uses trade.png as-is (no button chrome) ============ */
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

.open-trades-btn:hover { transform: scale(1.05); }
.open-trades-btn:active { transform: scale(0.95); }

/* ============ Responsive ============ */
@media only screen and (max-width: 1024px) {
  aside#trades.trades-sidebar {
    /* On mobile the sidebar takes the full width as a sheet; the show prop
       still controls the slide-in transform via .trades-hidden.
       70px navbar at top + 64px MobileTabBar at bottom. */
    width: 100%;
    height: calc(100% - 70px - 64px);
    top: 70px;
  }

  /* On mobile the floating trade button is hidden — the MobileTabBar
     provides the "open trades" action via its rightmost tab. */
  .open-trades-btn { display: none !important; }
}
</style>
