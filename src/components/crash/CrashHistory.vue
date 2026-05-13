<template>
  <div class="crash-history">
    <transition-group class="history-list" name="list" tag="div">
      <CrashHistoryElement
        v-for="game of crashHistory"
        v-bind:key="game._id"
        v-bind:game="game"
      />
    </transition-group>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import CrashHistoryElement from "@/components/crash/CrashHistoryElement";

export default {
  name: "CrashHistory",
  components: {
    CrashHistoryElement,
  },
  computed: {
    ...mapGetters(["crashHistory"]),
  },
};
</script>

<style scoped>
.crash-history {
  width: 100%;
  height: 44px;
  position: relative;
  padding: 0 14px;
  display: flex;
  align-items: center;
  border-radius: 12px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
  overflow: hidden;
}

.crash-history::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  width: 60px;
  height: 100%;
  pointer-events: none;
  background: linear-gradient(to right, rgba(13, 13, 13, 0), var(--bg-card));
}

.crash-history .history-list {
  display: flex;
  align-items: center;
  gap: 6px;
  width: 100%;
  overflow: hidden;
}

.crash-history .list-enter-active {
  transition: all 0.4s;
}

.crash-history .list-enter {
  opacity: 0;
  transform: translateX(-10px);
}

@media only screen and (max-width: 640px) {
  .crash-history {
    height: 38px;
    padding: 0 10px;
  }
}
</style>
