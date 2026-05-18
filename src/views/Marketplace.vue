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
          <span class="chip-value"><img :src="gemIcon" alt="Gem" class="gem-icon" />{{ (userBalance / 1000).toFixed(2) }}</span>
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
          <img :src="gemIcon" alt="Gem" class="gem-icon-sm" />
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

  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import { seoMeta } from '@/utils/seo';

export default {
  name: 'Marketplace',
  metaInfo: seoMeta({
    title: 'CS2 Skin Marketplace — Buy, Sell, Trade',
    description: 'Browse, buy, and sell CS2 skins on the Luxbyt marketplace. Trade with crypto and on-site coins on the same balance you play with.',
    path: '/marketplace',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Marketplace', path: '/marketplace' },
    ],
  }),
  data() {
    return {
      searchInput: '',
      sortInput: 'price_asc',
      gemIcon: require('@/assets/img/gem.png'),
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
    recentHistory() {
      const list = (this.cashierSteamData && this.cashierSteamData.history) || [];
      return list.slice(0, 8);
    },
    activeProvider() {
      // Mirrors the backend STEAM_PROVIDER env. Exposed via Vue env if set; otherwise
      // best-effort default of 'skinify' since that's the original integration.
      return (process.env.VUE_APP_STEAM_PROVIDER || 'skinify').toLowerCase();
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
      'cashierGetSteamHistorySocket',
      'marketplaceSetFilter',
      'modalsSetData',
      'modalsSetShow',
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
      this.modalsSetData({
        skin: { id: skin.id, name: skin.name, price: skin.price, classid: skin.classid },
        game: this.marketplaceSteamData.game
      });
      this.modalsSetShow('SkinWithdraw');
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
  color: var(--text-main);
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
  color: var(--primary);
  text-transform: uppercase;
}

.marketplace-title {
  font-size: 30px;
  font-weight: 700;
  color: var(--text-main);
  margin: 0;
  letter-spacing: -0.5px;
}

.header-right { display: flex; gap: 10px; flex-wrap: wrap; }

.header-chip {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 8px 16px;
  background: linear-gradient(180deg, var(--bg-modal) 0%, var(--bg-card) 100%);
  border: 1px solid rgba(255, 188, 0, 0.25);
  border-radius: 8px;
  min-width: 110px;
}

.header-chip-muted { border-color: var(--glass-border); }

.chip-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.chip-value {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-main);
}

.gem-icon { width: 14px; height: 14px; }
.gem-icon-sm { width: 13px; height: 13px; }

/* ============ Controls ============ */
.marketplace-controls {
  margin-bottom: 18px;
  padding: 14px;
  background: linear-gradient(180deg, var(--bg-card) 0%, var(--bg-dark) 100%);
  border: 1px solid var(--glass-border);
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
  background: var(--bg-dark);
  border-radius: 8px;
}

.game-tab {
  padding: 8px 16px;
  border-radius: 6px;
  background: transparent;
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  border: none;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.game-tab:hover { color: var(--text-main); }

.game-tab.active {
  background: var(--grad-primary);
  color: #000000;
  box-shadow: 0 2px 8px rgba(255, 188, 0, 0.3);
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
  color: var(--text-dim);
  opacity: 0.7;
  pointer-events: none;
}

.search-input {
  width: 100%;
  height: 38px;
  padding: 0 12px 0 34px;
  background: var(--bg-dark);
  color: var(--text-main);
  border: 1px solid var(--glass-border);
  border-radius: 6px;
  font-size: 13px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.15s ease;
}

.search-input::placeholder { color: var(--text-dim); opacity: 0.7; }
.search-input:focus { border-color: rgba(255, 188, 0, 0.4); }

.sort-select {
  height: 38px;
  padding: 0 32px 0 12px;
  background-color: var(--bg-dark);
  color: var(--text-main);
  border: 1px solid var(--glass-border);
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}

.apply-button {
  height: 38px;
  padding: 0 20px;
  background: var(--grad-primary);
  color: #000000;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.15s ease;
}

.apply-button:hover { box-shadow: 0 4px 12px rgba(255, 188, 0, 0.35); }
.apply-button:active { transform: translateY(1px); }
.apply-button:disabled { opacity: 0.55; cursor: not-allowed; }

.category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--glass-border);
}

.category-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.02);
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--glass-border);
  cursor: pointer;
  transition: all 0.15s ease;
}

.category-pill:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-main);
}

.category-pill.active {
  background: var(--bg-active);
  border-color: rgba(255, 188, 0, 0.5);
  color: var(--primary);
}

