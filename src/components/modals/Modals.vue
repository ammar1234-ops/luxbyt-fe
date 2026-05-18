<template>
    <div class="modals">
        <transition name="overlay">
            <div class="modals-overlay" v-show="modalsShow !== null"></div>
        </transition>
        <transition name="panel" mode="out-in">
            <div class="modals-holder" v-if="modalsShow !== null" v-on:click="modalsCloseButton">
                <div class="holder-body">
                    <div class="body-modal">
                        <component v-bind:is="'Modal' + modalsShow" />
                    </div>
                </div>
            </div>
        </transition>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import IconClose from '@/components/icons/IconClose';
import ModalCaptcha from '@/components/modals/ModalCaptcha';
import ModalLogin from '@/components/modals/ModalLogin';
import ModalLink from '@/components/modals/ModalLink';
import ModalLinkRoblox from '@/components/modals/ModalLinkRoblox';
import ModalReset from '@/components/modals/ModalReset';
import ModalClaim from '@/components/modals/ModalClaim';
import ModalChatRules from '@/components/modals/ModalChatRules';
import ModalRainSystem from '@/components/modals/ModalRainSystem';
import ModalRainTip from '@/components/modals/ModalRainTip';
import ModalChatUser from '@/components/modals/ModalChatUser';
import ModalRemove from '@/components/modals/ModalRemove';
import ModalMute from '@/components/modals/ModalMute';
import ModalBan from '@/components/modals/ModalBan';
import ModalCredit from '@/components/modals/ModalCredit';
import ModalProceed from '@/components/modals/ModalProceed';
import ModalTwoStep from '@/components/modals/ModalTwoStep';
import ModalVault from '@/components/modals/ModalVault';
import ModalTip from '@/components/modals/ModalTip';
import ModalFair from '@/components/modals/ModalFair';
import ModalFairSeed from '@/components/modals/ModalFairSeed';
import ModalFairGame from '@/components/modals/ModalFairGame';
import ModalFaq from '@/components/modals/ModalFaq';
import ModalBlackjackRules from '@/components/modals/ModalBlackjackRules';
import ModalBattlesModes from '@/components/modals/ModalBattlesModes';
import ModalBattlesSelect from '@/components/modals/ModalBattlesSelect';
import ModalBox from '@/components/modals/ModalBox';
import ModalAdminConfirm from '@/components/modals/ModalAdminConfirm';
import ModalAdminUser from '@/components/modals/ModalAdminUser';
import ModalAdminAffiliate from '@/components/modals/ModalAdminAffiliate';
import ModalAdminCrypto from '@/components/modals/ModalAdminCrypto';
import ModalRedeem from '@/components/modals/ModalRedeem';
import ModalRedeemValue from '@/components/modals/ModalRedeemValue';
import ModalAffiliate from '@/components/modals/ModalAffiliate';
import ModalFairInfo from '@/components/modals/ModalFairInfo';
import ModalCreateMinesBattle from '@/components/modals/ModalCreateMinesBattle';
import ModalCaseItem from './ModalCaseItem.vue';
import ModalBoxItem from './ModalBoxItem.vue';
import ModalSkinWithdraw from '@/components/modals/ModalSkinWithdraw';

export default {
    components: {
        IconClose,
        ModalCaptcha,
        ModalLogin,
        ModalLink,
        ModalLinkRoblox,
        ModalReset,
        ModalClaim,
        ModalChatRules,
        ModalRainSystem,
        ModalRainTip,
        ModalChatUser,
        ModalRemove,
        ModalMute,
        ModalBan,
        ModalVault,
        ModalCredit,
        ModalProceed,
        ModalTwoStep,
        ModalTip,
        ModalFair,
        ModalFairSeed,
        ModalFairGame,
        ModalFaq,
        ModalBlackjackRules,
        ModalBattlesModes,
        ModalBattlesSelect,
        ModalBox,
        ModalAdminConfirm,
        ModalAdminUser,
        ModalAdminAffiliate,
        ModalAdminCrypto,
        ModalRedeem,
        ModalRedeemValue,
        ModalAffiliate,
        ModalFairInfo,
        ModalCreateMinesBattle,
        ModalCaseItem,
        ModalBoxItem,
        ModalSkinWithdraw
    },
    methods: {
        ...mapActions([
            'modalsSetShow'
        ]),
        modalsCloseButton(e) {
            if (e.target.className === 'modals-holder' || e.target.className === 'holder-body') {
                this.modalsSetShow(null);
            }
        }
    },
    computed: {
        ...mapGetters([
            'modalsShow'
        ])
    }
}
</script>

