<template>
  <div class="podium-card" :class="`card-${positionNum}`">

    <!-- Big rank number (top-right) -->
    <div class="card-rank">{{ positionNum }}</div>

    <!-- Avatar -->
    <div class="card-avatar">
      <AvatarImage v-if="winner && winner.user" :image="winner.user.avatar" />
      <img v-else class="empty-avatar" src="@/assets/img/avatar/default.webp" alt="" />
    </div>

    <!-- Username -->
    <div class="card-name">{{ leaderboardGetUsername }}</div>

    <!-- Wagered -->
    <div class="card-label">WAGERED</div>
    <div class="card-amount">
      {{ winner ? leaderboardFormatValue(winner.points) : '0.00' }}
      <img src="@/assets/img/gem.png" class="card-gem" alt="" />
    </div>

    <!-- Prize box -->
    <div class="card-prize">
      <div class="prize-label">PRIZE</div>
      <div class="prize-amount">
        {{ winner ? leaderboardFormatValue(winner.prize) : '0.00' }}
        <img src="@/assets/img/gem.png" class="card-gem" alt="" />
      </div>
    </div>

  </div>
</template>

<script>
import AvatarImage from '@/components/AvatarImage';

export default {
  name: 'LeaderboardPodiumElement',
  components: { AvatarImage },
  props: ['position', 'winner'],
  methods: {
    leaderboardFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },
  },
  computed: {
    positionNum() {
      return parseInt(this.position.replace('#', ''));
    },
    leaderboardGetUsername() {
      if (this.winner && this.winner.user) return this.winner.user.username;
      if (this.winner && this.winner.user === null) return 'Anonymous';
      return 'Empty';
    },
  },
};
</script>

<style scoped>
/* ── Card shell ──────────────────────────────────────────────── */
.podium-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 32px 22px 22px;
  border-radius: 14px;
  border: 1px solid rgba(255,255,255,0.06);
  min-height: 320px;
}

/* 1st place — gold, taller, with glow */
.card-1 {
  border: 1px solid rgba(255, 188, 0, 0.55);
  box-shadow:
    0 0 0 1px rgba(255, 188, 0, 0.15),
    0 0 30px rgba(255, 188, 0, 0.18);
  min-height: 360px;
  margin-top: -20px;
}

/* 2nd place — silver tone */
.card-2 {
  border: 1px solid rgba(180, 180, 180, 0.18);
}

/* 3rd place — bronze tone */
.card-3 {
  border: 1px solid rgba(200, 120, 50, 0.3);
}

/* ── Big rank number (top-right) ─────────────────────────────── */
.card-rank {
  position: absolute;
  top: 14px;
  right: 22px;
  font-family: 'Montserrat', sans-serif;
  font-size: 56px;
  font-weight: 900;
  line-height: 1;
  letter-spacing: -2px;
}

.card-1 .card-rank {
  color: var(--primary);
  text-shadow: 0 0 24px rgba(255, 188, 0, 0.5);
}

.card-2 .card-rank {
  color: #c0c0c0;
  text-shadow: 0 0 18px rgba(192, 192, 192, 0.3);
}

.card-3 .card-rank {
  color: #cd7f32;
  text-shadow: 0 0 18px rgba(205, 127, 50, 0.3);
}

/* ── Avatar ──────────────────────────────────────────────────── */
.card-avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  overflow: hidden;
  margin-top: 8px;
}

.empty-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  opacity: 0.6;
}

.card-1 .card-avatar {
  width: 84px;
  height: 84px;
  animation: podium-bounce 5s ease-in-out infinite alternate;
}

@keyframes podium-bounce {
  0%   { transform: translateY(0); }
  50%  { transform: translateY(-6px); }
  100% { transform: translateY(0); }
}

/* ── Username ────────────────────────────────────────────────── */
.card-name {
  font-family: 'Montserrat', sans-serif;
  font-size: 15px;
  font-weight: 800;
  margin-top: 4px;
  letter-spacing: 0.3px;
}

.card-1 .card-name { color: var(--primary); }
.card-2 .card-name { color: #c0c0c0; }
.card-3 .card-name { color: #cd7f32; }

/* ── Wagered label + amount ──────────────────────────────────── */
.card-label {
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  color: rgba(255,255,255,0.4);
  margin-top: 8px;
}

.card-amount {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Montserrat', sans-serif;
  font-size: 18px;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.3px;
}

.card-1 .card-amount {
  font-size: 22px;
  color: var(--primary);
}

.card-gem {
  width: 14px;
  height: 14px;
  filter: drop-shadow(0 0 4px rgba(255,188,0,0.5));
}

.card-1 .card-amount .card-gem { width: 16px; height: 16px; }

/* ── Prize box ───────────────────────────────────────────────── */
.card-prize {
  width: 100%;
  margin-top: auto;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.06);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}

.card-1 .card-prize {
  border: 1px solid rgba(255, 188, 0, 0.4);
}

.card-3 .card-prize {
  border: 1px solid rgba(200, 120, 50, 0.25);
}

.prize-label {
  font-family: 'Montserrat', sans-serif;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 2px;
  color: rgba(255,255,255,0.45);
}

.prize-amount {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 900;
  color: #fff;
}

.card-1 .prize-amount {
  color: var(--primary);
  font-size: 24px;
  text-shadow: 0 0 18px rgba(255,188,0,0.3);
}

.card-3 .prize-amount {
  color: #cd7f32;
}

/* ── Responsive ──────────────────────────────────────────────── */
@container main (max-width: 700px) {
  .podium-card {
    min-height: 240px;
    padding: 22px 10px 12px;
    gap: 6px;
  }
  .card-1 {
    min-height: 260px;
    margin-top: -10px;
  }
  .card-rank {
    font-size: 32px;
    top: 8px;
    right: 12px;
    letter-spacing: -1px;
  }
  .card-avatar {
    width: 48px;
    height: 48px;
    margin-top: 4px;
  }
  .card-1 .card-avatar { width: 56px; height: 56px; }
  .card-name { font-size: 12px; }
  .card-label { font-size: 8px; letter-spacing: 1.2px; margin-top: 4px; }
  .card-amount { font-size: 13px; }
  .card-1 .card-amount { font-size: 15px; }
  .card-gem { width: 11px; height: 11px; }
  .card-1 .card-amount .card-gem { width: 12px; height: 12px; }
  .card-prize { padding: 8px 6px; }
  .prize-label { font-size: 8px; letter-spacing: 1.2px; }
  .prize-amount { font-size: 14px; gap: 4px; }
  .card-1 .prize-amount { font-size: 16px; }
}

@container main (max-width: 480px) {
  .podium-card {
    min-height: 200px;
    padding: 18px 6px 10px;
  }
  .card-1 { min-height: 220px; margin-top: -6px; }
  .card-rank { font-size: 24px; top: 6px; right: 8px; }
  .card-avatar { width: 40px; height: 40px; }
  .card-1 .card-avatar { width: 46px; height: 46px; }
  .card-name { font-size: 11px; }
  .card-amount { font-size: 11px; }
  .card-1 .card-amount { font-size: 13px; }
  .prize-amount { font-size: 12px; }
  .card-1 .prize-amount { font-size: 14px; }
}
</style>
