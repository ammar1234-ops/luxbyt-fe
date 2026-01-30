<template>
    <div class="mines">
        <div class="container-actions">
            <div class="actions-controls">
                <div class="title">Welcome!</div>
                <div class="controls-input">
                    <div class="input-title">Place your Bet</div>
                    <div class="input-content">
                        <img src="@/assets/img/coins.webp" alt="coins-image" />
                        <input v-model="minesAmount" v-on:input="minesValidateInput" type="text"
                            placeholder="Bet Amount" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                " />
                        <div class="content-buttons">
                            <button v-on:click="minesSetAmount('1/2x')" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                ">
                                1/2
                            </button>
                            <button v-on:click="minesSetAmount('2x')" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                ">
                                x2
                            </button>
                            <button v-on:click="minesSetAmount('max')" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                ">
                                Max
                            </button>
                        </div>
                    </div>
                </div>
                <div class="controls-mines">
                    <div class="mines-title">Number of Mines</div>
                    <div class="mines-content">
                        <div class="content-input">
                            <img src="@/assets/img/mines/bomb.ebef82db.webp" alt="bomb" />
                            <input v-model="minesCount" type="text" min="0" v-bind:max="authUser.user !== null ? authUser.user.balance / 1000 : 0
                                " step="0.01" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                    " />
                            <span>/25</span>
                        </div>
                        <div class="content-actions">
                            <button v-on:click="minesSetCount(1)"
                                v-bind:class="{ 'button-active': minesIsCount(1) === true }" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                    ">
                                <img src="@/assets/img/mines/bomb.ebef82db.webp" alt="bomb" />
                                1
                            </button>
                            <button v-on:click="minesSetCount(3)"
                                v-bind:class="{ 'button-active': minesIsCount(3) === true }" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                    ">
                                <img src="@/assets/img/mines/bomb.ebef82db.webp" alt="bomb" />
                                3
                            </button>
                            <button v-on:click="minesSetCount(5)"
                                v-bind:class="{ 'button-active': minesIsCount(5) === true }" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                    ">
                                <img src="@/assets/img/mines/bomb.ebef82db.webp" alt="bomb" />
                                5
                            </button>
                            <button v-on:click="minesSetCount(10)"
                                v-bind:class="{ 'button-active': minesIsCount(10) === true }" v-bind:disabled="minesBattleGame !== null && minesBattleGame.state !== 'completed'
                                    ">
                                <img src="@/assets/img/mines/bomb.ebef82db.webp" alt="bomb" />
                                10
                            </button>
                        </div>
                    </div>
                </div>
                <div class="controls-bet">
                    <button v-if="minesBattleGame === null || minesBattleGame.state === 'completed'"
                        v-on:click="minesBetButton()" v-bind:disabled="socketSendLoading !== null"
                        class="button-create">
                        <transition name="fade" mode="out-in">
                            <ButtonLoading v-if="socketSendLoading === 'MinesBet'" />
                            <div v-else class="inner-content">
                                <svg width="44" height="44" viewBox="0 0 44 44" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M37.185 37.0719C28.8979 45.359 15.4593 45.359 7.17213 37.0719C-1.11499 28.7847 -1.11499 15.3461 7.17213 7.05897C15.4593 -1.22815 28.8979 -1.22815 37.185 7.05897C45.4721 15.3461 45.4721 28.7847 37.185 37.0719Z"
                                        fill="url(#paint0_linear_213_8454)" />
                                    <path
                                        d="M22.1798 0.842839C26.8709 0.842839 31.5639 2.38696 35.4252 5.479C36.4161 6.27285 36.4843 7.76014 35.5862 8.6582L8.77526 35.4691C7.87721 36.3672 6.38992 36.3009 5.59606 35.3081C2.50402 31.4468 0.958008 26.7557 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942L22.1798 0.842839Z"
                                        fill="#9D6B26" />
                                    <path
                                        d="M29.3964 4.79314L4.90831 29.2813C3.97805 30.2115 2.38467 29.8402 1.98111 28.5878C1.29905 26.4715 0.958008 24.2681 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942C24.3851 0.840942 26.5886 1.18198 28.7049 1.86405C29.9553 2.26761 30.3267 3.86098 29.3983 4.79125L29.3964 4.79314Z"
                                        fill="url(#paint1_linear_213_8454)" />
                                    <path
                                        d="M7.17139 37.072C15.4585 45.361 28.8971 45.361 37.1842 37.072C45.4714 28.7849 45.4714 15.3463 37.1842 7.05914L7.17139 37.072Z"
                                        fill="url(#paint2_linear_213_8454)" />
                                    <path
                                        d="M43.4023 22.0645C43.4023 27.4964 41.3296 32.9264 37.186 37.0719C30.2744 43.9835 19.782 45.1316 11.6824 40.5144C10.5759 39.8835 10.3637 38.3792 11.2637 37.4792L37.5953 11.1476C38.4839 10.259 39.9863 10.4409 40.6097 11.5322C42.4702 14.7853 43.4005 18.423 43.4005 22.0626L43.4023 22.0645Z"
                                        fill="url(#paint3_linear_213_8454)" />
                                    <path
                                        d="M16.1305 39.8022C15.2078 40.7249 15.6398 42.3031 16.9054 42.6271C23.9288 44.4213 31.6892 42.5702 37.1874 37.0739C42.6838 31.5776 44.5348 23.8153 42.7406 16.7919C42.4166 15.5263 40.8403 15.0943 39.9157 16.017L16.1305 39.8022Z"
                                        fill="url(#paint4_linear_213_8454)" />
                                    <path
                                        d="M11.4636 11.3505C17.3805 5.43361 26.975 5.43361 32.8919 11.3505C38.8088 17.2675 38.8088 26.8619 32.8919 32.7788C26.975 38.6958 17.3805 38.6958 11.4636 32.7788C5.54664 26.8619 5.54664 17.2675 11.4636 11.3505Z"
                                        fill="#3D2A14" />
                                    <mask id="mask0_213_8454" style="mask-type: luminance" maskUnits="userSpaceOnUse"
                                        x="11" y="12" width="22" height="19">
                                        <path d="M11.6035 12.5526H32.8973V30.7025H11.6035V12.5526Z" fill="white" />
                                    </mask>
                                    <g mask="url(#mask0_213_8454)">
                                        <mask id="mask1_213_8454" style="mask-type: luminance"
                                            maskUnits="userSpaceOnUse" x="11" y="12" width="22" height="19">
                                            <path fill-rule="evenodd" clip-rule="evenodd"
                                                d="M20.8749 20.5271L21.9537 18.6586H25.5628L27.2775 21.6287L25.563 24.5983H23.0771C22.9152 22.9583 22.0901 21.5107 20.8749 20.5271ZM29.8392 28.4098H27.7635L26.7168 30.2225C27.8808 29.8305 28.9395 29.208 29.8392 28.4098ZM32.608 23.8987L31.4592 21.9092H27.7635L26.0491 24.8787L27.7638 27.8488H30.4184C31.4534 26.7534 32.2189 25.4011 32.608 23.8987ZM32.7804 20.1825L31.9454 21.6287L32.78 23.0742C32.856 22.603 32.896 22.1199 32.896 21.6275C32.896 21.1358 32.856 20.6532 32.7804 20.1825ZM30.4204 15.4084C31.4546 16.504 32.2198 17.856 32.6083 19.3581L31.4592 21.348L27.7634 21.348L26.0488 18.3782L27.7635 15.4084H30.4204ZM26.7154 13.0318C27.881 13.4244 28.9412 14.0477 29.8418 14.8474H27.7636L26.7154 13.0318ZM21.5264 12.8594L20.1565 15.1277L21.9501 18.0975H25.5628L27.2775 15.1277L25.9388 12.8092C25.2616 12.6471 24.5553 12.5608 23.829 12.5608C23.0363 12.5608 22.2643 12.6646 21.5264 12.8594ZM17.8192 14.8471C18.6631 14.1 19.6448 13.5085 20.7167 13.1147L19.6702 14.8471H17.8192ZM14.9963 19.5756C15.3661 17.9787 16.1571 16.5516 17.2393 15.4083H19.6702L19.8292 15.6716L21.4658 18.3815L20.42 20.1928C19.4699 19.5611 18.3303 19.1924 17.1062 19.1924C16.364 19.1924 15.653 19.3282 14.9963 19.5756ZM16.8792 22.7855V24.9399L16.5213 24.7672C16.1509 24.5884 16.048 24.2947 16.048 23.8991C16.048 23.5407 16.1874 23.219 16.4973 23.0248L16.8792 22.7855ZM17.3332 27.6139V25.4287L17.691 25.6013C18.0614 25.7799 18.1643 26.0736 18.1643 26.4692C18.1643 26.808 18.0027 27.1241 17.7299 27.3237L17.3332 27.6139ZM16.8792 27.9763L16.6973 27.9251C16.0465 27.7422 15.594 27.1456 15.594 26.4692C15.594 26.3436 15.6955 26.2421 15.8211 26.2421C15.9466 26.2421 16.048 26.3436 16.048 26.4692C16.048 26.808 16.2098 27.124 16.4824 27.3235L16.8792 27.614V25.3666L16.7 25.314C15.9578 25.096 15.594 24.7049 15.594 23.8991C15.594 23.1859 16.0009 22.6334 16.6916 22.4564L16.8792 22.4083V21.6619C16.8792 21.5363 16.9807 21.4349 17.1062 21.4349C17.2317 21.4349 17.3332 21.5363 17.3332 21.6619V22.4083L17.5206 22.4564C18.2116 22.6336 18.6183 23.1857 18.6183 23.8991C18.6183 24.0246 18.5168 24.1262 18.3913 24.1262C18.2658 24.1262 18.1643 24.0246 18.1643 23.8991C18.1643 23.5407 18.025 23.2192 17.7152 23.025L17.3332 22.7855V25.0018L17.5124 25.0545C18.2545 25.2724 18.6182 25.6636 18.6182 26.4692C18.6182 27.1456 18.1659 27.7422 17.5151 27.9251L17.3332 27.9763V28.7236C17.3332 28.8491 17.2317 28.9505 17.1062 28.9505C16.9807 28.9505 16.8792 28.849 16.8792 28.7234V27.9763ZM17.1062 30.6941C20.1397 30.6941 22.6076 28.2262 22.6076 25.1928C22.6076 22.1595 20.1399 19.6913 17.1062 19.6913C14.0726 19.6913 11.6047 22.1595 11.6047 25.1928C11.6047 28.2262 14.0727 30.6941 17.1062 30.6941ZM23.8292 30.6941C22.6981 30.6941 21.6049 30.4914 20.5691 30.0906C22.1034 29.0025 23.1066 27.2129 23.1066 25.1928C23.1066 25.1817 23.1062 25.1707 23.1062 25.1595H25.5628L27.2774 28.1291L25.94 30.4456C25.2622 30.6077 24.5556 30.6941 23.8292 30.6941Z"
                                                fill="white" />
                                        </mask>
                                        <g mask="url(#mask1_213_8454)">
                                            <path d="M11.6047 12.5608V30.6941H32.896V12.5608H11.6047Z"
                                                fill="url(#paint5_linear_213_8454)" />
                                        </g>
                                    </g>
                                    <defs>
                                        <linearGradient id="paint0_linear_213_8454" x1="22.1786" y1="0.843628"
                                            x2="22.1786" y2="43.2872" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#9D6B26" />
                                            <stop offset="1" stop-color="#9D6B26" />
                                        </linearGradient>
                                        <linearGradient id="paint1_linear_213_8454" x1="15.4374" y1="0.840942"
                                            x2="15.4374" y2="29.801" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#9D6B26" />
                                            <stop offset="1" stop-color="#9D6B26" />
                                        </linearGradient>
                                        <linearGradient id="paint2_linear_213_8454" x1="25.2855" y1="7.05914"
                                            x2="25.2855" y2="43.2888" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#9D6B26" />
                                            <stop offset="1" stop-color="#9D6B26" />
                                        </linearGradient>
                                        <linearGradient id="paint3_linear_213_8454" x1="27.0522" y1="10.5823"
                                            x2="27.0522" y2="43.2878" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#9D6B26" />
                                            <stop offset="1" stop-color="#9D6B26" />
                                        </linearGradient>
                                        <linearGradient id="paint4_linear_213_8454" x1="29.5196" y1="15.5227"
                                            x2="29.5196" y2="43.2894" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#9D6B26" />
                                            <stop offset="1" stop-color="#9D6B26" />
                                        </linearGradient>
                                        <linearGradient id="paint5_linear_213_8454" x1="22.2503" y1="12.5608"
                                            x2="22.2503" y2="30.6941" gradientUnits="userSpaceOnUse">
                                            <stop stop-color="#9D6B26" />
                                            <stop offset="1" stop-color="#9D6B26" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                Create Battle
                            </div>
                        </transition>
                    </button>
                    <button v-else v-on:click="minesCashoutButton()" class="button-cashout"
                        v-bind:disabled="socketSendLoading !== null">
                        <div class="button-inner">
                            <transition name="fade" mode="out-in">
                                <ButtonLoading v-if="socketSendLoading === 'MinesCashout'" />
                                <div v-else class="inner-content">
                                    Cashout
                                    <div class="content-amount">
                                        <img src="@/assets/img/coins.webp" alt="icon" />
                                        <div class="amount-value">
                                            <span>{{
                                                minesFormatValue(minesGetCashoutAmount).split(".")[0]
                                            }}</span>.{{
                                                    minesFormatValue(minesGetCashoutAmount).split(".")[1]
                                                }}
                                        </div>
                                    </div>
                                </div>
                            </transition>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ButtonLoading from "@/components/ButtonLoading";

