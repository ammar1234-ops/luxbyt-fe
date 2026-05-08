<template>
  <div>
    <!-- ============ Bottom tab bar ============ -->
    <nav class="mobile-tab-bar">
      <!-- LEFT: Chat (action) -->
      <button class="tab-item tab-action" v-on:click="openChat" type="button">
        <span class="tab-icon tab-icon-chat"></span>
        <span class="tab-label">Chat</span>
      </button>

      <!-- Menu (opens bottom sheet) -->
      <button
        class="tab-item tab-action"
        v-bind:class="{ active: menuOpen }"
        v-on:click="openMenu"
        type="button"
      >
        <span class="tab-icon tab-icon-menu"></span>
        <span class="tab-label">Menu</span>
      </button>

      <!-- Marketplace -->
      <router-link to="/marketplace" class="tab-item">
        <span class="tab-icon tab-icon-market"></span>
        <span class="tab-label">Marketplace</span>
      </router-link>

      <!-- RIGHT: Trades (action) -->
      <button class="tab-item tab-action" v-on:click="openTrades" type="button">
        <span class="tab-icon tab-icon-trade"></span>
        <span class="tab-label">Trades</span>
      </button>
    </nav>

    <!-- ============ Menu bottom-sheet ============ -->
    <transition name="menu-fade">
      <div
        v-if="menuOpen"
        class="menu-backdrop"
        v-on:click="menuOpen = false"
      ></div>
    </transition>

    <transition name="menu-slide">
      <div v-if="menuOpen" class="menu-sheet" v-on:click.stop>
        <div class="menu-handle"></div>

        <div class="menu-grid">
          <!-- LEFT: Games -->
          <div class="menu-column">
            <div class="menu-section-title">GAMES</div>
            <router-link to="/battles"  class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-fist-raised"></i><span>Case Battles</span>
            </router-link>
            <router-link to="/cases"     class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-box-open"></i><span>Cases</span>
            </router-link>
            <router-link to="/roulette"  class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-circle-notch"></i><span>Roulette</span>
            </router-link>
            <router-link to="/crash"     class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-chart-line"></i><span>Crash</span>
            </router-link>
            <router-link to="/mines"     class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-bomb"></i><span>Mines</span>
            </router-link>
            <router-link to="/blackjack" class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-clone"></i><span>Blackjack</span>
            </router-link>
            <router-link to="/towers"    class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-chess-rook"></i><span>Towers</span>
            </router-link>
            <router-link to="/plinko"    class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-bowling-ball"></i><span>Plinko</span>
            </router-link>
            <router-link to="/slide"     class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-sliders-h"></i><span>Slide</span>
            </router-link>
          </div>

          <!-- RIGHT: Quick links -->
          <div class="menu-column">
            <div class="menu-section-title">QUICK LINKS</div>
            <router-link to="/affiliate"   class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-handshake"></i><span>Affiliates</span>
            </router-link>
            <router-link to="/leaderboard" class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-crown"></i><span>Leaderboard</span>
            </router-link>
            <router-link to="/marketplace" class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-cart-shopping"></i><span>Marketplace</span>
            </router-link>
            <router-link to="/profile"     class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-user"></i><span>Profile</span>
            </router-link>
            <router-link to="/faq"         class="menu-link" v-on:click.native="menuOpen = false">
              <i class="fas fa-circle-question"></i><span>FAQ</span>
            </router-link>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
  name: "MobileTabBar",
  props: {
    tradesShow: { type: Boolean, default: false },
  },
  data() {
    return {
      menuOpen: false,
    };
  },
  computed: {
    ...mapGetters(["generalChatMobileShow"]),
  },
  methods: {
    ...mapActions(["generalSetChatMobileShow"]),
    closeOthers() {
      // Close any open sheet so only one is visible at a time.
      if (this.generalChatMobileShow) this.generalSetChatMobileShow(false);
      if (this.tradesShow) this.$emit("toggle-trades");
      this.menuOpen = false;
    },
    openChat() {
      const wasOpen = this.generalChatMobileShow;
      this.closeOthers();
      this.generalSetChatMobileShow(!wasOpen);
    },
    openTrades() {
      const wasOpen = this.tradesShow;
      this.closeOthers();
      // closeOthers() already toggled trades closed if it was open, so only emit
      // when we're transitioning to open.
      if (!wasOpen) this.$emit("toggle-trades");
    },
    openMenu() {
      const wasOpen = this.menuOpen;
      this.closeOthers();
      this.menuOpen = !wasOpen;
    },
  },
  watch: {
    // Close the menu sheet whenever the route changes (user navigated)
    $route() {
      this.menuOpen = false;
    },
  },
};
</script>

