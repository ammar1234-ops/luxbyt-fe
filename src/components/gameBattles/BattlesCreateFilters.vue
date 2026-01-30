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
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;
  background: #0E1318;
}

.battles-filter-mode button.button-toggle .button-text {
  font-size: 14px;
  font-weight: 300;
  color: #EEEEEE;
}

.battles-filter-mode button.button-toggle .button-text span {
  margin-left: 8px;
  color: #fff;
}

.battles-filter-mode button.button-toggle svg {
  fill: #99a4b9;
  transition: all 0.3s ease;
  width: 10px;
  height: 10px;
}

.battles-filter-mode.mode-open button.button-toggle svg {
  transform: rotate(180deg);
}

.battles-filter-mode .mode-menu {
  width: 100%;
  height: 0;
  position: absolute;
  top: 52px;
  left: 0;
  overflow: hidden;
  transition: height 0.2s ease;
}

.battles-filter-mode.mode-open .mode-menu {
  height: 384px;
}

.battles-filter-mode .menu-inner {
  width: 100%;
  padding: 3px;
  border-radius: 5px;
  background: #0E1318;
}

.battles-filter-mode .menu-inner button {
  width: 100%;
  height: 47px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  border-radius: 5px;
  font-size: 12px;

  color: #fff;
  transition: 0.3s ease;
}

.battles-filter-mode .menu-inner button:hover {
  background: #191d26;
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
  margin-top: 20px;
}

.battles-create .filters-actions {
  display: flex;
}

.battles-create .filters-cases {
  width: calc(100% - 435px);
  display: flex;
  justify-content: flex-end;
  align-items: center;
  font-size: 14px;
  font-weight: 300;
  color: #EEEEEE;
}

.battles-create .filters-cases span {
  margin-left: 4px;
  font-size: 20px;
  color: #fff;
}

.battles-create .filters-info {
  display: flex;
}

.battles-create button.button-type {
  height: 44px;
  margin-right: 12px;
  padding: 0 16px;
  border-radius: 5px;

  font-size: 14px;
  font-weight: 300;
  color: #EEEEEE;
  background: #0E1318;
  transition: fill 0.3s ease;
}

.battles-create button.button-type:last-of-type {
  margin-right: 0;
}

.battles-create button.button-type:hover {
  color: #fff;
}

.battles-create button.button-type.button-active {
  color: #fff;
  background: #232B3A;
  transition: fill 0.3s ease;
}

.battles-create .filters-info {
  display: flex;
}

.battles-create .create-cases {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin-top: 15px;
  padding: 8px 8px 0 8px;
  border-radius: 8px;
  background: #1c202c;
}

.battles-create button.button-add {
  width: calc(20% - 6.4px);
  height: 270px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 8px;
  margin-right: 8px;
  border-radius: 8px;
  font-size: 14px;

  color: #EEEEEE;
  background: #151A23;
}

.battles-create button.button-add span {
  margin-top: 10px;
}

.battles-create button.button-add .button-inner {
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  border: 1px solid #262c3a;
}

.battles-create button.button-add .button-inner svg {
  fill: #767c8b;
  transition: fill 0.3s ease;
}

.battles-create button.button-add:hover .button-inner svg {
  fill: #fff;
}

.battles-create .create-options {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin-top: 7px;
}

.battles-create .options-element {
  width: calc(33.33% - 8px);
  display: flex;
  align-items: center;
  margin-top: 8px;
  margin-right: 12px;
  padding: 15px 20px;
  border-radius: 8px;
  background: #1c202c;
}

.battles-create .options-element:nth-child(3n) {
  margin-right: 0;
}

.battles-create .options-element svg {
  width: 28px;
  height: 28px;
  margin-right: 20px;
}

.battles-create .options-element.element-crazy svg {
  fill: #fd3b31;
}

.battles-create .options-element.element-funding svg {
  fill: #00c74d;
}

.battles-create .options-element.element-private svg {
  fill: #67c4f8;
}

.battles-create .element-text {
  width: calc(100% - 102px);
  display: flex;
  flex-direction: column;
  margin-right: 10px;
  font-size: 12px;

  color: #767c8b;
}

.battles-create .element-text span {
  font-size: 15px;
  color: #fff;
}

.battles-create button.button-toggle.button-active {
  background: #232B3A;
}

.battles-create button.button-toggle .toggle-slider {
  width: 18px;
  height: 18px;
  position: absolute;
  left: 3px;
  bottom: 3px;
  border-radius: 50%;
  background: #fd3b31;
  transition: all 0.3s ease;
}

.battles-create button.button-toggle.button-active .toggle-slider {
  transform: translateX(20px);
  background: #00c74d;
}

.battles-create .create-funding {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 10px;
  padding: 15px 20px;
  border-radius: 8px;
  font-size: 15px;

  color: #fff;
  background: #1c202c;
}

.battles-create .funding-content {
  display: flex;
  align-items: center;
  font-size: 13px;
}

.battles-create .funding-content input {
  width: 350px;
  height: 6px;
  margin-left: 10px;
  border-radius: 3px;
  -webkit-appearance: none;
  -moz-apperance: none;
  background: #191e27;
  border: 1px solid #262c3a;
}

.battles-create .funding-content input::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  -webkit-appearance: none;
  appearance: none;
  border-radius: 100%;
  background: #00c74d;
  cursor: pointer;
}

.battles-create .funding-content input::-moz-range-thumb {
  width: 16px;
  height: 16px;
  border-radius: 100%;
  background: #00c74d;
  cursor: pointer;
}

@container main (max-width: 1100px) {
  .battles-create .options-element {
    width: calc(50% - 6px);
  }

  .battles-create .options-element:nth-child(3n) {
    margin-right: 12px;
  }

  .battles-create .options-element:nth-child(2n) {
    margin-right: 0;
  }
}

@container main (max-width: 950px) {
  .battles-create button.button-add {
    width: calc(25% - 6px);
  }

  .battles-create .options-element {
    width: 100%;
    margin-right: 0 !important;
  }
}

@container main (max-width: 750px) {
  .battles-create button.button-add {
    width: calc(33.33% - 5.33px);
  }
}

@container main (max-width: 600px) {
  .battles-create .filters-cases {
    width: auto;
  }

  .battles-create button.button-add {
    width: calc(50% - 4px);
  }
}
</style>
