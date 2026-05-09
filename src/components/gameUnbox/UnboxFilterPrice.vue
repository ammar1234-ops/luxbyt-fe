<template>
    <div class="unbox-filter-price" v-bind:class="{ 'price-open': unboxDropdown === true }">
        <button v-on:click="unboxToggleDropdown()" class="button-toggle">
            <div class="button-inner">
                <div class="inner-value">
                    <img src="@/assets/img/gem.png" alt="icon" />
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
    width: 200px;
    position: relative;
    z-index: 5;
    font-family: 'Outfit', sans-serif;
}

.unbox-filter-price button.button-toggle {
    width: 100%;
    height: 40px;
    position: relative;
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    background: var(--bg-card);
    cursor: pointer;
    transition: border-color 0.2s ease, background 0.2s ease;
}

.unbox-filter-price button.button-toggle:hover {
    border-color: rgba(255, 188, 0, 0.3);
}

.unbox-filter-price.price-open button.button-toggle {
    border-color: rgba(255, 188, 0, 0.4);
    background: rgba(255, 188, 0, 0.06);
}

.unbox-filter-price button.button-toggle .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 14px;
}

.unbox-filter-price button.button-toggle .button-inner svg {
    width: 9px;
    fill: var(--text-dim);
    transition: all 0.3s ease;
}

.unbox-filter-price.price-open button.button-toggle .button-inner svg {
    transform: rotate(180deg);
    fill: var(--primary);
}

.unbox-filter-price button.button-toggle .inner-value {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dim);
}

.unbox-filter-price button.button-toggle .inner-value img {
    width: 16px;
    height: 16px;
    margin-right: 4px;
}

.unbox-filter-price button.button-toggle .inner-value span {
    margin-left: 4px;
    font-size: 13px;
    font-weight: 800;
    color: var(--text-main);
}

.unbox-filter-price .price-menu {
    width: 100%;
    min-width: 150px;
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    opacity: 0;
    pointer-events: none;
    transform: translateY(-6px);
    transition: opacity 0.2s ease, transform 0.2s ease;
    z-index: 60;
}

.unbox-filter-price.price-open .price-menu {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
}

.unbox-filter-price .menu-inner {
    width: 100%;
    padding: 6px;
    background: rgba(13, 13, 13, 0.96);
    border-radius: 12px;
    border: 1px solid var(--glass-border);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
}

.unbox-filter-price .menu-inner button {
    width: 100%;
    height: 36px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 0 12px;
    border: none;
    border-radius: 8px;
    background: transparent;
    font-family: inherit;
    font-size: 12px;
    font-weight: 700;
    color: var(--text-main);
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;
}

.unbox-filter-price .menu-inner button:hover {
    background: rgba(255, 188, 0, 0.08);
    color: var(--primary);
}

@media (max-width: 768px) {

    div.unbox-filter-price {
        width: 44px;
        flex-shrink: 0;
    }

    .unbox-filter-price .button-toggle .button-inner {
        padding: 0 10px;
        justify-content: center;
        gap: 4px;
    }

    .unbox-filter-price .button-inner .inner-value .text,
    .unbox-filter-price .button-inner .inner-value span {
        display: none;
    }

    .unbox-filter-price .button-inner .inner-value img {
        margin-right: 0;
    }

    .unbox-filter-price .button-toggle .button-inner > svg {
        display: none;
    }

}
</style>