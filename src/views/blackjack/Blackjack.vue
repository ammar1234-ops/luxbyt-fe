<template>
  <div class="blackjack">
    <h1 class="sr-only">Blackjack on Luxbyt — Provably-Fair Crypto Blackjack Tables</h1>
    <transition name="slide-fade" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Blackjack",
  metaInfo: seoMeta({
    title: "Blackjack — Provably-Fair Crypto Game",
    description: "Play Blackjack on Luxbyt — classic 21 with provably-fair shuffles, multi-seat tables, and real-skin payouts.",
    path: "/blackjack",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Blackjack", path: "/blackjack" },
    ],
  }),
  methods: {
    ...mapActions(["socketConnectBlackjack", "socketDisconnectBlackjack"]),
  },
  created() {
    this.socketConnectBlackjack();
  },
  beforeRouteLeave(to, from, next) {
    this.socketDisconnectBlackjack();
    next();
  },
};
</script>

<style scoped>
.blackjack {
  width: 100%;
}

.blackjack .slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.blackjack .slide-fade-enter {
  opacity: 0;
}
</style>
