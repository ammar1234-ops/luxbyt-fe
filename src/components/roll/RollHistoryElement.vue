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
  width: 64px;
  height: 34px;
  position: relative;
  flex-shrink: 0;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: transform 0.2s ease;
}

button.roll-history-element:hover {
  transform: translateY(-1px);
}

button.roll-history-element .element-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  transition: all 0.2s ease;
}

button.roll-history-element.element-low .element-inner {
  background: rgba(46, 213, 115, 0.12);
  border-color: rgba(46, 213, 115, 0.35);
  box-shadow: 0 0 12px rgba(46, 213, 115, 0.2);
}

button.roll-history-element.element-mid .element-inner {
  background: rgba(255, 188, 0, 0.12);
  border-color: rgba(255, 188, 0, 0.4);
  box-shadow: 0 0 12px rgba(255, 188, 0, 0.25);
}

button.roll-history-element.element-high .element-inner {
  background: rgba(255, 71, 87, 0.14);
  border-color: rgba(255, 71, 87, 0.45);
  box-shadow: 0 0 14px rgba(255, 71, 87, 0.3);
}

button.roll-history-element .element-inner span {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-dim);
}

button.roll-history-element.element-low .element-inner span { color: var(--win); }
button.roll-history-element.element-mid .element-inner span { color: var(--primary); }
button.roll-history-element.element-high .element-inner span { color: var(--accent); }

@media only screen and (max-width: 480px) {
  button.roll-history-element {
    width: 56px;
    height: 30px;
  }

  button.roll-history-element .element-inner span {
    font-size: 12px;
  }
}
</style>
