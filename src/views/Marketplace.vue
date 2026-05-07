<template>
  <div class="marketplace">
    <div class="marketplace-header">
      <div class="header-left">
        <div class="header-eyebrow">Marketplace</div>
        <h1 class="marketplace-title">Withdraw Skins</h1>
      </div>
      <div class="header-right">
        <div class="header-chip">
          <span class="chip-label">Balance</span>
          <span class="chip-value"><span class="coin-dot">¢</span>{{ (userBalance / 1000).toFixed(2) }}</span>
        </div>
        <div v-if="marketplaceSteamData.total > 0" class="header-chip header-chip-muted">
          <span class="chip-label">Items</span>
          <span class="chip-value">{{ marketplaceSteamData.total.toLocaleString() }}</span>
        </div>
      </div>
    </div>

    <div class="marketplace-controls">
      <div class="control-row">
        <div class="game-tabs">
          <button
            v-for="game in games"
            :key="game.value"
            type="button"
            class="game-tab"
            :class="{ active: marketplaceSteamData.game === game.value }"
            v-on:click="setGame(game.value)"
          >{{ game.label }}</button>
        </div>

        <div class="filter-row">
          <div class="search-wrap">
            <svg class="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              v-model="searchInput"
              type="text"
              class="search-input"
              placeholder="Search skin name…"
              v-on:keyup.enter="applySearch"
            />
          </div>
          <select v-model="sortInput" v-on:change="applySort" class="sort-select">
            <option value="price_asc">Price: low → high</option>
            <option value="price_desc">Price: high → low</option>
            <option value="name_asc">Name (A → Z)</option>
          </select>
          <button type="button" class="apply-button" v-on:click="applySearch">Search</button>
        </div>
      </div>

      <div v-if="marketplaceSteamData.game === 'csgo' && marketplaceSteamData.browseSupported" class="category-pills">
        <button
          v-for="cat in categories"
          :key="cat.value"
          type="button"
          class="category-pill"
          :class="{ active: marketplaceSteamData.category === cat.value }"
          v-on:click="setCategory(cat.value)"
        >
          {{ cat.label }}
          <span v-if="categoryCount(cat.value) > 0" class="pill-count">{{ categoryCount(cat.value) }}</span>
        </button>
      </div>
    </div>

    <div v-if="marketplaceSteamData.loading" class="marketplace-grid">
      <div v-for="n in 14" :key="`skel-${n}`" class="marketplace-card card-skeleton">
        <div class="skel-meta"></div>
        <div class="skel-thumb"></div>
        <div class="skel-line skel-line-wide"></div>
        <div class="skel-line skel-line-narrow"></div>
        <div class="skel-line skel-line-price"></div>
      </div>
    </div>

    <div v-else-if="marketplaceSteamData.items.length === 0" class="marketplace-empty">
      <div class="empty-icon">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
      </div>
      <div class="empty-text">
        <template v-if="!marketplaceSteamData.browseSupported && !marketplaceSteamData.search">
          Type 3+ characters above to search for a skin
          <span class="empty-hint">(e.g. <em>AK-47</em>, <em>AWP</em>, <em>Karambit</em>).</span>
        </template>
        <template v-else>
          No skins matched. Try a different search or game tab.
        </template>
      </div>
    </div>

    <div v-else class="marketplace-grid">
      <div
        v-for="skin in marketplaceSteamData.items"
        :key="`${skin.id}-${skin.name}`"
        class="marketplace-card"
        :class="{ 'card-affordable': canBuy(skin) }"
        :title="buyLabel(skin)"
        v-on:click="onCardClick(skin)"
      >
        <div class="card-meta">
          <span v-if="parsedSkin(skin).condition" class="card-condition">{{ parsedSkin(skin).condition }}</span>
          <span class="card-provider" :class="`provider-${activeProvider}`">{{ activeProvider.toUpperCase() }}</span>
        </div>

        <div class="card-thumb" v-if="skinImage(skin)">
          <img :src="skinImage(skin)" :alt="skin.name" loading="lazy" />
        </div>
        <div class="card-thumb card-thumb-placeholder" v-else>
          <span>{{ skin.name && skin.name.substring(0, 1) }}</span>
        </div>

        <div class="card-info">
          <div class="card-weapon" :title="skin.name">{{ parsedSkin(skin).weapon || skin.name }}</div>
          <div v-if="parsedSkin(skin).variant" class="card-variant">{{ parsedSkin(skin).variant }}</div>
        </div>

        <div class="card-price">
          <span class="card-price-coin">¢</span>
          <span class="card-price-value">{{ priceCoinsFormatted(skin.price) }}</span>
        </div>
      </div>
    </div>

    <div v-if="marketplaceSteamData.totalPages > 1" class="marketplace-pagination">
      <button
        type="button"
        class="page-button"
        :disabled="marketplaceSteamData.page <= 1 || marketplaceSteamData.loading"
        v-on:click="changePage(marketplaceSteamData.page - 1)"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        Prev
      </button>
      <div class="page-info">
        <span class="page-current">{{ marketplaceSteamData.page }}</span>
        <span class="page-divider">/</span>
        <span class="page-total">{{ marketplaceSteamData.totalPages }}</span>
      </div>
      <button
        type="button"
        class="page-button"
        :disabled="marketplaceSteamData.page >= marketplaceSteamData.totalPages || marketplaceSteamData.loading"
        v-on:click="changePage(marketplaceSteamData.page + 1)"
      >
        Next
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>

    <div v-if="recentHistory.length > 0" class="marketplace-history">
      <div class="section-title">
        <span class="section-bar"></span>
        Recent Activity
      </div>
      <div class="history-list">
        <div v-for="trx in recentHistory" :key="trx._id" class="history-row">
          <div class="history-info">
            <div class="history-name">{{ historyName(trx) }}</div>
            <div class="history-meta">{{ historyMeta(trx) }}</div>
          </div>
          <div class="history-status" :class="`status-${historyState(trx)}`">
            <span class="status-dot"></span>
            {{ historyState(trx) }}
          </div>
        </div>
      </div>
    </div>

    <div v-if="confirmSkin !== null" class="confirm-overlay" v-on:click.self="closeConfirm">
      <div class="confirm-modal">
        <div class="confirm-title">Confirm Withdraw</div>
        <div class="confirm-body">
          You will receive <strong>{{ confirmSkin.name }}</strong> for
          <strong>${{ Number(confirmSkin.price).toFixed(2) }}</strong>
          ({{ priceCoinsFormatted(confirmSkin.price) }} coins).
          The skin will be sent to your Steam Trade URL.
        </div>

        <div v-if="!hasTradeUrl" class="confirm-trade-url">
          <label class="confirm-label">Steam Trade URL</label>
          <input
            v-model="tradeUrlInput"
            type="text"
            class="confirm-input"
            placeholder="https://steamcommunity.com/tradeoffer/new/?partner=..."
          />
          <div class="confirm-hint">Find it on Steam → Inventory → Trade Offers → Who can send me Trade Offers.</div>
        </div>

        <div v-if="userBalance < priceInCoins(confirmSkin.price)" class="confirm-balance-warning">
          Insufficient balance — you need {{ ((priceInCoins(confirmSkin.price) - userBalance) / 1000).toFixed(2) }} more coins.
        </div>

        <div class="confirm-actions">
          <button type="button" class="confirm-cancel" v-on:click="closeConfirm">Cancel</button>
          <button
            type="button"
            class="confirm-buy"
            :disabled="!canConfirm"
            v-on:click="executeBuy"
          >
            {{ confirmButtonLabel }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'Marketplace',
  metaInfo: {
    title: 'Marketplace - luxbyt.com'
  },
  data() {
    return {
      tradeUrlInput: '',
      searchInput: '',
      sortInput: 'price_asc',
      confirmSkin: null,
      processingConfirm: false,
      games: [
        { value: 'csgo', label: 'CS2' },
        { value: 'dota2', label: 'Dota 2' },
        { value: 'rust', label: 'Rust' }
      ],
      categories: [
        { value: 'all', label: 'All' },
        { value: 'knife', label: 'Knife' },
        { value: 'gloves', label: 'Gloves' },
        { value: 'rifle', label: 'Rifles' },
        { value: 'pistol', label: 'Pistols' },
        { value: 'sniper', label: 'Snipers' },
        { value: 'smg', label: 'SMG' },
        { value: 'heavy', label: 'Heavy' },
        { value: 'sticker', label: 'Stickers' },
        { value: 'agent', label: 'Agents' },
        { value: 'case', label: 'Cases' },
        { value: 'other', label: 'Other' }
      ]
    };
  },
  computed: {
    ...mapGetters(['authUser', 'socketSendLoading', 'marketplaceSteamData', 'cashierSteamData']),
    hasTradeUrl() {
      return this.authUser
        && this.authUser.user
        && this.authUser.user.steam
        && typeof this.authUser.user.steam.tradeUrl === 'string'
        && this.authUser.user.steam.tradeUrl.length > 0;
    },
    userBalance() {
      return this.authUser && this.authUser.user ? Number(this.authUser.user.balance || 0) : 0;
    },
    coinRate() {
      return Number(process.env.VUE_APP_COIN_RATE) || 1000;
    },
    recentHistory() {
      const list = (this.cashierSteamData && this.cashierSteamData.history) || [];
      return list.slice(0, 8);
    },
    activeProvider() {
      // Mirrors the backend STEAM_PROVIDER env. Exposed via Vue env if set; otherwise
      // best-effort default of 'skinify' since that's the original integration.
      return (process.env.VUE_APP_STEAM_PROVIDER || 'skinify').toLowerCase();
    },
    canConfirm() {
      if (this.confirmSkin === null) { return false; }
      if (this.processingConfirm) { return false; }
      if (this.socketSendLoading === 'SteamWithdraw') { return false; }
      if (this.userBalance < this.priceInCoins(this.confirmSkin.price)) { return false; }
      return true;
    },
    confirmButtonLabel() {
      if (this.processingConfirm) { return 'Processing…'; }
      if (this.socketSendLoading === 'SteamWithdraw') { return 'Processing…'; }
      if (this.confirmSkin && this.userBalance < this.priceInCoins(this.confirmSkin.price)) { return 'Insufficient balance'; }
      return 'Confirm Withdraw';
    }
  },
  created() {
    this.searchInput = this.marketplaceSteamData.search || '';
    this.sortInput = this.marketplaceSteamData.sort || 'price_asc';
    this.cashierGetSteamMarketplaceSocket({ page: 1 });
    if (this.hasTradeUrl) {
      this.cashierGetSteamHistorySocket();
    }
  },
  methods: {
    ...mapActions([
      'cashierGetSteamMarketplaceSocket',
      'cashierSendSteamWithdrawBuySocket',
      'cashierSendSteamUpdateTradeUrlSocket',
      'cashierGetSteamHistorySocket',
      'marketplaceSetFilter',
      'notificationShow'
    ]),
    skinImage(skin) {
      if (!skin || !skin.classid) { return null; }
      // Steam's class-image CDN bakes the app id into the path. Map our internal
      // game identifier to Steam's app id.
      const game = (skin.game || this.marketplaceSteamData.game || 'csgo').toLowerCase();
      const appId = ({
        csgo: 730,
        cs2: 730,
        dota2: 570,
        rust: 252490,
        tf2: 440
      })[game] || 730;
      return `https://steamcommunity-a.akamaihd.net/economy/image/class/${appId}/${skin.classid}/256fx256f`;
    },
    priceInCoins(usd) {
      const n = Number(usd) * 1000;
      return Number.isFinite(n) ? Math.floor(n) : 0;
    },
    priceCoinsFormatted(usd) {
      const c = this.priceInCoins(usd);
      return (c / 1000).toFixed(2);
    },
    // Parse a Steam market_hash_name into the three pieces the card displays:
    //   "AK-47 | Wild Lotus (Field-Tested)"  →  weapon="AK-47", variant="Wild Lotus", condition="FT"
    //   "★ Karambit | Doppler (Factory New)" →  weapon="★ Karambit", variant="Doppler",   condition="FN"
    //   "Sticker | Virtus.Pro | MLG 2016"    →  weapon="Sticker",  variant="Virtus.Pro | MLG 2016"
    parsedSkin(skin) {
      const name = (skin && skin.name) || '';
      const conditionMap = {
        'Factory New': 'FN',
        'Minimal Wear': 'MW',
        'Field-Tested': 'FT',
        'Well-Worn': 'WW',
        'Battle-Scarred': 'BS'
      };
      let condition = '';
      let working = name;
      const condMatch = name.match(/\(([^)]+)\)\s*$/);
      if (condMatch && conditionMap[condMatch[1]]) {
        condition = conditionMap[condMatch[1]];
        working = name.slice(0, condMatch.index).trim();
      }

      const sepIdx = working.indexOf(' | ');
      let weapon;
      let variant;
      if (sepIdx === -1) {
        weapon = working;
        variant = '';
      } else {
        weapon = working.slice(0, sepIdx).trim();
        variant = working.slice(sepIdx + 3).trim();
      }
      return { weapon, variant, condition };
    },
    canBuy(skin) {
      if (!this.hasTradeUrl) { return false; }
      if (this.socketSendLoading === 'SteamWithdraw') { return false; }
      const cost = this.priceInCoins(skin.price);
      return this.userBalance >= cost;
    },
    buyLabel(skin) {
      if (!this.hasTradeUrl) { return 'Set Trade URL'; }
      const cost = this.priceInCoins(skin.price);
      if (this.userBalance < cost) { return 'Insufficient balance'; }
      return 'Withdraw';
    },
    setGame(game) {
      if (this.marketplaceSteamData.game === game) { return; }
      this.marketplaceSetFilter({ key: 'game', value: game });
      this.marketplaceSetFilter({ key: 'page', value: 1 });
      // Reset category and search — CS2 categories don't apply to dota2/rust, and a
      // stale search term ("AK-47") would filter the new game's catalog to zero.
      this.marketplaceSetFilter({ key: 'category', value: 'all' });
      this.marketplaceSetFilter({ key: 'search', value: '' });
      this.searchInput = '';
      this.cashierGetSteamMarketplaceSocket({ game, category: 'all', search: '', page: 1 });
    },
    setCategory(category) {
      if (this.marketplaceSteamData.category === category) { return; }
      this.marketplaceSetFilter({ key: 'category', value: category });
      this.marketplaceSetFilter({ key: 'page', value: 1 });
      this.cashierGetSteamMarketplaceSocket({ category, page: 1 });
    },
    categoryCount(category) {
      if (category === 'all') { return this.marketplaceSteamData.total || 0; }
      const counts = this.marketplaceSteamData.categoryCounts || {};
      return counts[category] || 0;
    },
    applySearch() {
      const term = (this.searchInput || '').trim();
      if (term.length > 0 && term.length < 3) {
        this.notificationShow({ type: 'error', message: 'Search must be at least 3 characters.' });
        return;
      }
      this.marketplaceSetFilter({ key: 'search', value: term });
      this.marketplaceSetFilter({ key: 'page', value: 1 });
      this.cashierGetSteamMarketplaceSocket({ search: term, page: 1 });
    },
    applySort() {
      this.marketplaceSetFilter({ key: 'sort', value: this.sortInput });
      this.marketplaceSetFilter({ key: 'page', value: 1 });
      this.cashierGetSteamMarketplaceSocket({ sort: this.sortInput, page: 1 });
    },
    changePage(page) {
      if (page < 1 || page > this.marketplaceSteamData.totalPages) { return; }
      this.cashierGetSteamMarketplaceSocket({ page });
    },
    onCardClick(skin) {
      if (this.socketSendLoading === 'SteamWithdraw') {
        this.notificationShow({ type: 'error', message: 'A withdrawal is already being processed — wait for it to finish.' });
        return;
      }
      // Always open the modal — it handles missing trade URL and insufficient balance inline.
      this.confirmSkin = skin;
    },
    confirmBuy(skin) {
      this.onCardClick(skin);
    },
    closeConfirm() {
      this.confirmSkin = null;
      this.tradeUrlInput = '';
    },
    async executeBuy() {
      if (this.confirmSkin === null) { return; }
      if (this.userBalance < this.priceInCoins(this.confirmSkin.price)) { return; }
      if (this.processingConfirm) { return; }

      // One-click chain: save Trade URL first if missing, then immediately fire the buy
      // on the same socket. We bypass the standalone Vuex actions because each one
      // sets/checks `socketSendLoading` and would block the second call.
      this.processingConfirm = true;
      try {
        if (!this.hasTradeUrl) {
          const tradeUrl = (this.tradeUrlInput || '').trim();
          if (tradeUrl.length === 0) {
            this.notificationShow({ type: 'error', message: 'Enter your Steam Trade URL first.' });
            return;
          }
          const saved = await this.saveTradeUrlInline(tradeUrl);
          if (!saved) { return; }
        }

        // Grouped market_pricelist entries don't carry an id; fall back to name+game,
        // which the provider's market_buy accepts equally well.
        const skin = this.confirmSkin;
        const payload = { skinName: skin.name, game: this.marketplaceSteamData.game };
        if (skin.id) { payload.skinId = String(skin.id); }
        this.cashierSendSteamWithdrawBuySocket(payload);

        this.confirmSkin = null;
        this.tradeUrlInput = '';
      } finally {
        this.processingConfirm = false;
      }
    },
    saveTradeUrlInline(tradeUrl) {
      return new Promise((resolve) => {
        const socket = this.$store.getters.socketCashier;
        if (socket === null) {
          this.notificationShow({ type: 'error', message: 'Not connected. Reload and try again.' });
          resolve(false);
          return;
        }
        socket.emit('sendSteamUpdateTradeUrl', { tradeUrl }, (res) => {
          if (res && res.success === true) {
            if (res.user) { this.$store.commit('auth_update_user', res.user); }
            resolve(true);
          } else {
            this.notificationShow(res && res.error ? res.error : { type: 'error', message: 'Failed to save Trade URL.' });
            resolve(false);
          }
        });
      });
    },
    historyName(trx) {
      if (trx && trx.data && trx.data.skinName) { return trx.data.skinName; }
      return trx && trx.type === 'deposit' ? 'Steam Deposit' : 'Skin Withdraw';
    },
    historyState(trx) {
      if (trx && trx.data && trx.data.purchaseStatus) { return trx.data.purchaseStatus; }
      return trx ? trx.state : '';
    },
    historyMeta(trx) {
      if (!trx) { return ''; }
      const amount = trx.amount ? `${(trx.amount / 1000).toFixed(2)} coins` : '';
      const type = trx.type || '';
      return [type, amount].filter(Boolean).join(' · ');
    }
  }
};
</script>


