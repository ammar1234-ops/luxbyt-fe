<template>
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
</template>

<script>
const skin = (name) => require(`@/assets/img/skins/${name}`);

export default {
  name: "FeaturedSkins",
  data() {
    return {
      skinsScrolled: false,
      gemIcon: require("@/assets/img/gem.png"),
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
    };
  },
  methods: {
    scrollSkins(dir) {
      const el = this.$refs.skinsGrid;
      if (el) el.scrollBy({ left: 300 * dir, behavior: "smooth" });
    },
    onSkinsScroll() {
      const el = this.$refs.skinsGrid;
      this.skinsScrolled = el ? el.scrollLeft > 0 : false;
    },
  },
};
</script>

<style scoped>
.section {
  margin: 50px auto 0;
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

.skins-control {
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

.skins-control:hover {
  background: var(--primary);
  color: #000;
  transform: translateY(-50%) scale(1.1);
}

.skins-control.prev { left: -22px; }
.skins-control.next { right: -22px; }

@media (max-width: 1024px) {
  .skins-control.prev { left: 4px; }
  .skins-control.next { right: 4px; }
}

@media (max-width: 768px) {
  .section { padding: 0 12px; margin-top: 40px; }
  .section-title { font-size: 17px; }
  .skin-card { min-width: 170px; padding: 14px; }
  .skin-img-wrapper { height: 115px; }
  .skins-control { display: none; }
}
</style>
