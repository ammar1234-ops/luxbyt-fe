<template>
  <div class="battles-overview">
    <div class="overview-header">
      <div class="header-title">
        <h2><i class="fas fa-fist-raised"></i> Case Battles</h2>
        <span class="active-pill">{{ battlesGames.length }} active</span>
      </div>
      <div class="header-controls">
        <div class="header-sort">
          <button v-on:click="battlesSetFilterSortGames('price')"
            v-bind:class="{ 'button-active': battlesFilterSortGames === 'price' }">
            Price
          </button>
          <button v-on:click="battlesSetFilterSortGames('date')"
            v-bind:class="{ 'button-active': battlesFilterSortGames === 'date' }">
            Date
          </button>
        </div>
        <router-link to="/battles/create" class="link-create">
          <i class="fas fa-plus"></i> Create Battle
        </router-link>
      </div>
    </div>
    <div class="overview-content">
      <transition name="fade" mode="out-in">
        <div v-if="socketBattles.connected === false" class="content-loading" key="loading">
          <div class="loading-placeholder"></div>
          <div class="loading-placeholder"></div>
          <div class="loading-placeholder"></div>
          <div class="loading-placeholder"></div>
          <div class="loading-placeholder"></div>
          <div class="loading-placeholder"></div>
        </div>
        <div v-else-if="battlesGetGames.length > 0" class="content-list" key="data">
          <BattlesGameElement v-for="game of battlesGetGames" v-bind:key="game._id" v-bind:game="game" />
        </div>
        <div v-else class="content-empty" key="empty">
          <i class="fas fa-fist-raised"></i>
          <h3>No active battles</h3>
          <p>Be the first — start a battle and others will join.</p>
          <router-link to="/battles/create" class="empty-cta">
            <i class="fas fa-plus"></i> Create Battle
          </router-link>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import BattlesGameElement from "@/components/gameBattles/BattlesGameElement";

export default {
  name: "BattlesOverview",
  components: {
    BattlesGameElement,
  },
  data() {
    return {
      filter: "price",
    };
  },
  methods: {
    ...mapActions(["battlesSetFilterSortGames"]),
    setFilter(value) {
      this.filter = value;
    },
  },
  computed: {
    ...mapGetters([
      "socketBattles",
      "battlesGames",
      "battlesHistory",
      "battlesFilterSortGames",
    ]),
    battlesGetGames() {
      let games = this.battlesGames;
      //sorting enabled active games always top, inactive games always bottom, both sorting in the order set by user
      let gamesHistory = this.battlesHistory;
      if (this.battlesFilterSortGames === "price") {
        games.sort(function (a, b) {
          return b.amount - a.amount;
        });
        gamesHistory.sort(function (a, b) {
          return b.amount - a.amount;
        });
      } else {
        games.sort(function (a, b) {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
        gamesHistory.sort(function (a, b) {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
      }
      games = [...games, ...gamesHistory];
      return games;
    },
  },
};
</script>

<style scoped>
.battles-overview {
  width: 100%;
  max-width: 1400px;
  font-family: 'Outfit', sans-serif;
}

/* ============ Header ============ */
.battles-overview .overview-header {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 22px;
}

.battles-overview .header-title {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.battles-overview .header-title h2 {
  font-family: 'Montserrat', sans-serif;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.5px;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--text-main);
}

.battles-overview .header-title h2 i { color: var(--primary); font-size: 18px; }

.battles-overview .active-pill {
  background: rgba(255, 188, 0, 0.12);
  color: var(--primary);
  font-size: 11px;
  font-weight: 800;
  padding: 5px 10px;
  border-radius: 6px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  border: 1px solid rgba(255, 188, 0, 0.2);
}

.battles-overview .header-controls {
  display: flex;
  align-items: center;
  gap: 14px;
}

.battles-overview .header-sort {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 40px;
  padding: 4px;
  border-radius: 10px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
}

.battles-overview .header-sort button {
  height: 100%;
  min-width: 72px;
  padding: 0 18px;
  border: none;
  border-radius: 7px;
  background: transparent;
  color: var(--text-dim);
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.battles-overview .header-sort button:hover {
  color: var(--text-main);
}

.battles-overview .header-sort button.button-active {
  color: #000;
  background: var(--primary);
}

.battles-overview a.link-create {
  height: 40px;
  padding: 0 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.3px;
  color: #000;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.battles-overview a.link-create:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.45);
  filter: brightness(1.05);
}

.battles-overview a.link-create i { font-size: 12px; }

/* ============ List ============ */
.battles-overview .overview-content {
  width: 100%;
}

.battles-overview .content-list,
.battles-overview .content-loading {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.battles-overview .loading-placeholder {
  width: 100%;
  height: 120px;
  position: relative;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
  overflow: hidden;
}

.battles-overview .loading-placeholder:after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: battles-shimmer;
  animation-duration: 1.4s;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  background: linear-gradient(90deg,
      rgba(255, 255, 255, 0) 0,
      rgba(255, 255, 255, 0.06) 50%,
      rgba(255, 255, 255, 0) 100%);
}

@keyframes battles-shimmer {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* ============ Empty state ============ */
.battles-overview .content-empty {
  width: 100%;
  padding: 60px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px dashed var(--glass-border);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.02);
}

.battles-overview .content-empty i {
  font-size: 32px;
  color: var(--primary);
  opacity: 0.7;
}

.battles-overview .content-empty h3 {
  margin: 0;
  font-family: 'Montserrat', sans-serif;
  font-size: 18px;
  font-weight: 800;
  color: var(--text-main);
}

.battles-overview .content-empty p {
  margin: 0;
  font-size: 13px;
  color: var(--text-dim);
}

.battles-overview .empty-cta {
  margin-top: 8px;
  height: 40px;
  padding: 0 18px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 800;
  color: #000;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  text-decoration: none;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.battles-overview .empty-cta:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.45);
}

.battles-overview .content-empty.fade-enter-active,
.battles-overview .content-list.fade-enter-active,
.battles-overview .content-loading.fade-leave-active {
  transition: opacity 0.4s;
}

.battles-overview .content-empty.fade-enter-from,
.battles-overview .content-list.fade-enter-from,
.battles-overview .content-loading.fade-leave-to {
  opacity: 0;
}

/* ============ Responsive ============ */
@container main (max-width: 768px) {
  /* Match the actual battle card's mobile height (3 stacked rows). */
  .battles-overview .loading-placeholder { height: 180px; }

  .battles-overview .overview-header {
    margin-bottom: 16px;
    gap: 12px;
  }

  .battles-overview .header-title h2 { font-size: 18px; }

  .battles-overview .header-controls {
    width: 100%;
    flex-wrap: wrap;
    gap: 8px;
  }

  .battles-overview .header-sort { flex: 1; justify-content: center; }

  .battles-overview a.link-create {
    flex: 1;
    justify-content: center;
  }
}
</style>
