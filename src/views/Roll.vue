<template>
  <div class="roll">
    <h1 class="sr-only">Slide — Provably-Fair Crypto Game on Luxbyt</h1>
    <div class="roll-container">
      <div class="roll-background"></div>
      <RollGame />
      <div class="roll-bet-inner">
        <div class="roll-bet-left">
          <RollControls />
          <RollHistory />
        </div>
        <RollBets />
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import RollBets from "@/components/roll/RollBets";
import RollGame from "@/components/roll/RollGame";
import RollHistory from "@/components/roll/RollHistory";
import RollControls from "@/components/roll/RollControls";
import RollUserBets from "@/components/roll/RollUserBets";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Roll",
  metaInfo: seoMeta({
    title: "Slide — Provably-Fair Crypto Game",
    description: "Play Slide (Roll) on Luxbyt — a provably-fair social multiplier game with real-skin payouts.",
    path: "/slide",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Slide", path: "/slide" },
    ],
  }),
  components: {
    RollBets,
    RollGame,
    RollHistory,
    RollControls,
    RollUserBets,
  },
  methods: {
    ...mapActions(["socketConnectRoll", "socketDisconnectRoll"]),
  },
  created() {
    this.socketConnectRoll();
  },
  beforeRouteLeave(to, from, next) {
    this.socketDisconnectRoll();
    next();
  },
};
</script>

<style scoped>
.roll {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 45px 0;
  overflow: hidden;
  color: var(--text-main);
}

.roll .roll-container {
  width: 100%;
  max-width: 1400px;
  position: relative;
  padding: 0 16px;
}

.roll .roll-container .roll-background {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(60% 40% at 50% 0%, rgba(255, 188, 0, 0.08), transparent 70%),
    radial-gradient(40% 30% at 100% 100%, rgba(255, 71, 87, 0.06), transparent 70%);
  pointer-events: none;
  z-index: -1;
}

.roll .roll-bet-inner {
  display: flex;
  flex-direction: row;
  width: 100%;
  gap: 16px;
  margin: 32px auto 0;
}

.roll-bet-left {
  flex: 1 1 60%;
  min-width: 0;
  margin-top: 15px;
}

@container main (max-width: 950px) {
  .roll {
    min-height: calc(100vh - 112px);
    padding: 20px 0 28px;
  }
}

@container main (max-width: 850px) {
  .roll .roll-container {
    padding: 0 12px;
  }

  .roll .roll-bet-inner {
    flex-direction: column;
    gap: 12px;
    margin-top: 18px;
  }

  .roll-bet-left {
    width: 100%;
    flex-basis: auto;
  }
}

@container main (max-width: 768px) {
  .roll {
    padding: 12px 0 24px;
  }
}
</style>
