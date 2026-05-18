<template>
    <div class="modal-captcha">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="captcha-head">
            <div class="head-eyebrow">Verification</div>
            <div class="head-title">Complete Captcha</div>
            <p class="head-blurb">Confirm you're human to continue.</p>
        </div>

        <div class="content-captcha">
            <VueHcaptcha ref="modalCaptcha" v-bind:sitekey="modalCaptchaKey" @verify="modalOnVerify"
                @expired="modalOnExpire" @challengeExpired="modalOnExpire" />
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import VueHcaptcha from "@hcaptcha/vue-hcaptcha";

export default {
    name: "ModalCaptcha",
    components: {
        VueHcaptcha,
    },
    data() {
        return {
            modalCaptchaKey: process.env.VUE_APP_HCAPTCHA_KEY,
        };
    },
    methods: {
        ...mapActions([
            "modalsSetShow",
            "authSendCredentialsLogin",
            "authSendCredentialsRegister",
            "authSendCredentialsRequest",
            "authSendCredentialsReset",
            "affiliatesSendClaimCodeSocket",
            "generalSendPromoClaimSocket",
            "cashierSendGiftRedeemSocket",
            "generalSendRainJoinSocket",
        ]),
        modalOnVerify(token, eKey) {
            const data = { ...this.modalsData.data, captcha: token };

            if (this.modalsData.typeCaptcha === "credentialsLogin") {
                this.authSendCredentialsLogin(data);
            } else if (this.modalsData.typeCaptcha === "credentialsRegister") {
                this.authSendCredentialsRegister(data);
            } else if (this.modalsData.typeCaptcha === "credentialsRequest") {
                this.authSendCredentialsRequest(data);
            } else if (this.modalsData.typeCaptcha === "credentialsReset") {
                this.authSendCredentialsReset(data);
            } else if (this.modalsData.typeCaptcha === "affiliatesClaim") {
                this.affiliatesSendClaimCodeSocket(data);
            } else if (this.modalsData.typeCaptcha === "promoClaim") {
                this.generalSendPromoClaimSocket(data);
            } else if (this.modalsData.typeCaptcha === "giftRedeem") {
                this.cashierSendGiftRedeemSocket(data);
            } else if (this.modalsData.typeCaptcha === "rainJoin") {
                this.generalSendRainJoinSocket(data);
            }

            this.modalsSetShow(null);
        },
        modalOnExpire() {
            this.modalsSetShow(null);
        },
    },
    computed: {
        ...mapGetters(["modalsData"]),
    },
    mounted() {
        this.$refs.modalCaptcha.reset();
    },
};
</script>

<style scoped>
.modal-captcha {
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

.captcha-head {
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

.content-captcha {
    display: flex;
    justify-content: center;
    padding: 8px 0 4px;
}

@media only screen and (max-width: 500px) {
    .modal-captcha {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
