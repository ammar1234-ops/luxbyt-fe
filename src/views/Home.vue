<template>
  <div class="home">
    <h1 class="sr-only">Luxbyt - Skin Marketplace and Crypto Gaming Hub</h1>
    <Banner />
    <FeaturedSkins />
    <Games />
    <PaymentMethods />
  </div>
</template>

<script>
import Banner from "@/views/home/Banner";
import FeaturedSkins from "@/views/home/FeaturedSkins";
import Games from "@/views/home/Games";
import PaymentMethods from "@/views/home/PaymentMethods";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Home",
  metaInfo: seoMeta({
    path: "/",
  }),
  components: {
    Banner,
    FeaturedSkins,
    Games,
    PaymentMethods,
  },
};
</script>

<style scoped>
.home {
  width: 100%;
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
}
</style>
