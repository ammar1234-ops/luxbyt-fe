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
  height: 28px;
  padding: 0 12px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
  transition: transform 0.15s ease, background 0.15s ease;
}

button.crash-history-element:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.06);
}

button.crash-history-element .element-inner {
  display: flex;
  align-items: center;
  justify-content: center;
}

button.crash-history-element .element-inner span {
  font-size: 13px;
  font-weight: 600;
  color: var(--loss);
  letter-spacing: -0.2px;
}

button.crash-history-element.element-mid .element-inner span {
  color: var(--win);
}

button.crash-history-element.element-high {
  background: rgba(255, 188, 0, 0.08);
  border-color: rgba(255, 188, 0, 0.25);
}

button.crash-history-element.element-high .element-inner span {
  color: var(--primary);
}

@media only screen and (max-width: 640px) {
  button.crash-history-element {
    height: 24px;
    padding: 0 10px;
  }

  button.crash-history-element .element-inner span {
    font-size: 11px;
  }
}
</style>
