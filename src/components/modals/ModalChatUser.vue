<template>
    <div class="modal-chat-user">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="user-identity">
            <div class="identity-avatar">
                <AvatarImage v-bind:image="generalUserInfo.data.avatar" />
            </div>
            <div class="identity-info">
                <BoxLevel v-if="
          generalUserInfo.data !== null &&
          ['admin', 'mod', 'partner'].includes(generalUserInfo.data.rank) === false
        " v-bind:level="generalUserInfo.data.level" v-bind:color="userGetLevelColor" />
                <BoxRank v-else-if="generalUserInfo.data !== null && userGetRank !== null"
                    v-bind:rank="userGetRank" />
                <span v-html="generalUserInfo.data.username" class="identity-username"></span>
            </div>
        </div>

        <div class="user-actions">
            <a v-if="generalUserInfo.data.roblox !== undefined"
                v-bind:href="'https://www.roblox.com/users/' + generalUserInfo.data.roblox.id + '/profile'"
                target="_blank" class="action action-secondary">
                Roblox Profile
            </a>
            <button class="action action-primary" v-on:click="modalTipButton">
                Send Tip
            </button>
        </div>

        <div class="user-stats">
            <div class="stat">
                <div class="stat-label">Total Wagered</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="coins-image" />
                    <div v-if="generalUserInfo.data.stats !== null" class="value-amount">
                        <span>{{ modalFormatValue(generalUserInfo.data.stats.bet).split(".")[0] }}</span>.{{ modalFormatValue(generalUserInfo.data.stats.bet).split(".")[1] }}
                    </div>
                    <div v-else class="amount-hidden">Hidden</div>
                </div>
            </div>
            <div class="stat">
                <div class="stat-label">Total Deposited</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="coins-image" />
                    <div v-if="generalUserInfo.data.stats !== null" class="value-amount">
                        <span>{{ modalFormatValue(generalUserInfo.data.stats.deposit).split(".")[0] }}</span>.{{ modalFormatValue(generalUserInfo.data.stats.deposit).split(".")[1] }}
                    </div>
                    <div v-else class="amount-hidden">Hidden</div>
                </div>
            </div>
            <div class="stat">
                <div class="stat-label">Total Withdrawn</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="coins-image" />
                    <div v-if="generalUserInfo.data.stats !== null" class="value-amount">
                        <span>{{ modalFormatValue(generalUserInfo.data.stats.withdraw).split(".")[0] }}</span>.{{ modalFormatValue(generalUserInfo.data.stats.withdraw).split(".")[1] }}
                    </div>
                    <div v-else class="amount-hidden">Hidden</div>
                </div>
            </div>
            <div class="stat stat-profit" v-bind:class="{
        'is-negative':
          generalUserInfo.data.stats === null ||
          modalFormatValue(generalUserInfo.data.stats.withdraw - generalUserInfo.data.stats.deposit).split('.')[0] <= 0,
      }">
                <div class="stat-label">Total Profit</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="coins-image" />
                    <div v-if="generalUserInfo.data.stats !== null" class="value-amount">
                        <span>{{ modalFormatValue(generalUserInfo.data.stats.withdraw - generalUserInfo.data.stats.deposit).split(".")[0] }}</span>.{{ modalFormatValue(generalUserInfo.data.stats.withdraw - generalUserInfo.data.stats.deposit).split(".")[1] }}
                    </div>
                    <div v-else class="amount-hidden">Hidden</div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import BoxLevel from "@/components/BoxLevel";
import BoxRank from "@/components/BoxRank";