<style scoped>
/* ============ Bottom tab bar ============ */
.mobile-tab-bar {
  display: none;
}

@media (max-width: 1024px) {
  .mobile-tab-bar {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 64px;
    padding-bottom: env(safe-area-inset-bottom);
    background: rgba(10, 10, 10, 0.95);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-top: 1px solid var(--glass-border);
    display: flex;
    z-index: 60;
    font-family: 'Outfit', sans-serif;
  }
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  text-decoration: none;
  color: var(--primary);
  font-size: 11px;
  font-weight: 600;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
}

.tab-item:active { background: rgba(255, 188, 0, 0.06); }

/* All icons share the same silhouette treatment so they tint to currentColor
   (amber). The PNG provides the shape; CSS provides the color. */
.tab-icon {
  display: block;
  width: 24px;
  height: 24px;
  background-color: currentColor;
  mask-size: contain;
  -webkit-mask-size: contain;
  mask-repeat: no-repeat;
  -webkit-mask-repeat: no-repeat;
  mask-position: center;
  -webkit-mask-position: center;
}

.tab-icon-chat {
  mask-image: url('~@/assets/img/chat.png');
  -webkit-mask-image: url('~@/assets/img/chat.png');
}

.tab-icon-menu {
  mask-image: url('~@/assets/img/menu.png');
  -webkit-mask-image: url('~@/assets/img/menu.png');
}

.tab-icon-market {
  mask-image: url('~@/assets/img/market-icon.png');
  -webkit-mask-image: url('~@/assets/img/market-icon.png');
  width: 22px;
  height: 22px;
}

.tab-icon-trade {
  mask-image: url('~@/assets/img/trade.png');
  -webkit-mask-image: url('~@/assets/img/trade.png');
}

.tab-label { letter-spacing: 0.2px; }

/* ============ Menu bottom-sheet ============ */
.menu-backdrop {
  display: none;
}

.menu-sheet {
  display: none;
}

@media (max-width: 1024px) {
  .menu-backdrop {
    display: block;
    position: fixed;
    inset: 0 0 64px 0;          /* leave the tab bar visible */
    background: rgba(0, 0, 0, 0.55);
    backdrop-filter: blur(2px);
    -webkit-backdrop-filter: blur(2px);
    z-index: 55;
  }

  .menu-sheet {
    display: flex;
    flex-direction: column;
    position: fixed;
    bottom: 64px;                /* sit on top of the tab bar */
    left: 0;
    right: 0;
    max-height: 70vh;
    overflow-y: auto;
    background: var(--bg-card);
    border-top: 1px solid var(--glass-border);
    border-top-left-radius: 18px;
    border-top-right-radius: 18px;
    box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.6);
    z-index: 70;
    padding: 14px 0 18px;
    font-family: 'Outfit', sans-serif;
  }
}

.menu-handle {
  width: 36px;
  height: 4px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  align-self: center;
  margin-bottom: 8px;
  flex-shrink: 0;
}

/* 2-column split: GAMES on the left, QUICK LINKS on the right */
.menu-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  padding: 4px 0 4px;
}

.menu-column {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

/* Vertical divider between the two columns */
.menu-column + .menu-column {
  border-left: 1px solid var(--glass-border);
}

.menu-section-title {
  padding: 8px 16px 6px;
  color: var(--text-dim);
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.2px;
}

.menu-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 16px;
  color: var(--text-main);
  text-decoration: none;
  font-size: 13px;
  font-weight: 600;
  transition: background 0.15s ease, color 0.15s ease;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.menu-link i {
  width: 18px;
  text-align: center;
  font-size: 13px;
  color: var(--primary);
  flex-shrink: 0;
}

.menu-link:active,
.menu-link.router-link-active {
  background: rgba(255, 188, 0, 0.06);
  color: var(--primary);
}

/* ============ Sheet animations ============ */
.menu-fade-enter-active,
.menu-fade-leave-active { transition: opacity 0.25s ease; }
.menu-fade-enter,
.menu-fade-leave-to { opacity: 0; }

.menu-slide-enter-active,
.menu-slide-leave-active { transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1); }
.menu-slide-enter,
.menu-slide-leave-to { transform: translateY(100%); }
</style>
