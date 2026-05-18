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
        <div
          v-for="skin in displaySkins"
          :key="skin.key"
          class="skin-card"
          :class="{ 'skin-card-unavailable': skin.isFallback }"
          v-on:click="onCardClick(skin)"
        >
          <span class="skin-condition">{{ skin.condition }}</span>
          <div class="skin-img-wrapper">
            <img v-if="skin.img" :src="skin.img" :alt="skin.weapon" loading="lazy" />
            <span v-else class="skin-img-placeholder">{{ skin.weapon && skin.weapon.substring(0, 1) }}</span>
          </div>
          <div class="skin-info">
            <div class="skin-name">
              <div class="skin-weapon">{{ skin.weapon }}</div>
              <div v-if="skin.variant" class="skin-variant">{{ skin.variant }}</div>
            </div>
            <div class="skin-price-row">
              <div class="skin-price" :class="{ 'skin-price-muted': skin.isFallback }">
                <img v-if="!skin.isFallback" :src="gemIcon" alt="Gem" class="gem-icon-xs" />
                <span>{{ skin.priceLabel }}</span>
              </div>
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
import { mapGetters, mapActions } from 'vuex';

// Hard-coded fallback rendered when the BE returns no items (provider down /
// cache cold). These ship with bundled images so they work without any network
// lookup — live items use the Steam CDN via classid instead.
const skinAsset = (file) => require(`@/assets/img/skins/${file}`);

const FALLBACK_SKINS = [
  { name: 'AK-47 | Frontside Misty (Field-Tested)',         img: skinAsset('ak-frontside-misty.png')    },
  { name: 'AK-47 | Fuel Injector (Battle-Scarred)',         img: skinAsset('ak-fuel-injector.png')      },
  { name: '★ Sport Gloves | Superconductor (Field-Tested)', img: skinAsset('sport-superconductor.png')  },
  { name: 'AK-47 | Wild Lotus (Well-Worn)',                 img: skinAsset('ak-wild-lotus.png')         },
  { name: 'AK-47 | Gold Arabesque (Field-Tested)',          img: skinAsset('ak-gold-arabesque.png')     }
];

const CONDITION_LABELS = {
  'Factory New':    'FACTORY NEW',
  'Minimal Wear':   'MINIMAL WEAR',
  'Field-Tested':   'FIELD-TESTED',
  'Well-Worn':      'WELL-WORN',
  'Battle-Scarred': 'BATTLE-SCARRED'
};

// Steam community CDN serves class images keyed by (appId, classid). Mirrors the
// helper used in Marketplace.vue.
const STEAM_APP_IDS = { csgo: 730, cs2: 730, dota2: 570, rust: 252490, tf2: 440 };
const steamImage = (game, classid) => {
  if (!classid) { return null; }
  const appId = STEAM_APP_IDS[(game || 'csgo').toLowerCase()] || 730;
  return `https://steamcommunity-a.akamaihd.net/economy/image/class/${appId}/${classid}/256fx256f`;
};

// Split a Steam market_hash_name into (weapon, variant, condition).
//   "AK-47 | Wild Lotus (Field-Tested)" → weapon="AK-47", variant="Wild Lotus", condition="FIELD-TESTED"
const parseSkinName = (name) => {
  const raw = name || '';
  let working = raw;
  let condition = '';
  const condMatch = raw.match(/\(([^)]+)\)\s*$/);
  if (condMatch && CONDITION_LABELS[condMatch[1]]) {
    condition = CONDITION_LABELS[condMatch[1]];
    working = raw.slice(0, condMatch.index).trim();
  }
  const sepIdx = working.indexOf(' | ');
  if (sepIdx === -1) { return { weapon: working, variant: '', condition }; }
  return { weapon: working.slice(0, sepIdx).trim(), variant: working.slice(sepIdx + 3).trim(), condition };
};

const formatPrice = (value) => Number(value).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default {
  name: 'FeaturedSkins',
  data() {
    return {
      skinsScrolled: false,
      gemIcon: require('@/assets/img/gem.png')
    };
  },
  computed: {
    ...mapGetters(['featuredSkinsData']),
    // Live items from the BE if available; otherwise the hard-coded fallback.
    // Both paths are normalized into a single shape the template can render.
    displaySkins() {
      const live = (this.featuredSkinsData && this.featuredSkinsData.items) || [];
      if (live.length > 0) {
        return live.map((item) => {
          const parsed = parseSkinName(item.name);
          return {
            key: `live-${item.id || item.name}`,
            id: item.id,
            name: item.name,
            price: item.price,
            classid: item.classid,
            game: item.game,
            weapon: parsed.weapon,
            variant: parsed.variant,
            condition: parsed.condition,
            img: steamImage(item.game, item.classid),
            priceLabel: formatPrice(item.price),
            isFallback: false
          };
        });
      }
      return FALLBACK_SKINS.map((s, idx) => {
        const parsed = parseSkinName(s.name);
        return {
          key: `fb-${idx}`,
          name: s.name,
          price: null,
          classid: null,
          game: 'csgo',
          weapon: parsed.weapon,
          variant: parsed.variant,
          condition: parsed.condition,
          img: s.img,
          priceLabel: 'Price unavailable',
          isFallback: true
        };
      });
    }
  },
  created() {
    this.cashierGetFeaturedSkinsSocket();
  },
  methods: {
    ...mapActions([
      'cashierGetFeaturedSkinsSocket',
      'modalsSetData',
      'modalsSetShow'
    ]),
    scrollSkins(dir) {
      const el = this.$refs.skinsGrid;
      if (el) { el.scrollBy({ left: 300 * dir, behavior: 'smooth' }); }
    },
    onSkinsScroll() {
      const el = this.$refs.skinsGrid;
      this.skinsScrolled = el ? el.scrollLeft > 0 : false;
    },
    onCardClick(skin) {
      // Fallback items have no live price and aren't purchasable.
      if (skin.isFallback) { return; }
      this.modalsSetData({
        skin: {
          id: skin.id,
          name: skin.name,
          price: skin.price,
          classid: skin.classid
        },
        game: skin.game || 'csgo'
      });
      this.modalsSetShow('SkinWithdraw');
    }
  }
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

.skin-card-unavailable { cursor: default; }
.skin-card-unavailable:hover {
  border-color: var(--glass-border);
  box-shadow: none;
}
.skin-card-unavailable:hover::before { opacity: 0; }
.skin-card-unavailable:hover .skin-img-wrapper img { transform: none; }

.skin-price-muted {
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 600;
  font-style: italic;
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

.skin-weapon, .skin-variant {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.skin-variant { color: var(--text-dim); font-weight: 600; }

.skin-img-placeholder {
  font-size: 48px;
  font-weight: 800;
  color: var(--text-dim);
  opacity: 0.4;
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
