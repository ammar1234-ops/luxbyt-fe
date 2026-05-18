<template>
    <div class="modal-skin-withdraw">
        <button class="modal-close" v-on:click="closeModal" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="withdraw-head">
            <div class="head-eyebrow">Skin Withdraw</div>
            <div class="head-title">Confirm Withdraw</div>
        </div>

        <div v-if="skin !== null" class="skin-card">
            <div v-if="skinImage !== null" class="skin-thumb">
                <img :src="skinImage" :alt="skin.name" />
            </div>
            <div class="skin-meta">
                <div class="skin-name">{{ skin.name }}</div>
                <div class="skin-price">
                    <img :src="gemIcon" alt="Gem" class="gem-icon" />
                    {{ priceCoinsFormatted }}
                    <span class="skin-price-usd">(${{ Number(skin.price).toFixed(2) }})</span>
                </div>
            </div>
        </div>

        <div v-if="!isAuthenticated" class="alert alert-warning">
            Sign in to withdraw skins.
        </div>

        <div v-else-if="!hasTradeUrl" class="trade-url">
            <label class="trade-url-label">Steam Trade URL</label>
            <input v-model="tradeUrlInput" type="text" class="trade-url-input"
                placeholder="https://steamcommunity.com/tradeoffer/new/?partner=..." />
            <div class="trade-url-hint">
                Find it on Steam → Inventory → Trade Offers → Who can send me Trade Offers.
            </div>
        </div>

        <div v-if="isAuthenticated && userBalance < priceInCoins" class="alert alert-warning">
            Insufficient balance — you need {{ ((priceInCoins - userBalance) / 1000).toFixed(2) }} more coins.
        </div>

        <div class="actions">
            <button type="button" class="button-cancel" v-on:click="closeModal">Cancel</button>
            <button type="button" class="button-confirm" :disabled="!canConfirm" v-on:click="executeBuy">
                {{ confirmLabel }}
            </button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'ModalSkinWithdraw',
    data() {
        return {
            tradeUrlInput: '',
            processing: false,
            gemIcon: require('@/assets/img/gem.png')
        };
    },
    computed: {
        ...mapGetters(['authUser', 'modalsData', 'socketSendLoading']),
        skin() {
            return this.modalsData && this.modalsData.skin ? this.modalsData.skin : null;
        },
        game() {
            return (this.modalsData && this.modalsData.game) || 'csgo';
        },
        isAuthenticated() {
            return this.authUser && this.authUser.user;
        },
        hasTradeUrl() {
            return this.isAuthenticated && this.authUser.user.steam && typeof this.authUser.user.steam.tradeUrl === 'string' && this.authUser.user.steam.tradeUrl.length > 0;
        },
        userBalance() {
            return this.isAuthenticated ? Number(this.authUser.user.balance || 0) : 0;
        },
        priceInCoins() {
            if (this.skin === null) return 0;
            const n = Number(this.skin.price) * 1000;
            return Number.isFinite(n) ? Math.floor(n) : 0;
        },
        priceCoinsFormatted() {
            return (this.priceInCoins / 1000).toFixed(2);
        },
        skinImage() {
            if (this.skin === null || !this.skin.classid) return null;
            const appId = ({ csgo: 730, cs2: 730, dota2: 570, rust: 252490, tf2: 440 })[this.game] || 730;
            return `https://steamcommunity-a.akamaihd.net/economy/image/class/${appId}/${this.skin.classid}/256fx256f`;
        },
        canConfirm() {
            if (this.skin === null) return false;
            if (!this.isAuthenticated) return false;
            if (this.processing) return false;
            if (this.socketSendLoading === 'SteamWithdraw') return false;
            if (this.userBalance < this.priceInCoins) return false;
            return true;
        },
        confirmLabel() {
            if (!this.isAuthenticated) return 'Sign In Required';
            if (this.processing || this.socketSendLoading === 'SteamWithdraw') return 'Processing…';
            if (this.skin !== null && this.userBalance < this.priceInCoins) return 'Insufficient balance';
            return 'Confirm Withdraw';
        }
    },
    methods: {
        ...mapActions(['modalsSetShow', 'cashierSendSteamWithdrawBuySocket', 'notificationShow']),
        closeModal() {
            this.modalsSetShow(null);
        },
        async executeBuy() {
            if (!this.canConfirm) return;
            this.processing = true;
            try {
                if (!this.hasTradeUrl) {
                    const tradeUrl = (this.tradeUrlInput || '').trim();
                    if (tradeUrl.length === 0) {
                        this.notificationShow({ type: 'error', message: 'Enter your Steam Trade URL first.' });
                        return;
                    }
                    const saved = await this.saveTradeUrlInline(tradeUrl);
                    if (!saved) return;
                }

                const payload = { skinName: this.skin.name, game: this.game };
                if (this.skin.id) payload.skinId = String(this.skin.id);
                this.cashierSendSteamWithdrawBuySocket(payload);

                this.modalsSetShow(null);
            } finally {
                this.processing = false;
            }
        },
        saveTradeUrlInline(tradeUrl) {
            return new Promise((resolve) => {
                const socket = this.$store.getters.socketCashier;
                if (socket === null) {
                    this.notificationShow({ type: 'error', message: 'Not connected. Reload and try again.' });
                    resolve(false);
                    return;
                }
                socket.emit('sendSteamUpdateTradeUrl', { tradeUrl }, (res) => {
                    if (res && res.success === true) {
                        if (res.user) this.$store.commit('auth_update_user', res.user);
                        resolve(true);
                    } else {
                        this.notificationShow(res && res.error ? res.error : { type: 'error', message: 'Failed to save Trade URL.' });
                        resolve(false);
                    }
                });
            });
        }
    }
};
</script>

