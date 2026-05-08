<template>
  <div class="home">
    <!-- Banner carousel -->
    <div class="banner-carousel">
      <div class="carousel-track" :style="trackStyle">
        <div v-for="(banner, idx) in displayBanners" :key="idx" class="banner-slide">
          <img :src="banner.bg" :alt="banner.tag" class="banner-bg banner-bg-desktop" />
          <img :src="banner.bgMobile" :alt="banner.tag" class="banner-bg banner-bg-mobile" />
          <div class="banner-overlay"></div>
          <div class="banner-content">
            <span class="banner-tag">{{ banner.tag }}</span>
            <h1 class="banner-title">{{ banner.title }}</h1>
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

    <!-- Featured Skins -->
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">FEATURED SKINS</h2>
        <router-link to="/marketplace" class="view-all">View All <i class="fas fa-chevron-right"></i></router-link>
      </div>
      <div class="skins-carousel-wrapper">
        <button class="skins-control prev" v-show="skinsScrolled" v-on:click="scrollSkins(-1)">
          <i class="fas fa-chevron-left"></i>
        </button>
        <div class="skins-grid" ref="skinsGrid" v-on:scroll="onSkinsScroll">
          <div v-for="skin in featuredSkins" :key="skin.id" class="skin-card">
            <span class="skin-condition">{{ skin.condition }}</span>
            <div class="skin-img-wrapper"><img :src="skin.img" :alt="skin.name" /></div>
            <div class="skin-info">
              <span class="skin-name" v-html="skin.name"></span>
              <div class="skin-price-row">
                <div class="skin-price">
                  <img :src="gemIcon" alt="Gem" class="gem-icon-xs" />
                  <span>{{ skin.price }}</span>
                </div>
                <div class="skin-discount">{{ skin.discount }}</div>
              </div>
            </div>
          </div>
        </div>
        <button class="skins-control next" v-on:click="scrollSkins(1)">
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </section>

    <!-- Games -->
    <section class="games-section section">
      <div class="section-header">
        <h2 class="section-title"><i class="fas fa-gamepad"></i> GAMES</h2>
        <a href="#" class="view-all">VIEW ALL <i class="fas fa-arrow-right"></i></a>
      </div>
      <div class="games-carousel-wrapper">
        <button class="games-control prev" v-show="gamesScrolled" v-on:click="scrollGames(-1)">
          <i class="fas fa-chevron-left"></i>
        </button>
        <div class="games-grid" ref="gamesGrid" v-on:scroll="onGamesScroll">
          <router-link
            v-for="game in games"
            :key="game.name"
            :to="game.to"
            class="game-card"
          >
            <img :src="game.img" :alt="game.name" />
          </router-link>
        </div>
        <button class="games-control next" v-on:click="scrollGames(1)">
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>
    </section>

    <!-- Payment methods strip -->
    <section class="payment-strip">
      <div class="payment-icons">
        <img v-for="(p, i) in paymentIconsLoop" :key="`p-${i}`" :src="p.src" :alt="p.alt" />
      </div>
      <!-- Mobile-only second row, scrolling right→left -->
      <div class="payment-icons payment-icons-reverse">
        <img v-for="(p, i) in paymentIconsLoop" :key="`pr-${i}`" :src="p.src" :alt="p.alt" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

const banner   = (name) => require(`@/assets/img/banner/${name}`);
const skin     = (name) => require(`@/assets/img/skins/${name}`);
const cashier  = (name) => require(`@/assets/img/cashier/${name}`);
const platform = (name) => require(`@/assets/img/platforms/${name}`);

