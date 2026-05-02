<template>
  <div class="withdraw-steam">
    <div v-if="!hasTradeUrl" class="steam-trade-url required">
      <div class="trade-url-label">Steam Trade URL <span class="required-tag">required</span></div>
      <input
        v-model="tradeUrl"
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

    <div v-else>
      <div class="steam-controls">
        <select v-model="selectedGame" class="steam-game-select">
          <option v-for="game in games" :key="game.value" :value="game.value">{{ game.label }}</option>
        </select>
        <input
          v-model="searchTerm"
          type="text"
          class="steam-search-input"
          placeholder="Search skins (min 3 characters)"
          v-on:keyup.enter="searchSkins"
        />
        <button
          type="button"
          class="steam-search-button"
          :disabled="cashierSteamData.searching"
          v-on:click="searchSkins"
        >
          {{ cashierSteamData.searching ? 'Searching…' : 'Search' }}
        </button>
      </div>

      <div v-if="cashierSteamData.skins.length > 0" class="steam-results">
        <div
          v-for="skin in cashierSteamData.skins"
          :key="skin.id"
          class="steam-skin"
        >
          <div class="skin-info">
            <div class="skin-name">{{ skin.name }}</div>
            <div class="skin-price">${{ Number(skin.price).toFixed(2) }}</div>
          </div>
          <button
            type="button"
            class="skin-buy"
            :disabled="socketSendLoading === 'SteamWithdraw'"
            v-on:click="buySkin(skin)"
          >
            Withdraw
          </button>
        </div>
      </div>

      <div v-if="!cashierSteamData.searching && cashierSteamData.skins.length === 0 && hasSearched" class="steam-empty">
        No skins matched your search.
      </div>

      <div class="steam-history-title" v-if="cashierSteamData.history.length > 0">Recent Steam Activity</div>
      <div class="steam-history" v-if="cashierSteamData.history.length > 0">
        <div
          v-for="trx in cashierSteamData.history"
          :key="trx._id"
          class="history-row"
        >
          <div class="history-info">
            <div class="history-name">{{ trx.data && trx.data.skinName ? trx.data.skinName : (trx.type === 'deposit' ? 'Skinify Deposit' : 'Skin Withdraw') }}</div>
            <div class="history-meta">{{ formatHistoryStatus(trx) }}</div>
          </div>
          <button
            v-if="trx.state === 'reserved'"
            type="button"
            class="history-cancel"
            :disabled="socketSendLoading === 'SteamCancelReservation'"
            v-on:click="cancelReservation(trx)"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'WithdrawSteam',
  data() {
    return {
      tradeUrl: '',
      selectedGame: 'csgo',
      searchTerm: '',
      hasSearched: false,
      games: [
        { value: 'csgo', label: 'CS:GO / CS2' },
        { value: 'dota2', label: 'Dota 2' },
        { value: 'rust', label: 'Rust' },
        { value: 'tf2', label: 'TF2' }
      ]
    };
  },
  computed: {
    ...mapGetters(['authUser', 'socketSendLoading', 'cashierSteamData']),
    hasTradeUrl() {
      return this.authUser
        && this.authUser.user
        && this.authUser.user.steam
        && typeof this.authUser.user.steam.tradeUrl === 'string'
        && this.authUser.user.steam.tradeUrl.length > 0;
    }
  },
  created() {
    if (this.hasTradeUrl) {
      this.cashierGetSteamHistorySocket();
    }
  },
  methods: {
    ...mapActions([
      'cashierSendSteamWithdrawSearchSocket',
      'cashierSendSteamWithdrawBuySocket',
      'cashierSendSteamCancelReservationSocket',
      'cashierSendSteamUpdateTradeUrlSocket',
      'cashierGetSteamHistorySocket',
      'notificationShow'
    ]),
    saveTradeUrl() {
      if (!this.tradeUrl || this.tradeUrl.trim().length === 0) {
        this.notificationShow({ type: 'error', message: 'Enter a trade URL first.' });
        return;
      }
      this.cashierSendSteamUpdateTradeUrlSocket({ tradeUrl: this.tradeUrl.trim() });
    },
    searchSkins() {
      if (!this.searchTerm || this.searchTerm.trim().length < 3) {
        this.notificationShow({ type: 'error', message: 'Search must be at least 3 characters.' });
        return;
      }
      this.hasSearched = true;
      this.cashierSendSteamWithdrawSearchSocket({ game: this.selectedGame, name: this.searchTerm.trim() });
    },
    buySkin(skin) {
      this.cashierSendSteamWithdrawBuySocket({ skinId: skin.id });
    },
    cancelReservation(trx) {
      this.cashierSendSteamCancelReservationSocket({ transactionId: trx._id });
    },
    formatHistoryStatus(trx) {
      const status = trx.data && trx.data.purchaseStatus ? trx.data.purchaseStatus : trx.state;
      const amount = trx.amount ? `· ${(trx.amount / 1000).toFixed(2)} coins` : '';
      return `${trx.type} · ${status} ${amount}`.trim();
    }
  }
};
</script>

