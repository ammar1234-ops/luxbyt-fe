<template>
    <div class="modal-create-mines">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="mines-head">
            <div class="head-eyebrow">Mines Battle</div>
            <div class="head-title">Create Battle</div>
        </div>

        <label class="field">
            <span class="field-label">Bet Amount</span>
            <div class="field-input">
                <img class="amount-coin" src="@/assets/img/coins.webp" alt="coins" />
                <input v-model="minesAmount" v-on:input="minesValidateInput" type="text" placeholder="0.00"
                    v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'" />
                <div class="amount-presets">
                    <button v-on:click="minesSetAmount('1/2x')"
                        v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'">½</button>
                    <button v-on:click="minesSetAmount('2x')"
                        v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'">2×</button>
                    <button v-on:click="minesSetAmount('max')"
                        v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'">Max</button>
                </div>
            </div>
        </label>

        <label class="field">
            <span class="field-label">Number of Mines</span>
            <div class="field-input">
                <input v-model="minesCount" type="text" min="0"
                    v-bind:max="authUser.user !== null ? authUser.user.balance / 1000 : 0" step="0.01"
                    v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'" />
                <span class="amount-suffix">/25</span>
            </div>
            <div class="mines-presets">
                <button v-on:click="minesSetCount(1)" v-bind:class="{ 'is-active': minesIsCount(1) === true }"
                    v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'">1</button>
                <button v-on:click="minesSetCount(3)" v-bind:class="{ 'is-active': minesIsCount(3) === true }"
                    v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'">3</button>
                <button v-on:click="minesSetCount(5)" v-bind:class="{ 'is-active': minesIsCount(5) === true }"
                    v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'">5</button>
                <button v-on:click="minesSetCount(10)" v-bind:class="{ 'is-active': minesIsCount(10) === true }"
                    v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'">10</button>
            </div>
        </label>

        <button v-if="minesBattleGame === null || minesBattleGame.state === 'completed'"
            v-on:click="minesBetButton()" v-bind:disabled="socketSendLoading !== null" class="button-create">
            <transition name="fade" mode="out-in">
                <ButtonLoading v-if="socketSendLoading === 'MinesBet'" />
                <span v-else>Create Battle</span>
            </transition>
        </button>
        <button v-else v-on:click="minesCashoutButton()" class="button-cashout"
            v-bind:disabled="socketSendLoading !== null">
            <transition name="fade" mode="out-in">
                <ButtonLoading v-if="socketSendLoading === 'MinesCashout'" />
                <div v-else class="cashout-content">
                    <span>Cashout</span>
                    <div class="cashout-amount">
                        <img src="@/assets/img/coins.webp" alt="icon" />
                        <span>{{ minesFormatValue(minesGetCashoutAmount).split(".")[0] }}</span>.{{ minesFormatValue(minesGetCashoutAmount).split(".")[1] }}
                    </div>
                </div>
            </transition>
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ButtonLoading from "@/components/ButtonLoading";

