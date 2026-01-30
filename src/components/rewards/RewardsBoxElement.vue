<template>
    <div class="rewards-box-element" :class="{ 'element-disabled': rewardsGetState !== 'ready' }"
        v-on:click="setFreeCase">

        <div class="element-image">
            <img v-bind:src="unboxImagePath + '/public/img/' + box.slug + '.webp'" />
            <!-- <img src="@/assets/img/billionaire.webp" alt="case" /> -->
        </div>

        <div class="element-name">
            <div class="name-inner">{{ getRankingName }}</div>
        </div>

        <div class="element-info">
            <div v-if="rewardsGetState === 'ready'" class="info-ready">READY TO OPEN</div>
            <div v-else-if="rewardsGetState === 'cooldown'" class="info-cooldown">
                {{ modalCountdownText }}
            </div>
            <div v-else class="info-locked">
                <svg viewBox="0 0 16 16" width="14" height="14">
                    <path fill="currentColor" fill-rule="evenodd"
                        d="M10 6h2V4a4 4 0 1 0-8 0v2h2V4a2 2 0 1 1 4 0v2ZM1.293 7.293A1 1 0 0 1 2 7h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V8a1 1 0 0 1 .293-.707Zm5.874 5.454a1.5 1.5 0 1 0 1.666-2.495 1.5 1.5 0 0 0-1.666 2.495Z"
                        clip-rule="evenodd"></path>
                </svg>
            </div>

        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
    name: 'RewardsBoxElement',
    props: [
        'cooldown',
        'locked',
        'box',
        'ranking',
        'expireAt'
    ],
    data() {
        return {
            unboxImagePath: process.env.VUE_APP_BACKEND_URL,
            modalCountdownText: null,
            modalCountdownRepeater: null
        }
    },
    methods: {
        setFreeCase() {

            if (this.rewardsGetState === 'ready') {
                this.rakebackData.freeCaseClaimed = true;
                this.rakebackData.ClaimedCaseId = this.box._id;

                this.$router.push('/cases/' + this.box._id);
            }
        },
        modalStartCountdown() {
            const timeExpire = new Date(this.authUser.user.vault[this.expireAt]).getTime();
            const timeLeft = (timeExpire - (new Date().getTime() + this.generalTimeDiff)) / 1000;

            let timeLeftHours = Math.floor(timeLeft / 3600);
            let timeLeftMinutes = Math.floor((timeLeft % 3600) / 60);
            let timeLeftSeconds = Math.floor(timeLeft % 60);

            timeLeftMinutes = timeLeftMinutes < 10 ? '0' + timeLeftMinutes : timeLeftMinutes;
            timeLeftSeconds = timeLeftSeconds < 10 ? '0' + timeLeftSeconds : timeLeftSeconds;

            if (timeLeft <= 0) { this.modalCountdownText = null; }
            else {
                this.modalCountdownText = timeLeftHours + ':' + timeLeftMinutes + ':' + timeLeftSeconds;


                this.modalCountdownRepeater = requestAnimationFrame(this.modalStartCountdown);
            }
        },
    },
    computed: {
        ...mapGetters(['rakebackData', 'authUser', 'generalTimeDiff']),
        rewardsGetState() {
            let state;

            if (this.ranking !== null && this.ranking[0] === this.getRankingName) {

                if (this.authUser.user.vault[this.expireAt] !== undefined) {
                    const currentTimeDiff = new Date() - new Date(this.authUser.user.vault[this.expireAt]);

                    if (this.expireAt === 'dailyCaseExpireAt' && currentTimeDiff > 1 * 24 * 60 * 60 * 1000) {
                        state = 'ready';
                    } else if (this.expireAt === 'weeklyCaseExpireAt' && currentTimeDiff > 7 * 24 * 60 * 60 * 1000) {
                        state = 'ready';
                    } else if (this.expireAt === 'monthlyCaseExpireAt' && currentTimeDiff > 30 * 24 * 60 * 60 * 1000) {
                        state = 'ready';
                    } else {
                        state = 'cooldown';
                    }
                } else {
                    state = 'ready';
                }
            } else {
                state = 'locked';
            }

            return state;
        },
        getRankingName() {
            switch (this.box.rewardRanking) {
                case 1:
                    return 'bronze';
                case 2:
                    return 'silver';
                case 3:
                    return 'gold';
                case 4:
                    return 'platinum';
                case 5:
                    return 'sapphire';
                case 6:
                    return 'ruby';
                case 7:
                    return 'emerald';
                case 8:
                    return 'diamond';
                case 9:
                    return 'obsidian';
                case 10:
                    return 'mythic';
                case 11:
                    return 'divine';
            }
        }
    },
    watch: {
        'authUser.user': {
            deep: true,
            handler() {
                if (this.authUser.user.vault[this.expireAt] !== undefined) { this.modalStartCountdown(); }
            }
        }
    },
    created() {
        if (this.authUser.user !== null) {
            if (this.authUser.user.vault[this.expireAt] !== undefined) { this.modalStartCountdown(); }
        }
    },
    beforeDestroy() {
        clearInterval(this.modalCountdownRepeater);
    }
}
</script>

