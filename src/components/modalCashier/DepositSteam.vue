<template>
  <div class="deposit-steam">
    <div class="steam-text">
      Deposit by sending Steam skins. Pick the game whose inventory should be loaded first — you can change it inside Skinify.
    </div>
    <div class="steam-games">
      <button
        v-for="game in games"
        :key="game.value"
        type="button"
        class="steam-game"
        :class="{ active: selectedGame === game.value }"
        v-on:click="selectGame(game.value)"
      >
        <span>{{ game.label }}</span>
      </button>
    </div>

    <div v-if="!hasTradeUrl" class="steam-trade-url">
      <div class="trade-url-label">Steam Trade URL (optional for deposit, required for withdraw)</div>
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
        {{ socketSendLoading === 'SteamUpdateTradeUrl' ? 'Saving…' : 'Save' }}
      </button>
    </div>

    <button
      type="button"
      class="steam-submit"
      :disabled="socketSendLoading === 'SteamDeposit'"
      v-on:click="submitDeposit"
    >
      {{ socketSendLoading === 'SteamDeposit' ? 'Redirecting…' : 'Continue to Skinify' }}
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  name: 'DepositSteam',
  data() {
    return {
      selectedGame: 'csgo',
      tradeUrl: '',
      games: [
        { value: 'csgo', label: 'CS:GO / CS2' },
        { value: 'dota2', label: 'Dota 2' },
        { value: 'rust', label: 'Rust' },
        { value: 'tf2', label: 'TF2' }
      ]
    };
  },
  computed: {
    ...mapGetters(['authUser', 'socketSendLoading']),
    hasTradeUrl() {
      return this.authUser
        && this.authUser.user
        && this.authUser.user.steam
        && typeof this.authUser.user.steam.tradeUrl === 'string'
        && this.authUser.user.steam.tradeUrl.length > 0;
    }
  },
  methods: {
    ...mapActions([
      'cashierSendSteamDepositSocket',
      'cashierSendSteamUpdateTradeUrlSocket',
      'notificationShow'
    ]),
    selectGame(game) {
      this.selectedGame = game;
    },
    saveTradeUrl() {
      if (!this.tradeUrl || this.tradeUrl.trim().length === 0) {
        this.notificationShow({ type: 'error', message: 'Enter a trade URL first.' });
        return;
      }
      this.cashierSendSteamUpdateTradeUrlSocket({ tradeUrl: this.tradeUrl.trim() });
    },
    submitDeposit() {
      this.cashierSendSteamDepositSocket({ game: this.selectedGame });
    }
  }
};
</script>

<style scoped>
.deposit-steam {
  width: 100%;
  padding: 16px 0;
}

.steam-text {
  color: #cabfdd;
  font-size: 14px;
  margin-bottom: 16px;
}

.steam-games {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.steam-game {
  padding: 8px 14px;
  border-radius: 5px;
  background: #1a2632;
  color: #cabfdd;
  font-size: 13px;
  border: 2px solid transparent;
  transition: all 0.2s ease;
}

.steam-game.active {
  border-color: #b4ff00;
  color: #fff;
}

.steam-trade-url {
  margin: 16px 0;
  padding: 14px;
  background: #151a23;
  border-radius: 6px;
}

.trade-url-label {
  color: #cabfdd;
  font-size: 12px;
  margin-bottom: 8px;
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
.steam-submit {
  height: 38px;
  padding: 0 20px;
  background: #b4ff00;
  color: #0a0d12;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 600;
  transition: opacity 0.2s ease;
}

.steam-submit {
  width: 100%;
  margin-top: 12px;
}

.trade-url-save:disabled,
.steam-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
