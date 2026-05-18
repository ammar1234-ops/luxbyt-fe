<template>
  <div class="leaderboard">
    <h1 class="sr-only">Leaderboard — Top Wagered Players on Luxbyt</h1>

    <!-- Scattered weapon decorations -->
    <img class="deco deco-1" src="~@/assets/img/skins/sport-pandoras-box.png" alt="" aria-hidden="true" />
    <img class="deco deco-2" src="~@/assets/img/skins/awp-dragon-lore.png" alt="" aria-hidden="true" />
    <img class="deco deco-3" src="~@/assets/img/skins/m9-tiger-tooth.png" alt="" aria-hidden="true" />
    <img class="deco deco-4" src="~@/assets/img/skins/ak-fuel-injector.png" alt="" aria-hidden="true" />
    <img class="deco deco-5" src="~@/assets/img/skins/butterfly-tiger-tooth.png" alt="" aria-hidden="true" />

    <!-- ── 1. Podium ───────────────────────────────────────────── -->
    <transition name="fade" mode="out-in">
      <div v-if="leaderboardData.loading" class="lb-podium" key="loading">
        <LeaderboardPodiumElement position="#2" :winner="null" />
        <LeaderboardPodiumElement position="#1" :winner="null" />
        <LeaderboardPodiumElement position="#3" :winner="null" />
      </div>
      <div v-else-if="leaderboardData.data !== null && leaderboardData.data.winners.length > 2"
        class="lb-podium" key="data">
        <LeaderboardPodiumElement position="#2" :winner="leaderboardData.data.winners[1]" />
        <LeaderboardPodiumElement position="#1" :winner="leaderboardData.data.winners[0]" />
        <LeaderboardPodiumElement position="#3" :winner="leaderboardData.data.winners[2]" />
      </div>
      <div v-else class="lb-podium" key="empty">
        <LeaderboardPodiumElement position="#2" :winner="null" />
        <LeaderboardPodiumElement position="#1" :winner="null" />
        <LeaderboardPodiumElement position="#3" :winner="null" />
      </div>
    </transition>

    <!-- ── 2. Timeline / Countdown ─────────────────────────────── -->
    <LeaderboardTimeline
      :timer="leaderboardTimer"
      :finished="leaderboardFinished"
      :data="leaderboardData.data"
    />

    <!-- ── Your Stats bar (auth only) ────────────────────────── -->
    <div v-if="authUser.user !== null" class="lb-stats">
      <div class="stats-group">
        <span class="stats-label">Your Position</span>
        <span class="stats-value">{{ userPosition }}</span>
      </div>
      <div class="stats-divider"></div>
      <div class="stats-group">
        <span class="stats-label">Wagered</span>
        <img src="@/assets/img/gem.png" class="stats-gem" alt="" />
        <span class="stats-value">{{ userPoints }}</span>
      </div>
      <div class="stats-title">Your Stats</div>
      <div class="stats-group">
        <i class="fas fa-trophy stats-icon"></i>
        <span class="stats-value">{{ userRacesWon }} Races Won</span>
      </div>
      <div class="stats-divider"></div>
      <button class="claim-btn" v-on:click="$router.push('/cashier')">
        Claim Rewards <i class="fas fa-check-circle"></i>
      </button>
    </div>

    <!-- ── 3. Ranked list (4th+) ───────────────────────────────── -->
    <div class="lb-list">
      <div class="list-header">
        <span class="hcol col-rank">RANK</span>
        <span class="hcol col-user">PLAYER</span>
        <span class="hcol col-points">WAGERED</span>
        <span class="hcol col-prize">PRIZE</span>
      </div>

      <transition name="fade" mode="out-in">
        <div v-if="leaderboardData.loading" class="list-loading" key="loading">
          <LoadingAnimation />
        </div>
        <div v-else-if="leaderboardData.data !== null && leaderboardData.data.winners.length > 3"
          class="list-rows" key="data">
          <LeaderboardUserElement
            v-for="(winner, index) in leaderboardData.data.winners.slice(3)"
            v-bind:key="index"
            :position="`#${index + 4}`"
            :winner="winner"
          />
        </div>
        <div v-else class="list-empty" key="empty">No data yet.</div>
      </transition>
    </div>

  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import LoadingAnimation from '@/components/LoadingAnimation';
