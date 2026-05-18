<template>
  <div class="battles">
    <transition name="slide-fade" mode="out-in">
      <router-view v-bind:key="$route.fullPath" />
    </transition>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import { seoMeta } from "@/utils/seo";
export default {
  name: "MinesBattles",
  metaInfo: seoMeta({
    title: "Mines Battles",
    path: "/mbattles",
    noindex: true,
  }),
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
  /* width: 1300px; */
  width: 100%;
  min-height: calc(100vh - 112px);
  padding: 70px 10px;
  background-image: url("~@/assets/img/battles/battles-background.webp");
  background-size: 100%;
}

.battles .slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.battles .slide-fade-enter {
  opacity: 0;
}

@container main (max-width: 1024px) {
  .battles {
    width: 100%;
    padding: 30px 10px;
  }
}
</style>
