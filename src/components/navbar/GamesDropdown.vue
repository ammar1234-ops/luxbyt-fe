<template>
  <div class="games-dropdown" v-bind:class="{ 'dropdown-open': dropdownOpen }">
    <button
      class="dropdown-trigger"
      v-on:click.stop="toggleDropdown"
      type="button"
    >
      <i class="fas fa-gamepad"></i>
      <span>Games</span>
      <i class="fas fa-chevron-down chevron"></i>
    </button>

    <div class="dropdown-menu">
      <div class="menu-inner">
        <router-link
          v-for="game in games"
          :key="game.to"
          :to="game.to"
          v-on:click.native="setDropdown(false)"
        >
          <i :class="['fas', game.icon]"></i><span>{{ game.label }}</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "GamesDropdown",
  data() {
    return {
      dropdownOpen: false,
      games: [
        { label: "Case Battles", to: "/battles",   icon: "fa-fist-raised" },
        { label: "Cases",        to: "/cases",     icon: "fa-box-open" },
        { label: "Crash",        to: "/crash",     icon: "fa-chart-line" },
        { label: "Blackjack",    to: "/blackjack", icon: "fa-clone" },
        { label: "Roulette",     to: "/roulette",  icon: "fa-circle-notch" },
        { label: "Mines",        to: "/mines",     icon: "fa-bomb" },
        { label: "Towers",       to: "/towers",    icon: "fa-chess-rook" },
        { label: "Plinko",       to: "/plinko",    icon: "fa-bowling-ball" },
        { label: "Slide",        to: "/slide",     icon: "fa-sliders-h" },
      ],
    };
  },
  methods: {
    setDropdown(value) {
      this.dropdownOpen = value;
    },
    toggleDropdown() {
      this.dropdownOpen = !this.dropdownOpen;
    },
  },
  watch: {
    $route() {
      this.dropdownOpen = false;
    },
  },
  created() {
    const self = this;
    document.addEventListener("click", function (event) {
      if (!self.$el.contains(event.target) && self.dropdownOpen === true) {
        self.setDropdown(false);
      }
    });
  },
};
</script>

<style scoped>
.games-dropdown {
  position: relative;
}

/* ============ Trigger (matches .nav-btn look in Navbar.vue) ============ */
.games-dropdown .dropdown-trigger {
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 14px;
  cursor: pointer;
  padding: 10px 14px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  transition: all 0.3s ease;
}

.games-dropdown .dropdown-trigger:hover {
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.05);
}

.games-dropdown .dropdown-trigger i { font-size: 14px; }

.games-dropdown .dropdown-trigger .chevron {
  font-size: 11px;
  transition: transform 0.3s ease;
}

.games-dropdown.dropdown-open .dropdown-trigger {
  color: var(--primary);
  background: rgba(255, 188, 0, 0.08);
}

.games-dropdown.dropdown-open .dropdown-trigger .chevron {
  transform: rotate(180deg);
}

/* ============ Dropdown menu (glass card with amber-accent rows) ============ */
.games-dropdown .dropdown-menu {
  width: 220px;
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  z-index: 60;
  opacity: 0;
  transform: translateY(-6px);
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.games-dropdown.dropdown-open .dropdown-menu {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.games-dropdown .menu-inner {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px;
  border-radius: 14px;
  background: rgba(13, 13, 13, 0.96);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
}

.games-dropdown .menu-inner a {
  width: 100%;
  height: 38px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 12px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.2s ease, color 0.2s ease;
}

.games-dropdown .menu-inner a:hover,
.games-dropdown .menu-inner a.router-link-active {
  background: rgba(255, 188, 0, 0.08);
  color: var(--primary);
}

.games-dropdown .menu-inner i {
  width: 18px;
  text-align: center;
  font-size: 13px;
  color: var(--primary);
  flex-shrink: 0;
}
</style>
