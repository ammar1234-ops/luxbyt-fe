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
  /* width: calc(17% - 11.1px); */
  width: 100%;
  aspect-ratio: 10/9;
  /* height: 270px; */
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: 8px;
  position: relative;
  background: #0e1218;
  /* background: #181f28; */
  z-index: 0;
  overflow: hidden;
}

.battles-box-element:hover {
  border: 1px solid #b4ff00;
}

.battles-box-element .ellipse {
  position: absolute;
  width: 70%;
  height: 70%;
  top: 10%;
  background: #02C5FF4D;
  filter: blur(30px);
  border-radius: 30%;
  z-index: -1;
}

.battles-box-element:nth-child(6n) {
  margin-right: 0;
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
  font-size: 16px;
  font-weight: 600;
  color: #B4FF00;
  z-index: 1;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

}

.battles-box-element .element-select {
  width: 100%;
  height: 43px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 8px;
  border-radius: 5px;
  background: linear-gradient(180deg, #197470 0%, #23957c 100%);
}

.battles-box-element .select-amount {
  height: 28px;
  display: flex;
  align-items: center;
}


.battles-box-element .select-amount img {
  width: 21px;
  margin-right: 10px;
}

.battles-box-element .amount-value {
  font-size: 12px;

  color: #ddd;
}

.battles-box-element .amount-value span {
  font-size: 15px;

  color: #fff;
}

.battles-box-element .element-count button {
  z-index: 2;
}

.battles-box-element .element-select button.button-add {
  width: 100%;
  height: 100%;
  font-size: 13px;
  color: #fff;


  background: #9D6B26;
  backdrop-filter: blur(5.06938px);
  border-radius: 5.68911px;
}

.battles-box-element .element-count {
  width: 100%;
  height: 43px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  border-radius: 5px;
  background: linear-gradient(180deg, #197470 0%, #23957c 100%);
  padding: 7.5px;
  color: #fff;
}

.battles-box-element .element-count button.button-decrease,
.battles-box-element .element-count button.button-increase {
  width: 30px;
  height: 30px;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: color 0.3s ease;
  background: #151B21;
}

.battles-box-element .element-count button.button-decrease svg,
.battles-box-element .element-count button.button-increase svg {
  fill: #fff;
  transition: fill 0.3s ease;
}

.battles-box-element .element-count button.button-decrease:hover svg,
.battles-box-element .element-count button.button-increase:hover svg {
  fill: #fff;
}
</style>
