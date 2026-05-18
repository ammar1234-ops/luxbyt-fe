<template>
    <div class="modal-two-step">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="step-head">
            <div class="head-eyebrow">Security</div>
            <div class="head-title">2FA Verification</div>
            <p class="head-blurb">
                For security reasons we require two-factor authentication when trading.
            </p>
        </div>

        <label class="field">
            <span class="field-label">2FA code</span>
            <input v-model="modalCode" type="text" placeholder="000000" />
        </label>

        <button v-on:click="modalVerifyButton()" class="button-verify" v-bind:disabled="socketSendLoading !== null">
            <transition name="fade" mode="out-in">
                <ButtonLoading v-if="socketSendLoading === 'LimitedVerify'" key="loading" />
                <span v-else key="content">Verify 2FA</span>
            </transition>
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ButtonLoading from '@/components/ButtonLoading';

export default {
    name: 'ModalTwoStep',
    components: {
        ButtonLoading
    },
    data() {
        return {
            modalCode: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'cashierSendLimitedEnableSocket'
        ]),
        modalVerifyButton() {
            if (this.modalCode === null || this.modalCode.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered 2fa code is invalid.' });
                return;
            }

            const data = { challengeId: this.modalsData.challengeId, twoStepId: this.modalsData.twoStepId, twoStepCode: this.modalCode.trim() };
            this.cashierSendLimitedEnableSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'modalsData'
        ])
    }
}
</script>

<style scoped>
.modal-two-step {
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

.step-head {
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

.field {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.field-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.field input {
    width: 100%;
    height: 48px;
    padding: 0 14px;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    color: var(--text-main);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 4px;
    text-align: center;
    transition: border-color var(--dur-fast) var(--ease-out);
}

.field input::placeholder {
    color: var(--text-faint);
    font-weight: 500;
    letter-spacing: 4px;
}

.field input:focus {
    border-color: var(--primary-edge-strong);
}

.button-verify {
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
    display: flex;
    align-items: center;
    justify-content: center;
}

.button-verify:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-verify:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-two-step {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
