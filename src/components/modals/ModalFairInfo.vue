<template>
    <div class="modal-fair-info">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="info-head">
            <div class="head-eyebrow">Trust</div>
            <div class="head-title">Fairness</div>
        </div>

        <div class="info-element">
            <div class="element-label">Game ID</div>
            <div class="element-value">666d880a54d9184f4c76b71e</div>
        </div>

        <div class="info-element">
            <div class="element-label">Server Seed</div>
            <div class="element-value">5837f7c1ceec92799b39018ca43753aa6a92ce7c2c145efb</div>
        </div>

        <div class="info-element">
            <div class="element-label">Public Seed</div>
            <div class="element-value">168f0827df28b146c0f1ef92675916bd4e8cf35e645df19f8b3de8ca3db8abab</div>
        </div>
    </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
    name: "ModalFairInfo",
    methods: {
        ...mapActions(["modalsSetShow"]),
    },
};
</script>

<style scoped>
.modal-fair-info {
    width: 580px;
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
    gap: 14px;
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

.info-head {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-right: 36px;
    margin-bottom: 4px;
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

.info-element {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.element-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.element-value {
    min-height: 44px;
    display: flex;
    align-items: center;
    padding: 10px 14px;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    font-size: 13px;
    color: var(--text-mid);
    font-family: monospace;
    word-break: break-all;
}

@media only screen and (max-width: 500px) {
    .modal-fair-info {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
