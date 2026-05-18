<template>
    <div class="modal-fair-seed">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="seed-head">
            <div class="head-icon">
                <img src="@/assets/img/fair.png" alt="fair" />
            </div>
            <div class="head-text">
                <div class="head-eyebrow">Trust</div>
                <div class="head-title">Provably Fair Seeds</div>
            </div>
        </div>

        <div class="seed-element">
            <div class="element-label">Active Client Seed</div>
            <div class="element-content">
                <span v-if="userSeedData.data !== null">{{ userSeedData.data.seed.seedClient }}</span>
                <button v-on:click="modalCopyButton(userSeedData.data.seed.seedClient)" class="button-copy" aria-label="Copy">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="seed-element">
            <div class="element-label">Active Server Seed (hashed)</div>
            <div class="element-content">
                <span v-if="userSeedData.data !== null">{{ userSeedData.data.seed.hash }}</span>
                <button v-on:click="modalCopyButton(userSeedData.data.seed.hash)" class="button-copy" aria-label="Copy">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                </button>
            </div>
        </div>

        <div class="seed-element">
            <div class="element-label">Next Client Seed</div>
            <div class="element-content element-input">
                <input v-model="modalClientSeed" type="text" />
                <button v-on:click="modalCycleButton()" class="button-cycle"
                    v-bind:disabled="socketSendLoading !== null">
                    Cycle
                </button>
            </div>
        </div>

        <div class="seed-element">
            <div class="element-label">Next Server Seed (hashed)</div>
            <div class="element-content">
                <span v-if="userSeedData.data !== null">{{ userSeedData.data.seedNext.hash }}</span>
                <button v-on:click="modalCopyButton(userSeedData.data.seedNext.hash)" class="button-copy" aria-label="Copy">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'ModalFairSeed',
    data() {
        return {
            modalClientSeed: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'userGetSeedSocket',
            'userSendSeedSocket'
        ]),
        modalCopyButton(value) {
            const el = document.createElement('textarea');
            el.value = value;
            el.setAttribute('readonly', '');
            el.style.position = 'absolute';
            el.style.left = '-9999px';
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);

            this.notificationShow({ type: 'success', message: 'Copied to your clipboard.' });
        },
        modalCycleButton() {
            const data = { seedClient: this.modalClientSeed.trim() };
            this.userSendSeedSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'userSeedData'
        ])
    },
    watch: {
        'userSeedData': {
            deep: true,
            handler() {
                if (this.userSeedData.loading === false && this.userSeedData.data !== null) {
                    this.modalClientSeed = this.userSeedData.data.seedNext.seedClient;
                }
            }
        }
    },
    created() {
        if (this.userSeedData.loading === false) {
            if (this.userSeedData.data === null) {
                const data = {};
                this.userGetSeedSocket(data);
            } else { this.modalClientSeed = this.userSeedData.data.seedNext.seedClient; }
        }
    }
}
</script>

<style scoped>
.modal-fair-seed {
    width: 560px;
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

.seed-head {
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

.head-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--text-main);
    line-height: 1.1;
    margin-top: 2px;
}

.seed-element {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.element-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.element-content {
    display: flex;
    align-items: center;
    min-height: 46px;
    padding: 0 8px 0 14px;
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
    gap: 8px;
}

.element-content span {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    color: var(--text-mid);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    font-family: monospace;
}

.element-content input {
    flex: 1;
    min-width: 0;
    height: 38px;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-main);
    font-size: 13px;
    font-family: monospace;
}

.button-copy {
    width: 32px;
    height: 32px;
    flex-shrink: 0;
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

.button-copy:hover {
    color: var(--primary);
    background: var(--primary-wash);
}

.button-cycle {
    height: 32px;
    padding: 0 14px;
    flex-shrink: 0;
    border-radius: var(--radius-xs);
    background: var(--grad-primary);
    color: var(--primary-on);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.button-cycle:hover:not(:disabled) {
    filter: brightness(1.08);
}

.button-cycle:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-fair-seed {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
