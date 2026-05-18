<template>
    <div class="modal-remove">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="remove-head">
            <div class="head-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                </svg>
            </div>
            <div class="head-text">
                <div class="head-eyebrow">Moderation</div>
                <div class="head-title">Remove Message</div>
            </div>
        </div>

        <div class="remove-quote">{{ modalsData.message.message }}</div>

        <button class="button-remove" v-on:click="modalRemoveButton()"
            v-bind:disabled="socketSendLoading === 'ChatRemove'">
            Remove Message
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import BoxLevel from "@/components/BoxLevel";
import BoxRank from "@/components/BoxRank";
import ButtonLoading from "@/components/ButtonLoading";

export default {
    name: "ModalRemove",
    components: {
        AvatarImage,
        BoxLevel,
        BoxRank,
        ButtonLoading,
    },
    methods: {
        ...mapActions([
            "notificationShow",
            "chatSendRemoveSocket",
            "modalsSetShow",
            "modalsSetData",
        ]),
        modalRemoveButton() {
            const data = { messageId: this.modalsData.message._id };
            this.chatSendRemoveSocket(data);
        },
    },
    computed: {
        ...mapGetters(["socketSendLoading", "modalsData"]),
    },
};
</script>

<style scoped>
.modal-remove {
    width: 440px;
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

.remove-head {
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
    background: var(--grad-danger);
    color: #fff;
    box-shadow: var(--shadow-danger);
}

.head-text {
    flex: 1;
}

.head-eyebrow {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: var(--danger);
}

.head-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--text-main);
    line-height: 1.1;
    margin-top: 2px;
}

.remove-quote {
    padding: 14px 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    border-left: 3px solid var(--danger);
    font-size: 13px;
    line-height: 1.5;
    color: var(--text-mid);
    word-break: break-word;
}

.button-remove {
    height: 46px;
    border-radius: var(--radius-sm);
    background: var(--danger-wash-strong);
    border: 1px solid var(--danger-edge-strong);
    color: var(--danger);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.button-remove:hover:not(:disabled) {
    background: rgba(253, 59, 49, 0.30);
    transform: translateY(-1px);
}

.button-remove:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-remove {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
