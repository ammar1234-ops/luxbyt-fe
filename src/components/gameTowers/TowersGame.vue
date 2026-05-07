<template>
  <div class="towers-game">
    <div class="game-inner">
      <div class="inner-steps">
        <TowersRow v-for="row in 8" v-bind:key="row" v-bind:row="row - 1" />
      </div>
    </div>
  </div>
</template>

<script>
import TowersRow from "@/components/gameTowers/TowersRow";

export default {
  name: "TowersGame",
  metaInfo: {
    title: "Towers - luxbyt.com",
  },
  components: {
    TowersRow,
  },
};
</script>

<style scoped>
.towers-game {
  position: relative;
  /* margin-left: 255px; */
  /* padding-left: 16px; */
  /* margin-right: 40px; */
}

.towers-game .game-inner {
  width: 480px;
  height: 478px;
  display: flex;
  justify-content: center;
  align-items: center;

  border-radius: 20.8336px;
  background: #0d0d0d;
  backdrop-filter: blur(4.87421226501465px);
}

.towers-game .inner-steps {
  width: 452px;
  height: 428px;
  display: flex;
  flex-direction: column-reverse;
  justify-content: space-between;
}

@container main (max-width: 1024px) {
  .towers-game {
    width: 100%;
    padding-left: 0;
  }

  .towers-game .game-inner {
    /* margin-right: 48px;
    justify-self: right; */
    margin: 0 auto;
    /* height: 450px; */
  }

  .towers-game .inner-steps {
    /* height: 400px; */
  }
}

@container main (max-width: 768px) {
  .towers-game {
    margin-left: 0px;
    justify-content: center;
  }

  .towers-game .game-inner {
    /* height: 330px; */
  }

  .towers-game .game-inner {
    /* width: 100%; */
  }

  /* .towers-game .inner-steps {
    width: 330px;
    height: 300px;
  } */
}

@container main (max-width: 590px) {
  .towers-game .game-inner {
    margin: 0 auto;
    /* margin-right: 20px;
    margin-left: 20px;
    justify-self: center; */
  }
}

/* height: 450px; */

@container main (max-width: 530px) {
  .towers-game .game-inner {
    padding-top: 10px;
    padding-bottom: 10px;
    height: 100%;
    padding: 12px;
    width: 95%;
    /* background: none; */
  }

  .towers-game .inner-steps {
    height: 380px;
  }
}

@container main (max-width: 425px) {
  .towers-game .game-inner {
    padding-top: 0px;
    padding-bottom: 0px;
    height: 100%;
    padding: 12px;
    width: 100%;
    /* background: none; */
  }

  .towers-game .inner-steps {
    height: 380px;
  }
}
</style>
