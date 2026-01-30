<template>
    <div class="modal-claim">
        <div class="claim-close">
            <button v-on:click="modalsSetShow(null)">
                <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z">
                    </path>
                </svg>
                CLOSE
            </button>
        </div>
        <div class="claim-header">
            <div class="header-icon">
                <img src="@/assets/img/gift.png" alt="gift" />
            </div>
            <span class="gradient-green">CLAIM FREE COINS</span>
        </div>
        <!-- <div class="claim-info">Claim free coins by inviting users, playing on our games or by being active in our discord!</div>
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
    name: 'ModalClaim',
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

.modal-claim {
    width: 720px;
    height: 400px;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 35px 30px 30px 30px;
    border-radius: 17px;
    background: #222835;

}

.modal-claim .claim-close {
    position: absolute;
    top: 14px;
    right: 12px;
}

.modal-claim .claim-close button {
    height: 27px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-radius: 5px;
    font-size: 12px;
    color: #9D6B26;
}

.modal-claim .claim-close button:hover {
    color: #fff;
}

.modal-claim .claim-close button svg {
    margin-right: 8px;
    fill: #9D6B26;
    transition: all 0.3s ease;
}

.modal-claim .claim-close button:hover svg {
    fill: #fff;
}

.modal-claim .claim-header {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.modal-claim .header-icon {
    width: 80px;
    height: 80px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 50%;
    background: linear-gradient(255deg,#0D1318 0%, #235a64 100%);
}

.modal-claim .header-icon img {
    width: 48px;
    height: 48px;
}

.modal-claim .claim-header span {
    margin-top: 20px;
    text-align: center;
    font-size: 32px;
  
    color: #9D6B26;
}

.modal-claim .claim-info {
    width: 100%;
    margin-top: 12px;
    text-align: center;
    font-size: 16px;
    font-weight: 600;
    color: #bbbfd0;
}

.modal-claim .claim-input {
    width: 100%;
    margin-top: 25px;
}

.modal-claim .claim-input.input-affiliate {
    margin-top: 35px;
}

.modal-claim .input-title {
    font-size: 18px;

    font-family: 'Doppio One', sans-serif;
  
    color: #ffffff;
}

.modal-claim .input-info {
    display: flex;
    flex-wrap: wrap;
    margin-top: 8px;
    font-size: 16px;
    font-weight: 300;
    font-family: 'Doppio One', sans-serif;
    color: #fff;
}

.modal-claim .input-info span {
    color: #ffffff;
}

.modal-claim .input-info img {
    width: 20px;
    height: 20px;
    margin: 0 5px;
}

.modal-claim .input-content {
    width: 100%;
    position: relative;
    margin-top: 16px;
}

.modal-claim .input-content input {
    width: 100%;
    height: 56px;
    padding: 0 98px 0 20px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: 600;
    color: #ffffff;
    background: #151A23;
}

.modal-claim .input-content input::placeholder {
    color: #515457;
}

.modal-claim button.button-claim {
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


.modal-claim button.button-claim .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
  
    color: #ffffff;
    background: #9D6B26;
    border-radius: 9.583px;
    border-bottom: 2px solid #9D6B26;

}

@media only screen and (max-width: 740px) {

    .modal-claim {
        width: calc(100vw - 20px);
        padding: 35px 10px 30px 10px;
    }

}

@media only screen and (max-width: 500px) {

    .modal-claim {
        padding: 65px 10px 30px 10px;
    }

}
</style>
