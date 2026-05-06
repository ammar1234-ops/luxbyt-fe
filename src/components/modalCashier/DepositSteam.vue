<template>
  <div class="deposit-steam">
    <div class="steam-text">
      Deposit by sending Steam skins. Pick the game whose inventory should be loaded first — you can change it on the provider page.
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

    <button
      type="button"
      class="steam-submit"
      :disabled="socketSendLoading === 'SteamDeposit'"
      v-on:click="submitDeposit"
    >
      {{ socketSendLoading === 'SteamDeposit' ? 'Redirecting…' : 'Continue to Provider' }}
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
      games: [
        { value: 'csgo', label: 'CS:GO / CS2' },
        { value: 'dota2', label: 'Dota 2' },
        { value: 'rust', label: 'Rust' }
      ]
    };
  },
  computed: {
    ...mapGetters(['socketSendLoading'])
  },
  methods: {
    ...mapActions(['cashierSendSteamDepositSocket']),
    selectGame(game) {
      this.selectedGame = game;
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

.steam-submit {
  width: 100%;
  height: 38px;
  margin-top: 12px;
  padding: 0 20px;
  background: #b4ff00;
  color: #0a0d12;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 600;
  transition: opacity 0.2s ease;
}

.steam-submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
