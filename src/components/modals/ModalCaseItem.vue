<template>
    <div class="modal-case-item">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="case-head">
            <div class="head-eyebrow">Admin</div>
            <div class="head-title">Case Item</div>
        </div>

        <div class="case-content">
            <AdminItemSettings />
        </div>
    </div>
</template>

<script>
import AdminItemSettings from "@/components/admin/AdminItemSettings";
import { mapActions } from "vuex";

export default {
    name: "ModalCaseItem",
    components: {
        AdminItemSettings,
    },
    methods: {
        ...mapActions(["modalsSetShow"]),
    },
};
</script>

<style scoped>
.modal-case-item {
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

.case-head {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-right: 36px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--hairline);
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

.case-content {
    width: 100%;
}

@media only screen and (max-width: 500px) {
    .modal-case-item {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
