<template>
  <div class="roll">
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

export default {
  name: "Roll",
  metaInfo: {
    title: "Slide - luxbyt.com",
  },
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
  /* min-height: calc(100vh - 312px); */
  display: flex;
  justify-content: center;
  padding: 45px 0;
  overflow: hidden;
}

.roll .roll-container {
  width: 100%;
  position: relative;
}

.roll .roll-container .roll-background {
  position: absolute;
  width: 100%;
  max-width: 1310px;
  height: 713px;
  /* background: radial-gradient(50% 50% at 50% 50%,
      #132B2A80 38%,
      #122b2a 78.5%),
    linear-gradient(205.81deg, #132C2A00 46.36%, #1f0b0c 69.21%),
    linear-gradient(274.45deg, #11272800 66.31%, #0b1f1b 91.66%),
    url("~@/assets/img/roll/roll-background.webp");
  background-blend-mode: inherit;
  background-origin: border-box;
  background-size: cover;
  background-repeat: none;
  background-position: center;
  border-radius: 0px;
  box-shadow: 0 0 70px 70px #122b2a; */

  z-index: -1;
}

.roll .roll-bet-inner {
  display: flex;
  flex-direction: row;
  width: 90%;
  gap: 10px;
  margin-left: auto;
  margin-right: auto;
  margin-top: 140px;
}

.roll-bet-left {
  width: 60%;
  margin-top: 15px;
}


@container main (max-width: 1265px) {
  .roll .roll-container .roll-background {
    /* width: calc(100% - 20px); */
    height: 723px;
  }
}

@container main (max-width: 950px) {
  .roll {
    width: 100%;
    min-height: calc(100vh - 112px);
    display: flex;
    justify-content: center;
    padding: 15px 0 25px;
  }
}

@container main (max-width: 850px) {
  .roll .roll-container {
    width: 100%;
    margin-left: 0;
    padding: 0 10px;
  }

  .roll .roll-bet-inner {
    width: 100%;
    flex-direction: column;
    gap: 0px;
  }

  .roll-bet-left {
    width: 100%;
  }

  .roll .roll-container .roll-background {
    width: calc(100% - 20px);
  }
}

@container main (max-width: 768px) {
  .roll {
    width: 100%;
    min-height: calc(100vh - 112px);
    display: flex;
    justify-content: center;
    padding: 10px 0 25px;
  }
}
</style>
