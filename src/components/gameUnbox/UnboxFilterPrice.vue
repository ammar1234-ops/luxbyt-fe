<template>
    <div class="unbox-filter-price" v-bind:class="{ 'price-open': unboxDropdown === true }">
        <button v-on:click="unboxToggleDropdown()" class="button-toggle">
            <div class="button-inner">
                <div class="inner-value">
                    <img src="@/assets/img/coins.webp" alt="icon" />
                    <div class="text">Price Range:</div>

                    <span>{{ unboxFilterPrice }}</span>
                </div>
                <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M9.5176 1.66411e-06L0.482354 8.43375e-08C0.0547936 9.58042e-09 -0.16302 0.516304 0.143533 0.822859L4.66115 5.34052C4.8467 5.52607 5.15325 5.52607 5.33888 5.34052L9.8565 0.822861C10.163 0.516306 9.94516 1.73887e-06 9.5176 1.66411e-06Z" />
                </svg>
            </div>
        </button>
        <div class="price-menu">
            <div class="menu-inner">
                <button v-on:click="unboxPriceButton('ALL')">ALL</button>
                <button v-on:click="unboxPriceButton('0 - 10')">0 - 10</button>
                <button v-on:click="unboxPriceButton('10 - 50')">10 - 50</button>
                <button v-on:click="unboxPriceButton('50 - 200')">50 - 200</button>
                <button v-on:click="unboxPriceButton('+200')">+200</button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'UnboxFilterPrice',
    data() {
        return {
            unboxDropdown: false
        }
    },
    methods: {
        ...mapActions([
            'unboxSetFilterPrice'
        ]),
        unboxToggleDropdown() {
            this.unboxDropdown = !this.unboxDropdown;
            this.sortDropdown = false;
        },
        unboxPriceButton(value) {
            this.unboxSetFilterPrice(value);
            this.unboxToggleDropdown();
        }
    },
    computed: {
        ...mapGetters([
            'unboxFilterPrice'
        ])
    },
    created() {
        let self = this;
        document.addEventListener('click', function (event) {
            if (!self.$el.contains(event.target) && self.unboxDropdown == true) {
                self.unboxToggleDropdown();
            }
        });
    }
}
</script>

<style scoped>
.unbox-filter-price {
    width: 220px;
    position: relative;
    /* margin-right: 20px; */
    z-index: 5;
    background: #151A23;
    border: 1px solid #1c3a31;
    border-radius: 8px;
}

.unbox-filter-price button.button-toggle {
    width: 100%;
    height: 44px;
    position: relative;
    /* padding: 1px; */
    filter: drop-shadow(0px 1px 5px #0000001A);
}

.unbox-filter-price button.button-toggle .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;

}

.unbox-filter-price button.button-toggle .button-inner svg {
    width: 9px;
    fill: #bbbfd0;
    transition: all 0.3s ease;
}

.unbox-filter-price.price-open button.button-toggle .button-inner svg {
    transform: rotate(180deg);
}

.unbox-filter-price button.button-toggle .inner-value {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 600;
    color: #A4ABC0;
}

.unbox-filter-price button.button-toggle .inner-value img {
    width: 18px;
    height: 18px;
    margin-right: 6px;
}

.unbox-filter-price button.button-toggle .inner-value span {

    margin-left: 5px;
    font-size: 14px;
  
    color: #ffffff;
}

.unbox-filter-price .price-menu {
    width: 100%;
    min-width: 150px;
    height: 0;
    position: absolute;
    top: 51px;
    right: 0;
    overflow: hidden;
    transition: height 0.2s ease;
    z-index: -1;
}

.unbox-filter-price.price-open .price-menu {
    height: 237px;
}

.unbox-filter-price .menu-inner {
    width: 100%;
    background: #151A23;
    border-radius: 8px;
    border: 1px solid #1c3a31;
}

.unbox-filter-price .menu-inner button {
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 14px;
    font-size: 14px;
    font-weight: 600;
    color: #eee;
    /* border-bottom: 1px solid #1c3a31; */
    transition: all 0.3s ease;
}

.unbox-filter-price .menu-inner button:last-child {
    border-bottom: none;
}

.unbox-filter-price .menu-inner button:hover {
    background: #13425826;
}

@container main (max-width: 768px) {

    div.unbox-filter-price {
        width: 63px;

    }

    .unbox-filter-price .button-inner .inner-value .text,
    .unbox-filter-price .button-inner .inner-value span,
    .b {
        display: none;
    }


}
</style>