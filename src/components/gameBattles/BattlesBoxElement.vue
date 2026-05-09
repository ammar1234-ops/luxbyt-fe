<template>
  <div class="battles-box-element" v-bind:class="{ 'element-selected': battlesSelectedCount >= 1 }">
    <!-- <div class="battles-box-element" v-bind:class="{ 'element-selected': battlesSelectedCount >= 1 }" v-on:click="
      battlesBoxButton(box)"> -->
    <div class="ellipse"></div>
    <div class="element-name">
      {{ box.name }}
    </div>
    <div class="element-image" v-on:click="
      battlesBoxButton(box)">
      <img v-bind:src="unboxImagePath + '/public/img/' + box.slug + '.webp'" />
    </div>

    <div class="select-amount">
      <img src="@/assets/img/coins.webp" alt="icon" />
      <div class="amount-value">
        <span>{{ battlesFormatValue(box.amount).split(".")[0] }}</span>.{{
          battlesFormatValue(box.amount).split(".")[1] }}
      </div>
    </div>
    <div v-if="battlesSelectedCount > 0" class="element-count">
      <button v-on:click="battlesDecreaseButton()" class="button-decrease">
        <svg width="7" height="2" viewBox="0 0 7 2" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 2V0H7V2H0Z" />
        </svg>
      </button>
      {{ battlesSelectedCount }}
      <button v-on:click="battlesIncreaseButton()" class="button-increase">
        <svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5.0572 2.94779H8V5.1004H5.0572V8H2.9428V5.1004H0V2.94779H2.9428V0H5.0572V2.94779Z" />
        </svg>
      </button>
    </div>
    <div v-else class="element-select">

      <button v-on:click="battlesAddButton()" class="button-add">
        <div class="button-inner">ADD CASE</div>
      </button>
    </div>
    <!-- 
    <div class="element-info">

    </div> -->
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "BattlesBoxElement",
  props: ["box"],
  data() {
    return {
      unboxImagePath: process.env.VUE_APP_BACKEND_URL,
    };
  },
  methods: {
    ...mapActions([
      "battlesAddSelected",
      "battlesRemoveSelected",
      "battlesEmptySelected",
      "modalsSetData",
      "modalsSetShow",
    ]),
    battlesBoxButton(box) {
      if (this.modalsShow === null) {
        this.modalsSetData({ box: box });
        this.modalsSetShow('Box');
      }

    },
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    battlesAddButton() {
      this.battlesAddSelected(this.box);
    },
    battlesIncreaseButton() {
      this.battlesAddSelected(this.box);
    },
    battlesDecreaseButton() {
      this.battlesRemoveSelected(this.box);
    },
  },
  computed: {
    ...mapGetters(["battlesSelected", "modalsShow"]),
    battlesSelectedCount() {
      return this.battlesSelected.filter(
        (element) => element._id === this.box._id
      ).length;
    },
  },
};
</script>

<style scoped>
.battles-box-element {
  width: 100%;
  aspect-ratio: 10/9;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 12px;
  position: relative;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  z-index: 0;
  overflow: hidden;
  transition: border-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

/* Hover-only mild amber wash — same pattern as Home's FeaturedSkins cards. */
.battles-box-element::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at center, rgba(255, 188, 0, 0.05) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.4s ease;
  pointer-events: none;
  z-index: 0;
}

.battles-box-element:hover::before { opacity: 1; }

.battles-box-element:hover {
  border-color: rgba(255, 188, 0, 0.4);
  transform: translateY(-2px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 188, 0, 0.1);
}

/* Legacy ellipse: hide so the new wash isn't competing with the old amber blob */
.battles-box-element .ellipse {
  display: none;
}

.battles-box-element .element-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 130px;
  z-index: 1;
}

.battles-box-element .element-image {
  width: 100%;
  display: flex;
  justify-content: center;

  overflow: hidden;
  z-index: 1;
}

.battles-box-element .element-image img {
  width: 95%;

  size: cover;
  transition: transform 0.3s ease;
}

.battles-box-element:hover .element-image img {
  transform: scale(1.06);
}

.battles-box-element .element-name {
  width: 100%;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-main);
  z-index: 1;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.battles-box-element .element-select {
  width: 100%;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 8px;
  border-radius: 8px;
}

.battles-box-element .select-amount {
  height: 28px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.battles-box-element .select-amount img {
  width: 16px;
  height: 16px;
  margin-right: 0;
}

.battles-box-element .amount-value {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dim);
}

.battles-box-element .amount-value span {
  font-size: 15px;
  font-weight: 800;
  color: var(--text-main);
}

.battles-box-element .element-count button {
  z-index: 2;
}

.battles-box-element .element-select button.button-add {
  width: 100%;
  height: 100%;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.5px;
  color: #000;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border: none;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(255, 188, 0, 0.25);
  transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
}

.battles-box-element .element-select button.button-add:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
  box-shadow: 0 6px 18px rgba(255, 188, 0, 0.4);
}

.battles-box-element .element-count {
  width: 100%;
  height: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-radius: 8px;
  background: rgba(255, 188, 0, 0.1);
  border: 1px solid rgba(255, 188, 0, 0.25);
  padding: 5px;
  font-size: 14px;
  font-weight: 800;
  color: var(--primary);
}

.battles-box-element .element-count button.button-decrease,
.battles-box-element .element-count button.button-increase {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--bg-dark);
  border: none;
  cursor: pointer;
  transition: background 0.2s ease;
}

.battles-box-element .element-count button.button-decrease:hover,
.battles-box-element .element-count button.button-increase:hover {
  background: var(--bg-card);
}

.battles-box-element .element-count button.button-decrease svg,
.battles-box-element .element-count button.button-increase svg {
  fill: var(--primary);
  transition: fill 0.3s ease;
}
</style>
