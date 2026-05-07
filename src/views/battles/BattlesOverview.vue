<template>
  <div class="battles-overview">
    <div class="overview-header">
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
      <div class="header-active">
        Active Battles <span>{{ battlesGames.length }}</span>
      </div>
      <router-link to="/battles/create" class="link-create">
        Create Battle</router-link>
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
          There are no battles.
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
  margin-top: 30px;
  width: 100%;
}

.battles-overview .overview-header {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  justify-self: center;
}

.battles-overview .header-sort {
  display: flex;
  align-items: center;
}

.battles-overview .header-sort button {
  width: 100px;
  height: 44px;
  margin-right: 12px;
  padding: 0 16px;
  border-radius: 5px;

  font-size: 14px;
  font-weight: 500;
  color: #ffbc00;
  background:#0D1318;

  
  transition: all 0.3s ease-out;
}

.battles-overview .header-sort button:last-of-type {
  margin-right: 0;
}

.battles-overview .header-sort button:hover {
  color: #fff;
  background: #1a1a1a;
}

.battles-overview .header-sort button.button-active {
  color: #fff;
  background: #1a1a1a;
}

.battles-overview .header-active {
  width: calc(100% - 520px);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: 300;
  color: #ffbc00;
  gap: 10px;
}

.battles-overview .header-active span {
  font-size: 20px;
  color: #fff;
}

.battles-overview a.link-create {
  height: 44px;
  width: 200px;

  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 16px;
  padding: 0 16px;
  border-radius: 5px;
  font-size: 14px;
  font-weight: 500;
  color: #eee;
  background: #060606;

  transition: all 0.3s ease;
  font-weight: 400;
  line-height: 27.01px;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  gap: 8px;
}

.battles-overview a.link-create:hover {
  color: #fff;
  background: #1a1a1a;
}

.battles-overview .overview-content {
  width: 100%;
  margin-top: 26px;
}

.battles-overview .content-list,
.battles-overview .content-loading {
  width: 100%;
}

.battles-overview .content-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.battles-overview .content-loading.fade-leave-to {
  opacity: 0;
}

.battles-overview .loading-placeholder {
  width: 100%;
  height: 120px;
  position: relative;
  margin-top: 16px;
  border-radius: 5px;
  background: #060606;
  overflow: hidden;
}

.battles-overview .loading-placeholder:after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation-067562f0;
  animation-duration: 1s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(90deg,
      hsla(0, 0%, 100%, 0) 0,
      hsla(0, 0%, 100%, 0.1) 50%,
      hsla(0, 0%, 100%, 0));
}

.battles-overview .loading-placeholder:first-child {
  margin-top: 0;
}

.battles-overview .content-empty {
  width: 100%;
  height: 220px;
  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 20px;

  color: #ffffff;
  /* text-shadow: 0 0 20px 3px #212732; */
}

.battles-overview .content-empty.fade-enter-active,
.battles-overview .content-list.fade-enter-active {
  transition: opacity 0.5s;
}

.battles-overview .content-empty.fade-enter-from,
.battles-overview .content-list.fade-enter-from {
  opacity: 0;
}

@keyframes loading_animation-067562f0 {
  0% {
    transform: translateX(-100%);
  }

  50% {
    transform: translateX(100%);
  }

  to {
    transform: translateX(100%);
  }
}

@container main (max-width: 1024px) {
  .battles-overview {
    margin-top: 10px;
  }
}

@container main (max-width: 768px) {
  .battles-overview {
    margin-top: 0px;
  }

  .battles-overview .header-active {
    width: auto;
  }

  .battles-overview a.link-create {
    width: 100%;
    margin-left: 0;
    margin-top: 20px;
  }
}
</style>
