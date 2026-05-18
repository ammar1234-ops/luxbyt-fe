<template>
    <div class="modal-rain-system">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="rain-head">
            <div class="head-icon">💧</div>
            <div class="head-text">
                <div class="head-eyebrow">Rewards</div>
                <div class="head-title">New Rain System</div>
            </div>
        </div>

        <p class="rain-intro">
            We've revamped our Rain system to better reward active and loyal players.
        </p>

        <div class="rain-section">
            <div class="section-label">Breakdown</div>
            <ul class="rain-list">
                <li><span class="list-bullet">💠</span><span><strong>40%</strong> of the Rain is based on your <strong>XP level</strong>.</span></li>
                <li><span class="list-bullet">💰</span><span><strong>60%</strong> is based on your <strong>deposits from the past 7 days</strong>.</span></li>
            </ul>
        </div>

        <div class="rain-section">
            <div class="section-label">How to qualify</div>
            <ul class="rain-list">
                <li><span class="list-bullet">🎯</span><span>Reach at least <strong>Level 3</strong></span></li>
                <li><span class="list-bullet">💸</span><span>Make a deposit <strong>within the last 7 days</strong></span></li>
            </ul>
        </div>

        <div class="rain-footer">
            Keep playing. Keep depositing. Claim bigger Rain drops.
        </div>
    </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
    name: "ModalRainSystem",
    methods: {
        ...mapActions(["modalsSetShow"]),
    },
};
</script>

<style scoped>
.modal-rain-system {
    width: 460px;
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
}

.modal-close:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.10);
}

.rain-head {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-right: 36px;
}

.head-icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-md);
    background: var(--grad-primary);
    font-size: 22px;
    box-shadow: var(--shadow-primary);
}

.head-text {
    flex: 1;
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
    margin-top: 2px;
}

.rain-intro {
    margin: 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.55;
}

.rain-section {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.section-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.rain-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.rain-list li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    font-size: 13px;
    color: var(--text-mid);
    line-height: 1.5;
}

.list-bullet {
    flex-shrink: 0;
    font-size: 15px;
    line-height: 1;
}

.rain-list li strong {
    color: var(--text-main);
    font-weight: 700;
}

.rain-footer {
    margin-top: 4px;
    padding-top: 14px;
    border-top: 1px solid var(--hairline);
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: var(--primary);
    letter-spacing: 0.3px;
}

@media only screen and (max-width: 500px) {
    .modal-rain-system {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
