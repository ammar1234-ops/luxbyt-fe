<template>
    <div class="modal-chat-rules">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="rules-head">
            <div class="head-icon">
                <i class="fas fa-scroll"></i>
            </div>
            <div class="head-text">
                <div class="head-eyebrow">Community</div>
                <div class="head-title">Chat Rules</div>
            </div>
        </div>

        <ul class="rules-list">
            <li v-for="(rule, i) in rules" v-bind:key="i">
                <span class="rule-check">
                    <i class="fas fa-check"></i>
                </span>
                <span class="rule-text">{{ rule }}</span>
            </li>
        </ul>

        <button class="button-understand" v-on:click="modalsSetShow(null)">
            I Understand
        </button>
    </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
    name: "ModalChatRules",
    data() {
        return {
            rules: [
                "Be respectful to all players and staff.",
                "No spamming or flooding the chat.",
                "No begging for coins or items.",
                "No promotion of other sites or services.",
                "No racism, sexism, or hate speech.",
                "English only in the English room.",
            ],
        };
    },
    methods: {
        ...mapActions(["modalsSetShow"]),
    },
};
</script>

<style scoped>
.modal-chat-rules {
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
    gap: 20px;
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

.rules-head {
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
    color: var(--primary-on);
    font-size: 20px;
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

.rules-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.rules-list li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 14px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
}

.rule-check {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--primary-wash);
    color: var(--primary);
    font-size: 10px;
    margin-top: 1px;
}

.rule-text {
    font-size: 13px;
    color: var(--text-mid);
    line-height: 1.5;
}

.button-understand {
    height: 46px;
    border-radius: var(--radius-sm);
    background: var(--grad-primary);
    color: var(--primary-on);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: var(--shadow-primary-sm);
    transition: all var(--dur-fast) var(--ease-out);
}

.button-understand:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

@media only screen and (max-width: 500px) {
    .modal-chat-rules {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
