<template>
  <div class="faq">
    <div class="faq-header">
      <h1 class="header-title">FREQUENTLY ASKED QUESTIONS</h1>
      <div class="header-support">
        Can't find anything related to your problem?
        <a href="https://discord.gg/luxbyt" target="_blank">Contact Support</a>
      </div>
    </div>
    <div class="faq-content">
      <div class="content-column">
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[0] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(0)">
            <span> What is Luxbyt?</span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[0] === true }">
            <div class="content-inner">
              Luxbyt is a skin marketplace and crypto gaming hub where you
              can buy, sell, and trade CS2 skins, deposit and withdraw
              crypto, and play provably-fair games on the same balance.
              Trade instantly, play on your terms, withdraw anytime.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[1] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(1)">
            <span> Why do you need my Email address? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[1] === true }">
            <div class="content-inner">
              Your email is how we secure and recover your Luxbyt account.
              It verifies that you are a real person, lets you reset your
              password if you lose access, and is the channel we use for
              security alerts and withdrawal confirmations. It also helps
              us meet anti-fraud and anti-money-laundering obligations
              tied to crypto deposits and skin trading.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[2] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(2)">
            <span> What are the coins? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[2] === true }">
            <div class="content-inner">
              Your balance is displayed as coins. Coins represent your
              spendable balance on Luxbyt — they're used to buy skins on
              the marketplace, place wagers, and cash out via the crypto
              cashier. The cashier shows the exact crypto value of your
              coins at the moment you withdraw.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[9] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(9)">
            <span> How does the deposit and withdrawal system work? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[9] === true }">
            <div class="content-inner">
              We use a third-party crypto payment provider to facilitate
              transactions.<br>
              Deposits: the cashier generates a unique wallet address for
              your chosen cryptocurrency. Send to that address and the
              provider verifies the transaction on-chain; once confirmed,
              the equivalent value is credited to your Luxbyt balance.<br>
              Withdrawals: request a payout in the cashier and the
              provider sends the requested amount to your wallet. Network
              fees apply and confirmation times depend on the chain.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[10] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(10)">
            <span> Is there a maximum bet or profit? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[10] === true }">
            <div class="content-inner">
              Yes, each game has a maximum bet and a maximum profit allotted for
              each round. You can find it located inside each game.
            </div>
          </div>
        </div>
      </div>
      <div class="content-column">
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[3] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(3)">
            <span> Can I transfer coins to another account? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[3] === true }">
            <div class="content-inner">
              Yes, you can transfer coins to another account by simply
              clicking on a user's profile and clicking the Tip User button.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[4] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(4)">
            <span> I am missing coins, what now? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[4] === true }">
            <div class="content-inner">
              First make sure no one else has access to your Luxbyt account
              or the email tied to it. If your account has been
              compromised, contact support and we will help you regain
              access. We do not issue balance adjustments to compensate
              for losses caused by sharing credentials — securing your
              account is your responsibility. If the issue is gameplay-
              related, open a ticket on our Discord with screenshots and
              the round/transaction ID.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[5] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(5)">
            <span>
              I deposited with cryptocurrency and I still have not received my
              deposit.
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[5] === true }">
            <div class="content-inner">
              If your deposit has not credited after 6 on-chain
              confirmations, open a support ticket on our Discord with the
              transaction hash, the asset and network you sent on, and the
              wallet address you sent from. We'll trace it on-chain and
              credit you once verified.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[11] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(11)">
            <span>
              What happens if my internet disconnects during a Crash round?
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[11] === true }">
            <div class="content-inner">
              Whether your client is connected or disconnected, the auto-cashout
              feature will work as intended. We highly recommend you use this
              feature if your internet connection is faulty or if you have poor
              internet reliability.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[12] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(12)">
            <span> Does the Crash game have a maximum multiplier? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[12] === true }">
            <div class="content-inner">
              Our Crash game has no limit! Although, you will be automatically
              cashed out if you hit our maximum profit.
            </div>
          </div>
        </div>
      </div>
      <div class="content-column">
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[6] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(6)">
            <span>
              I have discovered a vulnerability or an exploit, what now?
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[6] === true }">
            <div class="content-inner">
              Join our discord and create a ticket. You will be rewarded for
              reporting any vulnerability or exploit.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[7] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(7)">
            <span> What is "Rain Abuse "? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[7] === true }">
            <div class="content-inner">
              The rain coins distributed throughout the 30-minute rain feature
              are intended to be played with on the games provided on our site
              exclusively. Saving up free rain coins over an extended period of
              time and/or not using them to genuinely participate in the games
              provided is considered rain abuse and will result in a ban. Please
              note, all rain bans are permanent and will not be lifted.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[8] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(8)">
            <span>
              How much commission do I get when my referrals place a bet?
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[8] === true }">
            <div class="content-inner">
              Every time someone you've referred places a bet, you receive 1% of
              that overall wager. In the instance that someone wagers 1,000,000
              coins, you'd receive 10,000.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[13] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(13)">
            <span>
              How do I know that Luxbyt is fair & doesn't rig results?
            </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[13] === true }">
            <div class="content-inner">
              Luxbyt is a provably-fair platform. Every game result — Crash,
              Mines, Towers, Roulette, Plinko, Cases, and Battles — is
              generated from a server seed, your client seed, and a public
              nonce. You can verify any past round on the Provably Fair
              page linked at the bottom of the site.
            </div>
          </div>
        </div>
        <div class="faq-question" v-bind:class="{ 'question-open': faqOpenedTab[14] === true }">
          <button class="button-toggle" v-on:click="faqSetOpenedTab(14)">
            <span> Can I make money by promoting the website? </span>
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
              <path
                d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z">
              </path>
            </svg>
          </button>
          <div class="question-content" v-bind:class="{ 'faq-opened-style': faqOpenedTab[14] === true }">
            <div class="content-inner">
              If you're an influencer who is looking to be sponsored by us,
              please join our Discord server and open a ticket.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Faq",
  metaInfo: seoMeta({
    title: "FAQ — Deposits, Withdrawals, and Games",
    description: "Frequently asked questions about Luxbyt — deposits, withdrawals, skin trading, provably-fair games, and account support.",
    path: "/faq",
  }),
  data() {
    return {
      faqOpenedTab: [
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
        false,
      ],
    };
  },
  methods: {
    faqSetOpenedTab(tabID) {
      this.$set(this.faqOpenedTab, tabID, !this.faqOpenedTab[tabID]);
    },
  },
};
</script>

