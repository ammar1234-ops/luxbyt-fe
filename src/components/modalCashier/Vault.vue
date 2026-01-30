<template>
    <div class="modal-vault">
        <div class="vault-stats">
            <div class="stats-balance">
                <div class="balance-title">BALANCE</div>
                <div class="balance-inner">
                    <AmountNumber v-bind:amount="authUser.user.balance" />
                </div>
            </div>
            <div class="stats-vaulted">
                <div class="vaulted-title">VAULTED</div>
                <div class="vaulted-inner">
                    <AmountNumber v-bind:amount="authUser.user.vault.amount" />
                </div>
            </div>
        </div>
        <div class="vault-amount">

            <input v-model="modalAmount" v-on:input="modalValidateInput" type="text"
                placeholder="Enter transfer amount..." />
        </div>
        <button v-on:click="modalDepositButton()" class="button-deposit" v-bind:disabled="socketSendLoading !== null">
            <div class="button-inner">DEPOSIT TO VAULT</div>
        </button>
        <button v-on:click="modalWithdrawButton()" class="button-withdraw" v-bind:disabled="socketSendLoading !== null">
            <div class="button-inner">WITHDRAW FROM VAULT</div>
        </button>
        <div class="vault-footer">
            <div v-if="modalCountdownText === null" class="footer-unlocked">
                <div class="unlocked-title">LOCK VAULT FOR</div>
                <div class="unlocked-content">
                    <select v-model="modalTime">
                        <option value="10">10 Minutes</option>
                        <option value="30">30 Minutes</option>
                        <option value="60">1 Hour</option>
                        <option value="360">6 Hours</option>
                        <option value="720">12 Hours</option>
                        <option value="1440">1 Day</option>
                    </select>
                    <button v-on:click="modalLockButton()" class="button-lock"
                        v-bind:disabled="socketSendLoading !== null">
                        <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M9.5 11H5a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h4.5M7 11V7a3 3 0 0 1 6 0v1.5m2.5 5.5v1.5l1 1m3.5-1a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" />
                        </svg>
                    </button>
                </div>
            </div>
            <div v-else class="footer-locked">
                <!-- <div class="locked-title">
                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M3.33333 6.42542C3.33333 -0.770594 11.3333 -0.846256 11.3333 6.42542M3.33333 6.42542H1V14H14V6.42542H11.3333M3.33333 6.42542H11.3333"
                            stroke-width="2" />
                    </svg>
                </div> -->
                <div class="locked-time">
                    <span>{{ modalCountdownText }}</span> remaining
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import AmountNumber from '@/components/AmountNumber';

export default {
    name: 'ModalVault',
    components: {
        AmountNumber
    },
    data() {
        return {
            modalAmount: null,
            modalTime: '10',
            modalCountdownText: null,
            modalCountdownRepeater: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'modalsSetData',
            'generalSendVaultDepositSocket',
            'generalSendVaultWithdrawSocket',
            'generalSendVaultLockSocket'
        ]),
        modalFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        },
        modalValidateInput() {
            this.modalAmount = this.modalAmount.replace(',', '.').replace(/[^\d.]/g, '');
            this.modalAmount = this.modalAmount.indexOf('.') >= 0 ? this.modalAmount.substr(0, this.modalAmount.indexOf('.')) + '.' + this.modalAmount.substr((this.modalAmount.indexOf('.') + 1), 2).replace('.', '') : this.modalAmount;
        },
        modalStartCountdown() {
            const timeExpire = new Date(this.authUser.user.vault.expireAt).getTime();
            const timeLeft = (timeExpire - (new Date().getTime() + this.generalTimeDiff)) / 1000;

            let timeLeftHours = Math.floor(timeLeft / 3600);
            let timeLeftMinutes = Math.floor((timeLeft % 3600) / 60);
            let timeLeftSeconds = Math.floor(timeLeft % 60);

            timeLeftMinutes = timeLeftMinutes < 10 ? '0' + timeLeftMinutes : timeLeftMinutes;
            timeLeftSeconds = timeLeftSeconds < 10 ? '0' + timeLeftSeconds : timeLeftSeconds;

            if (timeLeft <= 0) { this.modalCountdownText = null; }
            else {
                this.modalCountdownText = timeLeftHours + ':' + timeLeftMinutes + ':' + timeLeftSeconds;
                this.modalCountdownRepeater = requestAnimationFrame(this.modalStartCountdown);
            }
        },
        modalDepositButton() {
            const data = { amount: Math.floor(this.modalAmount * 1000) };
            this.generalSendVaultDepositSocket(data);
        },
        modalWithdrawButton() {
            const data = { amount: Math.floor(this.modalAmount * 1000) };
            this.generalSendVaultWithdrawSocket(data);
        },
        modalLockButton() {
            const data = { time: Math.floor(1000 * 60 * Number(this.modalTime)) };
            this.generalSendVaultLockSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'generalTimeDiff',
            'modalsData',
            'authUser'
        ])
    },
    watch: {
        'authUser.user': {
            deep: true,
            handler() {
                if (this.authUser.user.vault.expireAt !== undefined) { this.modalStartCountdown(); }
            }
        }
    },
    created() {
        if (this.authUser.user.vault.expireAt !== undefined) { this.modalStartCountdown(); }
    },
    beforeDestroy() {
        clearInterval(this.modalCountdownRepeater);
    }
}
</script>

<style scoped>
.modal-vault {
    width: 100%;
}

.vault-stats {
    display: flex;
    gap: 12px;
    margin-bottom: 20px;
}

.stats-balance,
.stats-vaulted {
    background: #FFFFFF14;
    flex: 1;
    border-radius: 16px;
    padding: 16px;
    text-align: center;
}

.balance-title,
.vaulted-title {
    font-size: 10px;
    color: #ccc;
    margin-bottom: 6px;
}

.balance-inner,
.vaulted-inner {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
    font-size: 22px;
    font-weight: bold;
}

.vault-amount {
    background: #FFFFFF14;
    border-radius: 16px;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 16px;
}

.vault-amount input {
    background: transparent;
    border: none;
    color: white;
    flex: 1;
    font-size: 14px;
    outline: none;
}

.vault-amount input::placeholder {
    color: #aaa;
}

.button-deposit,
.button-withdraw {
    width: 100%;
    padding: 12px;
    border: none;
    font-weight: 600;
    font-size: 14px;
    border-radius: 12px;
    margin-top: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.button-deposit {
    background: #151A23;
    color: white;
}

.button-deposit:hover {
    background: #232B3A;
}

.button-withdraw {
    background: #151A23;
    color: white;
}

.button-withdraw:hover {
    background: #232B3A;
}

.button-inner {
    text-align: center;
}

.vault-footer {
    margin-top: 20px;
}

.footer-unlocked,
.footer-locked {
    background: #FFFFFF14;
    padding: 16px;
    border-radius: 16px;
}

.unlocked-title {
    font-size: 13px;
    color: #ccc;
    margin-bottom: 8px;
}

.unlocked-content {
    display: flex;
    align-items: center;
    gap: 10px;
}

.unlocked-content select {
    flex: 1;
    padding: 10px;
    border-radius: 10px;
    background: #151A23;
    color: white;
    border: none;
}

.button-lock {
    background: #e74c3c;
    padding: 5px 10px;
    border-radius: 10px;
    border: none;
    cursor: pointer;
    transition: background 0.3s ease;
}

.button-lock:hover {
    background: #c0392b;
}

.footer-locked {
    text-align: center;
}

.locked-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    margin-bottom: 6px;
    font-weight: 600;
}

.locked-time {
    font-size: 14px;
    color: #bbb;
}
</style>