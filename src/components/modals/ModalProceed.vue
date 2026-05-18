<template>
    <div class="modal-proceed">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <button class="button-back" v-on:click="modalBackButton()">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back
        </button>

        <div class="proceed-head">
            <div class="head-eyebrow">External</div>
            <div class="head-title">{{ modalsData.provider.toUpperCase() }}</div>
        </div>

        <p class="proceed-info">
            You will be directed to a third party provider that processes {{ ['skinify', 'skinsback'].includes(modalsData.provider) ? 'Steam item' : 'credit card' }} payments. All information you enter on their site is protected and encrypted.
        </p>

        <button v-on:click="modalProceedButton()" class="button-proceed" v-bind:disabled="socketSendLoading !== null">
            <transition name="fade" mode="out-in">
                <ButtonLoading v-if="socketSendLoading === 'SteamDeposit' || socketSendLoading === 'CreditDeposit'" key="loading" />
                <span v-else key="content">Proceed</span>
            </transition>
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ButtonLoading from '@/components/ButtonLoading';

export default {
    name: 'ModalProceed',
    components: {
        ButtonLoading
    },
    methods: {
        ...mapActions([
            'modalsSetShow',
            'cashierSendSteamDepositSocket',
            'cashierSendCreditDepositSocket'
        ]),
        modalBackButton() {
            this.modalsSetShow(null);
            this.$router.push('/cashier');
        },
        modalProceedButton() {
            if (['skinify', 'skinsback'].includes(this.modalsData.provider)) {
                const data = { game: this.modalsData.game };
                this.cashierSendSteamDepositSocket(data);
            } else {
                const data = {};
                this.cashierSendCreditDepositSocket(data);
            }
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'modalsData',
            'generalUserInfo'
        ])
    }
}
</script>

<style scoped>
.modal-proceed {
    width: 460px;
    max-width: calc(100vw - 24px);
    position: relative;
    padding: 56px 26px 24px 26px;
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

.button-back {
    position: absolute;
    top: 14px;
    left: 14px;
    height: 32px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    gap: 6px;
    border-radius: var(--radius-xs);
    background: var(--glass-bg-hover);
    border: 1px solid var(--glass-border-soft);
    color: var(--text-dim);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.button-back:hover {
    color: var(--text-main);
}

.proceed-head {
    display: flex;
    flex-direction: column;
    gap: 4px;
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

.proceed-info {
    margin: 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.55;
}

.button-proceed {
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

.button-proceed:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-proceed:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-proceed {
        padding: 56px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
