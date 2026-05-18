<template>
    <div class="modal-redeem-value">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="redeem-head">
            <div class="head-eyebrow">Rewards</div>
            <div class="head-title">Redeem Code</div>
        </div>

        <div class="code-box">
            <div class="code-label">Your code</div>
            <div class="code-value">{{ this.rewardsCode }}</div>
        </div>
    </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
    name: "ModalRedeemValue",
    data() {
        return {
            rewardsCode: null,
        };
    },
    methods: {
        ...mapActions(["notificationShow", "modalsSetShow", "modalsSetData"]),
        rewardsClaimButton() {
            if (this.rewardsCode === null || this.rewardsCode.trim() === "") {
                this.notificationShow({
                    type: "error",
                    message: "Your entered code is invalid.",
                });
                return;
            }

            this.modalsSetData({
                typeCaptcha: "affiliatesClaim",
                data: { code: this.rewardsCode },
            });
            this.modalsSetShow("Captcha");
        },
    },
    mounted() {
        if (this.$route && this.$route.query) {
            this.rewardsCode = this.$route.query.ref || "No value provided";
        }
    },
};
</script>

<style scoped>
.modal-redeem-value {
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

.redeem-head {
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

.code-box {
    padding: 18px 20px;
    border-radius: var(--radius-md);
    background: var(--primary-wash);
    border: 1px solid var(--primary-edge);
    text-align: center;
}

.code-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--primary);
}

.code-value {
    margin-top: 8px;
    font-size: 26px;
    font-weight: 800;
    letter-spacing: 1px;
    color: var(--text-main);
    word-break: break-all;
}

@media only screen and (max-width: 500px) {
    .modal-redeem-value {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
