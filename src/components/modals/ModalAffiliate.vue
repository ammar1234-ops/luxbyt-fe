<template>
    <div class="modal-affiliate">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="affiliate-head">
            <div class="head-eyebrow">Referrals</div>
            <div class="head-title">Affiliate Stats</div>
            <p class="head-blurb">Earn coins when your referrals wager. Share your link below.</p>
        </div>

        <div class="affiliate-code">
            <input v-model="affiliatesCode" type="text" placeholder="Set affiliate code..." />
            <button v-on:click="affiliatesCodeButton" v-bind:disabled="socketSendLoading !== null" class="button-save">
                <transition name="fade" mode="out-in">
                    <ButtonLoading v-if="socketSendLoading === 'AffiliatesCode'" key="loading" />
                    <span v-else key="content">Save</span>
                </transition>
            </button>
        </div>

        <div class="affiliate-link">
            <span class="link-value">{{ host_url }}/?ref={{ affiliatesData.data !== null && affiliatesData.data.code !== undefined ? affiliatesData.data.code : "" }}</span>
            <button v-on:click="affiliatesCopyButton" class="button-copy" aria-label="Copy">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
            </button>
        </div>

        <div class="affiliate-stats">
            <div class="stat">
                <div class="stat-label">Affiliates</div>
                <div class="stat-value">
                    <span>{{ affiliatesData.data !== null && affiliatesData.loading === false ? affiliatesData.data.referred : 0 }}</span>
                </div>
            </div>
            <div class="stat">
                <div class="stat-label">Wagered</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="coins" />
                    <div v-if="affiliatesData.data !== null && affiliatesData.loading === false">
                        <span>{{ affiliatesFormatValue(affiliatesData.data.earned / 0.005).split(".")[0] }}</span>.{{ affiliatesFormatValue(affiliatesData.data.earned / 0.005).split(".")[1] }}
                    </div>
                    <span v-else>0</span>
                </div>
            </div>
            <div class="stat">
                <div class="stat-label">Earnings</div>
                <div class="stat-value">
                    <img src="@/assets/img/coins.webp" alt="coins" />
                    <div v-if="affiliatesData.data !== null && affiliatesData.loading === false">
                        <span>{{ affiliatesFormatValue(affiliatesData.data.earned).split(".")[0] }}</span>.{{ affiliatesFormatValue(affiliatesData.data.earned).split(".")[1] }}
                    </div>
                    <span v-else>0</span>
                </div>
            </div>
        </div>

        <div class="affiliate-claim">
            <div class="claim-text">
                Affiliate earnings are generated from the amount wagered by your referred users.
            </div>
            <div class="claim-row">
                <div class="claim-amount">
                    <img src="@/assets/img/coins.webp" alt="coins" />
                    <div v-if="affiliatesData.data !== null && affiliatesData.loading === false">
                        <span>{{ affiliatesFormatValue(affiliatesData.data.available).split(".")[0] }}</span>.{{ affiliatesFormatValue(affiliatesData.data.available).split(".")[1] }}
                    </div>
                    <div v-else><span>0</span>.00</div>
                </div>
                <button v-on:click="affiliatesClaimButton" v-bind:disabled="socketSendLoading === 'AffiliatesClaimEarnings'" class="button-claim">
                    Claim
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ButtonLoading from "@/components/ButtonLoading";

