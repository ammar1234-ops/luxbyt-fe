<template>
  <div class="marketplace">
    <div class="marketplace-header">
      <div class="marketplace-title">Skin Marketplace</div>
      <div class="marketplace-subtitle">Spend your balance on Steam skins. The skin is sent directly to the Trade URL on your account.</div>
    </div>

    <div v-if="!hasTradeUrl" class="trade-url-banner">
      <div class="banner-text">Set your Steam Trade URL before you can buy skins. Find it on Steam → Inventory → Trade Offers → Who can send me Trade Offers.</div>
      <input
        v-model="tradeUrlInput"
        type="text"
        class="trade-url-input"
        placeholder="https://steamcommunity.com/tradeoffer/new/?partner=..."
      />
      <button
        type="button"
        class="trade-url-save"
        :disabled="socketSendLoading === 'SteamUpdateTradeUrl'"
        v-on:click="saveTradeUrl"
      >
        {{ socketSendLoading === 'SteamUpdateTradeUrl' ? 'Saving…' : 'Save Trade URL' }}
      </button>
    </div>

    <div class="marketplace-controls">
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
        <input
          v-model="searchInput"
          type="text"
          class="search-input"
          placeholder="Search skin name (min 3 chars)"
          v-on:keyup.enter="applySearch"
        />
        <select v-model="sortInput" v-on:change="applySort" class="sort-select">
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="name_asc">Name (A→Z)</option>
        </select>
        <button type="button" class="apply-button" v-on:click="applySearch">Apply</button>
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

    <div v-if="marketplaceSteamData.loading" class="marketplace-loading">Loading skins…</div>

    <div v-else-if="marketplaceSteamData.items.length === 0" class="marketplace-empty">
      <template v-if="!marketplaceSteamData.browseSupported && !marketplaceSteamData.search">
        Type 3+ characters above and press <strong>Apply</strong> to search for a skin (e.g. <em>AK-47</em>, <em>AWP</em>, <em>Karambit</em>).
      </template>
      <template v-else>
        No skins matched. Try a different search or game tab.
      </template>
    </div>

    <div v-else class="marketplace-grid">
      <div
        v-for="skin in marketplaceSteamData.items"
        :key="`${skin.id}-${skin.name}`"
        class="marketplace-card"
      >
        <div class="card-thumb" v-if="skinImage(skin)">
          <img :src="skinImage(skin)" :alt="skin.name" loading="lazy" />
        </div>
        <div class="card-thumb card-thumb-placeholder" v-else>
          <span>{{ skin.name && skin.name.substring(0, 1) }}</span>
        </div>

        <div class="card-name" :title="skin.name">{{ skin.name }}</div>
        <div class="card-price">${{ Number(skin.price).toFixed(2) }}</div>

        <button
          type="button"
          class="card-buy"
          :disabled="!canBuy(skin)"
          v-on:click="confirmBuy(skin)"
        >
          {{ buyLabel(skin) }}
        </button>
      </div>
    </div>

    <div v-if="marketplaceSteamData.totalPages > 1" class="marketplace-pagination">
      <button
        type="button"
        class="page-button"
        :disabled="marketplaceSteamData.page <= 1 || marketplaceSteamData.loading"
        v-on:click="changePage(marketplaceSteamData.page - 1)"
      >Prev</button>
      <span class="page-info">Page {{ marketplaceSteamData.page }} / {{ marketplaceSteamData.totalPages }} · {{ marketplaceSteamData.total }} skins</span>
      <button
        type="button"
        class="page-button"
        :disabled="marketplaceSteamData.page >= marketplaceSteamData.totalPages || marketplaceSteamData.loading"
        v-on:click="changePage(marketplaceSteamData.page + 1)"
      >Next</button>
    </div>

    <div v-if="recentHistory.length > 0" class="marketplace-history">
      <div class="history-title">My Recent Activity</div>
      <div class="history-list">
        <div v-for="trx in recentHistory" :key="trx._id" class="history-row">
          <div class="history-info">
            <div class="history-name">{{ historyName(trx) }}</div>
            <div class="history-meta">{{ historyMeta(trx) }}</div>
          </div>
          <div class="history-status" :class="`status-${historyState(trx)}`">{{ historyState(trx) }}</div>
        </div>
      </div>
    </div>

    <div v-if="confirmSkin !== null" class="confirm-overlay" v-on:click.self="closeConfirm">
      <div class="confirm-modal">
        <div class="confirm-title">Confirm Withdraw</div>
        <div class="confirm-body">
          You will receive <strong>{{ confirmSkin.name }}</strong> for
          <strong>${{ Number(confirmSkin.price).toFixed(2) }}</strong>
          ({{ priceInCoins(confirmSkin.price) }} coins).
          The skin will be sent to your saved Trade URL.
        </div>
        <div class="confirm-actions">
          <button type="button" class="confirm-cancel" v-on:click="closeConfirm">Cancel</button>
          <button
            type="button"
            class="confirm-buy"
            :disabled="socketSendLoading === 'SteamWithdraw'"
            v-on:click="executeBuy"
          >
            {{ socketSendLoading === 'SteamWithdraw' ? 'Processing…' : 'Confirm' }}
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
      // Steam economy CDN supports class id alone for many skins.
      return `https://steamcommunity-a.akamaihd.net/economy/image/class/730/${skin.classid}/256fx256f`;
    },
    priceInCoins(usd) {
      const n = Number(usd) * 1000;
      return Number.isFinite(n) ? Math.floor(n) : 0;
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
      // Reset category — non-CS2 games don't expose pills, and CS2 categories don't carry over.
      this.marketplaceSetFilter({ key: 'category', value: 'all' });
      this.cashierGetSteamMarketplaceSocket({ game, category: 'all', page: 1 });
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
    confirmBuy(skin) {
      if (!this.canBuy(skin)) { return; }
      this.confirmSkin = skin;
    },
    closeConfirm() {
      this.confirmSkin = null;
    },
    executeBuy() {
      if (this.confirmSkin === null) { return; }
      // Grouped market_pricelist entries don't carry an id; fall back to name+game,
      // which the provider's market_buy accepts equally well.
      const payload = {
        skinName: this.confirmSkin.name,
        game: this.marketplaceSteamData.game
      };
      if (this.confirmSkin.id) {
        payload.skinId = String(this.confirmSkin.id);
      }
      this.cashierSendSteamWithdrawBuySocket(payload);
      this.confirmSkin = null;
    },
    saveTradeUrl() {
      const v = (this.tradeUrlInput || '').trim();
      if (v.length === 0) {
        this.notificationShow({ type: 'error', message: 'Enter a trade URL first.' });
        return;
      }
      this.cashierSendSteamUpdateTradeUrlSocket({ tradeUrl: v });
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
.marketplace {
  width: 100%;
  padding: 32px 32px 64px 32px;
  box-sizing: border-box;
}

.marketplace-header {
  margin-bottom: 18px;
}

.marketplace-title {
  font-size: 28px;
  color: #fff;
  font-weight: 700;
}

.marketplace-subtitle {
  margin-top: 6px;
  color: #cabfdd;
  font-size: 14px;
}

.trade-url-banner {
  margin-bottom: 18px;
  padding: 14px;
  background: #151a23;
  border: 1px solid #b4ff00;
  border-radius: 6px;
}

.banner-text {
  color: #cabfdd;
  font-size: 13px;
  margin-bottom: 10px;
}

.trade-url-input {
  width: 100%;
  height: 38px;
  padding: 0 10px;
  background: #0f141c;
  color: #fff;
  border: 1px solid #1d2733;
  border-radius: 4px;
  font-size: 13px;
  margin-bottom: 8px;
}

.trade-url-save,
.apply-button,
.card-buy,
.confirm-buy {
  height: 38px;
  padding: 0 18px;
  background: #b4ff00;
  color: #0a0d12;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: opacity 0.2s ease;
}

.trade-url-save:disabled,
.apply-button:disabled,
.card-buy:disabled,
.confirm-buy:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.marketplace-controls {
  margin-bottom: 18px;
}

.game-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.game-tab {
  padding: 8px 16px;
  border-radius: 5px;
  background: #1a2632;
  color: #cabfdd;
  font-size: 13px;
  font-weight: 600;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.game-tab.active {
  border-color: #b4ff00;
  color: #fff;
}

.filter-row {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
}

.category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.category-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: #1a2632;
  color: #cabfdd;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.15s ease;
}

.category-pill:hover { background: #232b3a; }

.category-pill.active {
  border-color: #b4ff00;
  color: #fff;
}

.pill-count {
  background: rgba(255, 255, 255, 0.08);
  padding: 1px 7px;
  border-radius: 10px;
  font-size: 11px;
  color: #cabfdd;
}

.category-pill.active .pill-count {
  background: rgba(180, 255, 0, 0.18);
  color: #b4ff00;
}

.search-input {
  flex: 1 1 240px;
  height: 38px;
  padding: 0 10px;
  background: #0f141c;
  color: #fff;
  border: 1px solid #1d2733;
  border-radius: 4px;
  font-size: 13px;
}

.sort-select {
  height: 38px;
  padding: 0 10px;
  background: #0f141c;
  color: #fff;
  border: 1px solid #1d2733;
  border-radius: 4px;
  font-size: 13px;
}

.marketplace-loading,
.marketplace-empty {
  padding: 40px 0;
  text-align: center;
  color: #cabfdd;
  font-size: 14px;
}

.marketplace-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}

.marketplace-card {
  background: #151a23;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
}

.card-thumb {
  width: 100%;
  height: 130px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f141c;
  border-radius: 5px;
  margin-bottom: 10px;
  overflow: hidden;
}

.card-thumb img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.card-thumb-placeholder span {
  color: #4a5568;
  font-size: 32px;
  font-weight: 700;
}

.card-name {
  color: #fff;
  font-size: 13px;
  line-height: 1.3;
  height: 34px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: 6px;
}

.card-price {
  color: #b4ff00;
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 10px;
}

.card-buy {
  width: 100%;
  height: 34px;
  font-size: 12px;
}

.marketplace-pagination {
  margin-top: 22px;
  display: flex;
  justify-content: center;
  gap: 12px;
  align-items: center;
}

.page-button {
  height: 36px;
  padding: 0 16px;
  background: #1a2632;
  color: #cabfdd;
  border: 1px solid #1d2733;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

.page-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.page-info {
  color: #cabfdd;
  font-size: 13px;
}

.marketplace-history {
  margin-top: 32px;
  padding-top: 18px;
  border-top: 1px solid #1d2733;
}

.history-title {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.history-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  background: #151a23;
  border-radius: 5px;
}

.history-info { display: flex; flex-direction: column; }

.history-name {
  color: #fff;
  font-size: 13px;
}

.history-meta {
  color: #cabfdd;
  font-size: 11px;
  text-transform: capitalize;
}

.history-status {
  font-size: 12px;
  font-weight: 600;
  text-transform: capitalize;
}

.status-completed,
.status-accepted { color: #b4ff00; }

.status-canceled,
.status-error_invalid_token,
.status-error_user_not_tradable,
.status-error_create_failed,
.status-rollback_user,
.status-rollback_provider { color: #fd3b31; }

.status-pending,
.status-processing,
.status-waiting_accept,
.status-creating_trade { color: #ffc93d; }

.confirm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.confirm-modal {
  width: 380px;
  max-width: 90vw;
  background: #1d2733;
  border-radius: 8px;
  padding: 22px;
}

.confirm-title {
  color: #fff;
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 12px;
}

.confirm-body {
  color: #cabfdd;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 18px;
}

.confirm-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.confirm-cancel {
  height: 38px;
  padding: 0 16px;
  background: transparent;
  color: #cabfdd;
  border: 1px solid #1d2733;
  border-radius: 5px;
  cursor: pointer;
}
</style>
