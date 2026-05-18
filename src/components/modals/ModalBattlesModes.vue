<template>
    <div class="modal-battles-modes" v-bind:class="['modes-' + modalsData.mode]">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="modes-head">
            <div class="head-icon">
                <img src="@/assets/img/info.png" alt="info" />
            </div>
            <div class="head-text">
                <div class="head-eyebrow">Battle Mode</div>
                <div class="head-title">{{ modalsData.mode === 'cursed' ? 'Cursed Mode' : 'Terminal Mode' }}</div>
            </div>
        </div>

        <p class="modes-info">
            {{
                modalsData.mode === 'cursed'
                    ? 'Cursed Mode flips Case Battles: the team or user who pulls the least is the one who wins the battle.'
                    : 'Terminal Mode changes Case Battles so that only the last case in the battle determines the outcome.'
            }}
        </p>

        <button v-on:click="modalsSetShow(null)" class="button-proceed">
            Proceed
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'ModalBattlesModes',
    methods: {
        ...mapActions(['modalsSetShow'])
    },
    computed: {
        ...mapGetters(['modalsData'])
    }
}
</script>

<style scoped>
.modal-battles-modes {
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
}

.modal-close:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.10);
}

.modes-head {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-right: 36px;
}

.head-icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-md);
    background: var(--grad-primary);
    box-shadow: var(--shadow-primary);
}

.modes-cursed .head-icon {
    background: var(--grad-danger);
    box-shadow: var(--shadow-danger);
}

.modes-terminal .head-icon {
    background: linear-gradient(135deg, #fc9a26, #d97a0a);
    box-shadow: 0 6px 16px rgba(252, 154, 38, 0.3);
}

.head-icon img {
    width: 26px;
    height: 26px;
}

.head-text {
    flex: 1;
}

.head-eyebrow {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: var(--primary);
}

.modes-cursed .head-eyebrow {
    color: var(--danger);
}

.modes-terminal .head-eyebrow {
    color: #fc9a26;
}

.head-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--text-main);
    line-height: 1.1;
    margin-top: 2px;
}

.modes-info {
    margin: 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.55;
}

.button-proceed {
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
}

.button-proceed:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

@media only screen and (max-width: 500px) {
    .modal-battles-modes {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
