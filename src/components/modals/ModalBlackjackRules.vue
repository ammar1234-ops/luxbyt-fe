<template>
    <div class="modal-blackjack-rules">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="rules-head">
            <div class="head-eyebrow">Game Guide</div>
            <div class="head-title">Blackjack Rules</div>
        </div>

        <div class="rules-list">
            <section class="rules-section">
                <div class="section-name">21 + 3 Payouts</div>
                <div class="section-rows">
                    <div class="rule-row">
                        <span class="rule-mult">5×</span>
                        <div class="rule-info">
                            <span class="rule-name">Flush</span>
                            <span class="rule-desc">Three cards in the same suit</span>
                        </div>
                    </div>
                    <div class="rule-row">
                        <span class="rule-mult">10×</span>
                        <div class="rule-info">
                            <span class="rule-name">Straight</span>
                            <span class="rule-desc">Three cards of consecutive values (e.g. 2/3/4). Aces high or low.</span>
                        </div>
                    </div>
                    <div class="rule-row">
                        <span class="rule-mult">30×</span>
                        <div class="rule-info">
                            <span class="rule-name">Three of a Kind</span>
                            <span class="rule-desc">Three cards of the same value / face card</span>
                        </div>
                    </div>
                    <div class="rule-row">
                        <span class="rule-mult">40×</span>
                        <div class="rule-info">
                            <span class="rule-name">Suited of a Kind</span>
                            <span class="rule-desc">Three consecutive values, all in the same suit</span>
                        </div>
                    </div>
                    <div class="rule-row">
                        <span class="rule-mult">100×</span>
                        <div class="rule-info">
                            <span class="rule-name">Suited Three of a Kind</span>
                            <span class="rule-desc">Three cards of the same value / face card and same suit</span>
                        </div>
                    </div>
                </div>
            </section>

            <section class="rules-section">
                <div class="section-name">Blackjack</div>
                <div class="section-rows">
                    <div class="rule-row">
                        <span class="rule-mult">1.5×</span>
                        <div class="rule-info">
                            <span class="rule-name">Blackjack</span>
                            <span class="rule-desc">Get 21</span>
                        </div>
                    </div>
                </div>
            </section>

            <section class="rules-section">
                <div class="section-name">Perfect Pairs — Side Bet</div>
                <div class="section-rows">
                    <div class="rule-row">
                        <span class="rule-mult">25×</span>
                        <div class="rule-info">
                            <span class="rule-name">Perfect Pair</span>
                        </div>
                    </div>
                    <div class="rule-row">
                        <span class="rule-mult">10×</span>
                        <div class="rule-info">
                            <span class="rule-name">Coloured Pair</span>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </div>
</template>

<script>
import { mapActions } from 'vuex';

export default {
    name: 'ModalBlackjackRules',
    methods: {
        ...mapActions(['modalsSetShow']),
    },
}
</script>

<style scoped>
.modal-blackjack-rules {
    width: 620px;
    max-width: calc(100vw - 24px);
    position: relative;
    padding: 28px 26px 24px 26px;
    border-radius: var(--radius-modal);
    background: var(--grad-modal-glow), var(--grad-modal-bg);
    border: 1px solid var(--hairline);
    box-shadow: var(--shadow-modal);
    color: var(--text-main);
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.modal-close {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-xs);
    background: var(--glass-bg-hover);
    border: 1px solid var(--glass-border-soft);
    color: var(--text-dim);
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
    z-index: 2;
}

.modal-close:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.10);
}

.rules-head {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-right: 36px;
}

.head-eyebrow {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: var(--primary);
}

.head-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--text-main);
    line-height: 1.1;
}

.rules-list {
    max-height: 540px;
    padding-right: 6px;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--primary-edge) transparent;
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.rules-list::-webkit-scrollbar { width: 5px; }
.rules-list::-webkit-scrollbar-track { background-color: transparent; }
.rules-list::-webkit-scrollbar-thumb { background-color: var(--primary-edge); border-radius: 3px; }

.rules-section {
    padding: 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
}

.section-name {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--primary);
    padding-bottom: 12px;
    margin-bottom: 12px;
    border-bottom: 1px solid var(--hairline);
}

.section-rows {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.rule-row {
    display: flex;
    align-items: center;
    gap: 14px;
}

.rule-mult {
    flex-shrink: 0;
    width: 64px;
    text-align: center;
    font-size: 22px;
    font-weight: 800;
    color: var(--primary);
    font-variant-numeric: tabular-nums;
}

.rule-info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
}

.rule-name {
    font-size: 13px;
    font-weight: 700;
    color: var(--text-main);
}

.rule-desc {
    font-size: 12px;
    color: var(--text-dim);
    line-height: 1.5;
}

@media only screen and (max-width: 500px) {
    .modal-blackjack-rules {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }

    .rule-mult {
        width: 48px;
        font-size: 18px;
    }
}
</style>
