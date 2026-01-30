<template>
    <div class="filter-item-price" v-bind:class="{
        'price-open': upgraderDropdown === true
    }">
        <div class="price-title">PRICE RANGE:</div>
        <div class="price-dropdown">
            <button v-on:click="upgraderToggleDropdown()" class="dropdown-toggle">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="toggle-all"> {{ getFilterPrice }} </div>
                <svg width="11" height="8" viewBox="0 0 11 9" xmlns="http://www.w3.org/2000/svg" class="icon-toggle">
                    <path d="M5.5 9L10.2631 0.75H0.73686L5.5 9Z"></path>
                </svg>
            </button>
            <div class="dropdown-menu">
                <div class="menu-inner">
                    <button v-on:click="upgraderAmountButton('all')"><img src="@/assets/img/coins.webp"
                            alt="coins-image">
                        <div class="button-value"><span>ALL</span></div>
                    </button>
                    <button v-on:click="upgraderAmountButton('0 - 1')"><img src="@/assets/img/coins.webp"
                            alt="coins-image">
                        <div class="button-value"><span>0 - 1</span></div>
                    </button>
                    <button v-on:click="upgraderAmountButton('1 - 5')"><img src="@/assets/img/coins.webp"
                            alt="coins-image">
                        <div class="button-value"><span>1 - 5</span></div>
                    </button>
                    <button v-on:click="upgraderAmountButton('5 - 25')"><img src="@/assets/img/coins.webp"
                            alt="coins-image">
                        <div class="button-value"><span>5 - 25</span></div>
                    </button>
                    <button v-on:click="upgraderAmountButton('25 - 100')"><img src="@/assets/img/coins.webp"
                            alt="coins-image">
                        <div class="button-value"><span>25 - 100</span></div>
                    </button>
                    <button v-on:click="upgraderAmountButton('+100')"><img src="@/assets/img/coins.webp"
                            alt="coins-image">
                        <div class="button-value"><span>+100</span></div>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'UpgraderFilterPrice',
    data() {
        return {
            upgraderDropdown: false
        }
    },
    props: ['filterValue'],
    methods: {
        ...mapActions([
            'upgraderSetFilterAmount'
        ]),
        upgraderToggleDropdown() {
            this.upgraderDropdown = !this.upgraderDropdown;
        },
        upgraderAmountButton(value) {
            this.$emit('setFilterValue', value);
            this.upgraderToggleDropdown();
        }
    },
    computed: {
        ...mapGetters([
            'upgraderFilterAmount'
        ]),
        getFilterPrice() {
            let priceFilter = this.filterValue;
            if (priceFilter === "all") return "All";
            else if (priceFilter === '0 - 1') return "0 - 1"
            else if (priceFilter === '1 - 5') return "1 - 5"
            else if (priceFilter === '5 - 25') return "5 - 25"
            else if (priceFilter === '25 - 100') return "25 - 100"
            else if (priceFilter === '+100') return "+100"
        }
    },
    created() {
        let self = this;
        document.addEventListener('click', function (event) {
            if (!self.$el.contains(event.target) && self.upgraderDropdown == true) {
                self.upgraderToggleDropdown();
            }
        });
    }
}
</script>

<style scoped>
.filter-item-price {
    display: flex;
    align-items: center;
    margin-right: 25px
}

.filter-item-price .price-title {
    margin-right: 8px;
    font-size: 14px;
  
    color: #596076
}

.filter-item-price .price-dropdown {
    position: relative
}

.filter-item-price button.dropdown-toggle {
    display: flex;
    align-items: center
}

.filter-item-price button.dropdown-toggle img {
    width: 21px;
    margin-right: 8px
}

.filter-item-price button.dropdown-toggle .toggle-all {

    font-size: 14px;
  
    color: #fff
}

.filter-item-price button.dropdown-toggle .toggle-amount {
    font-size: 14px;
  
    color: #bbb
}

.filter-item-price button.dropdown-toggle .toggle-amount span {
    color: #fff
}

.filter-item-price button.dropdown-toggle svg {
    height: 9px;
    margin-left: 6px;
    fill: #fff;
    transition: all .3s ease
}

.filter-item-price.price-open button.dropdown-toggle svg {
    transform: rotate(180deg)
}

.filter-item-price .dropdown-menu {
    width: 150px;
    height: 0;
    position: absolute;
    top: 35px;
    left: 50%;
    transform: translate(-50%);
    overflow: hidden;
    transition: height .2s ease;
    z-index: 10
}

.filter-item-price.price-open .dropdown-menu {
    height: 183px
}

.filter-item-price .menu-inner {
    width: 100%;
    padding: 3px;
    border-radius: 5px;
    background: #2B2339;
    border: 1px solid #191e27
}

.filter-item-price .menu-inner button {
    width: 100%;
    height: 35px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 4px
}

.filter-item-price .menu-inner button:hover {
    background: #271f35
}

.filter-item-price .menu-inner button img {
    width: 21px;
    margin-right: 8px
}

.filter-item-price .button-value {
    font-size: 14px;
  
    color: #bbb
}

.filter-item-price .button-value span {
    color: #fff
}
</style>