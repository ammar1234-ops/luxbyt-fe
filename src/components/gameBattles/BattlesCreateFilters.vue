<template>
  <div class="create-filters">
    <div v-bind:class="{
      'battles-filter-mode': true,
      'mode-open': battlesDropdown === true,
    }">
      <button v-on:click="battlesToggleDropdown()" class="button-toggle">
        <div class="button-text">
          Players:<span>{{ battlesFilterMode }}</span>
        </div>
        <svg width="13" height="9" viewBox="0 0 13 9" xmlns="http://www.w3.org/2000/svg">
          <path d="M11.2142 0.361328L6.5 5.07555L1.78577 0.361328L0 2.1471L6.5 8.6471L13 2.1471L11.2142 0.361328Z">
          </path>
        </svg>
      </button>
      <div class="mode-menu">
        <div class="menu-inner">
          <button v-on:click="battlesModeButton('1v1')">1 v 1</button>
          <button v-on:click="battlesModeButton('1v1v1')">1 v 1 v 1</button>
          <button v-on:click="battlesModeButton('1v1v1v1')">1 v 1 v 1 v 1</button>
          <button v-on:click="battlesModeButton('1v1v1v1v1v1')">
            1 v 1 v 1 v 1 v 1 v 1
          </button>
          <button v-if="battlesFilterType === 'standard'" v-on:click="battlesModeButton('2v2')">
            2 v 2
          </button>
          <button v-if="battlesFilterType === 'standard'" v-on:click="battlesModeButton('3v3')">
            3 v 3
          </button>
        </div>
      </div>
    </div>
    <div class="filters-actions">
      <button v-on:click="battlesTypeButton('standard')" v-bind:class="{
        'button-type': true,
        'button-active': battlesFilterType === 'standard',
      }">
        Standard
      </button>
      <button v-on:click="battlesTypeButton('group')" v-bind:class="{
        'button-type': true,
        'button-active': battlesFilterType === 'group',
      }" v-bind:disabled="battlesFilterMode === '2v2' || battlesFilterMode === '3v3'">
        Group
      </button>
    </div>
    <div class="filters-cases">
      Total Cases <span>{{ battlesGetCount }}</span>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import BattlesFilterMode from "@/components/battles/BattlesFilterMode";

export default {
  name: "BattlesCreateFilters",
  components: {
    BattlesFilterMode,
  },
  data() {
    return {
      battlesLevel: 0,
      battlesFunding: 0,
      battlesDropdown: false,
    };
  },
  methods: {
    ...mapActions([
      "battlesSetFilterType",
      "battlesSetFilterLevel",
      "battlesSetFilterFunding",
      "battlesSetFilterMode",
    ]),
    battlesToggleDropdown() {
      this.battlesDropdown = !this.battlesDropdown;
    },
    battlesModeButton(value) {
      this.battlesSetFilterMode(value);
      this.battlesToggleDropdown();
    },
    battlesTypeButton(value) {
      this.battlesSetFilterType(value);
    },
  },
  computed: {
    ...mapGetters([
      "battlesFilterMode",
      "battlesFilterType",
      "battlesFilterLevel",
      "battlesFilterFunding",
      "battlesSelected",
    ]),
    battlesGetCount() {
      return this.battlesSelected.length;
    },
  },
  created() {
    let self = this;
    document.addEventListener("click", function (event) {
      if (!self.$el.contains(event.target) && self.battlesDropdown == true) {
        self.battlesToggleDropdown();
      }
    });
    this.battlesLevel = this.battlesFilterLevel;
    this.battlesFunding = this.battlesFilterFunding;
  },
};
</script>

<style scoped>
.battles-create {
  width: 100%;
}

.battles-filter-mode {
  width: 210px;
  position: relative;
  margin-right: 12px;
  z-index: 10;
}

.battles-filter-mode button.button-toggle {
  width: 100%;
  height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 14px;
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  background: var(--bg-card);
  cursor: pointer;
  transition: all 0.2s ease;
}

.battles-filter-mode button.button-toggle:hover {
  border-color: rgba(255, 188, 0, 0.3);
}

.battles-filter-mode button.button-toggle .button-text {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dim);
}

.battles-filter-mode button.button-toggle .button-text span {
  margin-left: 8px;
  font-size: 13px;
  font-weight: 800;
  color: var(--text-main);
}

.battles-filter-mode button.button-toggle svg {
  fill: var(--text-dim);
  transition: all 0.3s ease;
  width: 10px;
  height: 10px;
}

.battles-filter-mode.mode-open button.button-toggle {
  border-color: rgba(255, 188, 0, 0.4);
  background: rgba(255, 188, 0, 0.06);
}

.battles-filter-mode.mode-open button.button-toggle svg {
  transform: rotate(180deg);
  fill: var(--primary);
}

.battles-filter-mode .mode-menu {
  width: 100%;
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  opacity: 0;
  pointer-events: none;
  transform: translateY(-6px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.battles-filter-mode.mode-open .mode-menu {
  opacity: 1;
  pointer-events: auto;
  transform: translateY(0);
}

.battles-filter-mode .menu-inner {
  width: 100%;
  padding: 6px;
  border-radius: 12px;
  background: rgba(13, 13, 13, 0.96);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
}

.battles-filter-mode .menu-inner button {
  width: 100%;
  height: 38px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  border: none;
  background: transparent;
  border-radius: 8px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 700;
  color: var(--text-main);
  cursor: pointer;
  transition: background 0.2s ease, color 0.2s ease;
}

.battles-filter-mode .menu-inner button:hover {
  background: rgba(255, 188, 0, 0.08);
  color: var(--primary);
}

@container main (max-width: 600px) {
  .battles-filter-mode {
    width: 100%;
    margin-right: 0;
    margin-bottom: 8px;
  }
}

.battles-create .create-filters {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
}

.battles-create .filters-actions {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px;
  height: 40px;
  border-radius: 10px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
}

.battles-create .filters-cases {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 10px;
  background: rgba(255, 188, 0, 0.08);
  border: 1px solid rgba(255, 188, 0, 0.2);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--primary);
}

.battles-create .filters-cases span {
  font-size: 14px;
  font-weight: 800;
  color: var(--text-main);
}

.battles-create .filters-info {
  display: flex;
}

.battles-create button.button-type {
  height: 100%;
  min-width: 96px;
  padding: 0 18px;
  border: none;
  border-radius: 7px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: var(--text-dim);
  background: transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.battles-create button.button-type:hover {
  color: var(--text-main);
}

.battles-create button.button-type:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.battles-create button.button-type.button-active {
  color: #000;
  background: var(--primary);
}

.battles-create .filters-info {
  display: flex;
}

@container main (max-width: 600px) {
  .battles-create .filters-actions { flex: 1; }
  .battles-create button.button-type { flex: 1; }
}
</style>
