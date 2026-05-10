<template>
    <div class="element-cases">

        <transition-group class="cases-stack" name="list" tag="div">
            <button class="case-box" v-for="(box, index) in battlesGetBoxes" v-bind:key="box.pos" v-on:click="
                battlesBoxButton(box.box)" v-bind:class="{ 'active': index + 1 === battlesGetRound }">
                <img v-bind:src="unboxImagePath + '/public/img/' + box.box.slug + '.webp'" />
            </button>
        </transition-group>

        <div class="case-mask">
            <div class="case-mask-back"></div>
            <!-- <div class="case-mask-bottom"></div> -->
        </div>
        <!-- <div v-if="game !== null && ['rolling', 'completed'].includes(game.state) === true" class="case-mask">
            <div class="case-mask-back"></div>
            <div class="case-mask-bottom"></div>
        </div> -->
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import IconCheckGradient from '@/components/icons/IconCheckGradient';

export default {
    name: 'BattlesGameBoxes',
    components: {
        IconCheckGradient
    },
    props: ['game', 'boxes'],
    data() {
        return {
            unboxImagePath: process.env.VUE_APP_BACKEND_URL,
        }
    },
    methods: {
        ...mapActions([
            'modalsSetShow',
            'modalsSetData'
        ]),
        battlesBoxButton(box) {
            this.modalsSetData({ box: box });
            this.modalsSetShow('Box');
        },

    },
    computed: {
        ...mapGetters([
            'battlesGameData'
        ]),
        battlesGetRound() {
            let round = 1;

            if (this.game !== null && this.game.bets[0].outcomes !== undefined && this.game.bets[0].outcomes.length >= 1) {
                round = this.game.bets[0].outcomes.length;
            }
            return round;
        },
        battlesGetBoxes() {
            let pos = 0;
            let boxes = [];

            if (this.game !== null) {
                for (const box of this.game.boxes) {
                    for (let i = 0; i < box.count; i++) {
                        boxes.push({ pos: pos, box: box.box });
                        pos = pos + 1;
                    }
                }
            }

            // return boxes.slice(this.battlesGetRound - 1, this.battlesGetRound + 11);
            return boxes;
        }
    },
    watch: {
        'game.state': {
            handler(data, dataOld) {
                const casesStack = document.querySelector('.cases-stack');


                if (this.game.state === 'rolling' || this.game.state === 'completed') {
                    if (casesStack && this.battlesGetRound > 1) {
                        casesStack.style.position = 'relative';
                        let moveStack = -70 * (this.battlesGetRound - 1) - 31;
                        casesStack.style.transform = `translateX(${moveStack}px)`;
                    }
                }
                else if (this.game.state === 'completed') {
                    casesStack.style.transform = 'translateX(-31px)';
                }
            },
            deep: true,
        },
    }
}
</script>

<style scoped>
.element-cases {

    width: 334px;
    height: 100%;
    /* background: #18262A; */
    border-radius: 10px;
    overflow-x: hidden;
    position: relative;
}

.cases-stack {
    min-width: 5000px;
    gap: 8px;
    left: 50%;
    transform: translateX(-31px);
    height: 100%;
    display: flex;
    align-items: center;
    /* padding: 5px 0px !important; */
    position: relative;
    transition: all 0.3s ease-out;
    z-index: 2;
}



.cases-stack .list-move,
.cases-stack .list-leave-active {
    transition: all 0.3s;
}

.cases-stack .list-leave-active {
    position: absolute;
    bottom: 10px;
}

.cases-stack .list-leave-to {
    transform: translateX(-70px);
}


.cases-stack .case-box {
    width: 62px;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    z-index: 2;
    border-radius: 10px;
}

.cases-stack .case-box img {
    width: 57px;
    z-index: 2;
}

.cases-stack .case-box.active {
    scale: 1.2;
    height: 100%;
    background: linear-gradient(180deg, rgba(255, 188, 0, 0) 20%, rgba(255, 188, 0, 0.18) 100%);
    z-index: 2;
}


.element-cases .case-mask {
    position: absolute;
    left: 50%;
    top: 0px;
    bottom: 0px;
    transform: translateX(-50%);
    width: 73px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 5px;
    overflow: hidden;
    z-index: 1;
}

.element-cases .case-mask-back {
    width: 100%;
    height: 100%;
    background-color: rgba(255, 188, 0, 0.06);
    border-radius: 5px;
    border: 1px solid rgba(255, 188, 0, 0.35);
    z-index: 1;
}

.element-cases .case-mask-bottom {
    position: absolute;
    bottom: 0px;
    width: 35px;
    height: 4px;
    background-color: #9ff153;
    border-top-left-radius: 100%;
    border-top-right-radius: 100%;
    z-index: 1000;
}

@media only screen and (max-width: 700px) {

    .element-cases {
        grid-column: 1/4
    }

}
</style>