export default {
    name: 'ModalCreateMinesBattle',
    components: {
        ButtonLoading,
    },
    data() {
        return {
            minesAmount: null,
            minesCount: 1,
        };
    },
    methods: {
        ...mapActions([
            "notificationShow",
            "soundSetMines",
            "modalsSetShow",
            "minesBattleSendBetSocket",
            "minesBattleSendRevealSocket",
            "minesBattleSendCashoutSocket",
            "socketConnectMinesBattle",
            "socketDisconnectMinesBattle"
        ]),
        minesFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },
        minesValidateInput() {
            this.minesAmount = this.minesAmount.replace(",", ".").replace(/[^\d.]/g, "");
            this.minesAmount = this.minesAmount.indexOf(".") >= 0
                ? this.minesAmount.substr(0, this.minesAmount.indexOf(".")) + "." + this.minesAmount.substr(this.minesAmount.indexOf(".") + 1, 2).replace(".", "")
                : this.minesAmount;
        },
        minesIsCount(count) {
            return Number(this.minesCount) === count;
        },
        minesSetAmount(action) {
            let amount = Math.floor(this.minesAmount * 1000);
            if (action === "1/2x") amount = Math.floor(amount / 2);
            if (action === "2x") amount = Math.floor(amount * 2);
            else if (action === "max") amount = this.authUser.user.balance <= 300000 ? this.authUser.user.balance : 300000;
            if (amount >= Math.floor(this.authUser.user.balance)) amount = Math.floor(this.authUser.user.balance);
            this.minesAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);
        },
        minesSetCount(value) {
            this.minesCount = value;
        },
        minesBetButton() {
            if (this.authUser.user === null) {
                this.notificationShow({ type: "error", message: "Please sign in to perform this action." });
                return;
            }

            const amount = Math.floor(this.minesAmount * 1000);
            const minesCount = Math.floor(this.minesCount);

            if (isNaN(amount) === true || amount <= 0) {
                this.notificationShow({ type: "error", message: "Your entered bet amount is invalid." });
                return;
            }

            if (isNaN(minesCount) === true || minesCount < 1 || minesCount > 24) {
                this.notificationShow({ type: "error", message: "Your entered mines count is invalid." });
                return;
            }

            const data = { amount: amount, minesCount: minesCount };
            this.minesBattleSendBetSocket(data);
        },
        minesCashoutButton() {
            const data = {};
            this.minesBattleSendCashoutSocket(data);
        },
        minesFactorialNumber(number) {
            let value = number;
            for (let i = number; i > 1; i--) value = value * (i - 1);
            return value;
        },
    },
    created() {
        this.socketConnectMinesBattle();
    },
    computed: {
        ...mapGetters(["socketSendLoading", "soundMines", "authUser", "minesBattleGame"]),
        minesGetCashoutAmount() {
            let multiplier = 0;
            if (this.minesBattleGame !== null && this.minesBattleGame.revealed.length >= 1) {
                const first = 25 === this.minesBattleGame.revealed.length
                    ? 1
                    : this.minesFactorialNumber(25) / (this.minesFactorialNumber(this.minesBattleGame.revealed.length) * this.minesFactorialNumber(25 - this.minesBattleGame.revealed.length));
                const second = 25 - this.minesBattleGame.minesCount === this.minesBattleGame.revealed.length
                    ? 1
                    : this.minesFactorialNumber(25 - this.minesBattleGame.minesCount) / (this.minesFactorialNumber(this.minesBattleGame.revealed.length) * this.minesFactorialNumber(25 - this.minesBattleGame.minesCount - this.minesBattleGame.revealed.length));

                multiplier = 0.94 * (first / second);
                multiplier = multiplier < 1 ? 1.01 : multiplier;
                multiplier = Math.round(multiplier * 100) / 100;
            }
            return Math.floor(this.minesBattleGame.amount * multiplier);
        },
    },
    beforeRouteLeave(to, from, next) {
        this.socketDisconnectMinesBattle();
        next();
    },
}
</script>

<style scoped>
.modal-create-mines {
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

.mines-head {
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

.field {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.field-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.field-input {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 6px 6px 14px;
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
    transition: border-color var(--dur-fast) var(--ease-out);
}

.field-input:focus-within {
    border-color: var(--primary-edge-strong);
}

.amount-coin {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
}

.field-input input {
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

.field-input input::placeholder {
    color: var(--text-faint);
    font-weight: 500;
}

.amount-suffix {
    padding: 0 12px;
    font-size: 14px;
    color: var(--text-dim);
    font-weight: 600;
}

.amount-presets {
    display: flex;
    gap: 4px;
    flex-shrink: 0;
}

.amount-presets button {
    height: 30px;
    padding: 0 10px;
    border-radius: var(--radius-xs);
    background: var(--primary-wash);
    border: 1px solid var(--primary-edge);
    color: var(--primary);
    font-size: 11px;
    font-weight: 700;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.amount-presets button:hover:not(:disabled) {
    background: var(--bg-active-strong);
}

.amount-presets button:disabled,
.mines-presets button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.mines-presets {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
}

.mines-presets button {
    height: 36px;
    border-radius: var(--radius-xs);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    color: var(--text-mid);
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.mines-presets button:hover:not(:disabled) {
    color: var(--text-main);
    border-color: var(--primary-edge);
}

.mines-presets button.is-active {
    background: var(--primary-wash);
    border-color: var(--primary-edge-strong);
    color: var(--primary);
}

.button-create,
.button-cashout {
    height: 50px;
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

.button-create:hover:not(:disabled),
.button-cashout:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-create:disabled,
.button-cashout:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.cashout-content {
    display: flex;
    align-items: center;
    gap: 12px;
}

.cashout-amount {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
}

.cashout-amount img {
    width: 18px;
    height: 18px;
}

.cashout-amount span {
    font-size: 15px;
    font-weight: 800;
}

@media only screen and (max-width: 500px) {
    .modal-create-mines {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
