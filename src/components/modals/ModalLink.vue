<template>
    <div class="modal-link">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="link-head">
            <div class="head-eyebrow">Account</div>
            <div class="head-title">Link Email</div>
            <p class="head-blurb">Attach an email and password so you can log in across devices.</p>
        </div>

        <div class="link-fields">
            <label class="field">
                <span class="field-label">Email</span>
                <input v-model="modalEmail" type="text" placeholder="you@example.com" />
            </label>
            <label class="field">
                <span class="field-label">Password</span>
                <input v-model="modalPassword" type="password" placeholder="Enter password" />
            </label>
            <label class="field">
                <span class="field-label">Repeat password</span>
                <input v-model="modalPasswordConfirm" type="password" placeholder="Repeat password" />
            </label>
        </div>

        <button v-on:click="modalLinkButton()" class="button-link" v-bind:disabled="authSendLoginLoading">
            Link Email
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'ModalLink',
    data() {
        return {
            modalEmail: null,
            modalPassword: null,
            modalPasswordConfirm: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'modalsSetData',
            'authSendCredentialsLink'
        ]),
        modalLinkButton() {
            if (this.modalEmail === null || this.modalEmail.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered email is invalid.' });
                return;
            }

            if (this.modalPassword === null || this.modalPassword.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered password is invalid.' });
                return;
            }

            if (this.modalPassword !== this.modalPasswordConfirm) {
                this.notificationShow({ type: 'error', message: 'Your entered passwords does not match.' });
                return;
            }

            const data = { email: this.modalEmail, password: this.modalPassword };
            this.authSendCredentialsLink(data);
        }
    },
    computed: {
        ...mapGetters([
            'authSendLoginLoading',
            'modalsData'
        ])
    }
}
</script>

<style scoped>
.modal-link {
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

.link-head {
    display: flex;
    flex-direction: column;
    gap: 6px;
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

.head-blurb {
    margin: 4px 0 0 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.5;
}

.link-fields {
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

.button-link {
    height: 46px;
    margin-top: 4px;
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

.button-link:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-link:disabled {
    opacity: 0.45;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-link {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
