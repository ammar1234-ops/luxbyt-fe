<template>
    <div class="cases-item-element" v-bind:class="{
        'element-gold': item.item.amountFixed > 100000,
        'element-green': item.item.amountFixed > 20000 && item.item.amountFixed <= 100000,
        'element-red': item.item.amountFixed > 5000 && item.item.amountFixed <= 20000,
        'element-purple': item.item.amountFixed > 2500 && item.item.amountFixed <= 5000,
        'element-blue': item.item.amountFixed > 1000 && item.item.amountFixed <= 2500,
    }">

        <div class="ellipse"> </div>
        <div class="element-percentage"> {{ item.tickets / 1000 }}% </div>
        <div class="element-image">
            <img v-bind:src="item.item.image" />
        </div>
        <div class="element-info">
            <div class="element-title">
                {{ item.item.title ? item.item.title : 'title' }}</div>
            <div class="element-name">{{ item.item.name }}</div>
            <div class="element-price">
                <img src="@/assets/img/coins.webp" alt="coins-image">
                <div class="price-amount"><span>{{ unboxFormatValue(item.item.amountFixed).split('.')[0] }}</span>.{{
                    unboxFormatValue(item.item.amountFixed).split('.')[1] }}</div>
            </div>
        </div>

    </div>
</template>

<script>
export default {
    name: 'UnboxItemElement',
    props: ['item'],
    methods: {
        unboxFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    }
}
</script>

<style scoped>
.cases-item-element {
    width: 100%;
    aspect-ratio: 3/4;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 5%;
    align-items: center;
    padding-top: 5%;
    border-radius: 10px;
    background: #35343488;
    box-shadow: 0px 1px 1px 0px #000000a6;
}

.cases-item-element.element-gold {
    background: #aa9d6563;
}

.cases-item-element.element-green {
    background: #6a88464b;
}

.cases-item-element.element-red {
    background: #83212e59;
}

.cases-item-element.element-purple {
    background: #65126d48;
}

.cases-item-element.element-blue {
    background: #1d40915b;
}

.cases-item-element .ellipse {
    position: absolute;
    width: 40%;
    height: 40%;
    top: 10%;
    border-radius: 50%;
    background: #92b3c0;
    filter: blur(25px);
}


.cases-item-element.element-gold .ellipse {
    background: #c4a830;
}

.cases-item-element.element-green .ellipse {
    background: #7BC026;
}

.cases-item-element.element-red .ellipse {
    background: #c23949;
}

.cases-item-element.element-purple .ellipse {
    background: #d321c4;
}

.cases-item-element.element-blue .ellipse {
    background: #4b90ebef;
}

.cases-item-element .element-percentage {
    position: absolute;
    top: 10px;
    right: 14px;
    display: flex;
    font-size: 14px;
    color: #ddd;
}

.cases-item-element .element-image {
    width: 90%;
    height: 40%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: url("~@/assets/img/battles/bg-logo.svg");
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    margin-bottom: 5%;
  
    z-index: 0
}

.cases-item-element .element-image img {
    width: 100%;
}

.cases-item-element .element-info {
    width: 90%;
    height: 40%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2%;
    z-index: 2;
}

.cases-item-element .element-title {
    width: 100%;
    text-align: center;
    display: flex;
    justify-content: center;
    text-transform: capitalize;
    align-items: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 13px;
    margin-bottom: 2%;
    color: #ffbc00;
    gap: 3px;
}

.cases-item-element .element-name {
    width: 100%;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 15px;
    margin-bottom: 4%;
    color: #B4FF00;
}

.cases-item-element .element-price {
    display: flex;
    align-items: center;
    margin-bottom: 8px;
}

.cases-item-element .element-price img {
    width: 18px;
    margin-right: 5px;
}

.cases-item-element .price-amount {
    font-size: 12px;
    color: #fff;
}

.cases-item-element .price-amount span {
    font-size: 15px;
    color: #fff
}
</style>