<template>
    <div class="blackjack-value" v-bind:class="{
        'value-won': state === 'won',
        'value-lose': state === 'lose'
    }">
        <div class="value-inner">
            <span>{{ value }}</span>
        </div>
    </div>
</template>

<script>
export default {
    name: 'BlackjackValue',
    props: [
        'value',
        'state'
    ]
}
</script>

<style scoped>
.blackjack-value {
    width: 50px;
    height: 33px;
    position: absolute;
    bottom: 0;
    left: 0;
    transform: translate(-13px, 15px);
    padding: 1px;
    transition: filter 0.3s ease;
}

.game-dealer .blackjack-value {
    transform: translate(-23px, -18px);
}

.stack-split .blackjack-value {
    width: 40px;
    height: 29px;
}

.blackjack-value .value-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 20px;
    background: #1A1C29;
}

.blackjack-value.value-active .value-inner {
    border: 1px solid #FFFFFFE6;
}

.blackjack-value.value-won .value-inner {
    border-radius: 20px;
    background: #00C74D;
}

.blackjack-value.value-lose .value-inner {
    border-radius: 20px;
    background: #FD3B31;
}

.blackjack-value .value-inner span {
    /* font-family: 'Rubik'; */
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
}

.stack-split .blackjack-value .value-inner span {
    font-size: 14px;
}

.blackjack-value .value-inner svg {
    fill: #0dd4b1;
}

.blackjack-value.value-lose .value-inner svg {
    fill: #ef4949;
}
</style>
