<template>
    <div class="modal-claim">
        <div class="claim-tile">
            <div class="header">PROMO</div>
            <div class="sub-text">Got a code? Get a bonus!</div>
        </div>

        <div class="claim-input">

            <input class="input-element" v-model="modalPromoCode" type="text" placeholder="luxbyt..." />
            <button v-on:click="modalPromoButton()" v-click-sound class="button-claim">
                <div class="button-inner">CLAIM</div>
            </button>

        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'HomeBannerPromo',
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
            'modalsData',
            'authUser'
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
.modal-claim {
    width: 100%;
    max-width: 400px;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 25px 30px;
    border-radius: 17px;
    background: #0d0d0d;
    box-shadow: 0px 6px 10px #F1F1F126;
    gap: 20px;
}

/* Title */

.claim-tile {
    font-family: "Poppins", sans-serif;
    font-weight: 700;
    font-size: 22px;
    text-align: center;
    background: #ffbc00;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-fill-color: transparent;
}

.claim-tile .sub-text {
    font-size: 12px;
}

/* Input Section */
.claim-input {
    width: 100%;
    max-width: 180px;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    height: 50px;
}

.claim-input input {
    width: 150px;
    padding: 10px 15px;
    font-size: 16px;
    border-radius: 10px;
    outline: none;
    background-color: #ffffff10;
    color: #fff;
}

.input-content input::placeholder {
    color: #ccc;
}

/* Buttons */
.button-claim {
    width: 100%;
    padding: 10px 10px;
    background-color: #ffbc00;
    color:#141414;
    border: none;
    border-radius: 10px;
    font-weight: bold;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.button-claim:disabled {
    background-color: #ffbc0066;
    cursor: not-allowed;
}

.button-claim:hover:not(:disabled) {
    background-color: #1a1a1a;
}

@media (max-width: 1500px) {

    .claim-input input {
        width: 120px;
        padding: 10px 15px;
        font-size: 14px;
    }

    .button-claim {
        padding: 10px 10px;
    }
}

@media (max-width: 1392px) {

    .claim-input input {
        width: 100px;
        padding: 7px 10px;
        font-size: 12px;
    }

    .button-claim {
        padding: 5px 5px;
    }
}

@media (max-width: 736px) {

    .claim-input input {
        width: 120px;
        padding: 10px 15px;
        font-size: 14px;
    }

    .button-claim {
        padding: 10px 10px;
    }

    .claim-input {
        gap: 25px;
    }

    .claim-input input {
        width: 180px;
    }
}
</style>
