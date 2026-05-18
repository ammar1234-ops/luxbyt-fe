<template>
    <div class="modal-claim">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="claim-header">
            <div class="header-icon">
                <img src="@/assets/img/gift.png" alt="gift" />
            </div>
            <div class="header-text">
                <div class="head-eyebrow">Rewards</div>
                <div class="head-title">Claim Free Coins</div>
            </div>
        </div>

        <div class="claim-input">
            <div class="input-title">Promotional Code</div>
            <div class="input-info">
                Be active on our Discord to get access to new promotional codes.
            </div>
            <div class="input-content">
                <input v-model="modalPromoCode" type="text" placeholder="Enter a promo code..." />
                <button v-on:click="modalPromoButton()" class="button-claim">
                    Claim
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'ModalClaim',
    data() {
        return {
            modalAffiliateCode: null,
            modalPromoCode: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'modalsSetData'
        ]),
        modalAffiliateButton() {
            if (this.modalAffiliateCode === null || this.modalAffiliateCode.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered affiliate code is invalid.' });
                return;
            }

            this.modalsSetShow(null);

            setTimeout(() => {
                this.modalsSetData({ typeCaptcha: 'affiliatesClaim', data: { code: this.modalAffiliateCode } });
                this.modalsSetShow('Captcha');
            }, 200);
        },
        modalPromoButton() {
            if (this.modalPromoCode === null || this.modalPromoCode.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered promo code is invalid.' });
                return;
            }

            this.modalsSetShow(null);

            setTimeout(() => {
                this.modalsSetData({ typeCaptcha: 'promoClaim', data: { code: this.modalPromoCode } });
                this.modalsSetShow('Captcha');
            }, 200);
        }
    },
    computed: {
        ...mapGetters([
            'modalsData'
        ])
    },
    created() {
        if (this.modalsData !== null && this.modalsData.code !== undefined) {
            this.modalAffiliateCode = this.modalsData.code;
        }
    }
}
</script>

<style scoped>
.modal-claim {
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

.claim-header {
    display: flex;
    align-items: center;
    gap: 14px;
}

.header-icon {
    width: 56px;
    height: 56px;
    flex-shrink: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: var(--radius-md);
    background: var(--grad-primary);
    box-shadow: var(--shadow-primary);
}

.header-icon img {
    width: 32px;
    height: 32px;
}

.header-text {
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

.claim-input {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.input-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--text-main);
}

.input-info {
    font-size: 12px;
    font-weight: 500;
    color: var(--text-dim);
    line-height: 1.5;
}

.input-content {
    position: relative;
    margin-top: 10px;
}

.input-content input {
    width: 100%;
    height: 48px;
    padding: 0 96px 0 14px;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    color: var(--text-main);
    font-size: 14px;
    font-weight: 500;
    transition: border-color var(--dur-fast) var(--ease-out);
}

.input-content input::placeholder {
    color: var(--text-faint);
}

.input-content input:focus {
    border-color: var(--primary-edge-strong);
}

.button-claim {
    position: absolute;
    top: 50%;
    right: 6px;
    transform: translateY(-50%);
    height: 36px;
    padding: 0 16px;
    border-radius: var(--radius-xs);
    background: var(--grad-primary);
    color: var(--primary-on);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.button-claim:hover {
    filter: brightness(1.08);
}

@media only screen and (max-width: 500px) {
    .modal-claim {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
