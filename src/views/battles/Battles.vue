<template>
  <div class="battles">
    <transition name="slide-fade" mode="out-in">
      <router-view v-bind:key="$route.fullPath" />
    </transition>
  </div>
</template>

<script>
import { mapActions } from "vuex";
export default {
  name: "Battles",
  metaInfo: {
    title: "Battles - luxbyt.com",
  },
  methods: {
    ...mapActions(["socketConnectBattles", "socketDisconnectBattles"]),
  },
  computed: {
    battlesGetRouteName() {
      return this.$route.name;
    },
  },
  created() {
    this.socketConnectBattles();
  },
  beforeRouteLeave(to, from, next) {
    this.socketDisconnectBattles();
    next();
  },
};
</script>

<style scoped>
.battles {
  width: 100%;
  min-height: 100vh;
  padding: 24px 16px 40px;
  display: flex;
  justify-content: center;
}

.battles .slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.battles .slide-fade-enter {
  opacity: 0;
}

/* 
@container main (max-width: 1024px) {
  .battles {
    width: 100%;
  }
} */
</style>
