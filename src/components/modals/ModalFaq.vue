<template>
    <div class="modal-faq">
        <div class="faq-header">
            <span class="gradient-green">QUESTIONS AND ANSWERS</span>
            <p>Here are some answers to frequently asked questions we have collected for you. New content is added on
                a regular basis to help you quickly overcome any difficulties. Of course you can also contact our
                support
                or ask questions directly in our Discord.</p>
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
import FaqElement from '@/components/faq/FaqElement';

export default {
    name: 'ModalFaq',
    components: {
        FaqElement
    }
}
</script>

<style scoped>
.modal-faq {
    width: 1000px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30px 30px 0 30px;
    border-radius: 15px;
    background: radial-gradient(100% 100% at 50% -30%, #ffbc0033 0%, #00000000 100%),
        linear-gradient(255deg, #07263d 0%, #07243a 100%);
}

.modal-faq .faq-header {
    width: 100%;
    padding-bottom: 30px;
    border-bottom: 1px solid #335361;
}

.modal-faq .faq-header span {
    font-size: 32px;
  
}

.modal-faq .faq-header p {
    margin-top: 10px;
    font-size: 14px;
    font-weight: 600;
    color: #bbbfd0;
}

.modal-faq .faq-list {
    width: 100%;
    height: 600px;
    padding: 30px 10px 30px 0;
    overflow-x: hidden;
    overflow-y: scroll;
}

.modal-faq .faq-list::-webkit-scrollbar {
    width: 5px;
    height: 0;
}

.modal-faq .faq-list::-webkit-scrollbar-track {
    margin: 30px 0;
    background-color: #181d25;
}

.modal-faq .faq-list::-webkit-scrollbar-thumb {
    background-color: #323944;
}

@media only screen and (max-width: 1190px) {

    .modal-faq {
        width: calc(100vw - 20px);
    }

}

@media only screen and (max-width: 700px) {

    .modal-faq {
        padding: 80px 15px 0 15px;
    }

}
</style>