import LeaderboardUserElement from '@/components/leaderboard/LeaderboardUserElement';
import LeaderboardPodiumElement from '@/components/leaderboard/LeaderboardPodiumElement';
import LeaderboardTimeline from '@/components/leaderboard/LeaderboardTimeline';
import { seoMeta } from '@/utils/seo';

export default {
  name: 'Leaderboard',
  metaInfo: seoMeta({
    title: 'Leaderboard — Top Wagered Players',
    description: 'Top wagered players on Luxbyt. See live rankings and weekly/monthly leaderboard rewards.',
    path: '/leaderboard',
  }),
  components: { LoadingAnimation, LeaderboardUserElement, LeaderboardPodiumElement, LeaderboardTimeline },
  data() {
    return {
      leaderboardTimerInterval: null,
      leaderboardTimer: '00:00:00:00',
      leaderboardFinished: false,
    };
  },
  methods: {
    ...mapActions(['leaderboardGetDataSocket', 'modalsSetShow']),
    leaderboardFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },
    leaderboardStartTimer() {
      const endingTime =
        new Date(this.leaderboardData.data.updatedAt).getTime() +
        1000 * 60 * 60 * 24 * Number(this.leaderboardData.data.duration);
      let timeLeft = Math.floor(
        (endingTime - (new Date().getTime() + this.generalTimeDiff)) / 1000
      );
      timeLeft = timeLeft <= 0 ? 0 : timeLeft;
      const pad = n => (n < 10 ? '0' + n : n);
      const d = Math.floor(timeLeft / 86400);
      const h = Math.floor((timeLeft % 86400) / 3600);
      const m = Math.floor((timeLeft % 3600) / 60);
      const s = Math.floor(timeLeft % 60);
      this.leaderboardTimer = `${pad(d)}:${pad(h)}:${pad(m)}:${pad(s)}`;
    },
  },
  computed: {
    ...mapGetters(['generalTimeDiff', 'leaderboardData', 'authUser']),
    userPosition() {
      if (!this.leaderboardData.data || !this.authUser.user) return '---';
      const idx = this.leaderboardData.data.winners.findIndex(
        w => w.user && w.user._id === this.authUser.user._id
      );
      return idx === -1 ? '---' : `#${idx + 1}`;
    },
    userPoints() {
      if (!this.leaderboardData.data || !this.authUser.user) return '0.00';
      const entry = this.leaderboardData.data.winners.find(
        w => w.user && w.user._id === this.authUser.user._id
      );
      return entry ? this.leaderboardFormatValue(entry.points) : '0.00';
    },
    userRacesWon() { return 0; },
  },
  watch: {
    'leaderboardData.data': {
      handler() {
        if (!this.leaderboardData.data) return;
        if (this.leaderboardData.data.state === 'running') {
          clearInterval(this.leaderboardTimerInterval);
          this.leaderboardTimerInterval = setInterval(this.leaderboardStartTimer, 1000);
        } else if (this.leaderboardData.data.state === 'completed') {
          this.leaderboardFinished = true;
        }
      },
      deep: true,
    },
  },
  created() {
    if (!this.leaderboardData.loading) this.leaderboardGetDataSocket({});
  },
  beforeDestroy() {
    clearInterval(this.leaderboardTimerInterval);
  },
};
</script>

<style scoped>
/* ── Page wrapper ────────────────────────────────────────────── */
.leaderboard {
  width: 100%;
  padding: 24px 16px 60px;
  display: flex;
  flex-direction: column;
  gap: 28px;
  font-family: 'Outfit', sans-serif;
  position: relative;
  overflow: hidden;
  min-height: 100vh;
}

