<template>
  <header id="navbar" class="main-header">
    <!-- LEFT: logo + (desktop only) nav -->
    <div class="header-left">
      <router-link to="/" class="logo">
        <span class="lux">LUX</span>
        <img class="logo-img" src="@/assets/img/logo.png" alt="LUXBYT" />
        <span class="byt">BYT</span>
      </router-link>

      <nav class="main-nav">
        <router-link to="/marketplace" class="nav-btn">
          <i class="fas fa-cart-shopping"></i>
          <span>Marketplace</span>
        </router-link>

        <div class="dropdown" v-bind:class="{ active: menuDropdownOpen }">
          <button class="nav-btn dropdown-trigger" v-on:click.stop="menuDropdownToggle">
            <i class="fas fa-gamepad"></i>
            <span>Games</span>
            <i class="fas fa-chevron-down chevron"></i>
          </button>
          <NavbarMenuDropdown :menuDropdownOpen="menuDropdownOpen" @close="menuDropdownOpen = false" />
        </div>

        <router-link to="/affiliate" class="nav-btn">
          <i class="fas fa-handshake"></i>
          <span>Affiliates</span>
        </router-link>
      </nav>
    </div>

    <!-- CENTER: balance card -->
    <div v-if="authUser.user !== null" class="header-center">
      <div class="balance-card">
        <div class="balance-info">
          <img class="gem-icon" src="@/assets/img/gem.png" alt="Gem" />
          <AmountNumber class="balance-amount" v-bind:amount="authUser.user.balance" />
        </div>
        <button class="cashier-btn" v-on:click="modalsSetShow('Cashier')">CASHIER</button>
      </div>
    </div>

    <!-- RIGHT: leaderboard + notifications + user dropdown -->
    <div class="header-right">
      <template v-if="authUser.user !== null">
        <router-link to="/leaderboard" class="leaderboard-btn">
          <i class="fas fa-crown"></i>
          <span>Leaderboard</span>
        </router-link>

        <button class="notification-btn" v-on:click="notificationButtonClick" aria-label="Notifications">
          <i class="fas fa-bell"></i>
          <span v-if="notificationBadgeCount > 0" class="notification-badge">
            {{ notificationBadgeCount > 99 ? '99+' : notificationBadgeCount }}
          </span>
        </button>

        <NavbarUserDropdown />
      </template>
      <AuthButton v-else />
    </div>

  </header>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AuthButton from "@/components/AuthButton";
import NavbarUserDropdown from "@/components/navbar/NavbarUserDropdown";
import NavbarMenuDropdown from "@/components/navbar/NavbarMenuDropdown";
import AmountNumber from "@/components/AmountNumber";

export default {
  name: "Navbar",
  components: {
    AuthButton,
    NavbarUserDropdown,
    NavbarMenuDropdown,
    AmountNumber,
  },
  data() {
    return {
      menuDropdownOpen: false,
    };
  },
  computed: {
    ...mapGetters([
      "authUser",
      "leaderboardData",
      "generalChatMobileShow",
    ]),
    notificationBadgeCount() {
      // Hardcoded placeholder until notifications-unread-count getter is wired.
      // See DESIGN_SWAP_PROGRESS.md.
      return 0;
    },
  },
  methods: {
    ...mapActions([
      "modalsSetShow",
      "modalsSetData",
      "leaderboardGetDataSocket",
      "generalSetChatMobileShow",
    ]),
    menuDropdownToggle() {
      this.menuDropdownOpen = !this.menuDropdownOpen;
    },
    notificationButtonClick() {
      // Placeholder — wire to notifications panel/modal.
      // See DESIGN_SWAP_PROGRESS.md.
    },
  },
  watch: {
    $route() {
      this.menuDropdownOpen = false;
    },
  },
  mounted() {
    if (this.$route && this.$route.query) {
      const ref = this.$route.query.ref;
      if (ref) localStorage.setItem("affiliatecode", ref);
    }
  },
  created() {
    if (this.leaderboardData && this.leaderboardData.loading === false) {
      this.leaderboardGetDataSocket({});
    }
  },
};
</script>

<style scoped>
/* ============ Header shell ============ */
#navbar.main-header {
  width: 100%;
  height: 80px;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  gap: 24px;
  background-color: var(--bg-card);
  border-bottom: 1px solid var(--glass-border);
  box-sizing: border-box;
  font-family: 'Outfit', sans-serif;
}

.header-left,
.header-right {
  display: flex;
  align-items: center;
  gap: 30px;
}

.header-left { flex: 1; min-width: 0; }
.header-right { flex: 1; justify-content: flex-end; }

.header-center {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ============ Logo (LUX [icon] BYT, with shimmer) ============ */
.logo {
  display: flex;
  align-items: center;
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-style: italic;
  font-size: 26px;
  letter-spacing: -1.5px;
  gap: 4px;
  cursor: pointer;
  text-decoration: none;
  transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275),
              filter 0.3s ease;
  flex-shrink: 0;
}

.logo:hover {
  transform: scale(1.03);
  filter: drop-shadow(0 0 14px rgba(255, 188, 0, 0.3));
}

.logo .lux,
.logo .byt {
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  animation: logo-shine 4s linear infinite;
}

