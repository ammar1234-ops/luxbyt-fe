<template>
    <div class="roll-user-bets-element">
        <div class="element-info">
            <div class="info-bet">
                BET:
                <div class="bet-box">
                    <img src="@/assets/img/coins.webp" alt="icon" />
                    <div class="box-value">
                        <span>{{ rollFormatValue(bet.amount).split('.')[0] }}</span>.{{
                            rollFormatValue(bet.amount).split('.')[1] }}
                    </div>
                    {{ parseFloat(bet.multiplier / 100).toFixed(2) }}x
                </div>
            </div>
            <div class="info-payout">
                PAYOUT:
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="payout-value">
                    <span>{{ rollFormatValue(Math.floor(bet.amount * (bet.multiplier /
                        100))).split('.')[0] }}</span>.{{ rollFormatValue(Math.floor(bet.amount * (bet.multiplier /
                            100))).split('.')[1] }}
                </div>
            </div>
        </div>
        <div class="element-percentage">
            <div class="percentage-text">{{ parseFloat(9500 / bet.multiplier).toFixed(2) }}%</div>
            <div class="percentage-progress" v-bind:style="{ 'height': (9500 / bet.multiplier) + '%' }"></div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'RollUserBetsElement',
    props: ['bet'],
    methods: {
        rollFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    }
}
</script>

<style scoped>
.roll-user-bets-element {
    flex: 1 1 calc(25% - 8px);
    min-width: 220px;
    height: 125px;
    display: flex;
    border-radius: 14px;
    background: var(--bg-card);
    border: 1px solid var(--glass-border);
    overflow: hidden;
}

.roll-user-bets-element .element-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 18px 14px;
}

.roll-user-bets-element .info-bet,
.roll-user-bets-element .info-payout {
    display: flex;
    align-items: center;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.4px;
    color: var(--text-dim);
}

.roll-user-bets-element .bet-box {
    height: 44px;
    display: flex;
    align-items: center;
    margin-left: 10px;
    padding: 0 12px;
    border-radius: 8px;
    font-size: 12px;
    color: var(--text-dim);
    background: var(--bg-dark);
    border: 1px solid var(--glass-border);
}

.roll-user-bets-element .bet-box img,
.roll-user-bets-element .info-payout img {
    width: 14px;
    height: 14px;
    margin-right: 5px;
}

.roll-user-bets-element .info-payout img {
    margin: 0 5px 0 10px;
}

.roll-user-bets-element .box-value,
.roll-user-bets-element .payout-value {
    font-size: 10px;
    font-weight: 600;
    color: var(--text-dim);
}

.roll-user-bets-element .box-value {
    margin-right: 5px;
}

.roll-user-bets-element .box-value span,
.roll-user-bets-element .payout-value span {
    font-size: 14px;
    color: var(--text-main);
}

.roll-user-bets-element .element-percentage {
    width: 56px;
    flex-shrink: 0;
    position: relative;
    display: flex;
    align-items: flex-end;
    background: var(--bg-dark);
    border-left: 1px solid var(--glass-border);
    overflow: hidden;
}

.roll-user-bets-element .percentage-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 11px;
    font-weight: 600;
    color: var(--text-main);
    z-index: 1;
}

.roll-user-bets-element .percentage-progress {
    width: 100%;
    background: var(--grad-primary);
    opacity: 0.35;
}

@media only screen and (max-width: 600px) {
    .roll-user-bets-element {
        flex: 1 1 100%;
    }
}
</style>