<style scoped>
.modals {
    position: relative;
}

.modals .modals-overlay {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    background: var(--overlay-bg);
    backdrop-filter: blur(var(--overlay-blur));
    -webkit-backdrop-filter: blur(var(--overlay-blur));
    user-select: none;
    z-index: 101;
}

.modals .modals-overlay.overlay-enter-active,
.modals .modals-overlay.overlay-leave-active {
    transition: opacity var(--dur-mid) var(--ease-out),
                backdrop-filter var(--dur-mid) var(--ease-out);
}

.modals .modals-overlay.overlay-enter,
.modals .modals-overlay.overlay-leave-to {
    opacity: 0;
    backdrop-filter: blur(0);
    -webkit-backdrop-filter: blur(0);
}

.modals .modals-holder {
    width: 100%;
    height: 100%;
    position: fixed;
    top: 0;
    left: 0;
    padding: 24px 12px;
    overflow-x: hidden;
    overflow-y: auto;
    scrollbar-width: none;
    -ms-overflow-style: none;
    scroll-behavior: smooth;
    z-index: 102;
    display: flex;
    align-items: center;
    justify-content: center;
}

.modals .modals-holder::-webkit-scrollbar-track {
    background-color: transparent;
}

.modals .modals-holder::-webkit-scrollbar {
    width: 0;
    height: 0;
}

.modals .modals-holder.panel-enter-active,
.modals .modals-holder.panel-leave-active {
    transition: opacity var(--dur-mid) var(--ease-out);
}

.modals .modals-holder.panel-enter-active .body-modal,
.modals .modals-holder.panel-leave-active .body-modal {
    transition: transform var(--dur-mid) var(--ease-out),
                opacity var(--dur-mid) var(--ease-out);
}

.modals .modals-holder.panel-enter,
.modals .modals-holder.panel-leave-to {
    opacity: 0;
}

.modals .modals-holder.panel-enter .body-modal,
.modals .modals-holder.panel-leave-to .body-modal {
    transform: translateY(12px) scale(0.96);
    opacity: 0;
}

.modals .holder-body {
    width: 100%;
    margin: auto 0;
    display: flex;
    justify-content: center;
}

.modals .body-modal {
    position: relative;
    border-radius: var(--radius-modal);
    box-shadow: var(--shadow-modal);
    transform-origin: center;
    will-change: transform, opacity;
}

.modals .body-modal button.button-close {
    width: 46px;
    height: 33px;
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    top: 15px;
    right: 20px;
    filter: drop-shadow(0px 4px 10px rgba(0, 0, 0, 0.1));
    z-index: 1;
}

.modals .body-modal.modal-square button.button-close {
    top: 15px;
    right: 15px;
}

.modals .body-modal button.button-close .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background: var(--bg-modal);
}

.modals .body-modal.modal-square button.button-close .button-inner {
    background: var(--bg-modal-deep);
}

.modals .body-modal button.button-close .button-inner svg {
    fill: var(--text-mid);
    transition: fill var(--dur-mid) var(--ease-out);
}

.modals .body-modal button.button-close:hover .button-inner svg {
    fill: var(--text-main);
}

@media only screen and (max-width: 650px) {

    .body-modal {
        width: 100%;
        display: flex;
        justify-content: center;
    }

    .modals .modals-holder {
        padding: 16px 8px;
    }
}
</style>
