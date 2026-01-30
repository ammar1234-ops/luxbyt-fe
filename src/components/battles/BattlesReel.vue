<template>
  <div class="battles-reel">

    <div v-for="(item, index) in reel" v-bind:key="index" class="reel-element" v-bind:class="[
      'element-' + item.color,
      { 'element-active': index === pos }, { 'element-show': pos === 60 && running === false }
    ]">
      <div class="element-image">
        <IconItemBlue v-if="item.color === 'blue'" />
        <IconItemPurple v-else-if="item.color === 'purple'" />

        <IconItemRed v-else-if="item.color === 'red'" />

        <IconItemGreen v-else-if="item.color === 'green'" />

        <IconItemYellow v-else-if="item.color === 'gold'" />
        <IconItem v-else />
        <img v-bind:src="item.item.image" />
      </div>
      <div v-if="index === 60 && running === false" class="element-info">
        <span>{{ item.item.title ? item.item.title : 'title' }}</span>
        <span>{{ item.item.name }}</span>
        <div class="info-amount">
          <img src="@/assets/img/coins.webp" alt="icon" />
          <div class="amount-value">
            <span>{{
              battlesFormatValue(item.item.amountFixed).split(".")[0]
            }}</span>.{{ battlesFormatValue(item.item.amountFixed).split(".")[1] }}
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import IconItemBlue from "@/components/icons/IconItemBlue";
import IconItemPurple from "@/components/icons/IconItemPurple";
import IconItemGreen from "@/components/icons/IconItemGreen";
import IconItemRed from "@/components/icons/IconItemRed";
import IconItemYellow from "@/components/icons/IconItemYellow";
import IconItem from "@/components/icons/IconItem";


export default {
  name: "BattlesReel",
  components: {
    IconItemBlue,
    IconItemPurple,
    IconItemGreen,
    IconItemRed,
    IconItemYellow,
    IconItem
  },
  props: ["reel", "pos", "running"],
  methods: {
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
};
</script>

<style scoped>
.battles-reel {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding-top: 40px;
}

.battles-reel .reel-element {
  width: 100%;
  display: flex;
  /* flex-wrap: wrap; */
  flex-direction: column;
  justify-items: center;
  justify-content: center;
  align-items: center;

  opacity: 0.25;
}

.battles-reel .reel-element:last-child {
  margin-bottom: 0;
}

.battles-reel .reel-element.element-active {
  opacity: 1;
}

.battles-reel .reel-element.element-active.element-show .element-image img {
  transform: translate(-50%, calc(-50% - 50px)) scale(1.3);
  transition: 0.3s ease;
}

.battles-reel .reel-element.element-active.element-show .element-info {
  transform: translate(0, -40px);
  transition: 0.3s ease;
}

.battles-reel .element-image {
  width: 80%;
  max-width: 250px;
  height: 105px;
  display: flex;
  justify-content: center;
  position: relative;
}

.battles-game .element-image svg {
  flex-shrink: 0;
  margin-top: -30px;
}

.battles-reel .element-image img {
  width: 100%;
  max-width: 130px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  transition: transform 0.3s ease;
}

.battles-reel .reel-element.element-active .element-image img {
  transform: translate(-50%, -50%) scale(1.2);
}

.battles-reel .element-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.battles-reel .element-info span {
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
  font-size: 15px;
  font-weight: 600;
  color: #96D20E;
}

.battles-reel .info-amount {
  display: flex;
  align-items: center;
  margin-top: 3px;
}

.battles-reel .info-amount img {
  width: 18px;
  height: 18px;
  margin-right: 8px;
}

.battles-reel .amount-value {
  font-size: 11px;
  font-weight: 600;
  color: #bbbfd0;
}

.battles-reel .amount-value span {
  font-size: 14px;

  color: #ffffff;
}
</style>