<style scoped>
.rewards-box-element {
    min-width: 250px;
    max-width: 250px;
    width: 250px;
    height: auto;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 10px;
    background: linear-gradient(225deg, #0e262b 0%, #0d2b30 100%);
    box-shadow: 3px 3px 5px #F1F1F126;
    z-index: 1;
    cursor: pointer;
    transition: transform 0.3s;
}

.rewards-box-element:hover {
    transform: scale(1.02);
    /* Slightly enlarge on hover */
}

.rewards-box-element .element-name {
    width: 100%;
    height: 32px;
    display: flex;
    flex-direction: column;
    gap: 5px;
    position: relative;
    padding: 1px;
    z-index: 1;
}

.rewards-box-element .name-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    text-transform: uppercase;
}

.rewards-box-element .element-image {
    /* height: 135px; */
    display: flex;
    justify-content: center;
    align-items: center;
}

.rewards-box-element .element-image img {
    width: 240px;
}

.rewards-box-element .element-info {
    /* height: 42px; */
    display: flex;
    justify-content: center;
    align-items: flex-end;
}

.rewards-box-element .info-ready,
.rewards-box-element .info-cooldown span {
    font-size: 14px;
    font-weight: 600;
    background: linear-gradient(180deg, #ffffff 0%, #6CFFD3D9 33%, #08FF4C8C 66%, #7bff90 100%), #ffffff;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-fill-color: transparent;
}

.rewards-box-element .info-locked {
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: #FFFFFF59;
}

.rewards-box-element .info-cooldown {
    font-size: 14px;
    font-weight: 600;
    background: linear-gradient(180deg, #ffffff 0%, #6CFFD3D9 33%, #08FF4C8C 66%, #7bff90 100%), #ffffff;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-fill-color: transparent;
}

.rewards-box-element.element-disabled {
    background-color: #e0e0e0;
    opacity: 0.6;
    cursor: not-allowed;
    pointer-events: none;
    /* Crucial for preventing clicks */
}

@media only screen and (max-width: 1200px) {

    .rewards-box-element {
        width: calc(16.66% - 7.5px);
    }

    .rewards-box-element:nth-child(7n) {
        margin-right: 9px;
    }

    .rewards-box-element:nth-child(6n) {
        margin-right: 0;
    }

}

@media only screen and (max-width: 1050px) {

    .rewards-box-element {
        width: calc(20% - 7.2px);
    }

    .rewards-box-element:nth-child(6n) {
        margin-right: 9px;
    }

    .rewards-box-element:nth-child(5n) {
        margin-right: 0;
    }

}

@media only screen and (max-width: 800px) {

    .rewards-box-element {
        width: calc(25% - 6.75px);
    }

    .rewards-box-element:nth-child(5n) {
        margin-right: 9px;
    }

    .rewards-box-element:nth-child(4n) {
        margin-right: 0;
    }

}

@media only screen and (max-width: 650px) {

    .rewards-box-element {
        width: calc(33.33% - 6px);
    }

    .rewards-box-element:nth-child(4n) {
        margin-right: 9px;
    }

    .rewards-box-element:nth-child(3n) {
        margin-right: 0;
    }

}

@media only screen and (max-width: 500px) {

    .rewards-box-element {
        width: calc(50% - 4.5px);
    }

    .rewards-box-element:nth-child(3n) {
        margin-right: 9px;
    }

    .rewards-box-element:nth-child(2n) {
        margin-right: 0;
    }

}
</style>
