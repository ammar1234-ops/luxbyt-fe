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
  margin-top: 70px;
  width: 100%;

}

.battles-create .create-cases {
  width: 100%;
  display: grid;
  justify-content: center;
  grid-template-columns: repeat(4, minmax(100px, 350px));
  gap: 8px;
  margin-top: 15px;
  padding: 8px;
  border-radius: 8px;
  backdrop-filter: blur(5px);
  background: #0E1318;
}

.battles-create button.button-add {
  width: 100%;
  aspect-ratio: 10/9;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 300;
  color: #9D6B26;
  background: #151A23;
  border: 1px solid #151A23;


}

.battles-create button.button-add span {
  margin-top: 10px;
  background: #232B3A;
  border-radius: 3px;
  width: 80px;
}

.battles-create button.button-add .button-inner {
  width: 80px;
  height: 80px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 8px;
  background: #232B3A;

  border: 1px solid #151A23;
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
  background: #232B3A;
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
