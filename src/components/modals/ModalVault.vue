<template>
  <div class="modal-vault">
    <button class="vault-close" v-on:click="modalsSetShow(null)" aria-label="Close">
      <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
        <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
      </svg>
    </button>

    <div class="vault-head">
      <div class="head-icon" v-bind:class="{ 'is-locked': isLocked }">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 6v.01M12 18v.01M6 12h.01M18 12h.01" />
        </svg>
      </div>
      <div class="head-text">
        <div class="head-eyebrow">Self-control</div>
        <div class="head-title">Vault</div>
      </div>
      <div class="head-status" v-bind:class="{ 'is-locked': isLocked }">
        <span class="status-dot"></span>
        {{ isLocked ? 'Locked' : 'Open' }}
      </div>
    </div>

    <p class="vault-blurb">
      Lock coins away from your playable balance. Use it to take a breather or save what you've won.
    </p>

    <div class="vault-stats">
      <div class="stat">
        <div class="stat-label">Balance</div>
        <div class="stat-value">
          <img src="@/assets/img/coins.webp" alt="coins" />
          <AmountNumber v-bind:amount="authUser.user.balance" />
        </div>
      </div>
      <div class="stat stat-vaulted">
        <div class="stat-label">In Vault</div>
        <div class="stat-value">
          <img src="@/assets/img/coins.webp" alt="coins" />
          <AmountNumber v-bind:amount="authUser.user.vault.amount" />
        </div>
      </div>
    </div>

    <div class="vault-amount">
      <img class="amount-coin" src="@/assets/img/coins.webp" alt="coins" />
      <input v-model="modalAmount" v-on:input="modalValidateInput" type="text" inputmode="decimal"
        placeholder="0.00" v-bind:disabled="isLocked" />
      <div class="amount-shortcuts" v-if="!isLocked">
        <button v-for="pct in [25, 50, 100]" v-bind:key="pct" type="button" class="shortcut"
          v-on:click="applyPercent(pct)">{{ pct }}%</button>
      </div>
    </div>

    <div class="vault-actions">
      <button class="action action-deposit" v-on:click="modalDepositButton"
        v-bind:disabled="socketSendLoading !== null || isLocked || !hasAmount">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
        Lock In
      </button>
      <button class="action action-withdraw" v-on:click="modalWithdrawButton"
        v-bind:disabled="socketSendLoading !== null || isLocked || !hasAmount">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
        Pull Out
      </button>
    </div>

    <div class="vault-footer">
      <div v-if="!isLocked" class="footer-lock">
        <div class="lock-row">
          <div class="lock-label">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            Lock vault for
          </div>
          <div class="lock-controls">
            <select v-model="modalTime" class="lock-select">
              <option value="10">10 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="360">6 hours</option>
              <option value="720">12 hours</option>
              <option value="1440">1 day</option>
            </select>
            <button class="lock-btn" v-on:click="modalLockButton" v-bind:disabled="socketSendLoading !== null">
              Lock
            </button>
          </div>
        </div>
        <div class="lock-warn">
          Once locked you can't access the vaulted balance until the timer expires.
        </div>
      </div>
      <div v-else class="footer-locked">
        <div class="locked-line">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="11" width="16" height="10" rx="2" />
            <path d="M8 11V7a4 4 0 0 1 8 0v4" />
          </svg>
          Vault is locked
        </div>
        <div class="locked-time">{{ modalCountdownText }}</div>
        <div class="locked-sub">remaining</div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import AmountNumber from '@/components/AmountNumber';