export default {
    name: "ModalAffiliate",
    components: {
        ButtonLoading,
    },
    data() {
        return {
            affiliatesCode: "",
            host_url: process.env.VUE_APP_HOST_URL,
        };
    },
    methods: {
        ...mapActions([
            "modalsSetShow",
            "notificationShow",
            "affiliatesSendCodeSocket",
            "affiliatesSendClaimEarningsSocket",
            "affiliatesGetDataSocket",
        ]),
        affiliatesCopyButton() {
            const el = document.createElement("textarea");
            el.value = this.host_url + "/?ref=" + (this.affiliatesData.data !== null && this.affiliatesData.data.code !== undefined ? this.affiliatesData.data.code : "");
            el.setAttribute("readonly", "");
            el.style.position = "absolute";
            el.style.left = "-9999px";
            document.body.appendChild(el);
            el.select();
            document.execCommand("copy");
            document.body.removeChild(el);

            this.notificationShow({ type: "success", message: "Copied to your clipboard." });
        },
        affiliatesCodeButton() {
            if (this.affiliatesCode === null || this.affiliatesCode.trim() === "" || this.affiliatesCode.trim().length < 2) {
                this.notificationShow({ type: "error", message: "Your entered affiliate code is invalid." });
                return;
            }

            const data = { code: this.affiliatesCode };
            this.affiliatesSendCodeSocket(data);
        },
        affiliatesFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },
        affiliatesClaimButton() {
            if (this.socketSendLoading !== null) return;

            if (this.affiliatesData.data === null || this.affiliatesData.data.available < 100) {
                this.notificationShow({ type: "error", message: "You'll need a minimum of 0.1 coins in earnings to claim." });
                return;
            }

            const data = {};
            this.affiliatesSendClaimEarningsSocket(data);
        },
    },
    computed: {
        ...mapGetters(["socketSendLoading", "affiliatesData"]),
    },
    watch: {
        "affiliatesData.data": {
            handler() {
                if (this.affiliatesData.data !== null) {
                    this.affiliatesCode = this.affiliatesData.data.code !== undefined ? this.affiliatesData.data.code : "";
                }
            },
            deep: true,
        },
    },
    created() {
        if (this.affiliatesData.loading === false) {
            const data = {};
            this.affiliatesGetDataSocket(data);
        }
    },
};
</script>

<style scoped>
.modal-affiliate {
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

.head-blurb {
    margin: 4px 0 0 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.5;
}

.affiliate-code {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 6px 6px 14px;
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
    transition: border-color var(--dur-fast) var(--ease-out);
}

.affiliate-code:focus-within {
    border-color: var(--primary-edge-strong);
}

.affiliate-code input {
    flex: 1;
    min-width: 0;
    height: 36px;
    background: transparent;
    border: none;
    outline: none;
    color: var(--text-main);
    font-size: 14px;
    font-weight: 600;
}

.affiliate-code input::placeholder {
    color: var(--text-faint);
    font-weight: 500;
}

.button-save {
    height: 36px;
    padding: 0 16px;
    border-radius: var(--radius-xs);
    background: var(--grad-primary);
    color: var(--primary-on);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: filter var(--dur-fast) var(--ease-out);
    display: flex;
    align-items: center;
    justify-content: center;
}

.button-save:hover:not(:disabled) {
    filter: brightness(1.08);
}

.button-save:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.affiliate-link {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
}

.link-value {
    flex: 1;
    min-width: 0;
    font-size: 13px;
    color: var(--text-mid);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.button-copy {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 32px;
    padding: 0 12px;
    border-radius: var(--radius-xs);
    background: var(--primary-wash);
    border: 1px solid var(--primary-edge);
    color: var(--primary);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.button-copy:hover {
    background: var(--bg-active-strong);
}

.affiliate-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
}

.stat {
    padding: 14px 16px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
}

.stat-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.stat-value {
    margin-top: 6px;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    font-weight: 700;
    color: var(--text-mid);
}

.stat-value img {
    width: 16px;
    height: 16px;
}

.stat-value span {
    font-size: 16px;
    font-weight: 800;
    color: var(--text-main);
}

.affiliate-claim {
    padding: 14px;
    border-radius: var(--radius-md);
    background: var(--primary-wash);
    border: 1px solid var(--primary-edge);
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.claim-text {
    font-size: 12px;
    color: var(--text-mid);
    line-height: 1.5;
}

.claim-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.claim-amount {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 600;
    color: var(--text-mid);
}

.claim-amount img {
    width: 20px;
    height: 20px;
}

.claim-amount span {
    font-size: 18px;
    font-weight: 800;
    color: var(--text-main);
}

.button-claim {
    height: 38px;
    padding: 0 22px;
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

.button-claim:hover:not(:disabled) {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

.button-claim:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

@media only screen and (max-width: 500px) {
    .modal-affiliate {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }

    .affiliate-stats {
        grid-template-columns: 1fr;
    }

    .claim-row {
        flex-direction: column;
        align-items: stretch;
    }

    .button-claim {
        width: 100%;
    }
}
</style>