<style scoped>
.faq-question {
  width: 100%;
  margin-top: 12px;
  border-radius: 5px;
  overflow: hidden;
  background: var(--bg-card);
  transition: all 0.3s ease;
}

.faq-question:first-child {
  margin-top: 0;
}

.faq-question button.button-toggle {
  width: 100%;
  height: 52px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
}

.faq-question button.button-toggle span {

  font-size: 15px;
  font-weight: 600;
  color: #ffbc00;
  text-align: left;
  transition: all 0.3s ease;
}

.faq-question button.button-toggle svg {
  fill: #ffbc00;
  transition: all 0.3s ease;
}

.faq-question.question-open button.button-toggle svg {
  transform: rotate(180deg);
  fill: #ffbc00;
}

.faq-question .question-content {
  width: 100%;
  padding: 0 16px;
  overflow: hidden;
  max-height: 0px;
  transition: all 0.4s ease;
}

.faq-opened-style {
  max-height: 300px !important;
  transition: all 0.4s ease;
}

.faq-question .content-inner {
  padding: 16px 0;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-dim);
  border-top: 1px solid var(--hairline);
}

.faq-question .content-inner a {
  color: #ffbc00;
}

.faq {
  width: 100%;
  min-height: calc(100vh - 112px);
  padding: 40px;
}

.faq .faq-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  border-bottom: 1px solid #ffbc00;
}

.faq .header-title {
  font-size: 24px;

  color: #ffbc00;
}

.faq .header-support {
  display: flex;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-dim);
}

.faq .header-support a {
  margin-left: 5px;
  font-size: 14px;
  font-weight: 600;
  color: #ffbc00;
}

.faq .faq-content {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  margin-top: 30px;
}

.faq .content-column {
  width: calc(33.33% - 10.66px);
  margin-right: 16px;
}

.faq .content-column:nth-child(3n) {
  margin-right: 0;
}

@container main (max-width: 1650px) {
  .faq {
    padding: 40px 15px 40px 15px;
  }
}

@container main (max-width: 1100px) {
  .faq .content-column {
    width: calc(50% - 8px);
    margin-right: 16px;
    margin-top: 12px;
  }

  .faq .content-column:first-child,
  .faq .content-column:nth-child(2) {
    margin-top: 0;
  }

  .faq .content-column:nth-child(3n) {
    margin-right: 16px;
  }

  .faq .content-column:nth-child(2n) {
    margin-right: 0;
  }
}

@container main (max-width: 1000px) {
  .faq .faq-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .faq .header-support {
    margin-top: 12px;
  }
}

@container main (max-width: 700px) {
  .faq .content-column {
    width: 100%;
    margin-right: 0 !important;
    margin-top: 12px !important;
  }

  .faq .content-column:first-child {
    margin-top: 0 !important;
  }
}

@container main (max-width: 475px) {
  .faq .header-support {
    flex-direction: column;
  }

  .faq .header-support a {
    margin-left: 0;
  }
}
</style>
