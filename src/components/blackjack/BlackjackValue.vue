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
@container main (min-width: 769px) {
    /* Desktop — neon pill (consistent with mobile redesign) */
    .blackjack-value {
        position: relative;
        display: inline-flex;
        width: auto;
        height: auto;
        padding: 0;
        transition: filter 0.3s ease;
    }

    .game-dealer .blackjack-value,
    .stack-split .blackjack-value {
        width: auto;
        height: auto;
        transform: none;
    }

    .blackjack-value .value-inner {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        border: 1px solid color-mix(in srgb, var(--card-accent, #c8ccd6) 60%, transparent);
        width: auto;
        height: auto;
    }

    .blackjack-value.value-active .value-inner {
        border-color: #fff;
        box-shadow: 0 0 8px color-mix(in srgb, var(--card-accent, #c8ccd6) 50%, transparent);
    }

    .blackjack-value.value-won .value-inner {
        background: rgba(0, 199, 77, 0.7);
        border-color: #00c74d;
    }

    .blackjack-value.value-lose .value-inner {
        background: rgba(253, 59, 49, 0.7);
        border-color: #fd3b31;
    }

    .blackjack-value.value-blackjack .value-inner {
        border-color: #f5c542;
    }

    .blackjack-value .value-inner span {
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.5px;
        color: #fff;
    }

    .blackjack-value.value-blackjack .value-inner span {
        color: #f5c542;
        font-size: 0;
    }
    .blackjack-value.value-blackjack .value-inner span::before {
        content: "BJ";
        font-size: 11px;
    }

    .stack-split .blackjack-value .value-inner {
        padding: 1px 6px;
    }
    .stack-split .blackjack-value .value-inner span,
    .stack-split .blackjack-value.value-blackjack .value-inner span::before {
        font-size: 9.5px;
    }

    .blackjack-value .value-inner svg {
        fill: #0dd4b1;
    }

    .blackjack-value.value-lose .value-inner svg {
        fill: #ef4949;
    }
}

/* ===== Mobile: neon pill ===== */
@container main (max-width: 768px) {
    .blackjack-value {
        position: relative;
        width: auto;
        height: auto;
        padding: 0;
        transform: none;
        display: inline-flex;
    }

    .game-dealer .blackjack-value,
    .stack-split .blackjack-value {
        transform: none;
        width: auto;
        height: auto;
    }

    .blackjack-value .value-inner {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.55);
        border: 1px solid color-mix(in srgb, var(--card-accent, #22e06a) 60%, transparent);
        width: auto;
        height: auto;
    }

    .blackjack-value .value-inner span {
        font-family: "JetBrains Mono", ui-monospace, monospace;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.5px;
        color: #fff;
    }

    .blackjack-value.value-blackjack .value-inner {
        border-color: #f5c542;
    }

    .blackjack-value.value-blackjack .value-inner span {
        color: #f5c542;
    }

    .blackjack-value.value-blackjack .value-inner span::before {
        content: "BJ";
    }

    .blackjack-value.value-blackjack .value-inner span {
        font-size: 0;
    }

    .blackjack-value.value-blackjack .value-inner span::before {
        font-size: 10px;
    }

    .blackjack-value.value-won .value-inner {
        background: rgba(0, 199, 77, 0.7);
        border-color: #00c74d;
    }

    .blackjack-value.value-lose .value-inner {
        background: rgba(253, 59, 49, 0.7);
        border-color: #fd3b31;
    }

    .blackjack-value.value-active .value-inner {
        border-color: #fff;
        box-shadow: 0 0 8px color-mix(in srgb, var(--card-accent, #22e06a) 50%, transparent);
    }

    .stack-split .blackjack-value .value-inner {
        padding: 1px 5px;
    }

    .stack-split .blackjack-value .value-inner span,
    .stack-split .blackjack-value.value-blackjack .value-inner span::before {
        font-size: 8.5px;
    }
}
</style>
