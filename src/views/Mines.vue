<template>
  <div class="mines">
    <h1 class="sr-only">Mines — Provably-Fair Crypto Game on Luxbyt</h1>
    <div class="blur-layer">
      <div class="mines-container">
        <MinesGame />
        <MinesControls />
      </div>
    </div>

    <!-- <Bets /> -->
  </div>
</template>

<script>
import { mapActions } from "vuex";
import Bets from "@/components/bets/Bets";
import MinesControls from "@/components/gameMines/MinesControls";
import MinesGame from "@/components/gameMines/MinesGame";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Mines",
  metaInfo: seoMeta({
    title: "Mines — Provably-Fair Crypto Game",
    description: "Play Mines on Luxbyt — pick tiles, avoid mines, cash out. Provably-fair crypto gaming with real-skin payouts.",
    path: "/mines",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Mines", path: "/mines" },
    ],
  }),
  components: {
    Bets,
    MinesControls,
    MinesGame,
  },
  methods: {
    ...mapActions(["socketConnectMines", "socketDisconnectMines"]),
  },
  created() {
    this.socketConnectMines();
  },
  beforeRouteLeave(to, from, next) {
    this.socketDisconnectMines();
    next();
  },
};
</script>

<style scoped>
.mines {
  width: 100%;
  height: auto;
  padding: 70px 10px;
}

.mines .mines-container {
  width: 100%;
  display: flex;
  height: 633px;
  top: 123px;
  left: 294px;
  gap: 0px;
  border-radius: 15px;
  opacity: 1;
  padding-top: 20px;
  padding-bottom: 20px;
  backdrop-filter: blur(2px);
  box-shadow: 0px 4px 4px 0px #00000040;
}

.mines .blur-layer {
  /* background-image: url("~@/assets/img/mines/mines-background.webp");
  background-size: cover;
  background-position: center; */
  border-radius: 15px;
  flex-wrap: wrap;
}

@container main (max-width: 768px) {
  .mines {
    padding: 12px 10px 0;
  }

  .mines .mines-container {
    flex-direction: column;
    height: auto;
    gap: 12px;
  }
}

@container main (max-width: 425px) {
  .mines .mines-container {
    padding: 0;
  }
}
</style>
