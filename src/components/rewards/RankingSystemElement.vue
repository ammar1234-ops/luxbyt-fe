<template>
    <div class="rewards-box-element">
        <div class="element-state" v-bind:class="{
            'bronze-color': rankingInfo.name === 'bronze',
            'silver-color': rankingInfo.name === 'silver',
            'gold-color': rankingInfo.name === 'gold',
            'platinum-color': rankingInfo.name === 'platinum',
            'sapphire-color': rankingInfo.name === 'sapphire',
            'ruby-color': rankingInfo.name === 'ruby',
            'emerald-color': rankingInfo.name === 'emerald',
            'diamond-color': rankingInfo.name === 'diamond',
            'obsidian-color': rankingInfo.name === 'obsidian',
            'mythic-color': rankingInfo.name === 'mythic',
            'divine-color': rankingInfo.name === 'divine'
        }">{{ rankingInfo.name }}</div>
        <div class="element-name">
            <div class="name-inner">Level {{ rankingInfo.minLevel }} - {{ rankingInfo.maxLevel }}</div>
        </div>

        <div class="inner-bar">
            <div class="bar-progress" v-bind:style="{ 'width': getRankingStatus + '%' }"></div>
        </div>
        <div class="element-info">
            <p>- Rakeback: {{ rankingInfo.percentage }}%</p>
            <p v-if="rankingInfo.name !== 'bronze'">- Daily {{ rankingInfo.name.charAt(0).toUpperCase() +
                rankingInfo.name.slice(1) }} Case</p>
            <p v-if="rankingInfo.name !== 'bronze' && rankingInfo.name !== 'silver'">- Weekly
                {{ rankingInfo.name.charAt(0).toUpperCase() + rankingInfo.name.slice(1) }} Case</p>
            <p v-if="rankingInfo.name !== 'bronze' && rankingInfo.name !== 'silver' && rankingInfo.name !== 'gold'">-
                Monthly {{ rankingInfo.name.charAt(0).toUpperCase() + rankingInfo.name.slice(1) }} Case</p>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
export default {
    name: 'RankingSystemElement',
    props: [
        'rankingInfo',
    ],
    data() {
        return {
            unboxImagePath: process.env.VUE_APP_BACKEND_URL
        }
    },
    methods: {

    },
    computed: {
        ...mapGetters([
            'rakebackData',
            'authUser',
        ]),
        getRankingProgress() {
            let progress = 0;

            if (this.rankingInfo !== null) { progress = this.getRankingStatus; }

            return progress;
        },
        getRankingStatus() {
            let status = 0;

            if (this.authUser && this.authUser?.user?.xp) {
                const xp = this.authUser.user.xp;

                if (xp >= 100000 && this.rankingInfo.name === "bronze") {
                    if (xp >= 21599999) {
                        status = 100;
                        return status;
                    } else {
                        status = xp / 21599999 * 100;
                    }
                } else if (xp >= 21600000 && this.rankingInfo.name === "silver") {
                    if (xp >= 133099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 21600000) / (133099999 - 21600000) * 100;
                    }
                } else if (xp >= 133100000 && this.rankingInfo.name === "gold") {
                    if (xp >= 926099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 133100000) / (926099999 - 133100000) * 100;
                    }
                } else if (xp >= 926100000 && this.rankingInfo.name === "platinum") {
                    if (xp >= 2979099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 926100000) / (2979099999 - 926100000) * 100;
                    }
                } else if (xp >= 2979100000 && this.rankingInfo.name === "sapphire") {
                    if (xp >= 6892099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 2979100000) / (6892099999 - 2979100000) * 100;
                    }
                } else if (xp >= 6892100000 && this.rankingInfo.name === "ruby") {
                    if (xp >= 13265099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 6892100000) / (13265099999 - 6892100000) * 100;
                    }
                } else if (xp >= 13265100000 && this.rankingInfo.name === "emerald") {
                    if (xp >= 22698099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 13265100000) / (22698099999 - 13265100000) * 100;
                    }
                } else if (xp >= 22698100000 && this.rankingInfo.name === "diamond") {
                    if (xp >= 35791099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 22698100000) / (35791099999 - 22698100000) * 100;
                    }
                } else if (xp >= 35791100000 && this.rankingInfo.name === "obsidian") {
                    if (xp >= 53144099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 35791100000) / (53144099999 - 35791100000) * 100;
                    }
                } else if (xp >= 53144100000 && this.rankingInfo.name === "mythic") {
                    if (xp >= 75357099999) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 53144100000) / (75357099999 - 53144100000) * 100;
                    }
                } else if (xp >= 75357100000 && this.rankingInfo.name === "Divine") {
                    if (xp >= 100000000000) {
                        status = 100;
                        return status;
                    } else {
                        status = (xp - 75357100000) / (100000000000 - 75357100000) * 100;
                    }
                }


            }

            return status;
        },
    },
}
</script>

