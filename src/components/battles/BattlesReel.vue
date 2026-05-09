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
          <img src="@/assets/img/gem.png" alt="icon" />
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
  gap: 2px;
  margin-top: 6px;
  font-family: 'Outfit', sans-serif;
}

/* Title (sub-label) — small uppercase dim */
.battles-reel .element-info span:first-child {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.4px;
  color: var(--text-dim);
  text-transform: uppercase;
}

/* Item name — bold white, truncates at ~10 chars */
.battles-reel .element-info span:nth-child(2) {
  max-width: 110px;
  font-size: 13px;
  font-weight: 700;
  color: var(--text-main);
  letter-spacing: 0.2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
}

.battles-reel .info-amount {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 3px;
}

.battles-reel .info-amount img {
  width: 14px;
  height: 14px;
  margin-right: 0;
}

.battles-reel .amount-value {
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 800;
  color: var(--primary);
}

/* Decimals match the integer style — one continuous number */
.battles-reel .amount-value span {
  font-size: inherit;
  font-weight: inherit;
  color: inherit;
}

@media (max-width: 1024px) {
  .battles-reel .element-info span:nth-child(2) {
    max-width: 95px;
    font-size: 12px;
  }
  .battles-reel .info-amount img { width: 12px; height: 12px; }
  .battles-reel .amount-value { font-size: 12px; }
}

@media (max-width: 768px) {
  .battles-reel .element-info span:first-child { font-size: 9px; }
  .battles-reel .element-info span:nth-child(2) {
    max-width: 80px;
    font-size: 11px;
  }
  .battles-reel .info-amount img { width: 11px; height: 11px; }
  .battles-reel .amount-value { font-size: 11px; }
}

@media (max-width: 480px) {
  .battles-reel .element-info span:nth-child(2) { max-width: 70px; }
}
</style>
