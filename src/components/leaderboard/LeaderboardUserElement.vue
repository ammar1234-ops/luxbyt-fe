<template>
  <div class="user-row">
    <div class="row-rank">{{ rankNum }}</div>
    <div class="row-user">
      <span class="user-name" v-html="leaderboardGetUsername"></span>
    </div>
    <div class="row-points">
      {{ leaderboardFormatValue(winner.points) }}
      <img src="@/assets/img/gem.png" class="row-gem" alt="" />
    </div>
    <div class="row-prize">
      {{ leaderboardFormatValue(winner.prize) }}
      <img src="@/assets/img/gem.png" class="row-gem" alt="" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'LeaderboardUserElement',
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
    rankNum() {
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
.user-row {
  width: 100%;
  display: grid;
  grid-template-columns: 80px 1fr 200px 180px;
  align-items: center;
  padding: 0 28px;
  height: 56px;
  gap: 12px;
}

.user-row + .user-row {
  border-top: 1px solid rgba(255,255,255,0.04);
}

.row-rank {
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  font-weight: 800;
  color: #fff;
}

.row-user {
  display: flex;
  align-items: center;
  min-width: 0;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255,255,255,0.9);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.row-points {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  font-size: 14px;
  font-weight: 700;
  color: rgba(255,255,255,0.85);
  font-family: 'Montserrat', sans-serif;
}

.row-prize {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  font-size: 14px;
  font-weight: 800;
  color: var(--primary);
  font-family: 'Montserrat', sans-serif;
}

.row-gem {
  width: 14px;
  height: 14px;
  filter: drop-shadow(0 0 4px rgba(255,188,0,0.5));
}

@container main (max-width: 900px) {
  .user-row {
    grid-template-columns: 64px 1fr 140px 120px;
    padding: 0 20px;
  }
}

@container main (max-width: 700px) {
  .user-row {
    grid-template-columns: 56px 1fr 110px 100px;
    padding: 0 16px;
  }
}

@container main (max-width: 500px) {
  .user-row {
    grid-template-columns: 52px 1fr 90px;
  }

  .row-points {
    display: none;
  }
}
</style>