/* Scattered decorative weapon skins */
.deco {
  position: absolute;
  pointer-events: none;
  user-select: none;
  opacity: 0.18;
  filter: brightness(0.8);
  z-index: 0;
}

.deco-1 { width: 280px; top: 4%;   left: -40px;  transform: rotate(-15deg); }
.deco-2 { width: 320px; top: 8%;   right: -60px; transform: rotate(15deg); opacity: 0.15; }
.deco-3 { width: 220px; bottom: 28%; left: -30px; transform: rotate(45deg); opacity: 0.16; }
.deco-4 { width: 360px; bottom: 22%; right: -40px; transform: rotate(-10deg); opacity: 0.18; }
.deco-5 { width: 180px; top: 50%;  left: 8%; transform: rotate(60deg); opacity: 0.08; }

/* ── 1. Podium ───────────────────────────────────────────────── */
.lb-podium {
  position: relative;
  z-index: 1;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1.05fr 1fr;
  gap: 18px;
  align-items: center;
  justify-items: stretch;
  max-width: 980px;
  margin: 0 auto;
}

/* ── Your Stats ──────────────────────────────────────────────── */
.lb-stats {
  position: relative;
  z-index: 1;
  width: 100%;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  padding: 0 28px;
  height: 58px;
  display: flex;
  align-items: center;
  gap: 20px;
}

.stats-group {
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.stats-label {
  font-size: 12px;
  color: rgba(255,255,255,0.35);
  font-weight: 600;
}

.stats-value {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
}

.stats-gem {
  width: 14px;
  height: 14px;
}

.stats-icon {
  color: var(--primary);
  font-size: 13px;
}

.stats-divider {
  width: 1px;
  height: 24px;
  border-left: 1px solid rgba(255,255,255,0.08);
  flex-shrink: 0;
}

.stats-title {
  flex: 1;
  text-align: center;
  font-size: 13px;
  font-weight: 800;
  color: #fff;
  font-family: 'Montserrat', sans-serif;
  letter-spacing: 0.3px;
  white-space: nowrap;
}

.claim-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: 8px;
  border: 1px solid rgba(0,200,80,0.35);
  color: #3ddc84;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.2s ease;
  white-space: nowrap;
}

.claim-btn:hover { filter: brightness(1.15); }

/* ── 3. List ─────────────────────────────────────────────────── */
.lb-list {
  position: relative;
  z-index: 1;
  width: 100%;
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 12px;
  overflow: hidden;
}

.list-header {
  display: grid;
  grid-template-columns: 80px 1fr 200px 180px;
  height: 48px;
  padding: 0 28px;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  gap: 12px;
}

.hcol {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  color: rgba(255,255,255,0.5);
  text-transform: uppercase;
  font-family: 'Montserrat', sans-serif;
}

.col-prize { text-align: right; }
.col-points { text-align: right; }

.list-rows {
  padding: 4px 8px;
  display: flex;
  flex-direction: column;
}

.list-loading {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.list-empty {
  height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: rgba(255,255,255,0.3);
}

/* ── Responsive ──────────────────────────────────────────────── */
@container main (max-width: 900px) {
  .lb-stats {
    flex-wrap: wrap;
    height: auto;
    padding: 12px 20px;
    gap: 12px;
  }

  .stats-title { flex: none; }

  .list-header {
    grid-template-columns: 64px 1fr 140px 120px;
    padding: 0 20px;
  }
}

@container main (max-width: 700px) {
  .lb-podium {
    gap: 8px;
  }

  .deco { opacity: 0.08; }

  .list-header {
    grid-template-columns: 56px 1fr 110px 100px;
    padding: 0 16px;
  }
}

@container main (max-width: 500px) {
  .lb-stats {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .list-header {
    grid-template-columns: 52px 1fr 90px;
  }

  .col-points { display: none; }
}
</style>
