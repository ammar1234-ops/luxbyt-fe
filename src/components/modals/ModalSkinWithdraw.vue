<template>
    <div class="modal-skin-withdraw">
        <div class="modal-title">Confirm Withdraw</div>

        <div v-if="skin !== null" class="modal-skin-info">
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

        <div v-if="!isAuthenticated" class="modal-warning">
            Sign in to withdraw skins.
        </div>

        <div v-else-if="!hasTradeUrl" class="modal-trade-url">
            <label class="trade-url-label">Steam Trade URL</label>
            <input
                v-model="tradeUrlInput"
                type="text"
                class="trade-url-input"
                placeholder="https://steamcommunity.com/tradeoffer/new/?partner=..."
            />
            <div class="trade-url-hint">Find it on Steam → Inventory → Trade Offers → Who can send me Trade Offers.</div>
        </div>

        <div v-if="isAuthenticated && userBalance < priceInCoins" class="modal-balance-warning">
            Insufficient balance — you need {{ ((priceInCoins - userBalance) / 1000).toFixed(2) }} more coins.
        </div>

        <div class="modal-actions">
            <button type="button" class="action-cancel" v-on:click="closeModal">Cancel</button>
            <button
                type="button"
                class="action-confirm"
                :disabled="!canConfirm"
                v-on:click="executeBuy"
            >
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
        ...mapGetters([
            'authUser',
            'modalsData',
            'socketSendLoading'
        ]),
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
            return this.isAuthenticated
                && this.authUser.user.steam
                && typeof this.authUser.user.steam.tradeUrl === 'string'
                && this.authUser.user.steam.tradeUrl.length > 0;
        },
        userBalance() {
            return this.isAuthenticated ? Number(this.authUser.user.balance || 0) : 0;
        },
        priceInCoins() {
            if (this.skin === null) { return 0; }
            const n = Number(this.skin.price) * 1000;
            return Number.isFinite(n) ? Math.floor(n) : 0;
        },
        priceCoinsFormatted() {
            return (this.priceInCoins / 1000).toFixed(2);
        },
        skinImage() {
            if (this.skin === null || !this.skin.classid) { return null; }
            const appId = ({ csgo: 730, cs2: 730, dota2: 570, rust: 252490, tf2: 440 })[this.game] || 730;
            return `https://steamcommunity-a.akamaihd.net/economy/image/class/${appId}/${this.skin.classid}/256fx256f`;
        },
        canConfirm() {
            if (this.skin === null) { return false; }
            if (!this.isAuthenticated) { return false; }
            if (this.processing) { return false; }
            if (this.socketSendLoading === 'SteamWithdraw') { return false; }
            if (this.userBalance < this.priceInCoins) { return false; }
            return true;
        },
        confirmLabel() {
            if (!this.isAuthenticated) { return 'Sign In Required'; }
            if (this.processing || this.socketSendLoading === 'SteamWithdraw') { return 'Processing…'; }
            if (this.skin !== null && this.userBalance < this.priceInCoins) { return 'Insufficient balance'; }
            return 'Confirm Withdraw';
        }
    },
    methods: {
        ...mapActions([
            'modalsSetShow',
            'cashierSendSteamWithdrawBuySocket',
            'notificationShow'
        ]),
        closeModal() {
            this.modalsSetShow(null);
        },
        async executeBuy() {
            if (!this.canConfirm) { return; }
            this.processing = true;
            try {
                if (!this.hasTradeUrl) {
                    const tradeUrl = (this.tradeUrlInput || '').trim();
                    if (tradeUrl.length === 0) {
                        this.notificationShow({ type: 'error', message: 'Enter your Steam Trade URL first.' });
                        return;
                    }
                    const saved = await this.saveTradeUrlInline(tradeUrl);
                    if (!saved) { return; }
                }

                // Grouped pricelist entries don't carry an id; fall back to name+game,
                // which the provider's market_buy accepts equally well.
                const payload = { skinName: this.skin.name, game: this.game };
                if (this.skin.id) { payload.skinId = String(this.skin.id); }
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
                        if (res.user) { this.$store.commit('auth_update_user', res.user); }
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
    max-width: 92vw;
    padding: 24px;
    background: linear-gradient(180deg, var(--bg-modal) 0%, var(--bg-card) 100%);
    border: 1px solid var(--glass-border);
    border-radius: 12px;
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
    color: var(--text-main);
}

.modal-title {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 16px;
    letter-spacing: 0.2px;
}

.modal-skin-info {
    display: flex;
    gap: 14px;
    align-items: center;
    padding: 14px;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--glass-border);
    border-radius: 8px;
    margin-bottom: 16px;
}

.skin-thumb {
    width: 72px;
    height: 72px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: radial-gradient(ellipse at center, rgba(255, 188, 0, 0.06) 0%, transparent 70%);
    border-radius: 6px;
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

.gem-icon { width: 14px; height: 14px; }

.modal-warning,
.modal-balance-warning {
    margin-bottom: 16px;
    padding: 12px 14px;
    background: rgba(255, 71, 87, 0.1);
    border: 1px solid rgba(255, 71, 87, 0.3);
    border-radius: 6px;
    color: var(--accent);
    font-size: 12px;
    line-height: 1.5;
}

.modal-trade-url {
    margin-bottom: 16px;
    padding: 14px;
    background: var(--bg-active);
    border: 1px solid rgba(255, 188, 0, 0.3);
    border-radius: 8px;
}

.trade-url-label {
    display: block;
    color: var(--primary);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    margin-bottom: 8px;
}

.trade-url-input {
    width: 100%;
    height: 38px;
    padding: 0 12px;
    background: var(--bg-dark);
    color: var(--text-main);
    border: 1px solid var(--glass-border);
    border-radius: 6px;
    font-size: 12px;
    margin-bottom: 8px;
    box-sizing: border-box;
    outline: none;
    transition: border-color 0.15s ease;
}

.trade-url-input:focus { border-color: rgba(255, 188, 0, 0.5); }

.trade-url-hint {
    color: var(--text-dim);
    font-size: 11px;
    line-height: 1.5;
}

.modal-actions {
    display: flex;
    gap: 10px;
    justify-content: flex-end;
}

.action-cancel {
    height: 40px;
    padding: 0 18px;
    background: transparent;
    color: var(--text-dim);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 6px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: color 0.15s ease, border-color 0.15s ease;
}

.action-cancel:hover { color: var(--text-main); border-color: rgba(255, 255, 255, 0.15); }

.action-confirm {
    height: 40px;
    padding: 0 22px;
    background: var(--grad-primary);
    color: #000000;
    border: none;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.3px;
    cursor: pointer;
    transition: transform 0.1s ease, box-shadow 0.15s ease;
}

.action-confirm:hover:not(:disabled) { box-shadow: 0 4px 14px rgba(255, 188, 0, 0.4); }
.action-confirm:active:not(:disabled) { transform: translateY(1px); }
.action-confirm:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
