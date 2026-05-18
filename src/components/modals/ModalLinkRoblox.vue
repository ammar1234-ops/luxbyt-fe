<template>
    <div class="modal-link-roblox">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="roblox-head">
            <div class="head-eyebrow">Account</div>
            <div class="head-title">Link Roblox</div>
        </div>

        <div v-if="authStep === 'captcha'" class="roblox-captcha">
            <iframe v-bind:src="modalsData.captchaUrl" width="320" height="320" />
        </div>
        <div v-else-if="authStep === 'twostep'" class="roblox-section">
            <label class="field">
                <span class="field-label">2FA code</span>
                <input v-model="modalTwoStepCode" type="text" placeholder="Enter 2FA code" />
            </label>
        </div>
        <div v-else-if="modalTab === 'credentials'" class="roblox-section">
            <label class="field">
                <span class="field-label">Username</span>
                <input v-model="modalUsername" type="text" placeholder="Enter username" />
            </label>
            <label class="field">
                <span class="field-label">Password</span>
                <input v-model="modalPassword" type="password" placeholder="Enter password" />
            </label>
        </div>
        <div v-else class="roblox-section">
            <label class="field">
                <span class="field-label">.ROBLOSECURITY cookie</span>
                <input v-model="modalCookie" type="text" placeholder="Paste cookie" />
            </label>
        </div>

        <div class="roblox-buttons">
            <button v-on:click="modalSetTab(modalTab === 'credentials' ? 'cookie' : 'credentials')"
                class="button-toggle" v-bind:class="{ 'button-active': modalTab === 'cookie' }"
                v-bind:disabled="authSendLoginLoading === true || authStep !== 'login'">
                .ROBLOSECURITY
            </button>
            <button v-on:click="modalActionButton()" class="button-action"
                v-bind:disabled="authSendLoginLoading === true || authStep === 'captcha'">
                <transition name="fade" mode="out-in">
                    <ButtonLoading v-if="authSendLoginLoading === true" />
                    <span v-else>Link Roblox</span>
                </transition>
            </button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ButtonLoading from '@/components/ButtonLoading';

export default {
    name: 'ModalLinkRoblox',
    components: {
        ButtonLoading
    },
    data() {
        return {
            modalTab: 'credentials',
            modalUsername: null,
            modalPassword: null,
            modalTwoStepCode: null,
            modalCookie: null
        }
    },
    methods: {
        ...mapActions([
            'modalsSetShow',
            'authSendRoblox',
            'authSendRobloxTwoStep',
            'authSendRobloxCookie'
        ]),
        modalSetTab(tab) {
            this.modalTab = tab;
        },
        modalActionButton() {
            if (this.modalTab === 'cookie') {
                if (this.modalCookie === null || this.modalCookie.trim() === '') {
                    return;
                }

                const data = { cookie: this.modalCookie.trim() };
                this.authSendRobloxCookie(data);
            } else if (this.authStep === 'login') {
                if (this.modalUsername === null || this.modalUsername.trim() === '') {
                    return;
                }

                if (this.modalPassword === null || this.modalPassword.trim() === '') {
                    return;
                }

                const data = { step: 'login', username: this.modalUsername, password: this.modalPassword };
                this.authSendRoblox(data);
            } else if (this.authStep === 'twostep') {
                if (this.modalTwoStepCode === null || this.modalTwoStepCode.trim() === '') {
                    return;
                }

                const data = { ...this.modalsData, code: this.modalTwoStepCode.trim() };
                this.authSendRobloxTwoStep(data);
            }
        }
    },
    computed: {
        ...mapGetters([
            'modalsShow',
            'modalsData',
            'authSendLoginLoading',
            'authStep'
        ])
    },
    mounted() {
        window.addEventListener('message', (event) => {
            event = typeof (event.data) === 'object' ? event.data : JSON.parse(event.data);

            if (event.eventId === 'challenge-completed') {
                const data = { step: 'captcha', username: this.loginUsername, password: this.loginPassword, challengeId: this.modalsData.challengeId, captchaId: this.modalsData.captchaId, captchaToken: event.payload.sessionToken, secureAuthenticationIntent: this.modalsData.secureAuthenticationIntent };
                this.authSendRoblox(data);
            }
        });
    }
}
</script>

<style scoped>
.modal-link-roblox {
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
}

.modal-close:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.10);
}

.roblox-head {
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

.roblox-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.roblox-captcha {
    display: flex;
    justify-content: center;
}

.roblox-captcha iframe {
    border: 0;
    border-radius: var(--radius-md);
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

.field input {
    width: 100%;
    height: 44px;
    padding: 0 14px;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    color: var(--text-main);
    font-size: 14px;
    font-weight: 500;
    transition: border-color var(--dur-fast) var(--ease-out);
}

.field input::placeholder {
    color: var(--text-faint);
}

.field input:focus {
    border-color: var(--primary-edge-strong);
}

.roblox-buttons {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}

.button-toggle {
    height: 46px;
    border-radius: var(--radius-sm);
    background: var(--bg-elevated);
    border: 1px solid var(--hairline);
    color: var(--text-dim);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.4px;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.button-toggle:hover:not(:disabled) {
    background: var(--bg-elevated-hover);
    color: var(--text-main);
}

.button-toggle.button-active {
    background: var(--primary-wash);
    border-color: var(--primary-edge);
    color: var(--primary);
}

.button-toggle:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

.button-action {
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

.button-action:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-action:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-link-roblox {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }

    .roblox-buttons {
        grid-template-columns: 1fr;
    }
}
</style>