export default {
  name: "Home",
  metaInfo: {
    title: "Luxbyt | The official casino",
  },
  data() {
    return {
      currentSlide: 0,
      transitionEnabled: true,
      autoScrollInterval: null,
      skinsScrolled: false,
      gamesScrolled: false,
      gemIcon: require("@/assets/img/gem.png"),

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

      featuredSkins: [
        { id: 1,  condition: "FACTORY NEW",   name: "AWP<br>Dragon Lore",                img: skin("awp-dragon-lore.png"),       price: "52,450.00", discount: "-15%" },
        { id: 2,  condition: "MINIMAL WEAR",  name: "AWP<br>Gungnir",                    img: skin("awp-gungnir.png"),           price: "42,120.00", discount: "-12%" },
        { id: 3,  condition: "FACTORY NEW",   name: "★ Sport Gloves<br>Pandora's Box",   img: skin("sport-pandoras-box.png"),    price: "12,800.00", discount: "-10%" },
        { id: 4,  condition: "FACTORY NEW",   name: "★ Butterfly Knife<br>Tiger Tooth",  img: skin("butterfly-tiger-tooth.png"), price: "8,400.00",  discount: "-8%"  },
        { id: 5,  condition: "FACTORY NEW",   name: "★ M9 Bayonet<br>Tiger Tooth",       img: skin("m9-tiger-tooth.png"),        price: "4,200.00",  discount: "-5%"  },
        { id: 6,  condition: "FIELD-TESTED",  name: "AK-47<br>Gold Arabesque",           img: skin("ak-gold-arabesque.png"),     price: "3,100.00",  discount: "-4%"  },
        { id: 7,  condition: "WELL-WORN",     name: "AK-47<br>Wild Lotus",               img: skin("ak-wild-lotus.png"),         price: "2,400.00",  discount: "-3%"  },
        { id: 8,  condition: "BATTLE-SCARRED",name: "AK-47<br>Fuel Injector",            img: skin("ak-fuel-injector.png"),      price: "450.00",    discount: "-2%"  },
        { id: 9,  condition: "FIELD-TESTED",  name: "★ Sport Gloves<br>Superconductor",  img: skin("sport-superconductor.png"),  price: "1,550.00",  discount: "-1%"  },
        { id: 10, condition: "FIELD-TESTED",  name: "AK-47<br>Frontside Misty",          img: skin("ak-frontside-misty.png"),    price: "45.00",     discount: "-0.5%"},
      ],

      games: [
        { name: "Case Battles", img: require("@/assets/img/games/casebattles.webp"), to: "/battles" },
        { name: "Cases",        img: require("@/assets/img/games/cases.webp"),       to: "/cases" },
        { name: "Roulette",     img: require("@/assets/img/games/roulette.webp"),    to: "/roulette" },
        { name: "Crash",        img: require("@/assets/img/games/crash.webp"),       to: "/crash" },
        { name: "Mines",        img: require("@/assets/img/games/mines.webp"),       to: "/mines" },
        { name: "Blackjack",    img: require("@/assets/img/games/blackjack.webp"),   to: "/blackjack" },
        { name: "Slide",        img: require("@/assets/img/games/slide.webp"),       to: "/slide" },
        { name: "Plinko",       img: require("@/assets/img/games/plinko.webp"),      to: "/plinko" },
        { name: "Towers",       img: require("@/assets/img/games/towers.webp"),      to: "/towers" },
      ],

      paymentIcons: [
        { src: platform("cs2.png"),      alt: "CS2" },
        { src: platform("rust.png"),     alt: "Rust" },
        { src: platform("tf2.png"),      alt: "TF2" },
        { src: platform("dota2.png"),    alt: "Dota 2" },
        { src: cashier("bitcoin.png"),   alt: "Bitcoin" },
        { src: cashier("ethereum.webp"), alt: "Ethereum" },
        { src: cashier("litecoin.png"),  alt: "Litecoin" },
        { src: cashier("solana.png"),    alt: "Solana" },
        { src: cashier("dogecoin.png"),  alt: "Dogecoin" },
        { src: cashier("usdt.png"),      alt: "USDT" },
        { src: cashier("tron.png"),      alt: "Tron" },
      ],
    };
  },
  computed: {
    ...mapGetters(["authUser"]),
    paymentIconsLoop() {
      return [...this.paymentIcons, ...this.paymentIcons];
    },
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
    scrollSkins(dir) {
      const el = this.$refs.skinsGrid;
      if (el) el.scrollBy({ left: 300 * dir, behavior: "smooth" });
    },
    onSkinsScroll() {
      const el = this.$refs.skinsGrid;
      this.skinsScrolled = el ? el.scrollLeft > 0 : false;
    },
    scrollGames(dir) {
      const el = this.$refs.gamesGrid;
      if (el) el.scrollBy({ left: 300 * dir, behavior: "smooth" });
    },
    onGamesScroll() {
      const el = this.$refs.gamesGrid;
      this.gamesScrolled = el ? el.scrollLeft > 0 : false;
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
.home {
  width: 100%;
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
}

/* ============ Banner Carousel ============ */
.banner-carousel {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
  /* aspect-ratio matches the banner artwork (≈1400×550, the new design's spec)
     so the carousel naturally resizes to show the full image regardless of
     how wide the main column is. Falls back to max-height so very wide screens
     don't end up with a giant banner. */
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
  /* flex: 0 0 100% pins each slide to exactly the carousel width.
     Critical: with `min-width: 100%` flex shrink-to-fit could leave slides
     narrower than the viewport, breaking the translateX(-N*100%) math. */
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

/* Mobile banner is hidden by default, shown only on small viewports */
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

/* ============ Sections ============ */
.section {
  margin: 40px auto 0;
  max-width: 1400px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 1px;
  margin: 0;
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.view-all {
  color: var(--text-dim);
  font-size: 14px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s ease;
}

.view-all:hover { color: var(--primary); }

/* ============ Featured Skins ============ */
.skins-carousel-wrapper {
  position: relative;
  margin-top: 20px;
}

.skins-grid {
  display: flex;
  gap: 15px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding-bottom: 18px;
  scrollbar-width: none;
}

.skins-grid::-webkit-scrollbar { display: none; }

.skin-card {
  min-width: 200px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: 15px;
  position: relative;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
  overflow: hidden;
}

.skin-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at center, rgba(255, 188, 0, 0.05) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
}

.skin-card:hover::before { opacity: 1; }

.skin-card:hover {
  border-color: rgba(255, 188, 0, 0.4);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 188, 0, 0.1);
}

.skin-condition {
  position: absolute;
  top: 10px;
  right: 10px;
  font-size: 9px;
  font-weight: 700;
  color: var(--text-dim);
  letter-spacing: 0.3px;
}

.skin-img-wrapper {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 10px;
}

.skin-img-wrapper img {
  max-width: 100%;
  max-height: 100%;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.3));
  transition: transform 0.3s ease;
}

.skin-card:hover .skin-img-wrapper img { transform: scale(1.1) rotate(5deg); }

.skin-info { display: flex; flex-direction: column; gap: 8px; }

.skin-name {
  font-size: 13px;
  font-weight: 700;
  line-height: 1.25;
}

.skin-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skin-price {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 800;
  font-size: 15px;
}

.gem-icon-xs { width: 14px; height: 14px; }

.skin-discount {
  background: rgba(255, 188, 0, 0.1);
  color: var(--primary);
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 800;
  border: 1px solid rgba(255, 188, 0, 0.15);
}

.skins-control,
.games-control {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  transition: all 0.3s ease;
}

.skins-control:hover,
.games-control:hover {
  background: var(--primary);
  color: #000;
  transform: translateY(-50%) scale(1.1);
}

.skins-control.prev,
.games-control.prev { left: -22px; }

.skins-control.next,
.games-control.next { right: -22px; }

/* ============ Games ============ */
.games-section { margin-bottom: 40px; }

.games-carousel-wrapper {
  position: relative;
  margin-top: 18px;
}

.games-grid {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding-bottom: 14px;
  scrollbar-width: none;
}

.games-grid::-webkit-scrollbar { display: none; }

.game-card {
  min-width: 200px;
  height: 280px;
  background: transparent;
  border: none;
  position: relative;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: block;
  text-decoration: none;
}

.game-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
  transition: transform 0.6s ease;
}