export default {
  name: 'ModalVault',
  components: { AmountNumber },
  data() {
    return {
      modalAmount: null,
      modalTime: '10',
      modalCountdownText: null,
      modalCountdownRepeater: null,
    };
  },
  computed: {
    ...mapGetters(['socketSendLoading', 'generalTimeDiff', 'modalsData', 'authUser']),
    isLocked() {
      return this.modalCountdownText !== null;
    },
    hasAmount() {
      const n = parseFloat(this.modalAmount);
      return !isNaN(n) && n > 0;
    },
  },
  methods: {
    ...mapActions([
      'notificationShow',
      'modalsSetShow',
      'modalsSetData',
      'generalSendVaultDepositSocket',
      'generalSendVaultWithdrawSocket',
      'generalSendVaultLockSocket',
    ]),
    modalValidateInput() {
      if (this.modalAmount === null) return;
      this.modalAmount = this.modalAmount.replace(',', '.').replace(/[^\d.]/g, '');
      const i = this.modalAmount.indexOf('.');
      if (i >= 0) {
        this.modalAmount =
          this.modalAmount.substr(0, i) + '.' + this.modalAmount.substr(i + 1, 2).replace('.', '');
      }
    },
    applyPercent(pct) {
      const balance = (this.authUser.user.balance || 0) / 1000;
      const amt = (balance * pct) / 100;
      this.modalAmount = amt.toFixed(2);
    },
    modalStartCountdown() {
      const timeExpire = new Date(this.authUser.user.vault.expireAt).getTime();
      const timeLeft = (timeExpire - (new Date().getTime() + this.generalTimeDiff)) / 1000;

      let h = Math.floor(timeLeft / 3600);
      let m = Math.floor((timeLeft % 3600) / 60);
      let s = Math.floor(timeLeft % 60);
      m = m < 10 ? '0' + m : m;
      s = s < 10 ? '0' + s : s;

      if (timeLeft <= 0) {
        this.modalCountdownText = null;
      } else {
        this.modalCountdownText = h + ':' + m + ':' + s;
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
    },
  },
  watch: {
    'authUser.user': {
      deep: true,
      handler() {
        if (this.authUser.user.vault.expireAt !== undefined) {
          this.modalStartCountdown();
        }
      },
    },
  },
  created() {
    if (this.authUser.user.vault.expireAt !== undefined) {
      this.modalStartCountdown();
    }
  },
  beforeDestroy() {
    if (this.modalCountdownRepeater) {
      cancelAnimationFrame(this.modalCountdownRepeater);
    }
  },
};
</script>

<style scoped>
.modal-vault {
  width: 440px;
  max-width: calc(100vw - 24px);
  position: relative;
  padding: 28px 26px 24px 26px;
  border-radius: 18px;
  background:
    radial-gradient(circle at 20% 0%, rgba(255, 188, 0, 0.18), transparent 55%),
    linear-gradient(180deg, #161616 0%, #0f0f0f 100%);
  border: 1px solid #1f1f1f;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  color: #fff;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.vault-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  color: #888;
  cursor: pointer;
  transition: all 0.2s ease;
}

.vault-close:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

/* HEAD */
.vault-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.head-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  color: #1a1300;
  flex-shrink: 0;
  box-shadow: 0 6px 16px rgba(255, 188, 0, 0.3);
  transition: all 0.3s ease;
}

.head-icon.is-locked {
  background: linear-gradient(135deg, #fd3b31, #c92520);
  color: #fff;
  box-shadow: 0 6px 16px rgba(253, 59, 49, 0.3);
}

.head-text {
  flex: 1;
}

.head-eyebrow {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #ffbc00;
}

.head-title {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  line-height: 1.1;
  margin-top: 2px;
}

.head-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(0, 199, 77, 0.12);
  border: 1px solid rgba(0, 199, 77, 0.35);
  color: #00c74d;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #00c74d;
  box-shadow: 0 0 6px rgba(0, 199, 77, 0.8);
}

.head-status.is-locked {
  background: rgba(253, 59, 49, 0.12);
  border-color: rgba(253, 59, 49, 0.35);
  color: #fd3b31;
}

.head-status.is-locked .status-dot {
  background: #fd3b31;
  box-shadow: 0 0 6px rgba(253, 59, 49, 0.8);
}

.vault-blurb {
  margin: -6px 0 0 0;
  font-size: 13px;
  color: #888;
  line-height: 1.5;
}

/* STATS */
.vault-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.stat {
  padding: 14px 16px;
  border-radius: 12px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
}

.stat-vaulted {
  background: rgba(255, 188, 0, 0.06);
  border-color: rgba(255, 188, 0, 0.3);
}

.stat-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #888;
}

