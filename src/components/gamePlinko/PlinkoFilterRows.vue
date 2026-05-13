<template>
  <div class="plinko-filter-rows" v-bind:class="{ 'rows-open': plinkoDropdown === true }">
    <button v-on:click="plinkoToggleDropdown" class="button-toggle" v-bind:disabled="plinkoGames.length >= 1">
      {{ plinkoFilterRows }}
      <div class="button-icon">
        <svg width="13" height="9" viewBox="0 0 13 9" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.2142 0.361328L6.5 5.07555L1.78577 0.361328L0 2.1471L6.5 8.6471L13 2.1471L11.2142 0.361328Z" />
        </svg>
      </div>
    </button>
    <transition name="slide">
      <div class="rows-menu" v-if="plinkoDropdown === true">
        <div class="menu-inner">
          <button
            v-for="value in availableRows"
            v-bind:key="value"
            v-on:click="plinkoSetValue(value)"
          >{{ value }}</button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

const MOBILE_MAX_ROWS = 12;
const MOBILE_BREAKPOINT = 900;

export default {
  name: "PlinkoFilterRows",
  data() {
    return {
      plinkoDropdown: false,
      isMobile: false,
    };
  },
  methods: {
    ...mapActions(["plinkoSetFilterRows"]),
    plinkoToggleDropdown() {
      if (this.plinkoDropdown === false && this.plinkoGames.length >= 1) {
        return;
      }

      this.plinkoDropdown = !this.plinkoDropdown;
    },
    plinkoSetValue(value) {
      if (this.plinkoGames.length >= 1) {
        this.plinkoDropdown = false;
        return;
      }

      this.plinkoSetFilterRows(value);
      this.plinkoDropdown = false;
    },
    plinkoUpdateBreakpoint() {
      const wasMobile = this.isMobile;
      this.isMobile = window.innerWidth <= MOBILE_BREAKPOINT;
      // Crossing into mobile while holding a >12 row count would render a
      // pyramid wider than the viewport — clamp the stored value down so the
      // game stays bounded.
      if (
        !wasMobile &&
        this.isMobile &&
        this.plinkoFilterRows > MOBILE_MAX_ROWS
      ) {
        this.plinkoSetFilterRows(MOBILE_MAX_ROWS);
      }
    },
  },
  computed: {
    ...mapGetters(["plinkoFilterRows", "plinkoGames"]),
    availableRows() {
      const max = this.isMobile ? MOBILE_MAX_ROWS : 16;
      const rows = [];
      for (let i = 8; i <= max; i++) rows.push(i);
      return rows;
    },
  },
  mounted() {
    this.plinkoUpdateBreakpoint();
    window.addEventListener("resize", this.plinkoUpdateBreakpoint);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.plinkoUpdateBreakpoint);
  },
};
</script>

<style scoped>
.plinko-filter-rows {
  width: 100%;
  position: relative;
}

.plinko-filter-rows button.button-toggle {
  width: 100%;
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 14px;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
  color: var(--text-main);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: border-color 0.15s ease;
}

.plinko-filter-rows button.button-toggle:hover:not(:disabled) {
  border-color: rgba(255, 188, 0, 0.3);
}

.plinko-filter-rows.rows-open button.button-toggle {
  border-color: rgba(255, 188, 0, 0.4);
}

.plinko-filter-rows button.button-toggle:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.plinko-filter-rows .button-icon {
  display: flex;
  align-items: center;
}

.plinko-filter-rows button.button-toggle svg {
  fill: var(--text-dim);
  transition: transform 0.2s ease, fill 0.15s ease;
}

.plinko-filter-rows button.button-toggle:hover:not(:disabled) svg {
  fill: var(--primary);
}

.plinko-filter-rows.rows-open button.button-toggle svg {
  transform: rotate(180deg);
  fill: var(--primary);
}

.plinko-filter-rows .rows-menu {
  width: 100%;
  position: absolute;
  top: 50px;
  left: 0;
  z-index: 9;
  overflow: hidden;
}

.plinko-filter-rows .rows-menu.slide-enter-active,
.plinko-filter-rows .rows-menu.slide-leave-active {
  transition: max-height 0.2s ease, opacity 0.15s ease;
}

.plinko-filter-rows .rows-menu.slide-enter-to,
.plinko-filter-rows .rows-menu.slide-leave {
  max-height: 240px;
  opacity: 1;
}

.plinko-filter-rows .rows-menu.slide-enter,
.plinko-filter-rows .rows-menu.slide-leave-to {
  max-height: 0;
  opacity: 0;
}

.plinko-filter-rows .menu-inner {
  width: 100%;
  max-height: 240px;
  overflow-y: auto;
  padding: 6px;
  border-radius: 10px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
}

.plinko-filter-rows .menu-inner button {
  width: 100%;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 14px;
  border-radius: 6px;
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease;
}

.plinko-filter-rows .menu-inner button:hover {
  background: rgba(255, 188, 0, 0.1);
  color: var(--primary);
}

.plinko-filter-rows .menu-inner::-webkit-scrollbar {
  width: 6px;
}

.plinko-filter-rows .menu-inner::-webkit-scrollbar-track {
  background: transparent;
}

.plinko-filter-rows .menu-inner::-webkit-scrollbar-thumb {
  background: var(--hairline);
  border-radius: 3px;
}

.plinko-filter-rows .menu-inner::-webkit-scrollbar-thumb:hover {
  background: var(--text-dim);
}
</style>