export default {
    name: 'ModalCreateMinesBattle',
    components: {
        ButtonLoading,
    },
    data() {
        return {
            minesAmount: null,
            minesCount: 1,
        };
    },
    methods: {
        ...mapActions([
            "notificationShow",
            "soundSetMines",
            "modalsSetShow",
            "minesBattleSendBetSocket",
            "minesBattleSendRevealSocket",
            "minesBattleSendCashoutSocket",
            "socketConnectMinesBattle",
            "socketDisconnectMinesBattle"
        ]),
        minesFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100)
                .toFixed(2)
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },
        minesValidateInput() {
            this.minesAmount = this.minesAmount
                .replace(",", ".")
                .replace(/[^\d.]/g, "");
            this.minesAmount =
                this.minesAmount.indexOf(".") >= 0
                    ? this.minesAmount.substr(0, this.minesAmount.indexOf(".")) +
                    "." +
                    this.minesAmount
                        .substr(this.minesAmount.indexOf(".") + 1, 2)
                        .replace(".", "")
                    : this.minesAmount;
        },
        minesIsCount(count) {
            return Number(this.minesCount) === count;
        },
        minesSetAmount(action) {
            let amount = Math.floor(this.minesAmount * 1000);
            if (action === "1/2x") {
                amount = Math.floor(amount / 2);
            }
            if (action === "2x") {
                amount = Math.floor(amount * 2);
            } else if (action === "max") {
                amount =
                    this.authUser.user.balance <= 300000
                        ? this.authUser.user.balance
                        : 300000;
            }
            if (amount >= Math.floor(this.authUser.user.balance)) {
                amount = Math.floor(this.authUser.user.balance);
            }
            this.minesAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);
        },
        minesSetCount(value) {
            this.minesCount = value;
        },
        minesBetButton() {
            if (this.authUser.user === null) {
                this.notificationShow({
                    type: "error",
                    message: "Please sign in to perform this action.",
                });
                return;
            }

            const amount = Math.floor(this.minesAmount * 1000);
            const minesCount = Math.floor(this.minesCount);

            if (isNaN(amount) === true || amount <= 0) {
                this.notificationShow({
                    type: "error",
                    message: "Your entered bet amount is invalid.",
                });
                return;
            }

            if (isNaN(minesCount) === true || minesCount < 1 || minesCount > 24) {
                this.notificationShow({
                    type: "error",
                    message: "Your entered mines count is invalid.",
                });
                return;
            }

            const data = { amount: amount, minesCount: minesCount };
            this.minesBattleSendBetSocket(data);
        },
        minesRevealButton() {
            let tile = Math.floor(
                Math.random() * (24 - this.minesBattleGame.revealed.length)
            );

            while (true) {
                if (
                    this.minesBattleGame.revealed.some((element) => element.tile === tile) ===
                    true
                ) {
                    tile = tile + 1;
                } else {
                    break;
                }
            }

            const data = { tile: tile };
            this.minesBattleSendRevealSocket(data);
        },
        minesCashoutButton() {
            const data = {};
            this.minesBattleSendCashoutSocket(data);
        },
        minesFairButton() {
            if (this.authUser.user === null) {
                this.notificationShow({
                    type: "error",
                    message: "Please sign in to perform this action.",
                });
                return;
            }

            this.modalsSetShow("FairSeed");
        },
        minesMuteButton() {
            if (this.soundMines === 1) {
                this.soundSetMines(0);
            } else {
                this.soundSetMines(1);
            }
        },
        minesFactorialNumber(number) {
            let value = number;
            for (let i = number; i > 1; i--) {
                value = value * (i - 1);
            }
            return value;
        },
    },
    created() {
        this.socketConnectMinesBattle();
    },
    computed: {
        ...mapGetters(["socketSendLoading", "soundMines", "authUser", "minesBattleGame"]),
        minesGetCashoutAmount() {
            let multiplier = 0;

            if (this.minesBattleGame !== null && this.minesBattleGame.revealed.length >= 1) {
                const first =
                    25 === this.minesBattleGame.revealed.length
                        ? 1
                        : this.minesFactorialNumber(25) /
                        (this.minesFactorialNumber(this.minesBattleGame.revealed.length) *
                            this.minesFactorialNumber(25 - this.minesBattleGame.revealed.length));
                const second =
                    25 - this.minesBattleGame.minesCount === this.minesBattleGame.revealed.length
                        ? 1
                        : this.minesFactorialNumber(25 - this.minesBattleGame.minesCount) /
                        (this.minesFactorialNumber(this.minesBattleGame.revealed.length) *
                            this.minesFactorialNumber(
                                25 -
                                this.minesBattleGame.minesCount -
                                this.minesBattleGame.revealed.length
                            ));

                multiplier = 0.95 * (first / second);
                multiplier = multiplier < 1 ? 1.01 : multiplier;
                multiplier = Math.round(multiplier * 100) / 100;
            }

            return Math.floor(this.minesBattleGame.amount * multiplier);
        },
    },
    beforeRouteLeave(to, from, next) {
        this.socketDisconnectMinesBattle();
        next();
    },
}
</script>

