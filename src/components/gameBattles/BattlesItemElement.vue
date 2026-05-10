<template>
  <div class="item-element-wrapper">
    <div class="battles-item-element" v-bind:class="['element-' + item.color]">
      <div class="ellipse"> </div>
      <div class="ellipse-logo"><img src="~@/assets/img/battles/bg-logo.svg" style="width:50%;" /></div>

      <div class="inner-image">
        <img v-bind:src="item.item.image" />
      </div>
      <div class="element-inner">
        <div class="inner-title">{{ item.item.title ? item.item.title : 'title' }}</div>
        <div class="inner-name">{{ item.item.name }}</div>

        <div class="inner-price">
          <img src="@/assets/img/coins.webp" alt="icon" />
          <div class="price-amount">
            <span>{{
              unboxFormatValue(item.item.amountFixed).split(".")[0]
            }}</span>.{{ unboxFormatValue(item.item.amountFixed).split(".")[1] }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "BattlesItemElement",
  props: ["item"],
  methods: {
    unboxFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
};

</script>

<style scoped>
.item-element-wrapper {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  container-type: inline-size;
  container-name: item-wrapper;
}

.battles-item-element {
  width: 100%;
  max-width: 270px;
  height: 125px;
  border-bottom-width: 2.4px;
  border-radius: 8px;
  position: relative;
  display: grid;
  grid-template-columns: 108px calc(100% - 113px);
  gap: 5px;
  align-items: center;
  justify-content: left;
  padding: 0 7px;

  background: rgba(13, 13, 13, 0.53);
  border: 1px solid var(--glass-border);
  box-shadow: 0px 1px 1px 0px #000000a6;
}

.battles-item-element .ellipse {
  position: absolute;
  width: 60%;
  height: 60px;
  left: 10%;
  border-radius: 50%;
  background: #92b3c06e;
  /* opacity: 0.7; */
  filter: blur(20px);
}

.battles-item-element .ellipse-logo {
  position: absolute;
  width: 180px;

  left: 25%;

}

/*yellow*/
.battles-item-element.element-gold {
  background: #b4a66471;
}

.battles-item-element.element-gold .ellipse {
  background: #d6d449f3;
}

/*green*/
.battles-item-element.element-green {
  background: #6a88464d;
}

.battles-item-element.element-green .ellipse {
  background: #86cf2c;
}

/*red*/
.battles-item-element.element-red {
  background: #83212e59;
}

.battles-item-element.element-red .ellipse {
  background: #f52840;
}



/*purple*/
.battles-item-element.element-purple {
  background: #65126d48;
}

.battles-item-element.element-purple .ellipse {
  background: #ff02d9b7;
}

/*blue*/
.battles-item-element.element-blue {
  background: #1f408d3a;
}

.battles-item-element.element-blue .ellipse {
  background: #4b90eba6;
}

.battles-item-element .element-inner {
  position: relative;
  height: 100%;
  justify-content: center;
  gap: 3px;
  display: flex;
  flex-direction: column;
}

.battles-item-element .inner-image {
  border-radius: 42px;
  z-index: 0;
}

.battles-item-element .inner-image img {
  width: 100%;
  height: 100%;
}

.battles-item-element .inner-title {
  width: 100%;
  gap: 3px;
  text-transform: capitalize;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 11px;
  font-weight: 500;
  color: var(--text-dim);
}

.battles-item-element .inner-name {
  width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-main);
}

.battles-item-element .inner-price {
  display: flex;
  align-items: center;
}

.battles-item-element .inner-price img {
  width: 18px;
  height: 18px;
  margin-right: 5px;
}

.battles-item-element .price-amount {
  font-size: 13px;

  color: #bbb;
}

.battles-item-element .price-amount span {
  font-size: 15px;

  color: #fff;
}

@container item-wrapper (max-width: 200px) {
  .battles-item-element {
    width: 100%;
    height: 170px;
    display: grid;
    grid-template-columns: 100%;
    grid-template-rows: 80px calc(170px - 100px);
    justify-items: center;
    padding: 7px 0;
  }

  .battles-item-element .ellipse {

    width: 70%;
    height: 60%;
    left: auto;
    top: 10%;

  }

  .battles-item-element .ellipse-logo {
    position: absolute;
    width: 120%;
    left: 20%;
  }

  .battles-item-element .inner-image {
    justify-content: center;
    align-content: center;
    height: 100%;
  }

  .battles-item-element .element-inner {
    width: 100%;
  }

  .battles-item-element .element-inner .inner-title,
  .battles-item-element .element-inner .inner-name,
  .battles-item-element .element-inner .inner-price {
    justify-content: center;
    text-align: center;
  }
}
</style>
