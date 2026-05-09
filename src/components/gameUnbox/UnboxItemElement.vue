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
                <img src="@/assets/img/gem.png" alt="gem">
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
    --rarity-color: rgba(255, 255, 255, 0.4);
    --rarity-bg: rgba(255, 255, 255, 0.06);
    width: 100%;
    aspect-ratio: 3/4;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 6px;
    align-items: center;
    padding: 12px 10px 14px;
    border-radius: 12px;
    background: var(--bg-card);
    border: 1px solid var(--glass-border);
    border-top: 3px solid var(--rarity-color);
    overflow: hidden;
    font-family: 'Outfit', sans-serif;
    transition: transform 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275),
                border-color 0.25s ease,
                box-shadow 0.25s ease;
}

/* Rarity tokens — used for top accent + hover halo */
.cases-item-element.element-gold   { --rarity-color: #ffbc00; --rarity-bg: rgba(255, 188, 0, 0.08); }
.cases-item-element.element-green  { --rarity-color: #7BC026; --rarity-bg: rgba(123, 192, 38, 0.08); }
.cases-item-element.element-red    { --rarity-color: #ff4757; --rarity-bg: rgba(255, 71, 87, 0.08); }
.cases-item-element.element-purple { --rarity-color: #b843e3; --rarity-bg: rgba(184, 67, 227, 0.08); }
.cases-item-element.element-blue   { --rarity-color: #4b90eb; --rarity-bg: rgba(75, 144, 235, 0.08); }

/* Hover-only mild rarity wash (same FeaturedSkins pattern, tinted per rarity) */
.cases-item-element::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle at center, var(--rarity-bg) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.4s ease;
    pointer-events: none;
    z-index: 0;
}

.cases-item-element:hover {
    transform: translateY(-3px);
    border-color: var(--rarity-color);
    box-shadow: 0 14px 30px rgba(0, 0, 0, 0.4),
                0 0 18px var(--rarity-bg);
}

.cases-item-element:hover::before { opacity: 1; }

/* Legacy ellipse — replaced by the ::before halo */
.cases-item-element .ellipse { display: none; }

.cases-item-element .element-percentage {
    position: absolute;
    top: 10px;
    right: 12px;
    display: inline-flex;
    align-items: center;
    padding: 3px 7px;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 0.3px;
    color: var(--text-dim);
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid var(--glass-border);
    border-radius: 6px;
    z-index: 2;
}

.cases-item-element .element-image {
    width: 80%;
    aspect-ratio: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-top: 6%;
    z-index: 1;
}

.cases-item-element .element-image img {
    max-width: 100%;
    max-height: 100%;
    width: auto;
    height: auto;
    object-fit: contain;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    filter: drop-shadow(0 8px 18px rgba(0, 0, 0, 0.45));
}

.cases-item-element:hover .element-image img {
    transform: scale(1.08) translateY(-2px);
}

.cases-item-element .element-info {
    width: 100%;
    margin-top: auto;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
    gap: 3px;
    z-index: 2;
}

.cases-item-element .element-title {
    width: 100%;
    text-align: center;
    text-transform: uppercase;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.4px;
    color: var(--text-dim);
}

.cases-item-element .element-name {
    width: 100%;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 13px;
    font-weight: 700;
    color: var(--text-main);
}

.cases-item-element .element-price {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 4px;
}

.cases-item-element .element-price img {
    width: 13px;
    height: 13px;
    margin-right: 0;
}

.cases-item-element .price-amount {
    font-size: 13px;
    font-weight: 800;
    color: var(--text-main);
}

/* Decimals match the integer style — one continuous number */
.cases-item-element .price-amount span {
    font-size: inherit;
    font-weight: inherit;
    color: inherit;
}

@media (max-width: 768px) {
    .cases-item-element {
        padding: 10px 8px 12px;
        gap: 4px;
    }

    .cases-item-element .element-percentage {
        top: 8px;
        right: 8px;
        font-size: 9px;
        padding: 2px 5px;
    }

    .cases-item-element .element-name { font-size: 11px; }
    .cases-item-element .element-title { font-size: 9px; }
    .cases-item-element .element-price img { width: 11px; height: 11px; }
    .cases-item-element .price-amount { font-size: 11px; }
}
</style>