<template>
    <div class="modal-rain-tip">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="tip-head">
            <div class="head-eyebrow">Rain</div>
            <div class="head-title">Tip Rain</div>
            <p class="head-blurb">
                Half of the rain pot is split evenly amongst players, the other half is split amongst levels.
            </p>
        </div>

        <div class="tip-amount">
            <img class="amount-coin" src="@/assets/img/coins.webp" alt="coins" />
            <input v-model="rainAmount" v-on:input="rainValidateInput" type="text" placeholder="0.00" />
            <button v-on:click="rainTipButton" class="button-tip">
                Tip
            </button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
    name: "ModalRainTip",
    data() {
        return {
            rainAmount: "",
        };
    },
    methods: {
        ...mapActions([
            "notificationShow",
            "modalsSetShow",
            "generalSendRainTipSocket",
        ]),
        rainFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100)
                .toFixed(2)
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },
        rainValidateInput() {
            this.rainAmount = this.rainAmount.replace(/[^\d.]/g, "");
        },
        rainTipButton() {
            if (this.socketSendLoading !== null) {
                return;
            }

            const amount = Math.floor(this.rainAmount * 1000);

            if (amount === undefined || isNaN(amount) === true || amount <= 0) {
                this.notificationShow({
                    type: "error",
                    message: "Your entered rain tip amount is invalid.",
                });
                return;
            }

            const data = { amount: amount };
            this.generalSendRainTipSocket(data);

            this.rainAmount = "";
            this.modalsSetShow(null);
        },
    },
    computed: {
        ...mapGetters(["socketSendLoading"]),
    },
};
</script>

<style scoped>
.modal-rain-tip {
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

.tip-amount {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 8px 8px 14px;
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

.button-tip {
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

.button-tip:hover {
    filter: brightness(1.08);
}

@media only screen and (max-width: 500px) {
    .modal-rain-tip {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
