<template>
    <div class="modal-credit">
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

        <div class="credit-head">
            <div class="head-eyebrow">Cashier</div>
            <div class="head-title">Deposit with Card</div>
        </div>

        <div class="credit-presets">
            <button v-for="preset in presets" v-bind:key="preset.value"
                v-on:click="modalAmountButton(preset.value)"
                v-bind:class="{ 'is-active': modalAmount === preset.value }">
                <img v-if="preset.value > 0" src="@/assets/img/coins.webp" alt="icon" />
                {{ preset.label }}
            </button>
            <button v-on:click="modalAmountButton(0)"
                v-bind:class="{ 'is-active': [50000, 35000, 20000, 10000, 5000, 2000].includes(modalAmount) !== true }">
                Custom
            </button>
        </div>

        <div class="credit-amount">
            <img class="amount-coin" src="@/assets/img/coins.webp" alt="icon" />
            <span class="amount-label">Robux</span>
            <input v-model="modalAmount" v-on:input="modalValidateInput" type="text" placeholder="0" />
        </div>

        <button v-on:click="modalDepositButton()" class="button-deposit"
            v-bind:disabled="socketSendLoading !== null">
            <transition name="fade" mode="out-in">
                <ButtonLoading v-if="socketSendLoading === 'CreditDeposit'" key="loading" />
                <span v-else key="content">Buy for ${{ Number(modalGetAmountFiat).toFixed(2) }}</span>
            </transition>
        </button>

        <div class="credit-info">
            Card payments are processed through a secure third-party processor. We do not store or process your card details.
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ButtonLoading from '@/components/ButtonLoading';

export default {
    name: 'ModalCredit',
    components: {
        ButtonLoading
    },
    data() {
        return {
            modalAmount: 0,
            presets: [
                { value: 50000, label: '50,000' },
                { value: 35000, label: '35,000' },
                { value: 20000, label: '20,000' },
                { value: 10000, label: '10,000' },
                { value: 5000, label: '5,000' },
                { value: 2000, label: '2,000' },
            ]
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'cashierSendCreditDepositSocket'
        ]),
        modalValidateInput() {
            this.modalAmount = Number(this.modalAmount.toString().replace(',', '').replace('.', '').replace(/[^\d.]/g, ''));
        },
        modalBackButton() {
            this.modalsSetShow(null);
            this.$router.push('/cashier');
        },
        modalAmountButton(amount) {
            this.modalAmount = amount;
        },
        modalDepositButton() {
            const data = { amount: Math.floor(this.modalAmount * 1000) };
            this.cashierSendCreditDepositSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'modalsData'
        ]),
        modalGetAmountFiat() {
            let amount = parseFloat((this.modalAmount / 1000) * 3).toFixed(2);

            if (this.modalAmount === null || isNaN(this.modalAmount) || this.modalAmount <= 0) { amount = 0; }

            return amount;
        }
    }
}
</script>

<style scoped>
.modal-credit {
    width: 540px;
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

.credit-head {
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

.credit-presets {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}

.credit-presets button {
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 0 8px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    color: var(--text-mid);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.credit-presets button:hover {
    border-color: var(--primary-edge);
    color: var(--text-main);
}

.credit-presets button.is-active {
    background: var(--primary-wash);
    border-color: var(--primary-edge-strong);
    color: var(--primary);
}

.credit-presets button img {
    width: 16px;
    height: 16px;
}

.credit-amount {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 14px;
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
    transition: border-color var(--dur-fast) var(--ease-out);
}

.credit-amount:focus-within {
    border-color: var(--primary-edge-strong);
}

.amount-coin {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
}

.amount-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.credit-amount input {
    flex: 1;
    min-width: 0;
    height: 36px;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-main);
    font-size: 18px;
    font-weight: 700;
    text-align: right;
}

.credit-amount input::placeholder {
    color: var(--text-faint);
    font-weight: 500;
}

.button-deposit {
    height: 48px;
    border-radius: var(--radius-sm);
    background: var(--grad-primary);
    color: var(--primary-on);
    font-size: 14px;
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

.button-deposit:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-deposit:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.credit-info {
    margin-top: 4px;
    padding-top: 14px;
    border-top: 1px solid var(--hairline);
    text-align: center;
    font-size: 11px;
    color: var(--text-mute);
    line-height: 1.5;
}

@media only screen and (max-width: 500px) {
    .modal-credit {
        padding: 56px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }

    .credit-presets {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
