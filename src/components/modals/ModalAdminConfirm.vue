<template>
    <div class="modal-admin-confirm">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="confirm-head">
            <div class="head-icon">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01" />
                </svg>
            </div>
            <div class="head-text">
                <div class="head-eyebrow">Admin</div>
                <div class="head-title">Confirm Action</div>
            </div>
        </div>

        <p class="confirm-info">{{ modalsData.messageConfirm }}</p>

        <button v-on:click="modalConfirmButton()" class="button-confirm" v-bind:disabled="socketSendLoading !== null">
            Confirm Action
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
    name: "ModalAdminConfirm",
    methods: {
        ...mapActions([
            "modalsSetShow",
            "adminSendCashierRobuxCancelSocket",
            "adminSendCashierCryptoActionSocket",
        ]),
        modalConfirmButton() {
            const data = { ...this.modalsData.data };

            if (this.modalsData.typeConfirm === "robuxCancel") {
                this.adminSendCashierRobuxCancelSocket(data);
            } else if (this.modalsData.typeConfirm === "cryptoAction") {
                this.adminSendCashierCryptoActionSocket(data);
            }

            this.modalsSetShow(null);
        },
    },
    computed: {
        ...mapGetters(["socketSendLoading", "modalsData"]),
    },
};
</script>

<style scoped>
.modal-admin-confirm {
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

.confirm-head {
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

.confirm-info {
    margin: 0;
    padding: 14px 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    font-size: 13px;
    color: var(--text-mid);
    line-height: 1.55;
}

.button-confirm {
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

.button-confirm:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-confirm:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-admin-confirm {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
