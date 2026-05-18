<template>
  <div class="fair">
    <div class="fair-header">
      <h1 class="header-title">PROVABLY FAIR</h1>
    </div>
    <div class="fair-nav">
      <router-link to="/fair" class="link-overview" aria-current="page">OVERVIEW</router-link>
      <router-link to="/fair/crash" class="link-crash">CRASH</router-link>
      <router-link to="/fair/blackjack" class="link-blackjack">BLACKJACK</router-link>
      <router-link to="/fair/mines" class="link-mines">MINES</router-link>
      <router-link to="/fair/towers" class="link-towers">TOWERS</router-link>
      <router-link to="/fair/plinko" class="link-plinko">PLINKO</router-link>
      <!-- <router-link to="/fair/upgrader" class="link-upgrader">UPGRADER</router-link> -->
      <router-link to="/fair/roulette" class="link-roulette">ROULETTE</router-link>
      <router-link to="/fair/cases" class="link-cases">CASES</router-link>
      <router-link to="/fair/battles" class="link-battles">BATTLES</router-link>
    </div>
    <div class="fair-content">
      <transition name="slide-fade" mode="out-in">
        <router-view />
      </transition>
    </div>
  </div>
</template>

<script>
import { seoMeta } from "@/utils/seo";
export default {
  name: "Fair",
  metaInfo: seoMeta({
    title: "Provably Fair — Verify Every Game Outcome",
    description: "How Luxbyt's provably-fair system works. Verify the seed and result of every Crash, Mines, Plinko, Roulette, Blackjack, Towers, Cases, and Battles round.",
    path: "/fair",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Provably Fair", path: "/fair" },
    ],
  }),
};
</script>

<style scoped0>
.fair {
  width: 100%;
  min-height: calc(100vh - 112px);
  padding: 40px;
}

.fair .fair-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid #ffbc00;
}

.fair .header-title {
  font-size: 24px;

  color: #ffbc00;
}

.fair .fair-nav {
  width: 100%;
  display: flex;
  align-items: center;
  margin-top: 30px;
}

.fair .fair-nav a {
  height: 41px;
  display: flex;
  align-items: center;
  margin-right: 12px;
  padding: 0 16px;
  border-radius: 5px;

  font-size: 14px;

  color: #ffbc00;
  background: #0d0d0d;

  border: 1.5px solid #1f1f1f;
  transition: all 0.3s ease;
}

.fair .fair-nav a:last-of-type {
  margin-right: 0;
}

.fair .fair-nav a:hover {
  color: #fff;
}

.fair .fair-nav a.link-crash.router-link-active,
.fair .fair-nav a.link-blackjack.router-link-active,
.fair .fair-nav a.link-cases.router-link-active,
.fair .fair-nav a.link-mines.router-link-active,
.fair .fair-nav a.link-plinko.router-link-active,
.fair .fair-nav a.link-roulette.router-link-active,
.fair .fair-nav a.link-towers.router-link-active,
.fair .fair-nav a.link-upgrader.router-link-active,
.fair .fair-nav a.router-link-exact-active {
  color: #fff;
  background: #1a1a1a;
}

.fair .fair-content {
  width: 100%;
  margin-top: 30px;
}

@container main (max-width: 1024px) {
  .fair {
    padding: 40px 15px 40px 15px;
  }
}

@container main (max-width: 768px) {
  .fair .fair-nav {
    flex-direction: column;
    align-items: flex-start;
  }

  .fair .fair-nav a {
    width: 100%;
    margin-top: 8px;
    margin-right: 0;
  }

  .fair .fair-nav a:first-of-type {
    margin-top: 0;
  }
}
</style>
