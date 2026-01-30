<template>
  <div v-if="battlesShowFunding === true" class="create-funding">
    Set Funding Percentage
    <div class="funding-content">
      {{ battlesFunding }}
      <input v-model="battlesFunding" v-on:input="battlesSetFilterFunding(battlesFunding)" type="range" min="1"
        max="100" step="1" :style="gradientStyle" />
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "BattlesCreateFunding",
  props: ["battlesShowFunding"],
  data() {
    return {
      battlesFunding: 0,
    };
  },
  methods: {
    ...mapActions([
      "modalsSetShow",
      "modalsSetData",
      "battlesSetFilterPrivate",
      "battlesSetFilterAffiliate",
      "battlesSetFilterCursed",
      "battlesSetFilterTerminal",
      "battlesSetFilterFunding",
    ]),
    battlesPrivateToggle() {
      if (this.battlesFilterPrivate === true) {
        this.battlesSetFilterAffiliate(false);
      }
      this.battlesSetFilterPrivate(!this.battlesFilterPrivate);
    },
    battlesCursedToggle(value) {
      // if (value === true && localStorage.getItem('battlesInfoCursed') === null) {
      //     this.modalsSetData({ mode: 'cursed' });
      //     this.modalsSetShow('BattlesModes');
      //     localStorage.setItem('battlesInfoCursed', 1);
      // }

      this.battlesSetFilterCursed(value);
    },
    battlesTerminalToggle(value) {
      if (
        value === true &&
        localStorage.getItem("battlesInfoTerminal") === null
      ) {
        this.modalsSetData({ mode: "terminal" });
        this.modalsSetShow("BattlesModes");
        localStorage.setItem("battlesInfoTerminal", 1);
      }

      this.battlesSetFilterTerminal(value);
    },
  },
  computed: {
    ...mapGetters([
      "battlesFilterPrivate",
      "battlesFilterAffiliate",
      "battlesFilterCursed",
      "battlesFilterTerminal",
    ]),
    gradientStyle() {
      return `background-image: -webkit-gradient(linear, 0% 0%, 100% 0%, color-stop(${this.battlesFunding / 100
        }, rgb(0, 199, 77)), color-stop(${this.battlesFunding / 100
        }, rgb(25, 30, 39)));`;
    },
  },
};
</script>

<style scoped>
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

.battles-create button.button-toggle {
  width: 44px;
  height: 24px;
  position: relative;
  border-radius: 34px;
  background: #FD3B3166;
}

.battles-create button.button-toggle.button-active {
  background: #00C74D66;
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
  font-weight: 300;
  color: #fad776;
  background: #284654;
}

.battles-create .funding-content {
  display: flex;
  align-items: center;
  font-size: 13px;
}

.battles-create .funding-content input {
  width: 350px;
  height: 4px;
  margin-left: 10px;
  border-radius: 3px;
  -webkit-appearance: none;
  -moz-apperance: none;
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

@container main (max-width: 950px) {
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

@container main (max-width: 768px) {
  .battles-create button.button-add {
    width: calc(25% - 6px);
  }

  .battles-create .options-element {
    width: 100%;
    margin-right: 0 !important;
  }
}
</style>
