<template>
    <div class="modal-admin-affiliate">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="affiliate-head">
            <div class="head-eyebrow">Admin</div>
            <div class="head-title">Affiliate</div>
        </div>

        <div class="affiliate-identity">
            <div class="identity-avatar" v-bind:class="['avatar-' + adminGetLevelColor, 'avatar-' + modalsData.affiliate.rank]">
                <AvatarImage v-bind:image="modalsData.affiliate.avatar" />
            </div>
            <div class="identity-info">
                <div class="identity-username">
                    <span v-html="modalsData.affiliate.username"></span>
                    <BoxLevel v-if="['admin', 'mod'].includes(modalsData.affiliate.rank) === false"
                        v-bind:level="adminGetLevel" v-bind:color="adminGetLevelColor" />
                    <BoxRank v-if="adminGetRank !== null" v-bind:rank="adminGetRank" />
                </div>
                <div class="identity-meta">Member since {{ modalGetDate }}</div>
                <div class="identity-id">{{ modalsData.affiliate._id }}</div>
            </div>
        </div>

        <div class="affiliate-settings">
            <div class="setting-row">
                <div class="setting-label">Affiliate Lock</div>
                <button class="toggle" v-bind:class="{ 'is-on': modalsData.affiliate.limits.blockAffiliate === true }"
                    v-on:click="adminBlockToggle" v-bind:disabled="socketSendLoading !== null"></button>
            </div>

            <div v-if="authUser.user.fullrank === 'fulladmin'" class="setting-row">
                <div class="setting-label">Clear Affiliates</div>
                <button class="setting-btn setting-btn-danger" v-on:click="adminClearButton">Clear</button>
            </div>

            <div class="setting-row setting-row-stack">
                <div class="setting-label">Affiliate Code</div>
                <div class="setting-input">
                    <input v-model="modalCode" type="text" />
                    <button v-on:click="adminCodeButton">Update</button>
                </div>
            </div>

            <div v-if="authUser.user.fullrank === 'fulladmin'" class="setting-row setting-row-stack">
                <div class="setting-label">Available Earnings</div>
                <div class="setting-input setting-input-coin">
                    <img src="@/assets/img/coins.webp" alt="icon" />
                    <input v-model="modalAvailable" type="text" />
                    <button v-on:click="adminAvailableToggle">Update</button>
                </div>
            </div>
        </div>

        <div class="affiliate-stats">
            <div class="stat">
                <div class="stat-label">Referred</div>
                <div class="stat-value">
                    <div v-if="adminAffiliateItem.data === null || adminAffiliateItem.loading === true">0</div>
                    <div v-else>{{ adminAffiliateItem.data.users.amount }}</div>
                </div>
            </div>
            <div class="stat" v-for="s in coinStats" v-bind:key="s.key">
                <div class="stat-label">{{ s.label }}</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="icon" />
                    <div v-if="adminAffiliateItem.data === null || adminAffiliateItem.loading === true">0</div>
                    <div v-else><span>{{ modalFormatValue(adminAffiliateItem.data[s.key].amount).split('.')[0] }}</span>.{{ modalFormatValue(adminAffiliateItem.data[s.key].amount).split('.')[1] }}</div>
                </div>
            </div>
            <div class="stat stat-highlight">
                <div class="stat-label">Total Earned</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="icon" />
                    <div><span>{{ modalFormatValue(modalsData.affiliate.affiliates.earned).split('.')[0] }}</span>.{{ modalFormatValue(modalsData.affiliate.affiliates.earned).split('.')[1] }}</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import AvatarImage from '@/components/AvatarImage';
import BoxLevel from '@/components/BoxLevel';
import BoxRank from '@/components/BoxRank';