export default {
    name: "ModalChatUser",
    components: {
        AvatarImage,
        BoxLevel,
        BoxRank,
    },
    methods: {
        ...mapActions(["modalsSetShow", "modalsSetData"]),
        modalFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100)
                .toFixed(2)
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },
        modalTipButton() {
            this.modalsSetShow(null);

            setTimeout(() => {
                this.modalsSetShow("Tip");
            }, 300);
        },
    },
    computed: {
        ...mapGetters(["generalUserInfo"]),
        userGetLevelColor() {
            let color = "";

            if (this.generalUserInfo.data === null) return "";

            if (this.generalUserInfo.data.level >= 10 && this.generalUserInfo.data.level < 26) {
                color = "blue";
            } else if (this.generalUserInfo.data.level >= 26 && this.generalUserInfo.data.level < 51) {
                color = "green";
            } else if (this.generalUserInfo.data.level >= 51 && this.generalUserInfo.data.level < 76) {
                color = "orange";
            } else if (this.generalUserInfo.data.level >= 76 && this.getUserInfo.data.level < 100) {
                color = "red";
            } else if (this.generalUserInfo.data.level >= 100) {
                color = "purple";
            }

            return color;
        },
        userGetRank() {
            if (this.generalUserInfo.data === null) return null;
            let rank = this.generalUserInfo.data.rakeback;
            if (this.generalUserInfo.data.rank !== "user") {
                rank = this.generalUserInfo.data.rank;
            }
            return rank;
        },
        modalGetDate() {
            const date = new Date(this.generalUserInfo.data.createdAt);
            return (
                date.getMonth() + 1 + "/" + date.getDate() + "/" + date.getFullYear()
            );
        },
    },
};
</script>

<style scoped>
.modal-chat-user {
    width: 520px;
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
    gap: 20px;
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

.user-identity {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-right: 36px;
}

.identity-avatar {
    width: 64px;
    height: 64px;
    flex-shrink: 0;
    border-radius: 50%;
    overflow: hidden;
    background: var(--bg-card);
    border: 2px solid var(--primary-edge);
}

.identity-avatar :deep(.avatar-image) {
    width: 100% !important;
    height: 100% !important;
    border-radius: 50% !important;
}

.identity-info {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
}

.identity-username {
    font-size: 16px;
    font-weight: 700;
    color: var(--text-main);
    word-break: break-word;
}

.user-actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}

.action {
    height: 42px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-sm);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
    text-decoration: none;
}

.action-secondary {
    background: var(--bg-elevated);
    color: var(--text-mid);
    border: 1px solid var(--hairline);
}

.action-secondary:hover {
    background: var(--bg-elevated-hover);
    color: var(--text-main);
}

.action-primary {
    background: var(--grad-primary);
    color: var(--primary-on);
    box-shadow: var(--shadow-primary-sm);
}

.action-primary:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.user-stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}

.stat {
    padding: 14px 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
}

.stat-profit {
    grid-column: span 2;
    background: var(--primary-wash);
    border-color: var(--primary-edge);
}

.stat-profit.is-negative {
    background: var(--danger-wash);
    border-color: var(--danger-edge);
}

.stat-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.stat-profit .stat-label {
    color: var(--primary);
}

.stat-profit.is-negative .stat-label {
    color: var(--danger);
}

.stat-value {
    margin-top: 6px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 16px;
    font-weight: 700;
    color: var(--text-main);
}

.stat-profit .stat-value {
    color: var(--primary);
}

.stat-profit.is-negative .stat-value {
    color: var(--danger);
}

.stat-value img {
    width: 18px;
    height: 18px;
}

.value-amount {
    font-size: 13px;
    color: var(--text-mid);
}

.stat-profit .value-amount {
    color: var(--primary-soft);
}

.stat-profit.is-negative .value-amount {
    color: var(--danger);
}

.value-amount span {
    font-size: 16px;
    color: var(--text-main);
}

.stat-profit .value-amount span {
    color: var(--primary);
}

.stat-profit.is-negative .value-amount span {
    color: var(--danger);
}

.amount-hidden {
    font-size: 13px;
    font-style: italic;
    color: var(--text-faint);
}

@media only screen and (max-width: 500px) {
    .modal-chat-user {
        padding: 22px 18px 20px 18px;
    }

    .user-stats {
        grid-template-columns: 1fr;
    }

    .stat-profit {
        grid-column: span 1;
    }
}
</style>
