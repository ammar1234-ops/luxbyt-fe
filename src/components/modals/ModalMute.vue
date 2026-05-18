<template>
    <div class="modal-mute">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="mute-head">
            <div class="head-eyebrow">Moderation</div>
            <div class="head-title">Mute User</div>
        </div>

        <div class="user-card">
            <transition name="fade" mode="out-in">
                <div v-if="generalUserInfo.data === null || generalUserInfo.loading === true" class="user-loading"></div>
                <div v-else class="user-row">
                    <div class="user-avatar" v-bind:class="['avatar-' + modalGetLevelColor, 'avatar-' + generalUserInfo.data.rank]">
                        <AvatarImage v-bind:image="generalUserInfo.data.avatar" />
                    </div>
                    <div class="user-info">
                        <div class="user-name">
                            <span v-html="generalUserInfo.data.username"></span>
                            <BoxLevel v-if="['admin', 'mod', 'partner'].includes(generalUserInfo.data.rank) === false"
                                v-bind:level="generalUserInfo.data.level" v-bind:color="modalGetLevelColor" />
                            <BoxRank v-if="modalGetRank !== null" v-bind:rank="modalGetRank" />
                        </div>
                        <div class="user-date">Member since {{ modalGetDate }}</div>
                    </div>
                </div>
            </transition>
        </div>

        <div class="mute-fields">
            <label class="field">
                <span class="field-label">Reason</span>
                <select v-model="modalReason">
                    <option value="insulting">Insulting</option>
                    <option value="racism">Racism</option>
                    <option value="begging">Begging</option>
                    <option value="self promotion">Self promotion</option>
                    <option value="other">Other</option>
                </select>
            </label>
            <label class="field">
                <span class="field-label">Duration</span>
                <select v-model="modalTime">
                    <option value="none">None</option>
                    <option value="15m">15 minutes</option>
                    <option value="30m">30 minutes</option>
                    <option value="1h">1 hour</option>
                    <option value="12h">12 hours</option>
                    <option value="24h">24 hours</option>
                    <option value="7d">7 days</option>
                </select>
            </label>
        </div>

        <button v-on:click="modalMuteButton()" class="button-mute"
            v-bind:disabled="socketSendLoading === 'AdminUserMute'">
            <transition name="fade" mode="out-in">
                <ButtonLoading v-if="socketSendLoading === 'AdminUserMute'" />
                <span v-else>Mute User</span>
            </transition>
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import BoxLevel from "@/components/BoxLevel";
import BoxRank from "@/components/BoxRank";
import ButtonLoading from "@/components/ButtonLoading";

export default {
    name: "ModalMute",
    components: {
        AvatarImage,
        BoxLevel,
        BoxRank,
        ButtonLoading,
    },
    data() {
        return {
            modalReason: "insulting",
            modalTime: "none",
        };
    },
    methods: {
        ...mapActions([
            "notificationShow",
            "adminSendUserMuteSocket",
            "modalsSetShow",
            "modalsSetData",
        ]),
        modalMuteButton() {
            let time = 0;
            if (this.modalTime === "15m") time = 60 * 15;
            else if (this.modalTime === "30m") time = 60 * 30;
            else if (this.modalTime === "1h") time = 60 * 60;
            else if (this.modalTime === "12h") time = 60 * 60 * 12;
            else if (this.modalTime === "24h") time = 60 * 60 * 24;
            else if (this.modalTime === "7d") time = 60 * 60 * 24 * 7;

            const data = {
                userId: this.generalUserInfo.data._id,
                time: time,
                reason: this.modalReason,
            };
            this.adminSendUserMuteSocket(data);
        },
    },
    computed: {
        ...mapGetters(["socketSendLoading", "modalsData", "generalUserInfo"]),
        modalGetLevelColor() {
            let color = "";
            if (this.generalUserInfo.data.level >= 10 && this.generalUserInfo.data.level < 26) color = "blue";
            else if (this.generalUserInfo.data.level >= 26 && this.generalUserInfo.data.level < 51) color = "green";
            else if (this.generalUserInfo.data.level >= 51 && this.generalUserInfo.data.level < 76) color = "orange";
            else if (this.generalUserInfo.data.level >= 76 && this.generalUserInfo.data.level < 100) color = "red";
            else if (this.generalUserInfo.data.level >= 100) color = "purple";
            return color;
        },
        modalGetRank() {
            let rank = null;
            if (this.generalUserInfo.data.rank !== "user") rank = this.generalUserInfo.data.rank;
            return rank;
        },
        modalGetDate() {
            const date = new Date(this.generalUserInfo.data.createdAt);
            return date.getMonth() + 1 + "/" + date.getDate() + "/" + date.getFullYear();
        },
    },
};
</script>

<style scoped>
.modal-mute {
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

.mute-head {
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

.user-card {
    padding: 14px 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    min-height: 80px;
    display: flex;
    align-items: center;
}

.user-loading {
    width: 100%;
    height: 48px;
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    position: relative;
    overflow: hidden;
}

.user-loading::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    animation: loading_animation 1s ease infinite;
    background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.06) 50%, transparent 100%);
}

.user-row {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
}

.user-avatar {
    width: 56px;
    height: 56px;
    flex-shrink: 0;
    border-radius: 50%;
    overflow: hidden;
    border: 2px solid var(--hairline-strong);
}

.user-avatar.avatar-blue { border-color: #559ee4; }
.user-avatar.avatar-green { border-color: #b8e92d; }
.user-avatar.avatar-orange { border-color: #fca311; }
.user-avatar.avatar-red { border-color: #ff4e4e; }
.user-avatar.avatar-purple { border-color: #6953f1; }
.user-avatar.avatar-partner { border-color: #eca822; }
.user-avatar.avatar-mod { border-color: #ffb703; }
.user-avatar.avatar-admin { border-color: var(--primary); }

.user-avatar :deep(.avatar-image) {
    width: 100% !important;
    height: 100% !important;
}

.user-info {
    flex: 1;
    min-width: 0;
}

.user-name {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
    font-size: 16px;
    font-weight: 700;
    color: var(--text-main);
}

.user-date {
    margin-top: 4px;
    font-size: 12px;
    color: var(--text-dim);
}

.mute-fields {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.field {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.field-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.field select {
    height: 44px;
    padding: 0 32px 0 14px;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    color: var(--text-main);
    font-size: 14px;
    font-weight: 500;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    cursor: pointer;
    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path d='M1 1l4 4 4-4' stroke='%23ffbc00' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>");
    background-repeat: no-repeat;
    background-position: right 12px center;
    transition: border-color var(--dur-fast) var(--ease-out);
}

.field select:focus {
    border-color: var(--primary-edge-strong);
}

.button-mute {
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

.button-mute:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-mute:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@keyframes loading_animation {
    0% { transform: translateX(-100%); }
    50%, 100% { transform: translateX(100%); }
}

@media only screen and (max-width: 500px) {
    .modal-mute {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
