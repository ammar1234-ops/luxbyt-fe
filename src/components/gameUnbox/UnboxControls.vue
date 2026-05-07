<template>
    <div class="cases-controls">
        <div class="controls-count">
            <button v-on:click="unboxSetCount(1)" v-bind:class="{ 'button-active': unboxCount === 1 }"
                v-bind:disabled="socketSendLoading !== null || unboxRunning === true">1</button>
            <button v-if="!checkFreeCase" v-on:click="unboxSetCount(2)"
                v-bind:class="{ 'button-active': unboxCount === 2 }"
                v-bind:disabled="socketSendLoading !== null || unboxRunning === true">2</button>
            <button v-if="!checkFreeCase" v-on:click="unboxSetCount(3)"
                v-bind:class="{ 'button-active': unboxCount === 3 }"
                v-bind:disabled="socketSendLoading !== null || unboxRunning === true">3</button>
            <button v-if="!checkFreeCase" v-on:click="unboxSetCount(4)"
                v-bind:class="{ 'button-active': unboxCount === 4 }"
                v-bind:disabled="socketSendLoading !== null || unboxRunning === true">4</button>
        </div>

        <div class="controls-bet">
            <button v-on:click="unboxBetButton()" class="button-open"
                v-bind:disabled="socketSendLoading !== null || unboxRunning === true">
                Open Case
                <img v-if="!checkFreeCase" src="@/assets/img/coins.webp" alt="coins-image">
                <div v-if="unboxBoxData.box !== null && !checkFreeCase" class="button-amount">
                    <span>{{ unboxFormatValue(unboxBoxData.box.amount * unboxCount).split('.')[0] }}</span>.{{
                        unboxFormatValue(unboxBoxData.box.amount * unboxCount).split('.')[1] }}
                </div>
            </button>
            <button v-on:click="unboxDemoButton()" class="button-demo"
                v-bind:disabled="socketSendLoading !== null || unboxRunning === true">DEMO SPIN</button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'UnboxControls',
    methods: {
        ...mapActions([
            'notificationShow',
            'unboxSetCount',
            'unboxSetRunnning',
            'unboxSetDemoGames',
            'unboxSetGames',
            'unboxSendBetSocket',
            'unboxSendBetFreeCaseSocket'
        ]),
        unboxFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        },
        unboxBetButton() {
            if (this.authUser.user === null) {
                this.notificationShow({ type: 'error', message: 'Please sign in to perform this action.' });
                return;
            }

            if (this.checkFreeCase) {
                const data = { boxId: this.unboxBoxData.box._id, unboxCount: 1 };
                this.unboxSendBetFreeCaseSocket(data);
            } else {
                const data = { boxId: this.unboxBoxData.box._id, unboxCount: this.unboxCount };
                this.unboxSendBetSocket(data);
            }
        },
        unboxDemoButton() {
            let games = [];

            for (let i = 0; i < this.unboxCount; i++) {
                games.push({ demo: true, outcome: Math.floor(Math.random() * (100000 - 1 + 1)) + 1, updatedAt: new Date() });
            }
            this.unboxSetDemoGames(true);
            this.unboxSetRunnning(true);
            this.unboxSetGames(games);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'authUser',
            'unboxCount',
            'unboxRunning',
            'unboxBoxData',
            'rakebackData'
        ]),
        checkFreeCase() {
            if (this.unboxBoxData && this.unboxBoxData.box && this.rakebackData) {
                return this.rakebackData.freeCaseClaimed &&
                    this.rakebackData.ClaimedCaseId === this.unboxBoxData.box._id;
            }
            return false;
        }
    }
}
</script>

<style scoped>
.cases-controls {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;
}

.cases-controls .controls-bet,
.cases-controls .controls-count {
    display: flex;
    align-items: center
}

.cases-controls .controls-count button {
    width: 46px;
    height: 46px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-right: 12px;
    border-radius: 5px;
    font-size: 14px;
  
    color: #ffbc00;

    background: #0d0d0d;
}

.cases-controls .controls-count button:hover,
.cases-controls .controls-count button.button-active {
    color: #fff;
    background: #1a1a1a;
}

.cases-controls button.button-demo,
.cases-controls button.button-open {
    height: 46px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 16px;
    border-radius: 5px;
    font-size: 14px;
  
    color: #fff;
    transition: all .3s ease
}

.cases-controls button.button-open {
    height: 44px;
    /* height: 70px; */
    /* min-width: 300px; */
    display: flex;
    justify-content: center;
    align-items: center;
    margin-left: 16px;
    padding: 0 16px;
    border-radius: 5px;
    font-size: 14px;
    font-weight: 500;
    color: #eee;
    background:#0d0d0d;
    box-shadow: 0px 0px 10.6469px 3.19407px#0D1318;
    /* border-radius: 13px; */
    transition: all 0.3s ease;
    /* font-size: 20.7px; */
    font-weight: 400;
    line-height: 27.01px;
    text-shadow: 0px 3.833px 3.833px #0000003B;
    /* gap: 8px; */
    margin-right: 12px;
}

.cases-controls button.button-open:hover {
    color: #fff;
    background: #1a1a1a;
}

.cases-controls button.button-open img {
    width: 21px;
    margin-left: 12px
}

.cases-controls button.button-open .button-amount {
    margin-left: 10px;
    font-size: 12px;
  
    color: #fff
}

.cases-controls button.button-open .button-amount span {
    font-size: 15px;
  
    color: #fff
}

.cases-controls button.button-demo {
    background: #0d0d0d;
}

.cases-controls button.button-demo:hover {
    color: #fff;
    ackground: #1a1a1a;
}

@container main (max-width: 750px) {
    .cases-controls {
        flex-direction: column
    }

    .cases-controls .controls-bet {
        margin-top: 12px
    }
}
</style>