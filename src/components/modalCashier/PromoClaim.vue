<template>
    <div class="promo-claim">

        <div class="claim-header">
            <div class="header-icon">
                <img src="@/assets/img/gift.png" alt="gift" />
            </div>
            <span class="gradient-green">CLAIM FREE COINS</span>
        </div>
        <!-- <div class="claim-info">Claim free coins by inviting users, playing on our games or by being active in our
            discord!</div>
        <div class="claim-input input-affiliate">
            <div class="input-title">Affiliate Code</div>
            <div class="input-info">
                Don't have an affiliate code? Use code "<span>ROLL</span>" for a free
                <img src="@/assets/img/coins.webp" alt="icon" />
                <span>10 Robux</span>
            </div>
            <div class="input-content">
                <input v-model="modalAffiliateCode" type="text" placeholder="Enter a affiliate code..." />
                <button v-on:click="modalAffiliateButton()" class="button-claim">
                    <div class="button-inner">CLAIM</div>
                </button>
            </div>
        </div> -->
        <div class="claim-input">
            <div class="input-title">Promotional Code</div>
            <div class="input-info">
                Be active on our Discord to get access to new promotional codes.
            </div>
            <div class="input-content">
                <input v-model="modalPromoCode" type="text" placeholder="Enter a promo code..." />
                <button v-on:click="modalPromoButton()" class="button-claim">
                    <div class="button-inner">CLAIM</div>
                </button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'PromoClaim',
    data() {
        return {
            modalAffiliateCode: null,
            modalPromoCode: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'modalsSetData'
        ]),
        modalAffiliateButton() {
            if (this.modalAffiliateCode === null || this.modalAffiliateCode.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered affiliate code is invalid.' });
                return;
            }

            this.modalsSetShow(null);

            setTimeout(() => {
                this.modalsSetData({ typeCaptcha: 'affiliatesClaim', data: { code: this.modalAffiliateCode } });
                this.modalsSetShow('Captcha');
            }, 200);
        },
        modalPromoButton() {
            if (this.modalPromoCode === null || this.modalPromoCode.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered promo code is invalid.' });
                return;
            }

            this.modalsSetShow(null);

            setTimeout(() => {
                this.modalsSetData({ typeCaptcha: 'promoClaim', data: { code: this.modalPromoCode } });
                this.modalsSetShow('Captcha');
            }, 200);
        }
    },
    computed: {
        ...mapGetters([
            'modalsData'
        ])
    },
    created() {
        if (this.modalsData !== null && this.modalsData.code !== undefined) {
            this.modalAffiliateCode = this.modalsData.code;
        }
    }
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Doppio+One&display=swap');

.promo-claim {

    height: 400px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 20px;
    border-radius: 17px;

}

.promo-claim .claim-close {
    position: absolute;
    top: 14px;
    right: 12px;
}

.promo-claim .claim-close button {
    height: 27px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-radius: 5px;
    font-size: 12px;

    color: #ffbc00;
    /* background: #382f48; */
}

.promo-claim .claim-close button:hover {
    color: #fff;
}

.promo-claim .claim-close button svg {
    margin-right: 8px;
    fill: #ffbc00;
    transition: all 0.3s ease;
}

.promo-claim .claim-close button:hover svg {
    fill: #fff;
}

.promo-claim .claim-header {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.promo-claim .header-icon {
    width: 130px;
    height: 130px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    background: linear-gradient(255deg,#141414 0%, #235a64 100%);
}

.promo-claim .header-icon img {
    width: 80px;
    height: 80px;
}

.promo-claim .claim-header span {
    margin-top: 20px;
    text-align: center;
    font-size: 28px;
  
    color: #ffbc00;
}

.promo-claim .claim-info {
    width: 100%;
    margin-top: 12px;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: #bbbfd0;
}

.promo-claim .claim-input {
    width: 100%;
    margin-top: 25px;
}

.promo-claim .claim-input.input-affiliate {
    margin-top: 35px;
}

.promo-claim .input-title {
    font-size: 18px;

    font-family: 'Doppio One', sans-serif;
  
    color: #ffffff;
}

.promo-claim .input-info {
    display: flex;
    flex-wrap: wrap;
    margin-top: 8px;
    font-size: 16px;
    font-weight: 300;
    font-family: 'Doppio One', sans-serif;
    color: #fff;
}

.promo-claim .input-info span {

    color: #ffffff;
}

.promo-claim .input-info img {
    width: 20px;
    height: 20px;
    margin: 0 5px;
}

.promo-claim .input-content {
    width: 100%;
    position: relative;
    margin-top: 16px;
}

.promo-claim .input-content input {
    width: 100%;
    height: 56px;
    padding: 0 98px 0 20px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
    background: #0d0d0d;
}

.promo-claim .input-content input::placeholder {
    color: #515457;
}

.promo-claim button.button-claim {
    width: 90px;
    height: 42px;
    position: absolute;
    top: 50%;
    right: 8px;
    transform: translate(0, -50%);
    transition: all .2s;
}

.button-claim:hover {
    transition-duration: .2s;
    opacity: .8;
}

.button-claim:active {
    transition-duration: .2s;
    scale: .9;
}


.promo-claim button.button-claim .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
  
    color: #ffffff;
    background: linear-gradient(180deg, #3d9fb1 0%,#141414 100%);
    border-radius: 9.583px;
    border-bottom: 2px solid #3c9eaf;

}
</style>