export default {
    name: 'ModalAdminAffiliate',
    components: {
        AvatarImage,
        BoxLevel,
        BoxRank
    },
    data() {
        return {
            modalCode: null,
            modalAvailable: null,
            cashAvailable: null,
            coinStats: [
                { key: 'deposit', label: 'Deposited' },
                { key: 'balance', label: 'Balance' },
                { key: 'withdraw', label: 'Withdrawn' },
                { key: 'wager', label: 'Wagered' },
                { key: 'revenue', label: 'Revenue' },
            ],
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'adminSendAffiliateBlockSocket',
            'adminSendAffiliateClearSocket',
            'adminSendAffiliateCodeSocket',
            'adminSendAffiliateAvailableSocket',
            'adminGetAffiliateItemSocket',
            'adminSendAffiliateCashSocket'
        ]),
        modalFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString();
        },
        adminBlockToggle() {
            const data = { userId: this.modalsData.affiliate._id, block: !this.modalsData.affiliate.limits.affiliateBlock };
            this.adminSendAffiliateBlockSocket(data);
        },
        adminClearButton() {
            const data = { userId: this.modalsData.affiliate._id };
            this.adminSendAffiliateClearSocket(data);
        },
        adminCodeButton() {
            if (this.modalCode !== null && this.modalCode.trim() !== '' && (this.modalCode.trim().length <= 3 || this.modalCode.trim().length > 20)) {
                this.notificationShow({ type: 'error', message: 'Your entered affiliate code is invalid.' });
                return;
            }

            this.modalCode = this.modalCode.trim() === '' ? null : this.modalCode;

            const data = { userId: this.modalsData.affiliate._id, code: this.modalCode };
            this.adminSendAffiliateCodeSocket(data);
        },
        adminAvailableToggle() {
            const amount = Math.floor(this.modalAvailable * 1000);

            if (amount === null || isNaN(amount) === true || amount < 0) {
                this.notificationShow({ type: 'error', message: 'Your entered available earnings amount is invalid.' });
                return;
            }

            const data = { userId: this.modalsData.affiliate._id, amount: amount };
            this.adminSendAffiliateAvailableSocket(data);
        },
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'modalsData',
            'adminAffiliateItem',
            'authUser'
        ]),
        adminGetLevel() {
            let level = Math.floor(Math.pow(this.modalsData.affiliate.xp / 1000 / 100, 1 / 3));
            return level >= 100 ? 100 : level;
        },
        adminGetLevelColor() {
            let color = '';
            if (this.adminGetLevel >= 10 && this.adminGetLevel < 26) color = 'blue';
            else if (this.adminGetLevel >= 26 && this.adminGetLevel < 51) color = 'green';
            else if (this.adminGetLevel >= 51 && this.adminGetLevel < 76) color = 'orange';
            else if (this.adminGetLevel >= 76 && this.adminGetLevel < 100) color = 'red';
            else if (this.adminGetLevel >= 100) color = 'purple';
            return color;
        },
        adminGetRakebackName() {
            const betAmount = this.modalsData.affiliate.stats.bet / 1000;
            let rakeback = null;
            if (betAmount >= 100000 && betAmount < 250000) rakeback = 'bronze';
            else if (betAmount >= 250000 && betAmount < 500000) rakeback = 'silver';
            else if (betAmount >= 500000 && betAmount < 1000000) rakeback = 'gold';
            else if (betAmount >= 1000000 && betAmount < 2000000) rakeback = 'platinum';
            else if (betAmount >= 2000000) rakeback = 'titanium';
            return rakeback;
        },
        adminGetRank() {
            let rank = this.adminGetRakebackName;
            if (this.modalsData.affiliate.rank !== 'user') rank = this.modalsData.affiliate.rank;
            return rank;
        },
        modalGetDate() {
            const date = new Date(this.modalsData.affiliate.createdAt);
            return (date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear();
        }
    },
    watch: {
        'modalsData': {
            handler() {
                this.modalCode = this.modalsData.affiliate.affiliates.code;
                this.modalAvailable = parseFloat(Math.floor(this.modalsData.affiliate.affiliates.available / 10) / 100).toFixed(2);
                this.cashAvailable = parseFloat(Math.floor(this.modalsData.affiliate.affiliates.cashOut / 10) / 100).toFixed(2);
            },
            deep: true
        }
    },
    created() {
        this.modalCode = this.modalsData.affiliate.affiliates.code;
        this.modalAvailable = parseFloat(Math.floor(this.modalsData.affiliate.affiliates.available / 10) / 100).toFixed(2);
        this.cashAvailable = parseFloat(Math.floor(this.modalsData.affiliate.affiliates.cashOut / 10) / 100).toFixed(2);
        if (this.adminAffiliateItem.loading === false) {
            const data = { referrer_id: this.modalsData.affiliate._id };
            this.adminGetAffiliateItemSocket(data);
        }
    }
}
</script>