<style scoped>
/* ============ Layout ============ */
.marketplace {
  width: 100%;
  padding: 32px 32px 80px 32px;
  box-sizing: border-box;
  color: #e7eaf2;
}

/* ============ Header ============ */
.marketplace-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 20px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.header-left { display: flex; flex-direction: column; gap: 6px; }

.header-eyebrow {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.5px;
  color: #d4af3c;
  text-transform: uppercase;
}

.marketplace-title {
  font-size: 30px;
  font-weight: 700;
  color: #fff;
  margin: 0;
  letter-spacing: -0.5px;
}

.header-right { display: flex; gap: 10px; flex-wrap: wrap; }

.header-chip {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 16px;
  background: linear-gradient(180deg, #1a2230 0%, #161c27 100%);
  border: 1px solid rgba(212, 175, 60, 0.25);
  border-radius: 8px;
  min-width: 110px;
}

.header-chip-muted { border-color: rgba(255, 255, 255, 0.06); }

.chip-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #8a93a3;
}

.chip-value {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 16px;
  font-weight: 700;
  color: #fff;
}

.coin-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f5c947 0%, #d4af3c 100%);
  color: #0a0d12;
  font-size: 10px;
  font-weight: 800;
}

/* ============ Controls ============ */
.marketplace-controls {
  margin-bottom: 18px;
  padding: 14px;
  background: linear-gradient(180deg, #161c27 0%, #11161e 100%);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 10px;
}

.control-row {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.game-tabs {
  display: flex;
  gap: 4px;
  padding: 3px;
  background: #0c1017;
  border-radius: 8px;
}

.game-tab {
  padding: 8px 16px;
  border-radius: 6px;
  background: transparent;
  color: #a8b1c2;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  border: none;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.game-tab:hover { color: #fff; }

.game-tab.active {
  background: linear-gradient(180deg, #d4af3c 0%, #b89028 100%);
  color: #0a0d12;
  box-shadow: 0 2px 8px rgba(212, 175, 60, 0.3);
}

.filter-row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex: 1 1 auto;
  flex-wrap: wrap;
}

.search-wrap {
  position: relative;
  flex: 1 1 240px;
  min-width: 200px;
}

.search-icon {
  position: absolute;
  top: 50%;
  left: 12px;
  transform: translateY(-50%);
  color: #5a6373;
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 38px;
  padding: 0 12px 0 34px;
  background: #0c1017;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  font-size: 13px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.15s ease;
}

.search-input::placeholder { color: #5a6373; }
.search-input:focus { border-color: rgba(212, 175, 60, 0.4); }

.sort-select {
  height: 38px;
  padding: 0 32px 0 12px;
  background-color: #0c1017;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}

.apply-button {
  height: 38px;
  padding: 0 20px;
  background: linear-gradient(180deg, #d4af3c 0%, #b89028 100%);
  color: #0a0d12;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.15s ease;
}

.apply-button:hover { box-shadow: 0 4px 12px rgba(212, 175, 60, 0.35); }
.apply-button:active { transform: translateY(1px); }
.apply-button:disabled { opacity: 0.55; cursor: not-allowed; }

.category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.04);
}

.category-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.02);
  color: #a8b1c2;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.04);
  cursor: pointer;
  transition: all 0.15s ease;
}

.category-pill:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
}

.category-pill.active {
  background: rgba(212, 175, 60, 0.12);
  border-color: rgba(212, 175, 60, 0.5);
  color: #f5c947;
}

.pill-count {
  background: rgba(255, 255, 255, 0.06);
  padding: 1px 7px;
  border-radius: 10px;
  font-size: 10px;
  color: #8a93a3;
  font-weight: 700;
}

.category-pill.active .pill-count {
  background: rgba(245, 201, 71, 0.18);
  color: #f5c947;
}

/* ============ Empty / loading ============ */
.marketplace-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 60px 20px;
  text-align: center;
  color: #8a93a3;
  font-size: 14px;
}

