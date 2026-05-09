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
      return `background-image: linear-gradient(to right, #ffbc00 0%, #ffbc00 ${this.battlesFunding}%, rgba(255, 255, 255, 0.08) ${this.battlesFunding}%, rgba(255, 255, 255, 0.08) 100%);`;
    },
  },
};
</script>

<style scoped>
.battles-create .create-funding {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-top: 10px;
  padding: 14px 18px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
  background: rgba(255, 188, 0, 0.06);
  border: 1px solid rgba(255, 188, 0, 0.2);
}

.battles-create .funding-content {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  font-weight: 800;
  color: var(--text-main);
}

.battles-create .funding-content input {
  width: 350px;
  height: 6px;
  border-radius: 4px;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  background: rgba(255, 255, 255, 0.08);
  cursor: pointer;
}

.battles-create .funding-content input::-webkit-slider-thumb {
  width: 18px;
  height: 18px;
  -webkit-appearance: none;
  appearance: none;
  border-radius: 50%;
  background: var(--primary);
  cursor: pointer;
  border: 2px solid var(--bg-dark);
  box-shadow: 0 0 0 2px var(--primary);
}

.battles-create .funding-content input::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--primary);
  cursor: pointer;
  border: 2px solid var(--bg-dark);
  box-shadow: 0 0 0 2px var(--primary);
}

@container main (max-width: 600px) {
  .battles-create .create-funding {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .battles-create .funding-content input {
    width: 100%;
  }
}
</style>