<style scoped>
.modal-admin-affiliate {
    width: 620px;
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
    z-index: 2;
}

.modal-close:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.10);
}

.affiliate-head {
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

.affiliate-identity {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
}

.identity-avatar {
    width: 64px;
    height: 64px;
    flex-shrink: 0;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid var(--hairline-strong);
}

.identity-avatar.avatar-blue { border-color: #559ee4; }
.identity-avatar.avatar-green { border-color: #b8e92d; }
.identity-avatar.avatar-orange { border-color: #fca311; }
.identity-avatar.avatar-red { border-color: #ff4e4e; }
.identity-avatar.avatar-purple { border-color: #6953f1; }
.identity-avatar.avatar-mod { border-color: #ffb703; }
.identity-avatar.avatar-admin { border-color: var(--primary); }

.identity-avatar :deep(.avatar-image) {
    width: 100% !important;
    height: 100% !important;
}

.identity-info {
    flex: 1;
    min-width: 0;
}

.identity-username {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 16px;
    font-weight: 700;
    color: var(--text-main);
}

.identity-meta {
    margin-top: 4px;
    font-size: 12px;
    color: var(--text-dim);
}

.identity-id {
    margin-top: 2px;
    font-size: 11px;
    color: var(--text-faint);
    font-family: monospace;
    word-break: break-all;
}

.affiliate-settings {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.setting-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 14px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
}

.setting-row-stack {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
}

.setting-label {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.toggle {
    width: 44px;
    height: 24px;
    position: relative;
    border-radius: var(--radius-pill);
    background: var(--danger-wash-strong);
    border: 1px solid var(--danger-edge);
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.toggle::after {
    content: "";
    width: 18px;
    height: 18px;
    position: absolute;
    top: 2px;
    left: 2px;
    border-radius: 50%;
    background: var(--danger);
    transition: transform var(--dur-fast) var(--ease-out);
}

.toggle.is-on {
    background: var(--primary-wash);
    border-color: var(--primary-edge);
}

.toggle.is-on::after {
    transform: translateX(20px);
    background: var(--primary);
}

.setting-btn {
    height: 32px;
    padding: 0 14px;
    border-radius: var(--radius-xs);
    font-size: 12px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.setting-btn-danger {
    background: var(--danger-wash-strong);
    border: 1px solid var(--danger-edge-strong);
    color: var(--danger);
}

.setting-btn-danger:hover {
    background: rgba(253, 59, 49, 0.30);
}

.setting-input {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 4px 4px 4px 12px;
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-xs);
}

.setting-input-coin img {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
}

.setting-input input {
    flex: 1;
    min-width: 0;
    height: 32px;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-main);
    font-size: 13px;
    font-weight: 500;
}

.setting-input button {
    height: 28px;
    padding: 0 12px;
    border-radius: var(--radius-xs);
    background: var(--grad-primary);
    color: var(--primary-on);
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.4px;
    cursor: pointer;
    transition: filter var(--dur-fast) var(--ease-out);
}

.setting-input button:hover {
    filter: brightness(1.08);
}

.affiliate-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
}

.stat {
    padding: 12px 14px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
}

.stat-highlight {
    grid-column: span 2;
    background: var(--primary-wash);
    border-color: var(--primary-edge);
}

.stat-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.stat-highlight .stat-label {
    color: var(--primary);
}

.stat-value {
    margin-top: 6px;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    font-weight: 700;
    color: var(--text-main);
}

.stat-highlight .stat-value {
    color: var(--primary);
}

.stat-value img {
    width: 16px;
    height: 16px;
}

.stat-value span {
    font-size: 16px;
    font-weight: 800;
}

@media only screen and (max-width: 500px) {
    .modal-admin-affiliate {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }

    .affiliate-stats {
        grid-template-columns: 1fr;
    }

    .stat-highlight {
        grid-column: span 1;
    }
}
</style>
