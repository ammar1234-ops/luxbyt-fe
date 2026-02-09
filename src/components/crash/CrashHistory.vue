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
  height: 42px;
  position: relative;
  margin-top: 5px;
  overflow: hidden;
}

.crash-history .history-list {
  display: flex;
}

.crash-history .list-enter-active {
  transition: all 0.5s;
}

.crash-history .list-enter {
  opacity: 0;
  transform: translateX(-15px);
}

@media only screen and (max-width: 1140px) {
  .crash-history {
    margin-top: 10px;
  }
}

@media only screen and (max-width: 640px) {
  .crash-history {
    height: 30px;
    margin-top: 10px;
  }
  .crash-history::after {
    width: 100px;
  }
}
</style>
