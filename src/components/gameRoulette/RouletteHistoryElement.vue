<template>
  <button
    v-on:click="rouletteGameButton()"
    class="roulette-history-element"
    v-bind:class="'roulette-history-element--' + rouletteGetOutcomeColor(game)"
  ></button>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "RouletteHistoryElement",
  props: ["game"],
  methods: {
    ...mapActions(["modalsSetShow", "modalsSetData"]),
    rouletteGetOutcomeColor(game) {
      let color = "green";

      if (game.outcome === 4 || game.outcome === 11) {
        color = "bait";
      } else if (game.outcome <= 7 && game.outcome >= 1) {
        color = "red";
      } else if (game.outcome >= 8) {
        color = "black";
      }

      return color;
    },
    rouletteGameButton() {
      this.modalsSetData({ method: "roulette", game: this.game });
      this.modalsSetShow("FairGame");
    },
  },
};
</script>

<style scoped>
button.roulette-history-element {
  width: 38px;
  height: 38px;
  margin-right: 6px;
  border-radius: 50%;
  border: none;
  padding: 0;
  background: transparent;
}

button.roulette-history-element:last-child {
  margin-right: 0;
}

button.roulette-history-element--green {
  background-color: #649A08;
}

button.roulette-history-element--bait {
  background-color: #6A6A6E;
}

button.roulette-history-element--red {
  background-color: #A62224;
}

button.roulette-history-element--black {
  background-color: #02131F;
}
</style>
