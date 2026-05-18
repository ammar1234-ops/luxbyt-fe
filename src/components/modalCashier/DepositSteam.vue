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
  padding: 4px 0;
}

.steam-text {
  color: #aaa;
  font-size: 14px;
  line-height: 1.5;
  margin-bottom: 16px;
}

.steam-games {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}

.steam-game {
  display: inline-flex;
  align-items: center;
  height: 38px;
  padding: 0 16px;
  border-radius: 8px;
  background: #0d0d0d;
  color: #999;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid #1f1f1f;
  cursor: pointer;
  transition: all 0.2s ease;
}

.steam-game:hover {
  border-color: rgba(255, 188, 0, 0.4);
  color: #fff;
}

.steam-game.active {
  background: rgba(255, 188, 0, 0.1);
  border-color: rgba(255, 188, 0, 0.55);
  color: #ffbc00;
}

.steam-submit {
  width: 100%;
  height: 44px;
  margin-top: 12px;
  padding: 0 20px;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  color: #1a1300;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.2);
  transition: filter 0.2s ease, transform 0.2s ease;
}

.steam-submit:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.steam-submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  filter: grayscale(0.3);
}
</style>