<style scoped>
.modal-skin-withdraw {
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

.withdraw-head {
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

.skin-card {
    display: flex;
    gap: 14px;
    align-items: center;
    padding: 14px;
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
}

.skin-thumb {
    width: 72px;
    height: 72px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(ellipse at center, rgba(255, 188, 0, 0.06) 0%, transparent 70%);
    border-radius: var(--radius-xs);
}

.skin-thumb img {
    max-width: 90%;
    max-height: 90%;
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.skin-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
}

.skin-name {
    color: var(--text-main);
    font-size: 14px;
    font-weight: 600;
    line-height: 1.3;
}

.skin-price {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--primary);
    font-size: 15px;
    font-weight: 700;
}

.skin-price-usd {
    color: var(--text-dim);
    font-size: 12px;
    font-weight: 500;
}

.gem-icon {
    width: 14px;
    height: 14px;
}

.alert {
    padding: 12px 14px;
    border-radius: var(--radius-md);
    font-size: 12px;
    line-height: 1.5;
}

.alert-warning {
    background: var(--danger-wash);
    border: 1px solid var(--danger-edge);
    color: var(--danger);
}

.trade-url {
    padding: 14px;
    background: var(--primary-wash);
    border: 1px solid var(--primary-edge);
    border-radius: var(--radius-md);
}

.trade-url-label {
    display: block;
    color: var(--primary);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    margin-bottom: 8px;
}

.trade-url-input {
    width: 100%;
    height: 40px;
    padding: 0 12px;
    background: var(--bg-dark);
    color: var(--text-main);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-xs);
    font-size: 12px;
    box-sizing: border-box;
    outline: none;
    transition: border-color var(--dur-fast) var(--ease-out);
}

.trade-url-input:focus {
    border-color: var(--primary-edge-strong);
}

.trade-url-hint {
    margin-top: 8px;
    color: var(--text-dim);
    font-size: 11px;
    line-height: 1.5;
}

.actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 4px;
}

.button-cancel {
    height: 44px;
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    color: var(--text-mid);
    border: 1px solid var(--hairline);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.button-cancel:hover {
    background: var(--bg-elevated-hover);
    color: var(--text-main);
}

.button-confirm {
    height: 44px;
    padding: 0 22px;
    background: var(--grad-primary);
    color: var(--primary-on);
    border: none;
    border-radius: var(--radius-sm);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: var(--shadow-primary-sm);
    transition: all var(--dur-fast) var(--ease-out);
}

.button-confirm:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-confirm:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-skin-withdraw {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