<style scoped>
.mines .container-actions {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 32px 24px;
    border-radius: 18px;
    align-self: center;
    border-radius: 20px;
    width: 366px;
    height: 100%;
    gap: 0px;
    opacity: 1;
    background: #1e3032ec;
    backdrop-filter: blur(25px);
}

.mines .actions-controls,
.mines .controls-input {
    width: 100%;
}

.mines .input-title {
    width: 100%;
    /*    */
    font-size: 13px;
    font-weight: 300;
    color: #fff;
}

.mines .input-content {
    position: relative;
    margin-top: 12px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    height: 51.11px;
    border-radius: 3.19px;
    border: 0px 1.06px 1.06px 0px;
    background: #151A23;
    border-width: 0px, 1.06px, 1.06px, 0px;
    border-style: solid;
    border-image-source: linear-gradient(81.03deg,
            #1c2b31 13.64%,
            #00000000 13.64%);
}

.title {
    /* Welcome! */
    justify-self: center;
    width: 127px;
    height: 37px;
    left: calc(50% - 127px / 2 - 0.38px);
    margin-bottom: 22px;
    font-family: "Poppins";
    font-style: normal;
    font-weight: 600;
    font-size: 24.4879px;
    line-height: 37px;
    background: #9D6B26;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.towers .actions-controls,
.towers .controls-input {
    width: 100%;
}

.mines .input-content img {
    width: 20px;
    position: absolute;
    top: 50%;
    left: 16px;
    transform: translateY(-50%);
}

.mines .input-content input {
    width: 100%;
    height: 58px;
    padding: 0 160px 0 49px;
    font-size: 15px;
    font-weight: 300;
    color: #fff;
}

.mines .content-buttons {
    height: 100%;
    position: absolute;
    display: flex;
    align-items: center;
    top: 0;
    right: 3px;
    gap: 5px;
}

.mines .content-buttons button {
    /* margin: 0 15px; */
    min-width: 50px;
    font-size: 14px;
    border-radius: 3px;
    font-weight: 300;
    color: #fff;
    background: #283a42;

    padding: 10px;
}

.mines .content-buttons button:not([disabled]):hover {
    color: #fff;
}

.mines .controls-mines {
    width: 100%;
    margin-top: 24px;
}

.mines .mines-title {
    width: 100%;
    /*    */
    font-size: 13px;
    font-weight: 300;
    color: #fff;
}

.mines .mines-content {
    width: 100%;
    margin-top: 12px;
}

.mines .content-input {
    width: 100%;
    position: relative;
}

.mines .content-input img {
    width: 24px;
    height: 20px;
    position: absolute;
    top: 50%;
    /* left: 16px;s */
    transform: translateY(-50%);
}

.mines .content-input span {
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    font-size: 12px;
    font-weight: 300;
    color: #eee;
}

.mines .content-input input {
    width: 100%;
    padding: 0 54px;
    font-size: 15px;
    font-weight: 300;
    color: #fff;

    -moz-appearance: textfield;

    border-radius: 8px;
    display: flex;
    align-items: center;
    height: 51.11px;
    gap: 0px;
    border-radius: 3.19px;
    border: 0px 1.06px 1.06px 0px;
    opacity: 1;

    background: #151A23;

    border-width: 0px, 1.06px, 1.06px, 0px;

    border-style: solid;

    border-image-source: linear-gradient(81.03deg,
            #1c2b31 13.64%,
            #00000000 13.64%);
}

.mines .content-input input::-webkit-inner-spin-button,
.mines .content-input input::-webkit-outer-spin-button {
    -webkit-appearance: none;
}

.mines .content-actions {
    width: 100%;
    display: flex;
    margin-top: 18px;
}

.mines .content-actions button {
    width: calc(25% - 12px);
    height: 39px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 16px;
    border-radius: 5px;
    font-size: 14px;
    font-weight: 300;
    color: #fff;
    background: #151A23;
    border-image-source: linear-gradient(81.03deg,
            #1c2b31 13.64%,
            #00000000 13.64%);
    box-shadow: 0 2px 0 0 #1d222a;
}

.mines .content-actions button:last-of-type {
    margin-right: 0;
}

.mines .content-actions button.button-active {
    color: #dff51d;
    text-shadow: 2px 2px 4px 4px, #000000D3;
    background: #089141;
}

.mines .content-actions button img {
    width: 24px;
    margin-right: 15px;
}

.mines .controls-bet {
    width: 100%;
    margin-top: 32px;
}

.mines .controls-bet button.button-cashout,
.mines .controls-bet button.button-create {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 5px;

    font-size: 14px;
    font-weight: 300;
    color: #fff;

    font-size: 20.7px;
    font-weight: 400;
    line-height: 27.01px;
    text-align: left;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
    text-shadow: 0px 3.833px 3.833px #0000003B;
    height: 70.14px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(180deg,
            #9D6B26D9 0%,
            #23954DD9 100%);
    box-shadow: 0px 0px 10.6469px 3.19407px #9D6B2633;
    border-radius: 19.8742px;
    backdrop-filter: blur(19.87421226501465px);
}

.mines .controls-bet button.button-cashout {
    background: linear-gradient(180deg, #f8fb3b 0%, #956723 100%);
    box-shadow: 0px 0px 10.6469px 3.19407px #F8FB3BAB;
}

.mines .controls-bet button.button-create:not([disabled]):hover {
    background: #00de56;
}

.mines .controls-bet button.button-cashout:not([disabled]):hover {
    background: #e4be4c;
}

.mines .controls-bet button.button-cashout img {
    width: 21px;
    margin-left: 12px;
}

.mines .controls-bet button.button-cashout .button-amount {
    margin-left: 10px;
    font-size: 12px;
    font-weight: 300;
    color: #fff;
}

.mines .controls-bet button.button-cashout .button-amount span {
    font-size: 15px;
    font-weight: 300;
    color: #fff;
}

.mines .controls-risk {
    width: 100%;
    margin-top: 18px;
}

.mines .risk-info {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.mines .info-text {
    font-size: 13px;
    font-weight: 300;
    color: #596076;
}

.mines .info-value {
    font-size: 13px;
    font-weight: 300;
    transition: all 0.3s ease;
}

.mines .controls-risk.risk-low .info-value {
    color: #00c74d;
}

.mines .controls-risk.risk-medium .info-value {
    color: #f4d03f;
}

.mines .controls-risk.risk-high .info-value {
    color: #fd3b31;
}

.mines .risk-bar {
    width: 100%;
    height: 8px;
    display: flex;
    margin-top: 12px;
    border-radius: 4px;
    background: #151A23;
}

.mines .bar-progress {
    height: 8px;
    border-radius: 4px;
    transition: all 0.3s ease;
}

.mines .controls-risk.risk-low .bar-progress {
    background: #00c74d;
}

.mines .controls-risk.risk-medium .bar-progress {
    background: #f4d03f;
}

.mines .controls-risk.risk-high .bar-progress {
    background: #fd3b31;
}

.mines .actions-info {
    width: 100%;
    display: flex;
    justify-content: space-between;
    margin-top: 24px;
}

.mines .actions-info a.link-fair,
.mines .actions-info button.button-sound {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 91px;
    height: 32px;

    border-radius: 3.19px;
    opacity: 1;
    background: #284654;
    color: #9D6B26;

    font-size: 10.65px;
    font-weight: 400;
    line-height: 13.89px;
    letter-spacing: 0.2555255889892578px;
    text-align: center;
    text-underline-position: from-font;
    text-decoration-skip-ink: none;
}

.mines .actions-info a.link-fair:hover,
.mines .actions-info button.button-sound:hover {
    color: #fff;
}

.mines .actions-info a.link-fair svg,
.mines .actions-info button.button-sound svg {
    width: 16px;
    margin-right: 8px;
    transition: fill 0.3s ease;
}

.mines .actions-info a.link-fair:hover svg,
.mines .actions-info button.button-sound:hover svg {
    fill: #fff;
}

button.button-cashout,
button.button-auto {
    width: 100%;
    height: 44px;
    position: relative;
    z-index: 1;
}

button.button-cashout .button-inner,
button.button-auto .button-inner {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    clip-path: polygon(6px 0,
            calc(100% - 6px) 0,
            100% 25%,
            100% 75%,
            calc(100% - 6px) 100%,
            6px 100%,
            0 75%,
            0 25%);
}

button.button-create .inner-content,
button.button-cashout .inner-content {
    display: flex;
    flex-direction: row;
    gap: 12px;
    justify-content: center;
    align-items: center;
    /* font-size: 15px; */
    font-weight: 400;
    color: #ffffff;
}

button.button-cashout .content-amount {
    display: flex;
    align-items: center;
    margin-left: 11px;
}

button.button-cashout .content-amount img {
    width: 20px !important;
    height: 20px;
    margin-right: 6px;
}

@container main (max-width: 768px) {
    .title {
        display: none;
    }

    .mines .container-actions {
        margin-right: 16px;
        margin-left: 16px;
    }

    .mines .container-actions {
        width: calc(100% - 32px);
        height: auto;
        margin-top: 15px;
        padding: 15px 14px;
        border-radius: 10px;
    }
}

@container main (max-width: 425px) {
    .mines .container-actions {
        width: 100%;
        height: auto;
        margin-top: 15px;
        padding: 15px 14px;
        border-radius: 10px;
    }

    .title {
        margin-bottom: 0px;
    }

    .mines .input-title {
        font-size: 11px;
    }

    .mines .input-content {
        margin-top: 2px;
    }

    .mines .input-content img {
        width: 16px;
    }

    .mines .input-content input {
        height: 47px;
        padding: 0 160px 0 40px;
        font-size: 12px;
    }

    .mines .content-buttons button {
        margin: 0 12px;
        font-size: 12px;
    }

    .mines .controls-mines {
        margin-top: 10px;
    }

    .mines .mines-title {
        font-size: 11px;
    }

    .mines .mines-content {
        margin-top: 2px;
    }

    .mines .content-input img {
        width: 20px;
        height: 20px;
        left: 16px;
    }

    .mines .content-input span {
        right: 16px;
        font-size: 12px;
    }

    .mines .content-input input {
        height: 47px;
        padding: 0 45px;
        border-radius: 8px;
        font-size: 12px;
    }

    .mines .content-actions {
        margin-top: 8px;
    }

    .mines .content-actions button {
        width: calc(25% - 5px);
        height: 30px;
        margin-right: 6px;
        font-size: 12px;
    }

    .mines .controls-bet {
        margin-top: 15px;
    }

    .mines .controls-bet button.button-cashout img {
        width: 18px;
        margin-left: 10px;
    }

    .mines .controls-bet button.button-cashout .button-amount {
        margin-left: 10px;
        font-size: 11px;
    }

    .mines .controls-bet button.button-cashout .button-amount span {
        font-size: 13px;
    }

    .mines .actions-info {
        margin-top: 17px;
    }

    .mines .actions-info a.link-fair,
    .mines .actions-info button.button-sound {
        width: calc(50% - 8px);
        height: 37px;
        font-size: 12px;
    }
}
</style>
