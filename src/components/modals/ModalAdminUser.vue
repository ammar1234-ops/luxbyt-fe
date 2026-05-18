<template>
    <div class="modal-admin-user">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="user-head">
            <div class="head-eyebrow">Admin</div>
            <div class="head-title">User</div>
        </div>

        <div class="user-tabs">
            <button v-for="tab in tabs" v-bind:key="tab" v-on:click="modalSetTab(tab)"
                v-bind:class="{ 'is-active': modalTab === tab }">
                {{ tab }}
            </button>
        </div>

        <div class="user-content">
            <component v-bind:is="'AdminUser' + modalTab" />
        </div>
    </div>
</template>

<script>
import AdminUserProfile from "@/components/admin/user/AdminUserProfile";
import AdminUserTransactions from "@/components/admin/user/AdminUserTransactions";
import AdminUserGames from "@/components/admin/user/AdminUserGames";
import AdminUserAddresses from "@/components/admin/user/AdminUserAddresses";
import AdminUserSettings from "@/components/admin/user/AdminUserSettings";
import { mapActions } from "vuex";

export default {
    name: "ModalAdminUser",
    components: {
        AdminUserProfile,
        AdminUserTransactions,
        AdminUserGames,
        AdminUserAddresses,
        AdminUserSettings,
    },
    data() {
        return {
            modalTab: "Profile",
            tabs: ["Profile", "Transactions", "Games", "Addresses", "Settings"],
        };
    },
    methods: {
        ...mapActions(["modalsSetShow"]),
        modalSetTab(tab) {
            this.modalTab = tab;
        },
    },
};
</script>

<style scoped>
.modal-admin-user {
    width: 770px;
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

.user-head {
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

.user-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 6px;
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
}

.user-tabs button {
    flex: 1;
    min-width: 80px;
    height: 36px;
    padding: 0 12px;
    border-radius: var(--radius-xs);
    background: transparent;
    color: var(--text-dim);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.user-tabs button:hover {
    color: var(--text-main);
}

.user-tabs button.is-active {
    background: var(--primary-wash);
    color: var(--primary);
}

.user-content {
    width: 100%;
}

@media only screen and (max-width: 500px) {
    .modal-admin-user {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
