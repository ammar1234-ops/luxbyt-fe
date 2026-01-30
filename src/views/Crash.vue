<template>
  <div class="crash">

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
            <CrashGame />
            <CrashHistory />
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

export default {
  name: "Crash",
  metaInfo: {
    title: "Crash - luxbyt.com",
  },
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
  /* width: 1300px; */
  width: 100%;
  /* min-height: calc(100vh - 312px); */
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 70px 10px;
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

.crash .loading-element {
  height: 510px;
  position: relative;
  border-radius: 15px;
  background: #0E1318;
  overflow: hidden;
}

.crash .loading-element:nth-child(1) {
  width: calc(100% - 290px);
}

.crash .loading-element:nth-child(2) {
  width: 275px;
}

.crash .loading-element::after {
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
      #16121e00 0%,
      #FFFFFF1A 50%,
      #16121e00 100%);
}

.crash .container-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.crash .container-loading.fade-leave-to {
  opacity: 0;
}

.crash .container-data {
  display: flex;
  justify-content: space-between;

  /* padding: 15px; */
}

.crash .container-data.fade-enter-active {
  transition: opacity 0.5s;
}

.crash .container-data.fade-enter-from {
  opacity: 0;
}

.crash .data-left {
  width: calc(100% - 340px);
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


  .crash .container-loading,
  .crash .container-data {
    flex-direction: column;
    /* padding: 10px; */
  }

  .crash .loading-element {
    width: 100% !important;
  }

  .crash .loading-element:nth-child(2) {
    height: 200px;
    margin-top: 15px;
  }

  .crash .data-left {
    width: 100%;
  }
}
</style>
