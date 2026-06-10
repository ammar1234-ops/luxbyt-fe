<template>
  <div class="banner-carousel">
    <div class="carousel-track" :style="trackStyle">
      <div v-for="(banner, idx) in displayBanners" :key="idx" class="banner-slide">
        <img :src="banner.bg" :alt="banner.tag" class="banner-bg banner-bg-desktop" />
        <img :src="banner.bgMobile" :alt="banner.tag" class="banner-bg banner-bg-mobile" />
        <div class="banner-overlay"></div>
        <div class="banner-content">
          <span class="banner-tag">{{ banner.tag }}</span>
          <h2 class="banner-title">{{ banner.title }}</h2>
          <p class="banner-subtitle">{{ banner.subtitle }}</p>
          <button class="banner-cta" v-on:click="bannerCtaClick(banner)">
            {{ banner.cta }} <i :class="banner.icon"></i>
          </button>
        </div>
      </div>
    </div>

    <div class="carousel-indicators">
      <button
        v-for="(_, idx) in banners"
        :key="idx"
        class="indicator"
        :class="{ active: idx === activeIndicator }"
        v-on:click="goToSlide(idx)"
        type="button"
        aria-label="Go to slide"
      ></button>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";

const banner = (name) => require(`@/assets/img/banner/${name}`);

export default {
  name: "HomeBanner",
  data() {
    return {
      currentSlide: 0,
      transitionEnabled: true,
      autoScrollInterval: null,
      banners: [
        {
          bg: banner("marketplace.png"),
          bgMobile: banner("marketplace-mobile.png"),
          tag: "MARKETPLACE",
          title: "Buy, Sell, and Trade CS2 Skins — Turn Your Inventory Into More",
          subtitle: "Trade instantly. Play on your terms. Withdraw anytime.",
          cta: "Explore Marketplace",
          icon: "fas fa-arrow-right",
          action: { type: "route", to: "/marketplace" },
        },
        {
          bg: banner("leaderboard.png"),
          bgMobile: banner("leaderboard-mobile.png"),
          tag: "COMPETITION",
          title: "Monthly Leaderboard Race",
          subtitle: "Compete with other players and win a share of $50,000.",
          cta: "View Leaderboard",
          icon: "fas fa-trophy",
          action: { type: "route", to: "/leaderboard" },
        },
        {
          bg: banner("discord.png"),
          bgMobile: banner("discord-mobile.png"),
          tag: "COMMUNITY",
          title: "Join Our Discord Community",
          subtitle: "Get exclusive giveaways, updates, and chat with thousands of players.",
          cta: "Join Discord",
          icon: "fab fa-discord",
          action: { type: "external", href: "https://discord.gg/" },
        },
        {
          bg: banner("house-edge.png"),
          bgMobile: banner("lowesthouseedge-mobile.png"),
          tag: "FAIR PLAY",
          title: "Lowest House Edge in the Market",
          subtitle: "We believe in fairness. Play with the best odds available today.",
          cta: "Why Luxbyt?",
          icon: "fas fa-shield-alt",
          action: { type: "route", to: "/faq" },
        },
      ],
    };
  },
  computed: {
    // Append a clone of the first banner so the last → first transition can
    // animate forward instead of snapping back across all slides.
    displayBanners() {
      return [...this.banners, this.banners[0]];
    },
    activeIndicator() {
      return this.currentSlide % this.banners.length;
    },
    trackStyle() {
      return {
        transform: `translateX(-${this.currentSlide * 100}%)`,
        transition: this.transitionEnabled
          ? "transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1)"
          : "none",
      };
    },
  },
  methods: {
    ...mapActions(["modalsSetShow", "modalsSetData"]),
    nextSlide() {
      this.currentSlide += 1;
      // After animating onto the cloned slide, snap back to the real first
      // slide with no transition so the loop appears seamless.
      if (this.currentSlide === this.banners.length) {
        setTimeout(() => {
          this.transitionEnabled = false;
          this.currentSlide = 0;
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              this.transitionEnabled = true;
            });
          });
        }, 600);
      }
    },
    goToSlide(idx) {
      this.currentSlide = idx;
    },
    bannerCtaClick(banner) {
      const action = banner.action;
      if (!action) return;
      if (action.type === "route") {
        this.$router.push(action.to);
      } else if (action.type === "external") {
        window.open(action.href, "_blank", "noopener");
      } else if (action.type === "register") {
        this.modalsSetData({ initialTab: "register" });
        this.modalsSetShow("Login");
      }
    },
  },
  mounted() {
    this.autoScrollInterval = setInterval(this.nextSlide, 8000);
  },
  beforeDestroy() {
    if (this.autoScrollInterval) clearInterval(this.autoScrollInterval);
  },
};
</script>

<style scoped>
.banner-carousel {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  aspect-ratio: 1400 / 550;
  max-height: 550px;
  max-width: 1400px;
  margin: 0 auto;
  background: var(--bg-card);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
}

.carousel-track {
  display: flex;
  height: 100%;
  width: 100%;
}

.banner-slide {
  flex: 0 0 100%;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  padding: 0 80px;
}

.banner-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 1;
}

.banner-bg-mobile { display: none; }

.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(255, 188, 0, 0.18) 0%, rgba(6, 6, 6, 0.45) 40%, rgba(6, 6, 6, 0.85) 100%);
  z-index: 2;
}

.banner-content {
  position: relative;
  z-index: 3;
  max-width: 600px;
}

.banner-tag {
  color: var(--primary);
  font-weight: 800;
  letter-spacing: 2px;
  font-size: 12px;
  margin-bottom: 20px;
  display: block;
}

.banner-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 44px;
  font-weight: 800;
  line-height: 1.1;
  margin: 0 0 20px 0;
  background: linear-gradient(to bottom, #fff, #ccc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.banner-subtitle {
  color: var(--text-dim);
  font-size: 17px;
  margin: 0 0 28px 0;
}

.banner-cta {
  background: #fff;
  color: #000;
  border: none;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.banner-cta:hover {
  transform: scale(1.05);
  background: var(--primary);
  color: #fff;
}

.carousel-indicators {
  position: absolute;
  bottom: 26px;
  left: 80px;
  display: flex;
  gap: 10px;
  z-index: 10;
}

.indicator {
  width: 28px;
  height: 4px;
  padding: 0;
  border: none;
  background: rgba(255, 255, 255, 0.35);
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.indicator:hover { background: rgba(255, 188, 0, 0.6); }

.indicator.active {
  background: var(--primary);
  width: 48px;
}

@media (max-width: 1024px) {
  .banner-slide { padding: 0 50px; }
  .banner-title { font-size: 34px; }
  .banner-subtitle { font-size: 15px; }
  .carousel-indicators { left: 50px; }
}

@media (max-width: 768px) {
  .banner-bg-desktop { display: none; }
  .banner-bg-mobile  { display: block; }
  .banner-carousel {
    aspect-ratio: 1 / 1;
    max-height: none;
    border-radius: 18px;
    margin: 0 12px;
  }
  .banner-slide { padding: 0 30px; }
  .banner-title { font-size: 24px; }
  .banner-subtitle { font-size: 13px; margin-bottom: 18px; }
  .banner-cta { padding: 11px 20px; font-size: 13px; }
  .carousel-indicators { left: 30px; bottom: 16px; }
  .indicator { width: 20px; }
  .indicator.active { width: 32px; }
}
</style>
