<template>
    <div ref="unbox-spinner" class="cases-spinner" v-bind:class="['spinner-' + unboxCount]">
        <div v-for="i in unboxCount" v-bind:key="i" v-bind:ref="'spinner-' + i" class="spinner-element">
            <UnboxReel v-bind:ref="'reel-' + i" v-bind:style="unboxReelStyle" v-bind:reel="unboxReels[i]"
                v-bind:pos="unboxReelsPos" v-bind:running="unboxRunning" />
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import UnboxReel from '@/components/gameUnbox/UnboxReel';

export default {
    name: 'UnboxSpinner',
    components: {
        UnboxReel
    },
    data() {
        return {
            unboxReelsSpinTimeout: null,
            unboxReelsPosRepeater: null,
            unboxReelsPos: 20,
            unboxReels: {
                1: [],
                2: [],
                3: [],
                4: []
            },
            unboxReelStyle: { transform: 'translateX(2535px) translateY(0px)', transition: 'none' }
        }
    },
    methods: {
        ...mapActions([
            'unboxSetRunnning',
            'unboxSetDemoGames'
        ]),
        unboxGetItemsFormated(items) {
            let pos = 0;

            for (let item of items) {
                pos = pos + item.tickets;

                if (pos < 1000 - 1) { item.color = 'yellow'; }
                else if (pos < 5000 - 1) { item.color = 'red'; }
                else if (pos < 20000 - 1) { item.color = 'green'; }
                else if (pos < 50000 - 1) { item.color = 'purple'; }
                else { item.color = 'blue'; }
            }

            return items;
        },
        unboxGetOutcomeItem(game) {
            let outcomeItem = null;
            if (this.unboxDemoGames) {
                let pos = 0;
                for (const item of this.unboxGetItemsFormated(this.unboxBoxData.box.items)) {
                    pos = pos + item.tickets;
                    if (game.outcome <= pos) { outcomeItem = item; break; }
                }
            }
            else {
                for (const item of this.unboxGetItemsFormated(this.unboxBoxData.box.items)) {
                    if (game.payout === item.item.amountFixed) { outcomeItem = item; break; }
                }
            }

            return outcomeItem;
        },
        unboxGetReelsPos() {
            const offset = this.unboxCount === 1 ?
                this.$refs['reel-1'][0].$el.getBoundingClientRect().left + (this.$refs['reel-1'][0].$el.getBoundingClientRect().width / 2) - (this.$refs['unbox-spinner'].getBoundingClientRect().width / 2) - this.$refs['unbox-spinner'].getBoundingClientRect().left :
                this.$refs['reel-1'][0].$el.getBoundingClientRect().top + (this.$refs['reel-1'][0].$el.getBoundingClientRect().height / 2) - (this.$refs['unbox-spinner'].getBoundingClientRect().height / 2) - this.$refs['unbox-spinner'].getBoundingClientRect().top;
            const pos = this.unboxCount === 1 ?
                Math.round(Math.abs(offset - 2535) / 130) + 20 :
                Math.round(Math.abs(offset + 2450.5) / 125) + 20;

            if (this.unboxReelsPos !== pos) {
                this.unboxReelsPos = pos;

                if (this.unboxRunning === true) {
                    this.soundTick.volume = this.soundVolume;
                    this.soundTick.currentTime = 0;
                    this.soundTick.play();
                }
            }

            this.unboxReelsPosRepeater = requestAnimationFrame(this.unboxGetReelsPos);
        },
        unboxAddReels() {
            let items = this.unboxGetItems;
            this.unboxReels = { 1: [], 2: [], 3: [], 4: [] };

            for (const reel of Object.keys(this.unboxReels)) {
                for (let i = 0; i < 80; i++) { this.unboxReels[reel].push(items[Math.floor(Math.random() * items.length)]); }
            }
        }
    },
    computed: {
        ...mapGetters([
            'soundVolume',
            'soundTick',
            'soundUnbox',
            'generalTimeDiff',
            'unboxCount',
            'unboxRunning',
            'unboxGames', ,
            'unboxDemoGames',
            'unboxBoxData',
            'rakebackData'
        ]),
        unboxGetItems() {
            let items = [];
            for (let item of this.unboxGetItemsFormated(this.unboxBoxData.box.items)) {
                const count = Math.floor(item.tickets / 1000);
                for (let i = 0; i < (count <= 0 ? 1 : count); i++) { items.push(item); }
            }

            return items;
        }
    },
    watch: {
        'unboxCount': {
            handler() {
                this.unboxReelsPos = 20;

                if (this.unboxCount === 1) { this.unboxReelStyle = { transform: 'translateX(2535px) translateY(0px)', transition: 'none' }; }
                else { this.unboxReelStyle = { transform: 'translateX(0px) translateY(-2450.5px)', transition: 'none' }; }
            }
        },
        'unboxGames': {
            deep: true,
            handler(data, dataOld) {
                if (this.unboxGames.length >= 1) {
                    if (dataOld.length !== 0) { this.unboxAddReels(); }
                    this.unboxGetReelsPos();

                    for (const [index, game] of this.unboxGames.entries()) {
                        if (this.unboxCount === 1) { this.unboxReelStyle = { transform: 'translateX(2535px) translateY(0px)', transition: 'none' }; }
                        else { this.unboxReelStyle = { transform: 'translateX(0px) translateY(-2450.5px)', transition: 'none' }; }

                        this.unboxReels[index + 1][60] = this.unboxGetOutcomeItem(game);

                        setTimeout(() => {
                            const timeEnding = new Date(game.updatedAt).getTime() + 5000;
                            let timeLeft = timeEnding - (new Date().getTime() + (game.demo !== true ? this.generalTimeDiff : 0));
                            timeLeft = timeLeft > 0 ? timeLeft : 0;
                            if (this.unboxCount === 1) {
                                this.unboxReelStyle = { transform: 'translateX(-' + (2612.5 + (105 / 8) * Math.floor(Math.random() * (7 - 1 + 1)) + 1) + 'px) translateY(0px)', transition: 'transform ' + timeLeft / 1000 + 's cubic-bezier(0.1, 0, 0.2, 1)' };
                            } else {
                                this.unboxReelStyle = { transform: 'translateX(0px) translateY(-' + (7398 + (105 / 8) * Math.floor(Math.random() * (7 - 1 + 1)) + 1) + 'px)', transition: 'transform ' + timeLeft / 1000 + 's cubic-bezier(0.1, 0, 0.2, 1)' };
                            }

                            this.unboxReelsSpinTimeout = setTimeout(() => {
                                if (this.unboxCount === 1) {
                                    this.unboxReelStyle = { transform: 'translateX(-2665px) translateY(0px)', transition: 'transform 0.25s cubic-bezier(0.1, 0, 0.2, 1)' };
                                } else {
                                    this.unboxReelStyle = { transform: 'translateX(0px) translateY(-7488.5px)', transition: 'transform 0.25s cubic-bezier(0.1, 0, 0.2, 1)' };
                                }

                                cancelAnimationFrame(this.unboxReelsPosRepeater);
                                setTimeout(() => {
                                    this.unboxSetRunnning(false);
                                    this.unboxSetDemoGames(false);
                                    this.rakebackData.freeCaseClaimed = false;
                                    this.rakebackData.ClaimedCaseId = '';

                                    this.soundUnbox.volume = this.soundVolume;
                                    this.soundUnbox.currentTime = 0;
                                    this.soundUnbox.play();
                                }, 250);
                            }, timeLeft + 100);
                        }, 250);
                    }
                }
            }
        }
    },
    created() {
        this.unboxAddReels();
    },
    beforeDestroy() {
        this.unboxSetRunnning(false);
        this.unboxSetDemoGames(false);
        this.rakebackData.freeCaseClaimed = false;
        this.rakebackData.ClaimedCaseId = '';
        clearTimeout(this.unboxReelsSpinTimeout);
        cancelAnimationFrame(this.unboxReelsPosRepeater);
    }
}
</script>

