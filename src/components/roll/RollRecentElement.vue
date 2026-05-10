<template>
    <button class="roll-recent-element">
        <div class="element-amount">
            <img src="@/assets/img/coins.webp" alt="icon" />
            <div class="amount-value">
                <span>{{ rollFormatValue(bet.amount).split('.')[0] }}</span>.{{
                    rollFormatValue(bet.amount).split('.')[1] }}
            </div>
        </div>
        {{ parseFloat(bet.multiplier / 100).toFixed(2) }}x
    </button>
</template>

<script>
export default {
    name: 'RollRecentElement',
    props: ['bet'],
    methods: {
        rollFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString();
        }
    }
}
</script>

<style scoped>
button.roll-recent-element {
    height: 44px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 14px;
    border-radius: 8px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dim);
    background: var(--bg-dark);
    border: 1px solid var(--glass-border);
    cursor: pointer;
    transition: all 0.2s ease;
}

button.roll-recent-element:hover {
    transform: translateY(-1px);
    border-color: var(--primary);
    color: var(--primary);
}

button.roll-recent-element .element-amount {
    display: flex;
    align-items: center;
}

button.roll-recent-element .element-amount img {
    width: 14px;
    height: 14px;
    margin-right: 6px;
}

button.roll-recent-element .amount-value {
    margin-right: 6px;
    font-size: 10px;
    font-weight: 600;
    color: var(--text-dim);
}

button.roll-recent-element .amount-value span {
    font-size: 13px;
    color: var(--text-main);
}

@media only screen and (max-width: 768px) {
    button.roll-recent-element {
        flex: 1 1 calc(33.33% - 5px);
    }
}

@media only screen and (max-width: 480px) {
    button.roll-recent-element {
        flex: 1 1 calc(50% - 4px);
    }
}
</style>
