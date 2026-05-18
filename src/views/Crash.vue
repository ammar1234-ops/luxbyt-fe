<template>
  <div class="crash">
    <h1 class="sr-only">Crash — Provably-Fair Crypto Game on Luxbyt</h1>

    <div class="crash-container">
      <!-- <div class="title">
        <IconCrash />Crash
      </div> -->
      <transition name="fade" mode="out-in">
        <div v-if="socketCrash.connected === false" class="container-loading" key="loading">
          <div class="loading-element"></div>
          <div class="loading-element"></div>
        </div>
        <div v-else class="container-data" key="data">
          <div class="data-left">
            <CrashHistory />
            <CrashGame />
          </div>

          <CrashControls />
        </div>
      </transition>
    </div>

    <!-- <Bets /> -->
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import Bets from "@/components/bets/Bets";
import CrashGame from "@/components/crash/CrashGame";
import CrashHistory from "@/components/crash/CrashHistory";
import CrashControls from "@/components/crash/CrashControls";
import IconCrash from "@/components/icons/IconCrash"
import { seoMeta } from "@/utils/seo";

export default {
  name: "Crash",
  metaInfo: seoMeta({
    title: "Crash — Provably-Fair Crypto Game",
    description: "Play Crash on Luxbyt — a provably-fair crypto multiplier game. Cash out before the crash. Real-skin and crypto payouts.",
    path: "/crash",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Crash", path: "/crash" },
    ],
  }),
  components: {
    Bets,
    CrashGame,
    CrashHistory,
    CrashControls,
    IconCrash
  },
  methods: {
    ...mapActions(["socketConnectCrash", "socketDisconnectCrash"]),
  },
  computed: {
    ...mapGetters(["socketCrash"]),
  },
  created() {
    this.socketConnectCrash();
  },
  beforeRouteLeave(to, from, next) {
    this.socketDisconnectCrash();
    next();
  },
};
</script>

<style scoped>
.crash {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 16px;
}

.crash .title {
  /* menu item/standard */

  position: relative;
  display: flex;
  gap: 15px;
  width: 160px;
  height: 24px;
  align-self: flex-start;
  color: white;
  font-family: Inter;
  font-weight: 600;
  margin-bottom: 10px;
}

@container main (max-width: 1024px) {
  .crash {
    width: 100%;
    padding: 10px 10px;
  }
}

.crash .crash-container {
  width: 100%;

  border-radius: 25px;
  /* background: #2b2339; */
  /* box-shadow: 0px 4px 10px #4a3e5e; */
}

.crash .container-loading {
  display: flex;
  justify-content: space-between;
  /* padding: 15px; */
}

.crash .container-loading {
  width: 100%;
  gap: 16px;
}

.crash .loading-element {
  height: 600px;
  position: relative;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  overflow: hidden;
}

.crash .loading-element:nth-child(1) {
  flex: 1;
}

.crash .loading-element:nth-child(2) {
  width: 320px;
}

.crash .loading-element::after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation;
  animation-duration: 1.2s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(to right,
      rgba(255, 255, 255, 0) 0%,
      rgba(255, 255, 255, 0.04) 50%,
      rgba(255, 255, 255, 0) 100%);
}

.crash .container-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.crash .container-loading.fade-leave-to {
  opacity: 0;
}

.crash .container-data {
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  margin-top: 40px;
}

.crash .container-data.fade-enter-active {
  transition: opacity 0.5s;
}

.crash .container-data.fade-enter-from {
  opacity: 0;
}

.crash .data-left {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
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
  .crash .crash-container {
    width: 100%;
  }
}

@container main (max-width: 768px) {
  .crash {
    padding: 12px 10px 0;
  }

  .crash .container-loading,
  .crash .container-data {
    flex-direction: column;
    gap: 12px;
    margin-top: 0px;
  }

  .crash .loading-element {
    width: 100% !important;
  }

  .crash .loading-element:nth-child(1) {
    height: 400px;
  }

  .crash .loading-element:nth-child(2) {
    height: 240px;
  }

  .crash .data-left {
    width: 100%;
  }
}
</style>
