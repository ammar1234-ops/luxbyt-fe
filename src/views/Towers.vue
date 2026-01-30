<template>
  <div class="towers">
    <div class="towers-container">
      <TowersControls />
      <TowersGame />
    </div>
    <!-- <Bets /> -->
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import Bets from "@/components/bets/Bets";
import TowersControls from "@/components/gameTowers/TowersControls";
import TowersGame from "@/components/gameTowers/TowersGame";

export default {
  name: "Towers",
  metaInfo: {
    title: "Towers - luxbyt.com",
  },
  components: {
    Bets,
    TowersControls,
    TowersGame,
  },
  methods: {
    ...mapActions(["socketConnectTowers", "socketDisconnectTowers"]),
  },
  computed: {
    ...mapGetters(["towersRisk"]),
  },
  created() {
    this.socketConnectTowers();
  },
  beforeRouteLeave(to, from, next) {
    this.socketDisconnectTowers();
    next();
  },
};
</script>

<style scoped>
.towers {
  width: 100%;
  padding: 40px 10px;
}

.towers .towers-container {
  width: 100%;
  display: flex;
  /* background-image: url("~@/assets/img/towers/towers-background.webp");
  background-size: cover; */
  flex-direction: row-reverse;
  justify-content: center;
  align-items: center;
  gap: 35px;
  height: 612.5px;
  border-radius: 20px;
}

@container main (max-width: 1024px) {
  .towers {
    height: 930px;
  }

  .towers .towers-container {
    flex-direction: column-reverse;
    justify-content: flex-end;
  }

  .towers .container-actions {
    width: 100%;
    height: auto;
    margin-top: 15px;
  }
}

@container main (max-width: 768px) {
  .towers {
    padding-top: 0;
  }
}

@container main (max-width: 530px) {
  .towers {
    height: 780px;
  }

  .towers .towers-container {
    padding-top: 20px;
    gap: 15px;
  }
}

@container main (max-width: 425px) {
  .towers {
    height: 780px;
  }

  .towers .towers-container {
    padding-top: 0px;
    gap: 0px;
  }
}
</style>
