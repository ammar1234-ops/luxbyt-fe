<template>
  <div class="roulette">
    <h1 class="sr-only">Roulette — Provably-Fair Crypto Game on Luxbyt</h1>
    <RouletteHeader />
    <RouletteGame />
    <div class="container">
      <!-- Fox image removed -->
      <!-- <div class="roulette-fox">
        <img src="~@/assets/img/roulette/fox.webp" />
      </div> -->
      <div class="control-bet">
        <RouletteControls />
        <RouletteBets />
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import RouletteHeader from "@/components/gameRoulette/RouletteHeader";
import RouletteGame from "@/components/gameRoulette/RouletteGame";
import RouletteControls from "@/components/gameRoulette/RouletteControls";
import RouletteBets from "@/components/gameRoulette/RouletteBets";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Roulette",
  metaInfo: seoMeta({
    title: "Roulette — Provably-Fair Crypto Game",
    description: "Play Roulette on Luxbyt — a provably-fair crypto roulette with multipliers and real-skin payouts.",
    path: "/roulette",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Roulette", path: "/roulette" },
    ],
  }),
  components: {
    RouletteHeader,
    RouletteGame,
    RouletteControls,
    RouletteBets,
  },
  methods: {
    ...mapActions([
      "socketConnectRoulette",
      "socketDisconnectRoll",
      // 'rouletteGetDataSocket'
    ]),
  },
  created() {
    this.socketConnectRoulette();
    // this.rouletteGetDataSocket({});
  },
  beforeRouteLeave(to, from, next) {
    this.socketDisconnectRoll();
    next();
  },
};
</script>

<style scoped>
.roulette {
  /* width: 1300px; */
  width: 100%;
  padding: 10px 10px;
  min-height: calc(100vh - 262px);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 70px;
}

.roulette .container {
  display: flex;
  justify-content: center;
  margin-top: 10px;
  width: 100%;
}

.roulette .roulette-fox {
  margin-top: 60px;
  width: 20%;
  margin-right: 30px;
}

.roulette .control-bet {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.roulette .roulette-fox img {
  width: 100%;
}

@container main (max-width: 768px) {
  /* .roulette .roulette-fox {
    margin-top: 60px;
    width: 30%;
    margin-right: 20px;
  } */

  .roulette .control-bet {
    width: 100%;
  }
}

@container main (max-width: 640px) {
  .roulette .container {
    display: flex;

    margin-top: 0px;
  }

  .roulette .roulette-fox {
    display: none;
  }

  .roulette .control-bet {
    width: 100%;
  }
}
</style>
