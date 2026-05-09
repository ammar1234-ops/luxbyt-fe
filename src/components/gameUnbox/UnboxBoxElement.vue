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
                <img src="@/assets/img/gem.png" alt="icon" />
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
    gap: 8px;
    align-items: center;
    padding: 14px 12px;
    position: relative;
    overflow: hidden;
    border-radius: 16px;
    background: var(--bg-card);
    border: 1px solid var(--glass-border);
    text-decoration: none;
    font-family: 'Outfit', sans-serif;
    transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275),
                border-color 0.25s ease,
                box-shadow 0.25s ease;
}

/* Hover-only mild amber wash — same pattern as Home's FeaturedSkins cards. */
a.cases-box-element::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at center, rgba(255, 188, 0, 0.05) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.4s ease;
    pointer-events: none;
    z-index: 0;
}

a.cases-box-element:hover::before { opacity: 1; }

a.cases-box-element:hover {
    transform: translateY(-4px);
    border-color: rgba(255, 188, 0, 0.4);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 20px rgba(255, 188, 0, 0.1);
}

/* The cyan "ellipse" blob is now redundant with the new ambient backdrop —
   keep it transparent so the legacy markup doesn't cause a doubled glow. */
a.cases-box-element .ellipse {
    display: none;
}

a.cases-box-element .logo-img {
    position: absolute;
    width: 24%;
    aspect-ratio: 1;
    top: 16%;
    opacity: 0.12;
    mix-blend-mode: color-dodge;
    z-index: 0;
}

a.cases-box-element .element-info {
    width: 90%;
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: center;
    z-index: 2;
}

a.cases-box-element .element-image {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    width: 100%;
    min-height: 0;
    position: relative;
    z-index: 1;
}

a.cases-box-element .element-image img {
    max-width: 85%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    opacity: 1;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    filter: drop-shadow(0 10px 22px rgba(0, 0, 0, 0.45));
}

a.cases-box-element:hover .element-image img {
    transform: scale(1.08) translateY(-3px);
}

a.cases-box-element .element-name {
    font-family: 'Montserrat', sans-serif;
    font-size: 14px;
    font-weight: 800;
    letter-spacing: 0.3px;
    width: 90%;
    text-align: center;
    color: var(--text-main);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    transition: color 0.2s ease;
}


a.cases-box-element .element-amount {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
}

a.cases-box-element .element-amount img {
    width: 14px;
    height: 14px;
    margin-right: 0;
}

a.cases-box-element .amount-value {
    font-size: 14px;
    font-weight: 800;
    color: var(--text-main);
}

/* Decimal part inherits the same size/weight so "3" and ".25" read as one number */
a.cases-box-element .amount-value span {
    font-size: inherit;
    font-weight: inherit;
    color: inherit;
}

/* Mobile: bigger image, smaller typography to give the artwork more presence */
@container main (max-width: 768px) {
    a.cases-box-element {
        padding: 10px 8px;
        gap: 4px;
    }

    a.cases-box-element .element-image img {
        max-width: 100%;
    }

    a.cases-box-element .element-name {
        font-size: 12px;
        letter-spacing: 0.2px;
    }

    a.cases-box-element .element-amount img {
        width: 12px;
        height: 12px;
    }

    a.cases-box-element .amount-value {
        font-size: 12px;
    }
}
</style>