.pill-count {
  background: rgba(255, 255, 255, 0.06);
  padding: 1px 7px;
  border-radius: 10px;
  font-size: 10px;
  color: var(--text-dim);
  font-weight: 700;
}

.category-pill.active .pill-count {
  background: rgba(255, 188, 0, 0.18);
  color: var(--primary);
}

/* ============ Empty / loading ============ */
.marketplace-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 60px 20px;
  text-align: center;
  color: var(--text-dim);
  font-size: 14px;
}

.empty-icon {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-active);
  border-radius: 50%;
  color: var(--primary);
}

.empty-text { line-height: 1.5; }
.empty-text em { color: var(--primary); font-style: normal; font-weight: 600; }
.empty-hint { display: block; margin-top: 4px; font-size: 12px; color: var(--text-dim); opacity: 0.7; }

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
  background: linear-gradient(180deg, var(--bg-modal) 0%, var(--bg-card) 100%);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
}

.marketplace-card::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--text-dim), transparent);
  opacity: 0.5;
  transition: opacity 0.18s ease, background 0.18s ease;
}

.marketplace-card.card-affordable::before {
  background: linear-gradient(90deg, transparent, var(--primary), transparent);
  opacity: 1;
}

.marketplace-card:hover {
  border-color: rgba(255, 188, 0, 0.4);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 188, 0, 0.1);
}

.marketplace-card:hover::before {
  opacity: 1;
  background: linear-gradient(90deg, transparent, var(--primary), transparent);
}

.card-meta {
  display: flex;
  align-items: center;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.5px;
  margin-bottom: 6px;
  height: 14px;
}

.card-condition {
  color: var(--primary);
  text-transform: uppercase;
}

.card-provider {
  margin-left: auto;
  text-transform: uppercase;
  font-size: 9px;
  letter-spacing: 0.6px;
  color: var(--text-dim);
  opacity: 0.7;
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
  background: radial-gradient(ellipse at center, rgba(255, 188, 0, 0.06) 0%, transparent 70%);
  border-radius: 4px;
  overflow: hidden;
}

.card-thumb img {
  max-width: 95%;
  max-height: 95%;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  transition: transform 0.3s ease;
}

.marketplace-card:hover .card-thumb img { transform: scale(1.1) rotate(5deg); }

.card-thumb-placeholder { background: var(--bg-dark); }
.card-thumb-placeholder span {
  color: var(--hairline);
  font-size: 32px;
  font-weight: 800;
}

.card-info {
  margin-bottom: 8px;
  min-height: 32px;
}

.card-weapon {
  color: var(--text-main);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.card-variant {
  color: var(--text-dim);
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
  gap: 6px;
  color: var(--primary);
  font-size: 14px;
  font-weight: 700;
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
  background: linear-gradient(180deg, var(--bg-modal) 0%, var(--bg-card) 100%);
  color: var(--text-dim);
  border: 1px solid var(--glass-border);
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: border-color 0.15s ease, color 0.15s ease;
}

.page-button:hover:not(:disabled) {
  border-color: rgba(255, 188, 0, 0.4);
  color: var(--text-main);
}

.page-button:disabled { opacity: 0.35; cursor: not-allowed; }

.page-info {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0 14px;
  height: 38px;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  border-radius: 6px;
  font-size: 13px;
}

.page-current { color: var(--primary); font-weight: 700; }
.page-divider { color: var(--text-dim); opacity: 0.7; }
.page-total { color: var(--text-dim); }

/* ============ History ============ */
.marketplace-history {
  margin-top: 36px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-main);
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 12px;
  letter-spacing: 0.3px;
}

.section-bar {
  width: 4px;
  height: 18px;
  background: var(--grad-primary);
  border-radius: 2px;
}

.history-list { display: flex; flex-direction: column; gap: 6px; }

.history-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  background: linear-gradient(180deg, var(--bg-card) 0%, var(--bg-dark) 100%);
  border: 1px solid var(--glass-border);
  border-radius: 6px;
}

.history-info { display: flex; flex-direction: column; gap: 3px; }

.history-name { color: var(--text-main); font-size: 13px; font-weight: 500; }
.history-meta { color: var(--text-dim); font-size: 11px; text-transform: capitalize; }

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
.status-accepted { color: var(--win); }

.status-canceled,
.status-error_invalid_token,
.status-error_user_not_tradable,
.status-error_create_failed,
.status-rollback_user,
.status-rollback_provider { color: var(--accent); }

.status-pending,
.status-processing,
.status-waiting_accept,
.status-creating_trade { color: var(--primary); }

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
