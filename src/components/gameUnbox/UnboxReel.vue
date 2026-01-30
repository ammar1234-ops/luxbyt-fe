<template>
    <div class="cases-reel">
        <div v-for="(item, index) in reel" v-bind:key="index" class="reel-element" v-bind:class="[
            'element-' + item.color,
            { 'element-active': index === pos },
            { 'bg-active': index === 60 && running === false }
        ]">
            <img v-bind:src="item.item.image" />
            <div v-if="index === 60 && running === false" class="element-info">
                <span>{{ item.item.name }}</span>
                <div class="info-amount">
                    <img src="@/assets/img/coins.webp" alt="icon" />
                    <div class="amount-value">
                        <span>{{ unboxFormatValue(item.item.amountFixed).split('.')[0] }}</span>.{{
                            unboxFormatValue(item.item.amountFixed).split('.')[1] }}
                    </div>
                </div>
            </div>
            <div v-bind:class="[{ 'test-active': index === 60 && running === false }]"></div>
        </div>
    </div>
</template>

<script>

export default {
    name: 'UnboxReel',
    props: [
        'reel',
        'pos',
        'running'
    ],
    methods: {
        unboxFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    }
}
</script>

<style scoped>
.cases-reel {
    height: 100%;
    display: flex;
    align-items: center
}

.cases-spinner.spinner-2 .cases-reel,
.cases-spinner.spinner-3 .cases-reel,
.cases-spinner.spinner-4 .cases-reel {
    width: 100%;
    flex-direction: column;
    padding-top: 50px;


}

.cases-reel .reel-element {
    width: 105px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-right: 25px;
    opacity: .25
}



.cases-spinner.spinner-2 .reel-element,
.cases-spinner.spinner-3 .reel-element,
.cases-spinner.spinner-4 .reel-element {
    width: 100%;
    flex-direction: row;

    margin-right: 0;
    margin-bottom: 40px;
}

.cases-reel .reel-element:last-child {
    margin-right: 0;
    margin-bottom: 0
}

.cases-reel .reel-element.element-active {
    opacity: 1
}

.cases-reel .reel-element img {
    width: 115px;
    /* width: 100%; */
    transition: all .2s ease
}

/* .cases-spinner.spinner-2 .reel-element img,
.cases-spinner.spinner-3 .reel-element img,
.cases-spinner.spinner-4 .reel-element img {
    width: 105px;
    width: 100%;
    transition: all .2s ease
} */

.cases-reel .reel-element.element-active img {
    transform: scale(1.15)
}

.cases-reel .element-info {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    margin-top: 10px
}



.cases-spinner.spinner-2 .element-info,
.cases-spinner.spinner-3 .element-info,
.cases-spinner.spinner-4 .element-info {
    width: auto;
    max-width: calc(100% - 115px);
    align-items: flex-start;
    margin-left: 15px
}

.cases-reel .element-info.slide-fade-enter-active {
    transition: all .3s ease
}

.cases-reel .element-info.slide-fade-enter-from {
    transform: translateY(-15px);
    opacity: 0
}

.cases-spinner.spinner-2 .element-info.slide-fade-enter-from,
.cases-spinner.spinner-3 .element-info.slide-fade-enter-from,
.cases-spinner.spinner-4 .element-info.slide-fade-enter-from {
    transform: translateX(-15px)
}

.cases-reel .element-info span {
    width: auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: center;
    font-size: 15px;
    font-weight: 600;
    color: #7AC62F
}

.cases-spinner.spinner-2 .element-info span,
.cases-spinner.spinner-3 .element-info span,
.cases-spinner.spinner-4 .element-info span {
    width: 100%;

}

.cases-reel .info-amount {
    display: flex;
    align-items: center;
    margin-top: 3px
}

.cases-reel .info-amount img {
    width: 18px;
    height: 18px;
    margin-right: 8px
}

.cases-reel .amount-value {
    font-size: 11px;
    font-weight: 600;
    color: #bbbfd0
}

.cases-reel .amount-value span {
    font-size: 14px;
  
    color: #fff
}

@container main (max-width: 768px) {

    .cases-spinner.spinner-3 .reel-element.bg-active,
    .cases-spinner.spinner-4 .reel-element.bg-active {
        flex-direction: column;
        transform: translateY(-20px);
        transition: 0.3s;
    }

    .cases-spinner.spinner-3 .reel-element .element-info,
    .cases-spinner.spinner-4 .reel-element .element-info {
        margin-left: 0;
        max-width: 100%;
        align-items: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;

    }
}

@container main (max-width: 450px) {

    .cases-spinner.spinner-2 .reel-element.bg-active {

        flex-direction: column;
        transform: translateY(-20px);
        transition: 0.3s;
    }

    .cases-spinner.spinner-2 .reel-element .element-info {
        margin-left: 0;
        max-width: 100%;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
    }

    .cases-spinner.spinner-3 .reel-element.bg-active,
    .cases-spinner.spinner-4 .reel-element.bg-active {
        flex-direction: column;
        transform: none;

    }

    .cases-spinner.spinner-3 .reel-element .element-info,
    .cases-spinner.spinner-4 .reel-element .element-info {
        display: none;
    }
}
</style>