.stat-vaulted .stat-label {
  color: #ffbc00;
}

.stat-value {
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}

.stat-vaulted .stat-value {
  color: #ffbc00;
}

.stat-value img {
  width: 18px;
  height: 18px;
}

/* AMOUNT */
.vault-amount {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 8px 8px 14px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  border-radius: 12px;
  transition: border-color 0.2s ease;
}

.vault-amount:focus-within {
  border-color: rgba(255, 188, 0, 0.55);
}

.amount-coin {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.vault-amount input {
  flex: 1;
  min-width: 0;
  height: 36px;
  background: transparent;
  border: none;
  outline: none;
  color: #fff;
  font-size: 16px;
  font-weight: 700;
}

.vault-amount input::placeholder {
  color: #555;
  font-weight: 500;
}

.vault-amount input:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.amount-shortcuts {
  display: flex;
  gap: 4px;
}

.shortcut {
  height: 30px;
  padding: 0 10px;
  border-radius: 6px;
  background: rgba(255, 188, 0, 0.08);
  border: 1px solid rgba(255, 188, 0, 0.2);
  color: #ffbc00;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.shortcut:hover {
  background: rgba(255, 188, 0, 0.16);
}

/* ACTIONS */
.vault-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.action {
  height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}

.action svg {
  fill: none;
  stroke: currentColor;
}

.action-deposit {
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  color: #1a1300;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.25);
}

.action-deposit:hover:not(:disabled) {
  filter: brightness(1.08);
  transform: translateY(-1px);
}

.action-withdraw {
  background: #1a1a1a;
  color: #ffbc00;
  border: 1px solid rgba(255, 188, 0, 0.3);
}

.action-withdraw:hover:not(:disabled) {
  background: #222;
  border-color: rgba(255, 188, 0, 0.55);
  transform: translateY(-1px);
}

.action:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
  filter: none;
}

/* FOOTER */
.vault-footer {
  margin-top: 2px;
  padding-top: 16px;
  border-top: 1px solid #1f1f1f;
}

.lock-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.lock-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: #aaa;
}

.lock-label svg {
  color: #ffbc00;
}

.lock-controls {
  display: flex;
  gap: 8px;
}

.lock-select {
  height: 36px;
  padding: 0 30px 0 12px;
  border-radius: 8px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  cursor: pointer;
  background-image:
    url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path d='M1 1l4 4 4-4' stroke='%23ffbc00' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>");
  background-repeat: no-repeat;
  background-position: right 10px center;
}

.lock-btn {
  height: 36px;
  padding: 0 18px;
  border-radius: 8px;
  background: rgba(253, 59, 49, 0.1);
  border: 1px solid rgba(253, 59, 49, 0.4);
  color: #fd3b31;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.2s ease;
}

.lock-btn:hover:not(:disabled) {
  background: rgba(253, 59, 49, 0.2);
  border-color: rgba(253, 59, 49, 0.7);
}

.lock-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.lock-warn {
  margin-top: 10px;
  font-size: 11px;
  color: #666;
  line-height: 1.5;
}

.footer-locked {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 14px;
  border-radius: 12px;
  background: rgba(253, 59, 49, 0.08);
  border: 1px solid rgba(253, 59, 49, 0.25);
}

.locked-line {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #fd3b31;
}

.locked-time {
  font-size: 26px;
  font-weight: 700;
  color: #fff;
  font-variant-numeric: tabular-nums;
}

.locked-sub {
  font-size: 11px;
  color: #888;
}

@media only screen and (max-width: 480px) {
  .modal-vault {
    padding: 22px 18px 20px 18px;
  }

  .head-title {
    font-size: 19px;
  }

  .vault-actions {
    grid-template-columns: 1fr;
  }

  .lock-controls {
    width: 100%;
  }

  .lock-select {
    flex: 1;
  }
}
</style>
