<template>
    <div class="box-level" v-bind:class="rewardsGetRakebackInfo + '-color'">
        <svg fill="none" viewBox="0 0 24 24" role="img" xmlns="http://www.w3.org/2000/svg">
            <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
            <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
                <title>V icon</title>
                <path
                    d="M23.474,0.159L17.08,0.775c-0.406,0.039-0.844,0.383-0.978,0.768l-4.092,11.749L7.898,1.542 C7.764,1.158,7.325,0.814,6.92,0.775L0.526,0.159C0.121,0.12-0.096,0.399,0.041,0.783L8.085,23.15 c0.138,0.383,0.581,0.695,0.988,0.695h6.223h0.039c0.073,0,0.134-0.02,0.179-0.055c0.124-0.062,0.231-0.169,0.275-0.292 l0.039-0.108l8.13-22.607C24.096,0.399,23.879,0.12,23.474,0.159z">
                </path>
            </g>
        </svg>
        {{ level }}
    </div>
</template>

<script>
export default {
    name: 'BoxLevel',
    props: ['level', 'color'],
    computed: {
        rewardsGetRakebackInfo() {
            const ranges = [
                [1, 5, 'Bronze', 0.25], [5, 11, 'Silver', 0.3], [11, 21, 'Gold', 0.35],
                [21, 31, 'Platinum', 0.4], [31, 41, 'Sapphire', 0.45], [41, 51, 'Ruby', 0.5],
                [51, 61, 'Emerald', 0.55], [61, 71, 'Diamond', 0.6], [71, 81, 'Obsidian', 0.65],
                [81, 91, 'Mythic', 0.7], [91, 101, 'Divine', 0.75]
            ];
            return ranges.find(([min, max]) => this.level >= min && this.level < max)?.slice(2, 3).toString() || null;
        },
    },
}
</script>

<style scoped>
.box-level {
    height: 19px;
    display: flex;
    justify-content: center;
    align-items: center;
    margin-left: 10px;
    padding: 0 5px;
    font-size: 12px;
    color: #fff;
    border-radius: 5px;
    background: #BDB1D1;
    background: linear-gradient(180deg, #0d0d0d 0%, #33717a 100%);
    /* border: 0.1px solid #3a7e88; */
    box-shadow: 0px 2.11px 0px 0px #a7a5a826;
}

.box-level svg {
    width: 11px;
    margin-right: 1px;
    margin-bottom: 1px;
    fill: #fffcfc
}

/* 
.box-level.Bronze-color {
    background: linear-gradient(180deg, #6B4C3B 0%, #0d49b8 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Silver-color {
    background: linear-gradient(180deg, #7E8AA2 0%, #4a5a6a 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Gold-color {
    background: linear-gradient(180deg, #BFA243 0%, #8c6b1f 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Platinum-color {
    background: linear-gradient(180deg, #8DA0A6 0%, #5b6a6e 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Sapphire-color {
    background: linear-gradient(180deg, #004E7C 0%, #00365a 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Ruby-color {
    background: linear-gradient(180deg, #8B1E3F 0%, #6c141f 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Emerald-color {
    background: linear-gradient(180deg, #046A38 0%, #034d2e 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Diamond-color {
    background: linear-gradient(180deg, #A1C3D1 0%, #8aa3a9 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Obsidian-color {
    background: linear-gradient(180deg, #2E2F30 0%, #1e1f20 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Mythic-color {
    background: linear-gradient(180deg, #6A3E7E 0%, #4f2b55 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
}

.box-level.Divine-color {
    background: linear-gradient(180deg, #D9CBA3 0%, #be9f7a 100%);
    box-shadow: 0px 2.11px 0px 0px #05b1b126;
} */


.box-level.Bronze-color {
    background: #6B4C3B;
}

.box-level.Silver-color {
    background: #7E8AA2;
}

.box-level.Gold-color {
    background: #BFA243;
}

.box-level.Platinum-color {
    background: #8DA0A6;
}

.box-level.Sapphire-color {
    background: #004E7C;
}

.box-level.Ruby-color {
    background: #8B1E3F;
}

.box-level.Emerald-color {
    background: #046A38;
}

.box-level.Diamond-color {
    background: #A1C3D1;
}

.box-level.Obsidian-color {
    background: #2E2F30;
}

.box-level.Mythic-color {
    background: #6A3E7E;
}

.box-level.Divine-color {
    background: #D9CBA3;
}
</style>