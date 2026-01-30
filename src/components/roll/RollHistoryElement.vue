<template>
  <button
    v-on:click="rollInfoButton"
    class="roll-history-element"
    v-bind:class="{
      'element-high': rollGetOutcome >= 20,
      'element-mid': rollGetOutcome < 20 && rollGetOutcome >= 5,
      'element-low': rollGetOutcome < 5 && rollGetOutcome >= 2,
    }"
  >
    <div class="element-inner">
      <span>{{ rollGetOutcome }}</span>
    </div>
  </button>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "RollHistoryElement",
  props: ["game"],
  methods: {
    ...mapActions(["modalsSetData", "modalsSetShow"]),
    rollInfoButton() {
      this.modalsSetData({ game: this.game });
      this.modalsSetShow("FairGame");
    },
  },
  computed: {
    rollGetOutcome() {
      return parseFloat(this.game.outcome / 100).toFixed(2);
    },
  },
};
</script>

<style scoped>
button.roll-history-element {
  width: 70px;
  height: 35px;
  position: relative;
  flex-shrink: 0;
  margin-right: 4px;
  transition: all 0.2s;
}

.roll-history-element:hover {
  transition-duration: 0.2s;
  opacity: 0.7;
  /* transform: translateY(-2px); */
}

.roll-history-element:active {
  transition-duration: 0.2s;
  /* background: #083e57; */
  /* transform: translateY(2px); */
}

button.roll-history-element:last-of-type {
  margin-right: 0;
}

button.roll-history-element .element-inner {
  width: calc(100% - 2px);
  height: calc(100% - 2px);
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 1px;
  left: 1px;
  border-radius: 3px;

  opacity: 0.5;
  background: linear-gradient(
      298deg,
      #FFFFFF00 28.88%,
      #FFFFFF1A 100%
    ),
    #143b83;
  z-index: 1;
}

button.roll-history-element.element-high .element-inner {
  background: linear-gradient(
      298deg,
      #FD3B3100 28.88%,
      #FD3B3133 100%
    ),
    #fbe763;
  opacity: 1;
  box-shadow: 0 0 10px 1px #0AE04AEE;
}

button.roll-history-element.element-mid .element-inner {
  background: linear-gradient(
      298deg,
      #FFC70000 28.88%,
      #FFC70033 100%
    ),
    #a12c0e;
  opacity: 1;
}

button.roll-history-element.element-low .element-inner {
  background: linear-gradient(
      298deg,
      #9731FD00 28.88%,
      #9731FD33 100%
    ),
    #6ec21b;
  opacity: 1;
}

button.roll-history-element .element-inner span {
  font-size: 14px;
  font-weight: 400;
  color: #17ebbd;
}

button.roll-history-element.element-high .element-inner span {
  color: #d82a21;
}

button.roll-history-element.element-mid .element-inner span {
  color: #ebcc5b;
}

button.roll-history-element.element-low .element-inner span {
  color: #0b360d;
}
</style>
