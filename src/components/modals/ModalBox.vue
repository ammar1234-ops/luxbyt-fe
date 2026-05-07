<template>
    <div class="modal-box">
        <button v-on:click="modalsSetShow(null)" class="button-close">
            <div class="button-inner">
                <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z">
                    </path>
                </svg>
                CLOSE
            </div>
        </button>
        <div class="box-header">
            <div class="header-info">
                <img v-bind:src="unboxImagePath + '/public/img/' + modalsData.box.slug + '.webp'" />
                <div class="info-text">
                    <div class="text-name">{{ modalsData.box.name }}</div>
                    <div class="text-amount">
                        <img src="@/assets/img/coins.webp" alt="icon" />
                        <div class="amount-value">
                            <span>{{ modalFormatValue(modalsData.box.amount).split('.')[0] }}</span>.{{
                                modalFormatValue(modalsData.box.amount).split('.')[1] }}
                        </div>
                    </div>
                </div>
            </div>
            <div class="header-title">CASE CONTAINS</div>
        </div>
        <div class="box-items">

            <UnboxItemElement v-for="(item, index) in battlesGetBoxItems" v-bind:key="index" v-bind:item="item" />

        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import IconClose from '@/components/icons/IconClose';
import UnboxItemElement from '@/components/gameUnbox/UnboxItemElement';

export default {
    name: 'ModalBox',
    components: {
        IconClose,
        UnboxItemElement
    },
    data() {
        return {
            unboxImagePath: process.env.VUE_APP_BACKEND_URL
        }
    },
    methods: {
        ...mapActions([
            'modalsSetShow'
        ]),
        modalFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    },
    computed: {
        ...mapGetters([
            'socketUnbox',
            'socketBattles',
            'modalsData'
        ]),
        battlesGetBoxItems() {
            // let items = this.modalsData.box.items;
            let items = [...this.modalsData.box.items]; // for arrays

            // let pos = 0;

            // for (let item of items) {
            //     pos = pos + item.tickets;

            //     if (pos < 1000 - 1) { item.color = 'yellow'; }
            //     else if (pos < 5000 - 1) { item.color = 'red'; }
            //     else if (pos < 20000 - 1) { item.color = 'green'; }
            //     else if (pos < 50000 - 1) { item.color = 'purple'; }
            //     else { item.color = 'blue'; }
            // }
            // console.log(items);
            items.sort((a, b) => {
                return b.item.amountFixed - a.item.amountFixed;
            })
            return items;
        }
    }
}
</script>

<style scoped>
.modal-box {

    max-width: 1020px;
    position: relative;
    padding: 0 12px 12px 12px;
    border-radius: 18px;
    background:#0D1318;
    /* border: 1px solid #0a273f; */
}

.modal-box button.button-close {
    /* width: 46px; */
    height: 34px;
    position: absolute;
    top: 15px;
    right: 15px;
    z-index: 1;
}

.modal-box button.button-close .button-inner {
    width: 100%;
    height: 27px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 16px;
    font-size: 12px;
    color: #ffbc00;

}

.modal-box button.button-close .button-inner svg {
    margin-right: 8px;
    fill: #ffbc00;
    transition: all 0.3s ease;
}

.modal-box button.button-close:hover .button-inner svg {
    fill: #ffffff;
}

.modal-box .box-header {
    width: 100%;
    height: 87px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal-box .box-header:after {
    content: '';
    width: 100%;
    height: 1px;
    position: absolute;
    bottom: 0;
    left: 0;
    background: linear-gradient(90deg, #61F16D26 0%, #40B61CA1 100%);
}

.modal-box .header-info {
    position: absolute;
    top: 50%;
    left: 0;
    display: flex;
    align-items: center;
    transform: translate(0, -50%);
}

.modal-box .header-info img {
    height: 60px;
}

.modal-box .info-text {
    display: flex;
    flex-direction: column;
    margin-left: 18px;
}

.modal-box .text-name {
    font-size: 16px;
  
    color: #8de725;
}

.modal-box .text-amount {
    display: flex;
    align-items: center;
    margin-top: 3px;
}

.modal-box .text-amount img {
    width: 18px;
    height: 18px;
    margin-right: 8px;
}

.modal-box .amount-value {
    font-size: 12px;
    font-weight: 600;
    color: #bbbfd0;
}

.modal-box .amount-value span {
    font-size: 15px;
  
    color: #ffffff;
}

.modal-box .header-title {
    font-weight: 600;
    font-size: 26px;
    color: #ffbc00;
}

.modal-box .box-items {
    width: 100%;
    /* display: flex; */
    display: grid;
    grid-template-columns: repeat(5, minmax(100px, 300px));
    gap: 8px;

    margin-top: 10px;
}

@media only screen and (max-width: 1024px) {
    .modal-box {
        width: 748px;
    }

    .modal-box .box-items {
        grid-template-columns: repeat(4, minmax(100px, 300px));
    }
}

@media only screen and (max-width: 768px) {

    .modal-box {
        width: calc(100vw - 20px);
        padding: 0 10px 20px 10px;
    }

    .modal-box .info-text {
        display: none;
    }

    .modal-box .box-items {
        grid-template-columns: repeat(3, minmax(100px, 300px));
    }
}

@media only screen and (max-width: 450px) {
    .modal-box .box-items {

        grid-template-columns: repeat(2, minmax(100px, 300px));
    }
}
</style>