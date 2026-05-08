<template>
  <section class="activity-section">
    <div class="activity-tabs">
      <button
        v-on:click="betsSetTab('trades')"
        class="tab-btn"
        v-bind:class="{ active: betsTab === 'trades' }"
      >RECENT TRADES</button>
      <button
        v-on:click="betsSetTab('all')"
        class="tab-btn"
        v-bind:class="{ active: betsTab === 'all' }"
      >RECENT BETS</button>
    </div>

    <transition name="fade" mode="out-in">
      <!-- TRADES TAB (5 mock rows with BE-served avatars) -->
      <div v-if="betsTab === 'trades'" class="tab-content" key="trades">
        <table class="activity-table trades-table">
          <thead>
            <tr>
              <th class="col-user">USER</th>
              <th class="col-item">ITEM</th>
              <th class="col-time">TIME</th>
              <th class="col-action">ACTION</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(t, i) in recentTrades" :key="`trade-${i}`" class="trade-row">
              <td class="cell-user">
                <div class="user-wrap">
                  <div class="trade-avatar"><img :src="t.avatar" alt="" /></div>
                  <span class="user-name">{{ t.user }}</span>
                </div>
              </td>
              <td class="cell-item">
                <div class="item-wrap">
                  <img :src="t.itemImg" alt="" class="item-img" />
                  <div class="item-info">
                    <div class="item-name">{{ t.item }}</div>
                    <div class="item-cond">{{ t.condition }}</div>
                  </div>
                </div>
              </td>
              <td class="cell-time">{{ t.time }}</td>
              <td class="cell-action">
                <span class="badge" :class="t.action === 'BOUGHT' ? 'badge-bought' : 'badge-sold'">
                  {{ t.action }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- BETS TAB (real data) -->
      <div v-else-if="generalBets.bets === null || generalBets.loading === true" class="tab-content" key="loading">
        <div class="activity-state"><LoadingAnimation /></div>
      </div>
      <div v-else-if="betsGetList.length > 0" class="tab-content" key="bets">
        <table class="activity-table">
          <thead>
            <tr>
              <th class="col-game">GAME</th>
              <th class="col-user">USER</th>
              <th class="col-time">TIME</th>
              <th class="col-bet">BET</th>
              <th class="col-win">WIN</th>
              <th class="col-multi">MULTIPLIER</th>
            </tr>
          </thead>
          <tbody>
            <BetsElement
              v-for="bet in betsGetList"
              v-bind:key="bet._id + betsTab"
              v-bind:bet="bet"
            />
          </tbody>
        </table>
      </div>
      <div v-else class="tab-content" key="empty">
        <div class="activity-empty"><span>No bets found.</span></div>
      </div>
    </transition>
  </section>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import LoadingAnimation from "@/components/LoadingAnimation";
import BetsElement from "@/components/bets/BetsElement";

export default {
  name: "Bets",
  components: {
    LoadingAnimation,
    BetsElement,
  },
  data() {
    const beUrl = process.env.VUE_APP_BACKEND_URL || "";
    const avatar = (n) => `${beUrl}/public/img/avatar/${n}.webp`;
    const skin = (file) => require(`@/assets/img/skins/${file}`);

    return {
      betsTab: "trades",
      recentTrades: [
        { user: "SkinKing",     avatar: avatar(3),  item: "AWP | Dragon Lore",      condition: "Factory New",    itemImg: skin("awp-dragon-lore.png"),      time: "Just now",  action: "BOUGHT" },
        { user: "TraderPro",    avatar: avatar(11), item: "AWP | Gungnir",          condition: "Minimal Wear",   itemImg: skin("awp-gungnir.png"),          time: "1 min ago", action: "SOLD"   },
        { user: "LuckyTrade",   avatar: avatar(17), item: "Pandora's Box",          condition: "Factory New",    itemImg: skin("sport-pandoras-box.png"),   time: "2 min ago", action: "BOUGHT" },
        { user: "M9Expert",     avatar: avatar(8),  item: "M9 Bayonet | Tiger",     condition: "Factory New",    itemImg: skin("m9-tiger-tooth.png"),       time: "3 min ago", action: "SOLD"   },
        { user: "GloveLover",   avatar: avatar(22), item: "Sport | Superconductor", condition: "Battle-Scarred", itemImg: skin("sport-superconductor.png"), time: "5 min ago", action: "BOUGHT" },
      ],
    };
  },
  methods: {
    ...mapActions(["generalGetBetsDataSocket"]),
    betsSetTab(tab) {
      this.betsTab = tab;
    },
  },
  computed: {
    ...mapGetters(["authUser", "generalBets"]),
    betsGetList() {
      let bets = [];
      if (
        this.generalBets.bets !== null &&
        this.generalBets.bets.all !== undefined
      ) {
        bets = this.generalBets.bets.all.slice(0, 10);
        bets = bets.filter(
          (bet, index, self) =>
            index === self.findIndex((t) => t._id === bet._id)
        );
      }
      return bets;
    },
  },
  created() {
    if (this.generalBets.bets === null && this.generalBets.loading === false) {
      this.generalGetBetsDataSocket({});
    }
  },
};
</script>

<style scoped>
.activity-section {
  width: 100%;
  max-width: 1400px;
  margin: 50px auto;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  overflow: hidden;
  font-family: 'Outfit', sans-serif;
}

.activity-tabs {
  display: flex;
  justify-content: center;
  background: rgba(255, 255, 255, 0.02);
  border-bottom: 1px solid var(--glass-border);
}

.tab-btn {
  padding: 18px 30px;
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  border-bottom: 2px solid transparent;
}

.tab-btn:hover { color: var(--text-main); }

.tab-btn.active {
  color: var(--primary);
  border-bottom-color: var(--primary);
  background: rgba(255, 188, 0, 0.05);
}

.tab-content { padding: 16px; }

.activity-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.activity-table th {
  text-align: left;
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.5px;
  padding: 12px 20px;
  border-bottom: 1px solid var(--glass-border);
}

.activity-table th.col-game  { width: 18%; }
.activity-table th.col-user  { width: 22%; }
.activity-table th.col-time  { width: 14%; }
.activity-table th.col-bet   { width: 16%; text-align: right; }
.activity-table th.col-win   { width: 14%; text-align: right; }
.activity-table th.col-multi { width: 16%; text-align: right; }

/* Trades table column widths */
.trades-table th.col-user   { width: 22%; }
.trades-table th.col-item   { width: 44%; }
.trades-table th.col-time   { width: 16%; }
.trades-table th.col-action { width: 18%; text-align: right; }

/* Trade row cells */
.trade-row td {
  padding: 12px 20px;
  vertical-align: middle;
  border-bottom: 1px solid rgba(255, 255, 255, 0.02);
  font-size: 13px;
  color: var(--text-main);
}
.trade-row:last-child td { border-bottom: none; }
.trade-row:hover { background: rgba(255, 255, 255, 0.02); }

.trade-row .cell-user .user-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.trade-row .trade-avatar {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--bg-dark);
}

