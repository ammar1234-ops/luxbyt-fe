<template>
    <div class="box-level" v-bind:class="rewardsGetRakebackInfo + '-color'">
        <!-- <div class="box-level"> -->
        <!-- <svg width="10" height="10" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M1.64909 5.89005C1.64906 5.89001 1.64901 5.88994 1.64894 5.88986M4.12511 2.43694L4.16591 2.51596L4.26045 2.52913L6.01931 2.7741C6.03339 2.77631 6.04471 2.7788 6.05367 2.78123C6.04723 2.78982 6.03772 2.80078 6.02393 2.81404L4.75175 4.00245L4.68821 4.06179L4.70294 4.1437L5.00401 5.82037C5.00465 5.82562 5.00552 5.83715 5.00566 5.85716C5.00192 5.85539 4.99785 5.85333 4.99347 5.85093L4.99074 5.84944L4.98792 5.84802L3.41325 5.05515L3.32659 5.01149L3.23992 5.05515L1.66537 5.84802L1.66283 5.84933C1.65599 5.85289 1.64988 5.8558 1.64448 5.85812C1.64461 5.85661 1.64478 5.85478 1.645 5.85261C1.64583 5.84471 1.64715 5.83428 1.6491 5.82105L1.95029 4.1437L1.96502 4.06166L1.9013 4.0023L0.628314 2.8164C0.614833 2.8022 0.60548 2.79052 0.599121 2.78134C0.60812 2.77887 0.619561 2.77635 0.633854 2.7741L2.39279 2.52913L2.48733 2.51596L2.52813 2.43694L3.3172 0.908446L3.31814 0.90663L3.31902 0.904793C3.32166 0.899362 3.32419 0.894472 3.32664 0.890076C3.32908 0.894459 3.33162 0.899336 3.33422 0.904747L3.33513 0.906606L3.33607 0.908443L4.12511 2.43694Z"
                stroke="white" stroke-width="0.5" />
        </svg> -->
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
        {{ rewardsGetRakebackInfo }}
    </div>
</template>

<script>
export default {
    name: 'BoxLevel',
    props: ['level'],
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
}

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
}
</style>