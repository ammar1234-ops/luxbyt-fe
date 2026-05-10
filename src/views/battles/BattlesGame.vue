<template>
  <div class="battles-game" v-bind:class="[
    'game-' + battlesGetPlayerCount,
    'game-' +
    (battlesGameData.game !== null ? battlesGameData.game.state : ''),
  ]">
    <BattlesHeaderInfo />
    <transition name="fade" mode="out-in">
      <div v-if="
        socketBattles.connected === false || battlesGameData.loading === true
      " class="game-loading" key="loading">
        <div class="loading-element"></div>
        <div class="loading-bets">
          <div class="bets-element"></div>

        </div>
      </div>
      <div v-else class="game-content" key="data">
        <BattlesSpinner />

        <!-- Team mode: two grouped sections side by side on desktop, stacked on mobile -->
        <div v-if="isTeamMode" class="teams-row">
          <div class="team-section">
            <div class="team-header">
              <div class="team-label">Team 1</div>
              <div class="team-total">
                <img src="@/assets/img/coins.webp" alt="coins" />
                <div class="total-value">
                  <span>{{ battlesFormatValue(team1Total).split('.')[0] }}</span>.{{ battlesFormatValue(team1Total).split('.')[1] }}
                </div>
              </div>
            </div>
            <div class="team-body">
              <div class="content-bets">
                <BattlesBetElement
                  v-for="(bet, index) in battlesGetTeam1"
                  v-bind:key="'t1-' + index"
                  v-bind:pos="index"
                  v-bind:bet="bet"
                />
              </div>
            </div>
          </div>

          <div class="team-section">
            <div class="team-header">
              <div class="team-label">Team 2</div>
              <div class="team-total">
                <img src="@/assets/img/coins.webp" alt="coins" />
                <div class="total-value">
                  <span>{{ battlesFormatValue(team2Total).split('.')[0] }}</span>.{{ battlesFormatValue(team2Total).split('.')[1] }}
                </div>
              </div>
            </div>
            <div class="team-body">
              <div class="content-bets">
                <BattlesBetElement
                  v-for="(bet, index) in battlesGetTeam2"
                  v-bind:key="'t2-' + index"
                  v-bind:pos="index + battlesGetTeam1.length"
                  v-bind:bet="bet"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Standard / group mode: flat list -->
        <div v-else class="content-bets">
          <BattlesBetElement
            v-for="(bet, index) in battlesGetBets"
            v-bind:key="index"
            v-bind:pos="index"
            v-bind:bet="bet"
          />
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import BattlesSpinner from "@/components/gameBattles/BattlesSpinner";
import BattlesBetElement from "@/components/gameBattles/BattlesBetElement";
import BattlesHeaderInfo from "@/components/gameBattles/BattlesHeaderInfo";

