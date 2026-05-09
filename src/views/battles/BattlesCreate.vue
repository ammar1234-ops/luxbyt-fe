<template>
  <div class="battles-create">
    <BattlesHeaderCreate />
    <BattlesCreateFilters />
    <div class="create-cases">
      <button v-on:click="modalsSetShow('BattlesSelect')" class="button-add">
        <div class="button-inner">
          <svg xmlns="http://www.w3.org/2000/svg" height="1em" viewBox="0 0 448 512">
            <path
              d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32V224H48c-17.7 0-32 14.3-32 32s14.3 32 32 32H192V432c0 17.7 14.3 32 32 32s32-14.3 32-32V288H400c17.7 0 32-14.3 32-32s-14.3-32-32-32H256V80z">
            </path>
          </svg>
        </div>
        <span>ADD CASE</span>
      </button>

      <BattlesBoxElement v-for="box of battlesGetBoxes" v-bind:key="box._id" v-bind:box="box" />
    </div>
    <BattlesCreateFooter v-bind:battlesShowFunding="battlesShowFunding" @toggleFunding="toggleFunding" />
    <BattlesCreateFunding v-bind:battlesShowFunding="battlesShowFunding" />
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import BattlesHeaderCreate from "@/components/gameBattles/BattlesHeaderCreate";
import BattlesCreateFilters from "@/components/gameBattles/BattlesCreateFilters";
import BattlesCreateFooter from "@/components/gameBattles/BattlesCreateFooter";
import BattlesBoxElement from "@/components/gameBattles/BattlesBoxElement";
import BattlesCreateFunding from "@/components/gameBattles/BattlesCreateFunding";

export default {
  name: "BattlesCreate",
  components: {
    BattlesHeaderCreate,
    BattlesCreateFilters,
    BattlesCreateFooter,
    BattlesBoxElement,
    BattlesCreateFunding,
  },
  data() {
    return {
      battlesShowFunding: false,
    };
  },
  methods: {
    ...mapActions(["modalsSetShow", "battlesResetFilter"]),
    toggleFunding(valu) {
      this.battlesShowFunding = !this.battlesShowFunding;
    },
  },
  computed: {
    ...mapGetters(["battlesSelected"]),
    battlesGetBoxes() {
      let boxes = [];

      for (const box of this.battlesSelected) {
        if (boxes.some((element) => element._id === box._id) === false) {
          boxes.push(box);
        }
      }

      boxes.sort(function (a, b) {
        return b.amount - a.amount;
      });

      return boxes;
    },
    setBattlesShowFunding() {
      this.battlesShowFunding = !this.battlesShowFunding;
    },
  },
  beforeRouteLeave(to, from, next) {
    this.battlesResetFilter();
    next();
  },
};
</script>

<style scoped>
.battles-create {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  font-family: 'Outfit', sans-serif;
}

.battles-create .create-cases {
  width: 100%;
  display: grid;
  justify-content: center;
  grid-template-columns: repeat(4, minmax(100px, 350px));
  gap: 12px;
  margin-top: 16px;
  padding: 14px;
  border-radius: 14px;
  background: rgba(13, 13, 13, 0.6);
  border: 1px solid var(--glass-border);
}

.battles-create button.button-add {
  width: 100%;
  aspect-ratio: 10/9;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 12px;
  border-radius: 12px;
  border: 1px dashed var(--glass-border);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: var(--text-dim);
  background: rgba(255, 255, 255, 0.02);
  cursor: pointer;
  transition: all 0.2s ease;
}

.battles-create button.button-add:hover {
  border-color: rgba(255, 188, 0, 0.4);
  color: var(--primary);
  background: rgba(255, 188, 0, 0.05);
}

.battles-create button.button-add span {
  margin-top: 0;
  background: transparent;
  border-radius: 0;
  width: auto;
}

.battles-create button.button-add .button-inner {
  width: 64px;
  height: 64px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  background: rgba(255, 188, 0, 0.08);
  border: 1px solid rgba(255, 188, 0, 0.2);
  transition: all 0.2s ease;
}

.battles-create button.button-add .button-inner svg {
  fill: var(--primary);
  width: 24px;
  height: 24px;
  transition: transform 0.2s ease;
}

.battles-create button.button-add:hover .button-inner {
  background: rgba(255, 188, 0, 0.15);
  border-color: rgba(255, 188, 0, 0.4);
}

.battles-create button.button-add:hover .button-inner svg {
  transform: scale(1.1);
}

.battles-create .create-options {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin-top: 7px;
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
  background: #1a1a1a;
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
  background: #1a1a1a;
}

@container main (max-width: 1100px) {
  .battles-create .create-cases {
    grid-template-columns: repeat(3, minmax(100px, 350px));
  }
}

@container main (max-width: 1024px) {
  .battles-create {
    margin-top: 30px;
    width: 100%;
  }


  .battles-create .options-element {
    width: calc(50% - 6px);
  }

  .battles-create .options-element:nth-child(6n) {
    margin-right: 12px;
  }

  .battles-create .options-element:nth-child(5n) {
    margin-right: 0;
  }
}



@container main (max-width: 900px) {
  .battles-create .create-cases {
    grid-template-columns: repeat(2, minmax(100px, 350px));
  }
}

@container main (max-width: 768px) {
  .battles-create {
    margin-top: 10px;
    width: 100%;
  }


}

@container main (max-width: 600px) {
  .battles-create .create-cases {
    grid-template-columns: repeat(1, minmax(100px, 350px));
  }
}

@container main (max-width: 950px) {

  .battles-create .options-element {
    width: 100%;
    margin-right: 0 !important;
  }
}
</style>
