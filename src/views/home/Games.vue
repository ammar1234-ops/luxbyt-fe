<template>
  <section class="games-section section">
    <div class="section-header">
      <h2 class="section-title"><i class="fas fa-gamepad"></i> GAMES</h2>
      <button type="button" class="view-all" v-on:click="gamesShowAll = !gamesShowAll">
        {{ gamesShowAll ? 'SHOW LESS' : 'VIEW ALL' }}
        <i class="fas" :class="gamesShowAll ? 'fa-arrow-left' : 'fa-arrow-right'"></i>
      </button>
    </div>
    <div class="games-carousel-wrapper" :class="{ 'games-show-all': gamesShowAll }">
      <button
        v-show="!gamesShowAll && gamesScrolled"
        class="games-control prev"
        v-on:click="scrollGames(-1)"
      >
        <i class="fas fa-chevron-left"></i>
      </button>
      <div class="games-grid" ref="gamesGrid" v-on:scroll="onGamesScroll">
        <router-link
          v-for="game in games"
          :key="game.name"
          :to="game.to"
          class="game-card"
        >
          <img :src="game.img" :alt="game.name" loading="lazy" />
        </router-link>
      </div>
      <button
        v-show="!gamesShowAll"
        class="games-control next"
        v-on:click="scrollGames(1)"
      >
        <i class="fas fa-chevron-right"></i>
      </button>
    </div>
  </section>
</template>

<script>
export default {
  name: "HomeGames",
  data() {
    return {
      gamesScrolled: false,
      gamesShowAll: false,
      games: [
        { name: "Case Battles", img: require("@/assets/img/games/casebattles.webp"), to: "/battles" },
        { name: "Cases",        img: require("@/assets/img/games/cases.webp"),       to: "/cases" },
        { name: "Roulette",     img: require("@/assets/img/games/roulette.webp"),    to: "/roulette" },
        { name: "Crash",        img: require("@/assets/img/games/crash.webp"),       to: "/crash" },
        { name: "Mines",        img: require("@/assets/img/games/mines.webp"),       to: "/mines" },
        { name: "Blackjack",    img: require("@/assets/img/games/blackjack.webp"),   to: "/blackjack" },
        { name: "Slide",        img: require("@/assets/img/games/slide.webp"),       to: "/slide" },
        { name: "Plinko",       img: require("@/assets/img/games/plinko.webp"),      to: "/plinko" },
        { name: "Towers",       img: require("@/assets/img/games/towers.webp"),      to: "/towers" },
      ],
    };
  },
  methods: {
    scrollGames(dir) {
      const el = this.$refs.gamesGrid;
      if (el) el.scrollBy({ left: 300 * dir, behavior: "smooth" });
    },
    onGamesScroll() {
      const el = this.$refs.gamesGrid;
      this.gamesScrolled = el ? el.scrollLeft > 0 : false;
    },
  },
};
</script>

<style scoped>
.section {
  margin: 50px auto 0;
  max-width: 1400px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 1px;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.view-all {
  color: var(--text-dim);
  font-size: 14px;
  text-decoration: none;
  background: transparent;
  border: none;
  cursor: pointer;
  font-family: inherit;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s ease;
}

.view-all:hover { color: var(--primary); }

.games-section { margin-bottom: 0; }

.games-carousel-wrapper {
  position: relative;
  margin-top: 18px;
}

.games-grid {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  /* Top/side padding so the hover lift, shadow, and first/last card
     have visible breathing room and don't clip against the scroll edge. */
  padding: 12px 4px 18px;
  scrollbar-width: none;
}

.games-grid::-webkit-scrollbar { display: none; }

.game-card {
  min-width: 200px;
  height: 280px;
  background: transparent;
  border: none;
  position: relative;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: block;
  text-decoration: none;
}

.game-card img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  border-radius: 15px;
  transition: transform 0.6s ease;
}

.game-card:hover { transform: translateY(-8px); }

.game-card:hover img {
  transform: scale(1.04);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 188, 0, 0.2);
}

.games-show-all .games-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 20px;
  overflow: visible;
  padding: 0;
}

.games-show-all .game-card {
  min-width: 0;
  width: 100%;
  height: auto;
  aspect-ratio: 5 / 7;
}

.games-control {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
}

.games-control:hover {
  background: var(--primary);
  color: #000;
  transform: translateY(-50%) scale(1.1);
}

.games-control.prev { left: -22px; }
.games-control.next { right: -22px; }

@media (max-width: 1024px) {
  .games-control.prev { left: 4px; }
  .games-control.next { right: 4px; }

  /* Tablet: 4 cols → 9 games wrap as 4+4+1 */
  .games-show-all .games-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
}

@media (max-width: 768px) {
  .section { padding: 0 12px; margin-top: 40px; }
  .section-title { font-size: 17px; }
  .game-card { min-width: 150px; height: 220px; }
  .games-control { display: none; }

  /* Mobile: 2 cols → 9 games wrap as 2+2+2+2+1 */
  .games-show-all .games-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
}
</style>