<style scoped>
.rewards-box-element {
    /* flex: 0 0 calc(250px + 20px); */
    /* Adjust width for 4 items */
    min-width: 250px;
    max-width: 250px;
    width: 250px;
    height: auto;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 22px 10px 10px 10px;
    background: #151A23;
    box-shadow: 0px 6px 10px #F1F1F126;
    z-index: 1;
}

.rewards-box-element .element-state {
    width: 100%;
    height: 21px;
    position: absolute;
    display: flex;
    justify-content: center;
    align-items: center;
    top: -10px;
    left: 50%;
    transform: translate(-50%, 0);
    text-transform: uppercase;
    font-size: 11px;
    font-weight: 700;
    color: #fff;
    /* background: #9D6B26;
        clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 25%, 100% 75%, calc(100% - 4px) 100%, 4px 100%, 0 75%, 0 25%); */
}

.bronze-color {
    background-color: #6B4C3B;
    /* Rich Bronze */
    color: #F5F0E6;
    /* Soft Ivory */
}

.silver-color {
    background-color: #7E8AA2;
    /* Steel Blue Silver */
    color: #FFFFFF;
    /* White */
}

.gold-color {
    background-color: #BFA243;
    /* Warm Antique Gold */
    color: #2B1B00;
    /* Dark Brown */
}

.platinum-color {
    background-color: #8DA0A6;
    /* Cool Slate Platinum */
    color: #1C1C1C;
    /* Almost Black */
}

.sapphire-color {
    background-color: #004E7C;
    /* Deep Sapphire Blue */
    color: #E6E6E6;
    /* Light Gray */
}

.ruby-color {
    background-color: #8B1E3F;
    /* Dark Ruby Red */
    color: #F9F6F2;
    /* Off White */
}

.emerald-color {
    background-color: #046A38;
    /* Deep Emerald Green */
    color: #E3F6E3;
    /* Pale Mint */
}

.diamond-color {
    background-color: #A1C3D1;
    /* Muted Diamond Blue */
    color: #2C3E50;
    /* Dark Slate */
}

.obsidian-color {
    background-color: #2E2F30;
    /* Matte Obsidian Black */
    color: #D9D9D9;
    /* Light Silver */
}

.mythic-color {
    background-color: #6A3E7E;
    /* Royal Purple Mythic */
    color: #F0E9F4;
    /* Lavender Mist */
}

.divine-color {
    background-color: #D9CBA3;
    /* Soft Gold Divine */
    color: #3B2E00;
    /* Dark Mustard */
}

.rewards-box-element .element-name {
    width: 100%;
    height: 32px;
    position: relative;
    padding: 1px;
    z-index: 1;
}

.rewards-box-element .element-name:before {
    content: '';
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    clip-path: polygon(6px 0, calc(100% - 6px) 0, 100% 25%, 100% 75%, calc(100% - 6px) 100%, 6px 100%, 0 75%, 0 25%);
    z-index: -1;
}

.rewards-box-element .element-name:after {
    content: '';
    width: calc(100% - 2px);
    height: calc(100% - 2px);
    position: absolute;
    top: 1px;
    left: 1px;
    background-color: #9D6B26;
    clip-path: polygon(6px 0, calc(100% - 6px) 0, 100% 25%, 100% 75%, calc(100% - 6px) 100%, 6px 100%, 0 75%, 0 25%);
    z-index: -1;
}

.rewards-box-element .name-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    font-weight: 600;
    color:#0D1318;
    background: #1D659F14,
        linear-gradient(223deg, #051D3059 0%, #1F63991A 50%, #051D3059 100%);
    clip-path: polygon(6px 0, calc(100% - 6px) 0, 100% 25%, 100% 75%, calc(100% - 6px) 100%, 6px 100%, 0 75%, 0 25%);
}

.rewards-box-element .inner-bar {
    width: 85%;
    height: 5px;
    display: flex;
    align-items: center;
    margin-top: 18px;
    border-radius: 2px;
    border: 1px solid #82C0E90D;
    background: #C6DBE90D;
}

.rewards-box-element .bar-progress {
    display: block;
    height: 5px;
    border-radius: 2px;
    background: #fda80e;
}

.rewards-box-element .element-image {
    height: 104px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.rewards-box-element .element-image img {
    width: 130px;
}

.rewards-box-element .element-info {
    margin-top: 18px;
    font-size: 14px;
    color: #CFCACA;
    justify-content: center;
    vertical-align: baseline;
}
</style>