.trade-row .trade-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.trade-row .user-name {
  font-weight: 600;
  color: var(--text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trade-row .cell-item .item-wrap {
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
}

.trade-row .item-img {
  width: 45px;
  height: auto;
  max-height: 32px;
  object-fit: contain;
  filter: drop-shadow(0 5px 10px rgba(0, 0, 0, 0.3));
  flex-shrink: 0;
}

.trade-row .item-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.trade-row .item-name {
  font-weight: 700;
  font-size: 13px;
  color: var(--text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.trade-row .item-cond {
  font-size: 11px;
  color: var(--text-dim);
}

.trade-row .cell-time {
  color: var(--text-dim);
  font-size: 12px;
  white-space: nowrap;
}

.trade-row .cell-action { text-align: right; }

.trade-row .badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.trade-row .badge-bought {
  background: rgba(46, 213, 115, 0.1);
  color: var(--win);
  border: 1px solid rgba(46, 213, 115, 0.2);
}

.trade-row .badge-sold {
  background: rgba(255, 71, 87, 0.1);
  color: var(--loss);
  border: 1px solid rgba(255, 71, 87, 0.2);
}

.activity-state {
  width: 100%;
  height: 192px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.activity-empty {
  width: 100%;
  padding: 60px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
  font-size: 14px;
}

.fade-enter-active,
.fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter,
.fade-leave-to { opacity: 0; }

@container main (max-width: 768px) {
  .activity-section { border-radius: 18px; margin: 30px auto; }
  .tab-btn { padding: 14px 18px; font-size: 12px; }
  .tab-content { padding: 10px; }
  .activity-table th { padding: 10px 12px; font-size: 11px; }
  .activity-table th.col-time,
  .activity-table th.col-multi { display: none; }
  .activity-table th.col-game  { width: 18%; }
  .activity-table th.col-user  { width: 38%; }
  .activity-table th.col-bet   { width: 22%; }
  .activity-table th.col-win   { width: 22%; }

  /* Trades table mobile */
  .trades-table th.col-user   { width: 30%; }
  .trades-table th.col-item   { width: 50%; }
  .trades-table th.col-action { width: 20%; }
  .trade-row td { padding: 10px 12px; font-size: 12px; }
  .trade-row .cell-time { display: none; }
}

@container main (max-width: 500px) {
  .tab-btn { padding: 12px 12px; font-size: 11px; letter-spacing: 0.3px; }
  .activity-table { font-size: 12px; }
}
</style>
