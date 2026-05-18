<template>
  <div class="battles">
    <h1 class="sr-only">Case Battles on Luxbyt — Open CS2 Cases Head-to-Head</h1>
    <transition name="slide-fade" mode="out-in">
      <router-view v-bind:key="$route.fullPath" />
    </transition>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import { seoMeta } from "@/utils/seo";
export default {
  name: "Battles",
  metaInfo: seoMeta({
    title: "Case Battles — 1v1, 2v2, Group",
    description: "Play CS2 Case Battles on Luxbyt. Open cases head-to-head with friends or strangers — provably fair, real-skin payouts.",
    path: "/battles",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Battles", path: "/battles" },
    ],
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