.logo .lux {
  background-image: linear-gradient(90deg, #ffffff 0%, #a5a5a5 50%, #ffffff 100%);
  padding-right: 4px;
}

.logo .byt {
  background-image: linear-gradient(90deg, #ffbc00 0%, #ff9d00 50%, #ffbc00 100%);
  padding-left: 4px;
  padding-right: 6px;        /* room for italic "T" overhang */
  animation-duration: 3s;
}

.logo-img {
  height: 30px;
  width: auto;
  filter: drop-shadow(0 0 12px var(--primary));
  transition: transform 0.5s ease;
}

.logo:hover .logo-img { transform: rotate(15deg); }

@keyframes logo-shine {
  0%   { background-position: 0% center; }
  100% { background-position: 200% center; }
}

/* ============ Main nav ============ */
.main-nav {
  display: flex;
  gap: 8px;
}

.nav-btn {
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  padding: 10px 14px;
  border-radius: 8px;
  text-decoration: none;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.nav-btn:hover,
.nav-btn.router-link-exact-active,
.nav-btn.router-link-active {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.05);
}

.nav-btn i { font-size: 14px; }

.dropdown { position: relative; }

.dropdown-trigger .chevron {
  font-size: 11px;
  transition: transform 0.3s ease;
}

.dropdown.active .dropdown-trigger {
  color: var(--primary);
  background: rgba(255, 188, 0, 0.08);
}

.dropdown.active .chevron { transform: rotate(180deg); }

/* ============ Balance card (center) ============ */
.balance-card {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  border-radius: 14px;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
}

.balance-info {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 14px;
}

.gem-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.balance-amount {
  font-weight: 700;
  font-size: 15px;
  color: var(--text-main);
  white-space: nowrap;
}

.cashier-btn {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #000;
  border: none;
  padding: 9px 18px;
  border-radius: 10px;
  font-weight: 800;
  font-family: 'Archivo Black', sans-serif;
  letter-spacing: 1px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
}

.cashier-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.4);
}

/* ============ Right: leaderboard, notifications, user ============ */
.leaderboard-btn {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border: none;
  padding: 9px 16px;
  border-radius: 10px;
  color: #000;
  font-weight: 800;
  font-family: 'Montserrat', sans-serif;
  font-size: 13px;
  letter-spacing: 0.5px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
  white-space: nowrap;
}

.leaderboard-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.4);
}

.notification-btn {
  position: relative;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
  width: 40px;
  height: 40px;
  border-radius: 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.notification-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  color: var(--primary);
  border-color: rgba(255, 188, 0, 0.3);
  transform: translateY(-1px);
}

.notification-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  background: var(--accent);
  color: #fff;
  font-size: 10px;
  font-weight: 800;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--bg-card);
  box-shadow: 0 0 10px rgba(255, 71, 87, 0.5);
}

/* ============ Responsive ============ */
@media only screen and (max-width: 1280px) {
  #navbar.main-header { padding: 0 20px; gap: 16px; }
  .header-left,
  .header-right { gap: 16px; }
  .nav-btn { padding: 9px 12px; font-size: 13px; }
}

@media only screen and (max-width: 1100px) {
  .nav-btn span { display: none; }
  .nav-btn .chevron { display: inline-block; }
}

@media only screen and (max-width: 1024px) {
  .leaderboard-btn span { display: none; }
  .leaderboard-btn { padding: 9px 12px; }
}

/* ============ Mobile (≤ 768px) — 3-section header ============
   LEFT:   logo icon only (no LUX/BYT text)
   CENTER: balance + CASHIER
   RIGHT:  notification bell + avatar (NavbarUserDropdown is collapsed
           to avatar-only via its own scoped CSS). */
@media only screen and (max-width: 768px) {
  #navbar.main-header {
    height: 64px;
    padding: 0 12px;
    gap: 10px;
  }

  /* Left: hide all desktop nav items, hide the LUX/BYT text spans,
     keep only the icon image. */
  .main-nav { display: none; }
  .logo .lux,
  .logo .byt { display: none; }
  .logo { padding: 0; gap: 0; }
  .logo-img { height: 32px; }
  .header-left { gap: 0; flex: 0 0 auto; }

  /* Center: tighter balance card */
  .header-center { flex: 1; justify-content: center; }
  .balance-card { padding: 4px; }
  .balance-info { padding: 0 8px; gap: 6px; }
  .balance-amount { font-size: 13px; }
  .gem-icon { width: 16px; height: 16px; }
  .cashier-btn {
    padding: 7px 12px;
    font-size: 11px;
    letter-spacing: 0.6px;
  }

  /* Right: hide the gold leaderboard button entirely (in menu sheet),
     keep notification bell + user-avatar dropdown. */
  .leaderboard-btn { display: none; }
  .header-right {
    gap: 8px;
    flex: 0 0 auto;
  }
  .notification-btn {
    width: 36px;
    height: 36px;
    font-size: 14px;
    border-radius: 10px;
  }
}

@media only screen and (max-width: 380px) {
  /* Smallest phones: drop the cashier label gap a touch more */
  #navbar.main-header { padding: 0 8px; gap: 6px; }
  .balance-info { padding: 0 6px; }
  .balance-amount { font-size: 12px; }
  .cashier-btn { padding: 6px 10px; font-size: 10.5px; }
}
</style>
