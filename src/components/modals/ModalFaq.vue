<template>
    <div class="modal-faq">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="faq-head">
            <div class="head-eyebrow">Help</div>
            <div class="head-title">Questions & Answers</div>
            <p class="head-blurb">
                Common questions answered. New content is added regularly. You can also reach our support team or
                ask directly in our Discord.
            </p>
        </div>

        <div class="faq-list">
            <FaqElement title="What is Luxbyt?"
                text="Luxbyt is a skin marketplace and crypto gaming hub. Buy, sell, and trade CS2 skins, deposit and withdraw crypto, and play provably-fair games on the same balance — trade instantly, play on your terms, withdraw anytime." />
            <FaqElement title="Why do you need my email address?"
                text="Your email is how we secure and recover your Luxbyt account. It verifies your identity, lets you reset your password if you lose access, and is the channel we use for security alerts and withdrawal confirmations. It also helps us meet anti-fraud and AML obligations tied to crypto deposits and skin trading." />
            <FaqElement title="What are coins?"
                text="Coins are your spendable Luxbyt balance — used to buy CS2 skins on the marketplace, place wagers, and cash out via the crypto cashier. The cashier shows the exact crypto value of your coins at the moment you withdraw." />
            <FaqElement title="Can I transfer coins to another account?"
                text="Yes — open a user's profile and use the Tip User button to send coins. Tipping is one-way and final once confirmed." />
            <FaqElement title="I am missing coins, what now?"
                text="First, make sure no one else has access to your Luxbyt account or the email tied to it. If your account has been compromised, contact support and we'll help you regain access. We do not issue balance adjustments to cover losses caused by sharing credentials. If the issue is gameplay-related, open a ticket on our Discord with the round or transaction ID." />
            <FaqElement title="I deposited crypto and have not received my balance."
                text="If your deposit hasn't credited after 6 on-chain confirmations, open a support ticket on our Discord with the transaction hash, the asset and network you sent on, and the wallet address you sent from. We'll trace it on-chain and credit you once verified." />
            <FaqElement title="I have discovered a vulnerability or an exploit, what now?"
                text="Join our Discord and open a ticket. Verified vulnerability reports are eligible for a reward — please do not disclose the issue publicly before we've patched it." />
            <FaqElement title="What counts as Rain abuse?"
                text="Rain coins distributed during the rain feature are intended to be played with on the games provided on the site. Saving free rain coins over an extended period without genuinely participating in gameplay, multi-accounting to claim multiple rains, or tipping claimed funds out without using them is considered rain abuse and will result in a permanent ban that will not be lifted." />
            <FaqElement title="How much commission do I earn from referrals?"
                text="Every time someone you've referred places a wager, you receive 1% of that wager. If a referral wagers 1,000,000 coins, you earn 10,000." />
            <FaqElement title="How does the crypto deposit and withdrawal system work?"
                text="We use a third-party crypto payment provider. Deposits: the cashier generates a unique wallet address for your chosen asset; once the transaction is confirmed on-chain, the equivalent value is credited to your Luxbyt balance. Withdrawals: request a payout in the cashier and the provider sends the requested amount to your wallet. Network fees apply and confirmation times depend on the chain." />
            <FaqElement title="Is there a maximum bet or profit?"
                text="Yes — each game has documented maximum bet and maximum profit limits, visible inside the game itself." />
            <FaqElement title="What happens if my internet disconnects during a Crash round?"
                text="Whether your client is connected or disconnected, the auto-cashout feature continues to fire as intended. We strongly recommend setting an auto-cashout if your connection is unreliable." />
            <FaqElement title="Does the Crash game have a maximum multiplier?"
                text="Crash has no fixed multiplier ceiling. You will be automatically cashed out if your potential payout would hit our maximum profit per round." />
            <FaqElement title="How do I know Luxbyt is fair and doesn't rig results?"
                text="Luxbyt is provably fair. Every game result is generated from a server seed, your client seed, and a public nonce — all verifiable from the Provably Fair page linked at the bottom of the site." />
            <FaqElement title="Can I make money by promoting Luxbyt?"
                text="If you're a creator interested in sponsorship, join our Discord and open a ticket. You can link your Discord account from the Settings page in your profile." />
        </div>
    </div>
</template>

<script>
import { mapActions } from 'vuex';
import FaqElement from '@/components/faq/FaqElement';

export default {
    name: 'ModalFaq',
    components: {
        FaqElement
    },
    methods: {
        ...mapActions(['modalsSetShow']),
    },
}
</script>

<style scoped>
.modal-faq {
    width: 760px;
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

.faq-head {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-right: 36px;
    padding-bottom: 18px;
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

.head-blurb {
    margin: 6px 0 0 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.55;
}

.faq-list {
    width: 100%;
    max-height: 560px;
    padding-right: 6px;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--primary-edge) transparent;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.faq-list::-webkit-scrollbar {
    width: 5px;
}

.faq-list::-webkit-scrollbar-track {
    background-color: transparent;
}

.faq-list::-webkit-scrollbar-thumb {
    background-color: var(--primary-edge);
    border-radius: 3px;
}

@media only screen and (max-width: 500px) {
    .modal-faq {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
