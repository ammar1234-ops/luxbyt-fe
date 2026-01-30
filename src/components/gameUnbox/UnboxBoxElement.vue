<template>
    <router-link class="cases-box-element"
        v-bind:class="{ 'green': box.categories.indexOf('50-50') === 1, 'red': box.categories.indexOf('high risk') === 1 }"
        v-bind:to="'/cases/' + box._id">
        <div class="ellipse"></div>
        <div class="element-image">
            <img v-bind:src="unboxImagePath + '/public/img/' + box.slug + '.webp'" />
        </div>
        <img class='logo-img' v-bind:src="logoSrc" />

        <div class="element-info">
            <div class="element-name"> {{ box.name }}</div>
            <div class="element-amount">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="amount-value">
                    <span>{{ unboxFormatValue(box.amount).split('.')[0] }}</span>.{{
                        unboxFormatValue(box.amount).split('.')[1] }}
                </div>
            </div>
        </div>
    </router-link>
</template>

<script>
export default {
    name: 'UnboxBoxElement',
    props: [
        'box'
    ],
    data() {
        return {
            unboxImagePath: process.env.VUE_APP_BACKEND_URL
        }
    },
    computed: {
        logoSrc() {
            if (this.box.categories.indexOf('high risk') === 1) {
                return require('@/assets/img/battles/red.svg');
            } else if (this.box.categories.indexOf('50-50') === 1) {
                return require('@/assets/img/battles/green.svg');
            } else if (this.box.categories.indexOf('low risk') === 1) {
                return require('@/assets/img/battles/blue.svg');

            } else {
                return require('@/assets/img/battles/gold.svg');
            }
        }
    },
    methods: {
        unboxFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    }
}
</script>

<style scoped>
a.cases-box-element {
    width: 100%;
    aspect-ratio: 20/17;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2%;
    align-items: center;
    position: relative;
    overflow: hidden;
}

/* 
a.cases-box-element.red {
    background: #181C28;
    border-bottom: 2px solid #E30446;
}

a.cases-box-element.green {
    background: #181C28;
    border-bottom: 2px solid #13FF02a4;
} */

a.cases-box-element .ellipse {
    position: absolute;
    width: 91px;
    height: 101px;
    top: 10%;
    background: #02c4ff54;
    filter: blur(15px);
    border-radius: 30%;
}


a.cases-box-element.red .ellipse {
    background: #E304464D;

}

a.cases-box-element.green .ellipse {
    background: #13FF024D;
}

/* 
a.cases-box-element:hover {
    background: #aae7aa0c;
} */

a.cases-box-element .logo-img {
    position: absolute;
    width: 91px;
    height: 101px;
    top: 10%;
    opacity: 0.1;
    mix-blend-mode: color-dodge;
}

a.cases-box-element .element-info {
    width: 90%;
    height: 23%;
    display: flex;
    flex-direction: column;
    gap: 10%;
    align-items: center;
    text-shadow: 1px 1px 2px black;
}


a.cases-box-element .element-image {
    display: flex;
    width: 100%;
    position: relative;
    background-position: center;
    background-repeat: no-repeat;
}

a.cases-box-element .element-image img {
    width: 100%;
    opacity: 1;
    transition: transform .3s ease;

}

a.cases-box-element:hover .element-image img {
    transform: scale(1.06)
}

/* a.cases-box-element:hover .element-name {
    transform: scale(1.3)
} */

a.cases-box-element .element-name {
    font-size: 17px;
    width: 65%;
    /* height: 40px; */
    /* background-image: linear-gradient(to right, #71B280 0%, #134E5E 51%, #71B280 100%); */
    transition: 0.5s;
    background-size: 200% auto;
    border-radius: 10px;
    font-family: ADLaM Display;
    text-align: center;
    align-content: center;
    text-overflow: ellipsis;
    font-weight: 400;
    /* color: #acdd3b; */
    color: #ffffff;
}

a.cases-box-element:hover .element-name {
    background-position: right center;

}


a.cases-box-element .element-amount {
    width: 35%;
    height: 23px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 5px;
}

a.cases-box-element .element-amount img {
    width: 18px;
    margin-right: 10px
}

a.cases-box-element .amount-value {
    font-size: 15px;
  
    color: #fff;
}

a.cases-box-element .amount-value span {
    font-size: 15px;
  
    color: #fff;
}
</style>