.game-card:hover { transform: translateY(-8px); }

.game-card:hover img {
  transform: scale(1.04);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(255, 188, 0, 0.2);
}

/* ============ Payment Strip ============ */
.payment-strip {
  background: rgba(0, 0, 0, 0.4);
  border-top: 1px solid var(--glass-border);
  border-bottom: 1px solid var(--glass-border);
  padding: 14px 0;
  margin-top: 10px;
  overflow: hidden;
  position: relative;
}

.payment-strip::before,
.payment-strip::after {
  content: '';
  position: absolute;
  top: 0;
  width: 150px;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.payment-strip::before { left: 0;  background: linear-gradient(to right, var(--bg-dark), transparent); }
.payment-strip::after  { right: 0; background: linear-gradient(to left,  var(--bg-dark), transparent); }

.payment-icons {
  display: flex;
  align-items: center;
  gap: 60px;
  width: max-content;
  animation: payment-scroll 30s linear infinite;
  padding: 0 30px;
}

.payment-icons img {
  height: 22px;
  width: auto;
  filter: opacity(0.8);
  transition: all 0.3s ease;
}

.payment-icons:hover { animation-play-state: paused; }
.payment-icons img:hover { filter: opacity(1); transform: scale(1.1); }

/* Hidden by default; shown only on mobile as a second row going right→left */
.payment-icons-reverse {
  display: none;
}

@keyframes payment-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes payment-scroll-reverse {
  0%   { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}

/* ============ Responsive ============ */
@media (max-width: 1024px) {
  /* aspect-ratio still drives carousel height; just shrink the inner content */
  .banner-slide { padding: 0 50px; }
  .banner-title { font-size: 34px; }
  .banner-subtitle { font-size: 15px; }
  .carousel-indicators { left: 50px; }
  .skins-control.prev, .games-control.prev { left: 4px; }
  .skins-control.next, .games-control.next { right: 4px; }
}

@media (max-width: 768px) {
  /* Switch to the 1:1 mobile artwork: swap which <img> renders, and flip
     the carousel's aspect-ratio to match (square). */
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

  .section { padding: 0 12px; }
  .section-title { font-size: 17px; }
  .skin-card { min-width: 170px; padding: 14px; }
  .skin-img-wrapper { height: 115px; }
  .game-card { min-width: 150px; height: 220px; }

  /* Two-row payment strip: top row left→right, bottom row right→left */
  .payment-strip { padding: 10px 0; display: flex; flex-direction: column; gap: 10px; }
  .payment-icons { gap: 40px; padding: 0 20px; }
  .payment-icons img { height: 18px; }
  .payment-icons-reverse {
    display: flex;
    animation: payment-scroll-reverse 30s linear infinite;
  }
}
</style>
