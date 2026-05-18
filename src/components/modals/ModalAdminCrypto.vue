<template>
    <div class="modal-admin-crypto">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="crypto-head">
            <div class="head-eyebrow">Admin</div>
            <div class="head-title">Crypto Transaction</div>
        </div>

        <div class="crypto-element">
            <div class="element-label">Currency Amount</div>
            <div class="element-content">
                <img v-bind:src="require('@/assets/img/cashier/' + modalsData.transaction.data.currency + '.png')" alt="icon" />
                <div class="content-text">{{ (modalsData.transaction.data.cryptoAmount / 100000000).toFixed(8) }}</div>
                <button v-on:click="modalCopyButton((modalsData.transaction.data.cryptoAmount / 100000000).toFixed(8))" class="button-copy" aria-label="Copy">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="crypto-element">
            <div class="element-label">Address</div>
            <div class="element-content">
                <div class="content-text">{{ modalsData.transaction.data.receiver }}</div>
                <button v-on:click="modalCopyButton(modalsData.transaction.data.receiver)" class="button-copy" aria-label="Copy">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="crypto-actions">
            <button v-on:click="modalCancelButton()" class="button-cancel">
                Cancel
            </button>
            <button v-on:click="modalApproveButton()" class="button-approve" v-bind:disabled="socketSendLoading !== null">
                Approve
            </button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
    name: "ModalAdminCrypto",
    methods: {
        ...mapActions([
            "notificationShow",
            "modalsSetShow",
            "modalsSetData",
            "adminSendCashierCryptoActionSocket",
        ]),
        modalCopyButton(value) {
            const el = document.createElement("textarea");
            el.value = value;
            el.setAttribute("readonly", "");
            el.style.position = "absolute";
            el.style.left = "-9999px";
            document.body.appendChild(el);
            el.select();
            document.execCommand("copy");
            document.body.removeChild(el);

            this.notificationShow({
                type: "success",
                message: "Copied to your clipboard.",
            });
        },
        modalApproveButton() {
            const data = {
                action: "approve",
                transactionId: this.modalsData.transaction._id,
            };
            this.adminSendCashierCryptoActionSocket(data);
            this.modalsSetShow(null);
        },
        modalCancelButton() {
            this.modalsSetShow(null);
            this.modalsSetData({
                typeConfirm: "cryptoAction",
                messageConfirm: "Please confirm that you want cancel the crypto transaction.",
                data: { action: "cancel", transactionId: this.modalsData.transaction._id },
            });

            setTimeout(() => {
                this.modalsSetShow("AdminConfirm");
            }, 200);
        },
    },
    computed: {
        ...mapGetters(["socketSendLoading", "modalsData"]),
    },
};
</script>

<style scoped>
.modal-admin-crypto {
    width: 540px;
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
    gap: 16px;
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

.crypto-head {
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

.crypto-element {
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

.element-content {
    display: flex;
    align-items: center;
    min-height: 46px;
    padding: 6px 8px 6px 14px;
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
    gap: 10px;
}

.element-content img {
    width: 22px;
    height: 22px;
    flex-shrink: 0;
}

.content-text {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    color: var(--text-main);
    word-break: break-all;
    font-family: monospace;
}

.button-copy {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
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

.button-copy:hover {
    color: var(--primary);
    background: var(--primary-wash);
}

.crypto-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 4px;
}

.button-cancel {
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

.button-cancel:hover {
    background: rgba(253, 59, 49, 0.30);
}

.button-approve {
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

.button-approve:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-approve:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-admin-crypto {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