<style scoped>
.cases-spinner {
    width: 100%;
    height: 320px;
    position: relative;
    display: flex;
    margin-top: 16px;
    border-radius: 18px;

    background: #0d0d0d;
}

.cases-spinner:before {
    content: "";
    width: 0;
    height: 0;
    position: absolute;
    top: 0;
    left: 50%;
    transform: translate(-50%);
    border-left: 8px solid transparent;
    border-right: 8px solid transparent;
    border-top: 11px solid #ffbc00
}

.cases-spinner.spinner-2:before,
.cases-spinner.spinner-3:before,
.cases-spinner.spinner-4:before {
    top: 50%;
    left: 0;
    transform: translateY(-50%);
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-left: 11px solid #ffbc00
}

.cases-spinner:after {
    content: "";
    width: 0;
    height: 0;
    position: absolute;
    bottom: 0;
    right: 50%;
    transform: translate(50%);
    border-bottom: 11px solid #ffbc00;
    border-left: 8px solid transparent;
    border-right: 8px solid transparent
}

.cases-spinner.spinner-2:after,
.cases-spinner.spinner-3:after,
.cases-spinner.spinner-4:after {
    bottom: 50%;
    right: 0;
    transform: translateY(50%);
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-right: 11px solid #ffbc00
}

.cases-spinner .spinner-element {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    border-right: 1px solid #1952437e;
    overflow: hidden
}

.cases-spinner .spinner-element:last-child {
    border-right: none
}

.cases-spinner.spinner-2 .spinner-element {
    width: 50%
}

.cases-spinner.spinner-3 .spinner-element {
    width: 33.33%
}

.cases-spinner.spinner-4 .spinner-element {
    width: 25%
}

/* Mobile: wrap 3/4-spin reels into 2-per-row.
   3 spins → 2 + 1; 4 spins → 2 + 2. Each reel keeps its 320px height.
   Do NOT apply to spinner-2 — it already fits one row at 50%/50%, and
   adding `flex-wrap` + `height: auto` subtly changes the spinner's
   bounding-rect height, which breaks the reel's spin-position math. */
@media (max-width: 768px) {
    .cases-spinner.spinner-3,
    .cases-spinner.spinner-4 {
        flex-wrap: wrap;
        height: auto;
    }

    .cases-spinner.spinner-3 .spinner-element,
    .cases-spinner.spinner-4 .spinner-element {
        width: 50%;
        height: 320px;
        border-right: none;
    }

    /* Vertical divider between left + right reels */
    .cases-spinner.spinner-3 .spinner-element:nth-child(odd):not(:last-child),
    .cases-spinner.spinner-4 .spinner-element:nth-child(odd) {
        border-right: 1px solid rgba(255, 255, 255, 0.08);
    }

    /* Horizontal divider between row 1 and row 2 */
    .cases-spinner.spinner-3 .spinner-element:nth-child(-n+2),
    .cases-spinner.spinner-4 .spinner-element:nth-child(-n+2) {
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    /* Original side markers were anchored to one row; hide on wrapped multi-spin */
    .cases-spinner.spinner-3:before,
    .cases-spinner.spinner-4:before,
    .cases-spinner.spinner-3:after,
    .cases-spinner.spinner-4:after {
        display: none;
    }
}
</style>