.empty-icon {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(212, 175, 60, 0.08);
  border-radius: 50%;
  color: #d4af3c;
}

.empty-text { line-height: 1.5; }
.empty-text em { color: #d4af3c; font-style: normal; font-weight: 600; }
.empty-hint { display: block; margin-top: 4px; font-size: 12px; color: #5a6373; }

/* ============ Grid ============ */
.marketplace-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(165px, 1fr));
  gap: 10px;
}

.marketplace-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 12px 12px 14px 12px;
  background: linear-gradient(180deg, #1a2230 0%, #141a25 100%);
  border-radius: 8px;
  cursor: pointer;
  overflow: hidden;
  transition: transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.18s ease;
}

.marketplace-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #5a6373, transparent);
  opacity: 0.5;
  transition: opacity 0.18s ease, background 0.18s ease;
}

.marketplace-card.card-affordable::before {
  background: linear-gradient(90deg, transparent, #d4af3c, transparent);
  opacity: 1;
}

.marketplace-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(212, 175, 60, 0.3);
}

.marketplace-card:hover::before {
  opacity: 1;
  background: linear-gradient(90deg, transparent, #f5c947, transparent);
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
  height: 14px;
}

.card-condition {
  color: #d4af3c;
  text-transform: uppercase;
}

.card-provider {
  text-transform: uppercase;
  font-size: 9px;
  letter-spacing: 0.6px;
  color: #5a6373;
}

.card-provider.provider-skinsback { color: #4ea6ff; }
.card-provider.provider-skinify {
  color: #c483ff;
  font-style: italic;
  text-transform: lowercase;
  letter-spacing: 0;
}

.card-thumb {
  width: 100%;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
  background: radial-gradient(ellipse at center, rgba(212, 175, 60, 0.06) 0%, transparent 70%);
  border-radius: 4px;
  overflow: hidden;
}

.card-thumb img {
  max-width: 95%;
  max-height: 95%;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  transition: transform 0.2s ease;
}

.marketplace-card:hover .card-thumb img { transform: scale(1.05); }

.card-thumb-placeholder { background: #0c1017; }
.card-thumb-placeholder span {
  color: #2c3340;
  font-size: 32px;
  font-weight: 800;
}

.card-info {
  margin-bottom: 8px;
  min-height: 32px;
}

.card-weapon {
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-variant {
  color: #8a93a3;
  font-size: 11px;
  line-height: 1.2;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-price {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #f5c947;
  font-size: 14px;
  font-weight: 700;
}

.card-price-coin {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f5c947 0%, #d4af3c 100%);
  color: #0a0d12;
  font-size: 10px;
  font-weight: 800;
}

/* ============ Skeleton ============ */
.card-skeleton { cursor: default; pointer-events: none; }
.card-skeleton::before { display: none; }
.card-skeleton:hover { transform: none; box-shadow: none; }

@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.skel-meta, .skel-thumb, .skel-line {
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.07) 50%, rgba(255, 255, 255, 0.03) 100%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 3px;
}

.skel-meta { height: 12px; margin-bottom: 8px; }
.skel-thumb { height: 110px; margin-bottom: 12px; border-radius: 4px; }
.skel-line { height: 11px; margin-bottom: 6px; }
.skel-line-wide { width: 80%; }
.skel-line-narrow { width: 50%; }
.skel-line-price { width: 35%; height: 14px; margin-top: 4px; }

/* ============ Pagination ============ */
.marketplace-pagination {
  margin-top: 28px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
}

.page-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 38px;
  padding: 0 16px;
  background: linear-gradient(180deg, #1a2230 0%, #141a25 100%);
  color: #cabfdd;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.page-button:hover:not(:disabled) {
  border-color: rgba(212, 175, 60, 0.4);
  color: #fff;
}

.page-button:disabled { opacity: 0.35; cursor: not-allowed; }

.page-info {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 14px;
  height: 38px;
  background: #0c1017;
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 6px;
  font-size: 13px;
}

.page-current { color: #f5c947; font-weight: 700; }
.page-divider { color: #5a6373; }
.page-total { color: #a8b1c2; }

/* ============ History ============ */
.marketplace-history {
  margin-top: 36px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 12px;
  letter-spacing: 0.3px;
}

.section-bar {
  width: 4px;
  height: 18px;
  background: linear-gradient(180deg, #f5c947 0%, #d4af3c 100%);
  border-radius: 2px;
}

.history-list { display: flex; flex-direction: column; gap: 6px; }

.history-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  background: linear-gradient(180deg, #161c27 0%, #11161e 100%);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 6px;
}

.history-info { display: flex; flex-direction: column; gap: 3px; }

.history-name { color: #fff; font-size: 13px; font-weight: 500; }
.history-meta { color: #8a93a3; font-size: 11px; text-transform: capitalize; }

.history-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  background: rgba(255, 255, 255, 0.03);
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.status-completed,
.status-accepted { color: #b4ff00; }

.status-canceled,
.status-error_invalid_token,
.status-error_user_not_tradable,
.status-error_create_failed,
.status-rollback_user,
.status-rollback_provider { color: #fd6b65; }

.status-pending,
.status-processing,
.status-waiting_accept,
.status-creating_trade { color: #ffc93d; }

/* ============ Confirm modal ============ */
.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(8, 11, 16, 0.75);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.15s ease;
}

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

.confirm-modal {
  width: 420px;
  max-width: 92vw;
  background: linear-gradient(180deg, #1a2230 0%, #141a25 100%);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  animation: slideUp 0.18s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes slideUp {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.confirm-title {
  color: #fff;
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 14px;
  letter-spacing: 0.2px;
}

.confirm-body {
  color: #cabfdd;
  font-size: 13px;
  line-height: 1.6;
  margin-bottom: 18px;
}

.confirm-body strong { color: #fff; font-weight: 600; }

.confirm-trade-url {
  margin-bottom: 16px;
  padding: 14px;
  background: rgba(212, 175, 60, 0.06);
  border: 1px solid rgba(212, 175, 60, 0.3);
  border-radius: 8px;
}

.confirm-label {
  display: block;
  color: #f5c947;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  margin-bottom: 8px;
}

.confirm-input {
  width: 100%;
  height: 38px;
  padding: 0 12px;
  background: #0c1017;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 6px;
  font-size: 12px;
  margin-bottom: 8px;
  box-sizing: border-box;
  outline: none;
  transition: border-color 0.15s ease;
}

.confirm-input:focus { border-color: rgba(212, 175, 60, 0.5); }

.confirm-hint { color: #8a93a3; font-size: 11px; line-height: 1.5; }

.confirm-balance-warning {
  margin-bottom: 16px;
  padding: 12px 14px;
  background: rgba(253, 59, 49, 0.1);
  border: 1px solid rgba(253, 59, 49, 0.3);
  border-radius: 6px;
  color: #fd6b65;
  font-size: 12px;
  line-height: 1.5;
}

.confirm-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.confirm-cancel {
  height: 40px;
  padding: 0 18px;
  background: transparent;
  color: #a8b1c2;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.confirm-cancel:hover { color: #fff; border-color: rgba(255, 255, 255, 0.15); }

.confirm-buy {
  height: 40px;
  padding: 0 22px;
  background: linear-gradient(180deg, #d4af3c 0%, #b89028 100%);
  color: #0a0d12;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.15s ease;
}

.confirm-buy:hover:not(:disabled) { box-shadow: 0 4px 14px rgba(212, 175, 60, 0.4); }
.confirm-buy:active:not(:disabled) { transform: translateY(1px); }
.confirm-buy:disabled { opacity: 0.5; cursor: not-allowed; }

/* ============ Responsive ============ */
@media (max-width: 768px) {
  .marketplace { padding: 20px 16px 60px 16px; }
  .marketplace-title { font-size: 24px; }
  .control-row { flex-direction: column; align-items: stretch; }
  .game-tabs { width: 100%; }
  .game-tab { flex: 1; }
  .filter-row { width: 100%; }
}
</style>