export default {
  name: "BattlesGame",
  components: {
    BattlesSpinner,
    BattlesBetElement,
    BattlesHeaderInfo,
  },
  methods: {
    ...mapActions(["battlesSetGameData", "battlesGetGameDataSocket"]),
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
  computed: {
    ...mapGetters([
      "socketBattles",
      "battlesGames",
      "battlesHistory",
      "battlesGameData",
    ]),
    battlesGetPlayerCount() {
      let count = 2;

      if (this.battlesGameData.game !== null) {
        count = this.battlesGameData.game.playerCount;
      }

      return count;
    },
    battlesGetBets() {
      let bets = [];

      for (let bet = 0; bet < this.battlesGameData.game.playerCount; bet++) {
        const index = this.battlesGameData.game.bets.findIndex(
          (element) => element.slot === bet
        );

        bets.push(
          index !== -1 ? this.battlesGameData.game.bets[index] : null
        );
      }

      return bets;
    },
    isTeamMode() {
      return this.battlesGameData.game !== null && this.battlesGameData.game.mode === "team";
    },
    battlesGetHalfCount() {
      if (this.battlesGameData.game === null) return 0;
      return Math.ceil(this.battlesGameData.game.playerCount / 2);
    },
    battlesGetTeam1() {
      return this.battlesGetBets.slice(0, this.battlesGetHalfCount);
    },
    battlesGetTeam2() {
      return this.battlesGetBets.slice(this.battlesGetHalfCount);
    },
    team1Total() {
      return this.battlesGetTeam1.reduce((sum, bet) => sum + (bet ? (bet.payout || 0) : 0), 0);
    },
    team2Total() {
      return this.battlesGetTeam2.reduce((sum, bet) => sum + (bet ? (bet.payout || 0) : 0), 0);
    },
  },
  watch: {
    "socketBattles.connected": {
      handler() {
        if (this.socketBattles.connected === true) {
          const data = { gameId: this.$route.params.gameId };
          this.battlesGetGameDataSocket(data);
        }
      },
    },
  },
  created() {
    const data = { gameId: this.$route.params.gameId };
    this.battlesGetGameDataSocket(data);
  },
  beforeRouteUpdate(to, from) {
    const data = { gameId: to.params.gameId };
    this.battlesGetGameDataSocket(data);
  },
};
</script>

<style>
.battles-game {
  width: calc(100% - 30px);
  min-height: 100vh;
  background: var(--bg-dark);
  margin-top: 15px;
  padding: 10px;
}

.battles-game .game-loading {
  width: 100%;
}

.battles-game .game-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.battles-game .game-loading.fade-leave-to {
  opacity: 0;
}

.battles-game .loading-bets {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  /* padding-top: 35px; */
  /* border-top: 1px solid #1C47B626; */
}

.battles-game .loading-element {
  /* margin-top: 20px; */
  width: 100%;
  height: 350px;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  background: var(--bg-card);
  /* border: 3px solid #212732; */
}

.battles-game .bets-element {
  width: calc(25% - 9px);
  width: 100%;
  height: 400px;
  position: relative;
  background: var(--bg-card);
  overflow: hidden;
  border-radius: 8px;
}

.battles-game .loading-element:after,
.battles-game .bets-element:after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation;
  animation-duration: 1s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(to right,
      #ffffff00 0%,
      #FFFFFF1A 50%,
      #ffffff00 100%);
  border-radius: 18px;
  overflow: hidden;
}

.battles-game .game-content {
  width: 100%;

  /* margin-top: 16px; */
}

.battles-game .game-content.fade-enter-active {
  transition: opacity 0.5s;
}

.battles-game .game-content.fade-enter-from {
  opacity: 0;
}

.battles-game .content-bets {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 20px;
}

/* Team mode: Team 1 and Team 2 sit side by side on desktop in a flex row.
   On mobile they stack vertically (handled by the container query below). */
.battles-game .teams-row {
  width: 100%;
  margin-top: 20px;
  display: flex;
  gap: 10px;
}

/* Each team is ONE card: header at top, body below, separated by an inner
   border (not two stacked cards). */
.battles-game .team-section {
  flex: 1 1 0;
  min-width: 0;
  background: rgba(13, 13, 13, 0.5);
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  overflow: hidden;
}

.battles-game .team-header {
  width: 100%;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  border-bottom: 1px solid var(--glass-border);
}

.battles-game .team-body {
  width: 100%;
  padding: 16px;
}

/* .content-bets nested inside .team-body: parent already provides spacing */
.battles-game .team-body .content-bets {
  margin-top: 0;
}

.battles-game .team-label {
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-main);
  letter-spacing: 0.3px;
}

.battles-game .team-total {
  display: flex;
  align-items: center;
  gap: 8px;
}

.battles-game .team-total img {
  width: 16px;
  height: 16px;
}

.battles-game .team-total .total-value {
  font-family: 'Outfit', sans-serif;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dim);
}

.battles-game .team-total .total-value span {
  font-size: 15px;
  font-weight: 800;
  color: var(--primary);
}

@keyframes loading_animation {
  0% {
    transform: translateX(-100%);
  }

  50% {
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
}

@container main (max-width: 768px) {
  .battles-game {
    margin-top: 0px;
    width: 100%;
  }

  /* Mobile: teams stack vertically instead of side by side */
  .battles-game .teams-row {
    flex-direction: column;
    gap: 16px;
  }

  /* In flex-column with an auto-height parent, the desktop `flex: 1 1 0` rule
     would collapse each team-section to 0px tall (basis 0 + nothing to grow
     into), and the section's `overflow: hidden` then clips the content out
     of view entirely. Switch to content-based sizing on mobile so each card
     takes its natural height. align-items: stretch (flex's default for cross
     axis) keeps them full-width. */
  .battles-game .team-section {
    flex: 0 0 auto;
  }
}
</style>
