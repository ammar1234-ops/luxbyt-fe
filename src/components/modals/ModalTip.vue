<template>
    <div class="modal-tip">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="tip-head">
            <div class="head-eyebrow">Tip</div>
            <div class="head-title">Send Tip</div>
            <p class="head-blurb">
                You are tipping <span class="tip-user" v-html="generalUserInfo.data.username"></span>. Tipped balance
                must be wagered before withdrawal.
            </p>
        </div>

        <div class="tip-amount">
            <img class="amount-coin" src="@/assets/img/coins.webp" alt="coins" />
            <input v-model="modalAmount" v-on:input="modalValidateInput" type="text" placeholder="0.00" />
            <transition name="fade" mode="out-in">
                <div v-if="generalUserInfo.data === null || generalUserInfo.loading === true" class="amount-avatar amount-loading"></div>
                <div v-else class="amount-avatar">
                    <AvatarImage v-bind:image="generalUserInfo.data.avatar" />
                </div>
            </transition>
        </div>

        <button v-on:click="modalTipButton" class="button-tip" v-bind:disabled="socketSendLoading !== null">
            Send Tip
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
    name: "ModalTip",
    components: {
        AvatarImage,
        BoxLevel,
        BoxRank,
        ButtonLoading,
    },
    data() {
        return {
            modalAmount: 0.0,
        };
    },
    methods: {
        ...mapActions([
            "notificationShow",
            "userSendUserTipSocket",
            "modalsSetShow",
        ]),
        modalValidateInput() {
            this.modalAmount = this.modalAmount.toString().replace(/[^\d.]/g, "");
        },
        modalTipButton() {
            const amount = Math.floor(this.modalAmount * 1000);

            if (amount === undefined || isNaN(amount) === true || amount < 10) {
                this.notificationShow({
                    type: "error",
                    message: "Your entered tip amount is invalid.",
                });
                return;
            }

            const data = {
                receiverId: this.generalUserInfo.data._id,
                amount: amount,
            };
            this.userSendUserTipSocket(data);
        },
    },
    computed: {
        ...mapGetters(["socketSendLoading", "modalsData", "generalUserInfo"]),
        modalGetLevelColor() {
            let color = "";
            if (this.generalUserInfo.data.level >= 10 && this.generalUserInfo.data.level < 26) color = "blue";
            else if (this.generalUserInfo.data.level >= 26 && this.generalUserInfo.data.level < 51) color = "green";
            else if (this.generalUserInfo.data.level >= 51 && this.generalUserInfo.data.level < 76) color = "orange";
            else if (this.generalUserInfo.data.level >= 76 && this.generalUserInfo.data.level < 100) color = "red";
            else if (this.generalUserInfo.data.level >= 100) color = "purple";
            return color;
        },
        modalGetRank() {
            let rank = null;
            if (this.generalUserInfo.data.rank !== "user") rank = this.generalUserInfo.data.rank;
            return rank;
        },
        modalGetDate() {
            const date = new Date(this.generalUserInfo.data.createdAt);
            return date.getMonth() + 1 + "/" + date.getDate() + "/" + date.getFullYear();
        },
    },
};
</script>

<style scoped>
.modal-tip {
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

.tip-head {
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

.head-blurb {
    margin: 4px 0 0 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.5;
}

.tip-user {
    color: var(--primary);
    font-weight: 700;
}

.tip-amount {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 6px 6px 14px;
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
    transition: border-color var(--dur-fast) var(--ease-out);
}

.tip-amount:focus-within {
    border-color: var(--primary-edge-strong);
}

.amount-coin {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
}

.tip-amount input {
    flex: 1;
    min-width: 0;
    height: 36px;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-main);
    font-size: 16px;
    font-weight: 700;
}

.tip-amount input::placeholder {
    color: var(--text-faint);
    font-weight: 500;
}

.amount-avatar {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    border-radius: 50%;
    overflow: hidden;
    background: var(--bg-card);
    border: 2px solid var(--primary-edge);
}

.amount-loading {
    border-color: var(--hairline);
}

.amount-avatar :deep(.avatar-image) {
    width: 100% !important;
    height: 100% !important;
    border-radius: 50% !important;
}

.button-tip {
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

.button-tip:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-tip:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-tip {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