<style scoped>
.withdraw-steam {
  width: 100%;
  padding: 16px 0;
}

.steam-trade-url {
  margin: 0 0 16px 0;
  padding: 14px;
  background: #151a23;
  border-radius: 6px;
}

.steam-trade-url.required {
  border: 1px solid #b4ff00;
}

.trade-url-label {
  color: #cabfdd;
  font-size: 12px;
  margin-bottom: 8px;
}

.required-tag {
  margin-left: 6px;
  padding: 2px 6px;
  border-radius: 3px;
  background: #b4ff00;
  color: #0a0d12;
  font-size: 10px;
  font-weight: 700;
}

.trade-url-input {
  width: 100%;
  height: 36px;
  padding: 0 10px;
  background: #0f141c;
  color: #fff;
  border: 1px solid #1d2733;
  border-radius: 4px;
  font-size: 13px;
  margin-bottom: 8px;
}

.trade-url-save,
.skin-buy,
.steam-search-button,
.history-cancel {
  height: 36px;
  padding: 0 16px;
  background: #b4ff00;
  color: #0a0d12;
  border-radius: 5px;
  font-size: 12px;
  font-weight: 600;
  transition: opacity 0.2s ease;
}

.trade-url-save:disabled,
.skin-buy:disabled,
.steam-search-button:disabled,
.history-cancel:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.steam-controls {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
  align-items: center;
}

.steam-game-select {
  height: 36px;
  padding: 0 8px;
  background: #0f141c;
  color: #fff;
  border: 1px solid #1d2733;
  border-radius: 4px;
  font-size: 13px;
}

.steam-search-input {
  flex: 1;
  height: 36px;
  padding: 0 10px;
  background: #0f141c;
  color: #fff;
  border: 1px solid #1d2733;
  border-radius: 4px;
  font-size: 13px;
}

.steam-results {
  margin-top: 12px;
  max-height: 320px;
  overflow-y: auto;
}

.steam-skin {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  margin-bottom: 6px;
  background: #151a23;
  border-radius: 5px;
}

.skin-info {
  display: flex;
  flex-direction: column;
}

.skin-name {
  color: #fff;
  font-size: 13px;
}

.skin-price {
  color: #b4ff00;
  font-size: 12px;
  font-weight: 600;
}

.steam-empty {
  color: #cabfdd;
  font-size: 13px;
  text-align: center;
  padding: 14px 0;
}

.steam-history-title {
  margin-top: 18px;
  margin-bottom: 8px;
  color: #cabfdd;
  font-size: 13px;
  font-weight: 600;
}

.history-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  margin-bottom: 6px;
  background: #151a23;
  border-radius: 5px;
}

.history-info {
  display: flex;
  flex-direction: column;
}

.history-name {
  color: #fff;
  font-size: 13px;
}

.history-meta {
  color: #cabfdd;
  font-size: 11px;
  text-transform: capitalize;
}

.history-cancel {
  background: #fd3b31;
  color: #fff;
}
</style>
