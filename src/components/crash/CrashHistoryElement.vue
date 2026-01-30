<template>
  <button v-on:click="crashInfoButton" class="crash-history-element" v-bind:class="{
    'element-high': crashGetOutcome >= 10,
    'element-mid': crashGetOutcome < 10 && crashGetOutcome >= 2,
  }">
    <div class="element-inner">
      <span>{{ crashGetOutcome }}x</span>
    </div>
  </button>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "CrashHistoryElement",
  props: ["game"],
  methods: {
    ...mapActions(["modalsSetData", "modalsSetShow"]),
    crashInfoButton() {
      this.modalsSetData({ game: this.game });
      this.modalsSetShow("FairGame");
    },
  },
  computed: {
    crashGetOutcome() {
      return parseFloat(this.game.outcome / 100).toFixed(2);
    },
  },
};
</script>

<style scoped>
button.crash-history-element {
  width: 70px;
  height: 42px;
  position: relative;
  flex-shrink: 0;
  margin-right: 2px;
}

button.crash-history-element:last-of-type {
  margin-right: 0;
}

button.crash-history-element .element-inner {
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 1px;
  left: 1px;
  border-radius: 5px;
  /* border-top: 1px solid var(--linear-2-paints, #b6b6b6);
  border-right: 0.5px solid var(--linear-2-paints, #b6b6b6);
  border-bottom: 0.5px solid var(--linear-2-paints, #b6b6b6);
  border-left: 1px solid var(--linear-2-paints, #b6b6b6); */
  opacity: 0.5;
  background: linear-gradient(to top,
      #9731FD00 28.88%,
      #000000A9 100%),
    #91a59833;
  z-index: 1;
}

button.crash-history-element.element-high .element-inner {
  border-radius: 5px;
  /* border-top: 1px solid var(--linear-2-paints, #fd3b31);
  border-right: 0.5px solid var(--linear-2-paints, #fd3b31);
  border-bottom: 0.5px solid var(--linear-2-paints, #fd3b31);
  border-left: 1px solid var(--linear-2-paints, #fd3b31); */
  background: linear-gradient(to top,
      #FD3B3100 28.88%,
      #FD3B3133 100%),
    #383e31;
  opacity: 1;
}

button.crash-history-element.element-mid .element-inner {
  border-radius: 5px;
  /* border-top: 1px solid var(--linear-2-paints, #31fd42);
  border-right: 0.5px solid var(--linear-2-paints, #31fd42);
  border-bottom: 0.5px solid var(--linear-2-paints, #31fd42);
  border-left: 1px solid var(--linear-2-paints, #31fd42); */
  background: linear-gradient(to top,
      #9731FD00 28.88%,
      #000000A9 100%),
    #13ac4633;
  opacity: 1;
}

button.crash-history-element .element-inner span {
  font-size: 16px;

  color: #869da5;
}

button.crash-history-element.element-high .element-inner span {
  color: #e6bc4e;
}

button.crash-history-element.element-mid .element-inner span {
  color: #33c16c;
}

@media only screen and (max-width: 640px) {
  button.crash-history-element {
    width: 60px;
    height: 29px;
    margin-right: 3px;
  }

  button.crash-history-element .element-inner span {
    font-size: 12px;
  }
}
</style>
