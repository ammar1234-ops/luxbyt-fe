<template>
    <div class="modal-fair">
        <button class="modal-close" v-on:click="closeFair()" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="fair-head">
            <div class="head-icon">
                <img src="@/assets/img/fair.png" alt="fair" />
            </div>
            <div class="head-text">
                <div class="head-eyebrow">Trust</div>
                <div class="head-title">Provably Fair</div>
            </div>
        </div>

        <p class="fair-info">
            Game results are pre-generated and we can prove it. Before each round we publish the hash of the
            server seed alongside the public seed. After the round, we reveal the server seed — compare it to
            the hash to verify fairness.
        </p>

        <div class="fair-nav">
            <button v-for="g in games" v-bind:key="g" v-on:click="modalSetGame(g)"
                v-bind:class="{ 'is-active': modalGame === g }">
                {{ g.toUpperCase() }}
            </button>
        </div>

        <div class="fair-content">
            <component v-bind:is="'Fair' + modalGame" />
        </div>
    </div>
</template>

<script>
import { mapActions } from "vuex";
import FairBlackjack from "@/components/fair/FairBlackjack";
import FairRoll from "@/components/fair/FairRoll";
import FairCrash from "@/components/fair/FairCrash";
import FairDuels from "@/components/fair/FairDuels";
import FairMines from "@/components/fair/FairMines";
import FairTowers from "@/components/fair/FairTowers";
import FairUnbox from "@/components/fair/FairUnbox";
import FairBattles from "@/components/fair/FairBattles";

export default {
    name: "ModalFair",
    components: {
        FairBlackjack,
        FairRoll,
        FairCrash,
        FairDuels,
        FairMines,
        FairTowers,
        FairUnbox,
        FairBattles,
    },
    data() {
        return {
            modalGame: "Blackjack",
            games: ["Blackjack", "Roll", "Crash", "Duels", "Mines", "Towers", "Battles", "Unbox"],
        };
    },
    methods: {
        ...mapActions(["modalsSetShow"]),
        modalSetGame(game) {
            this.modalGame = game;
        },
        closeFair() {
            this.modalsSetShow(null);
        },
    },
};
</script>

<style scoped>
.modal-fair {
    width: 720px;
    max-width: calc(100vw - 24px);
    position: relative;
    padding: 28px 26px 24px 26px;
    border-radius: var(--radius-modal);
    background: var(--grad-modal-glow), var(--grad-modal-bg);
    border: 1px solid var(--hairline);
    box-shadow: var(--shadow-modal);
    color: var(--text-main);
    display: flex;
    flex-direction: column;
    gap: 18px;
}

.modal-close {
    position: absolute;
    top: 14px;
    right: 14px;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-xs);
    background: var(--glass-bg-hover);
    border: 1px solid var(--glass-border-soft);
    color: var(--text-dim);
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
    z-index: 2;
}

.modal-close:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.10);
}

.fair-head {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-right: 48px;
}

.head-icon {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--radius-md);
    background: var(--grad-primary);
    box-shadow: var(--shadow-primary);
}

.head-icon img {
    width: 26px;
    height: 26px;
}

.head-text {
    flex: 1;
}

.head-eyebrow {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
    color: var(--primary);
}

.head-title {
    font-size: 22px;
    font-weight: 700;
    color: var(--text-main);
    line-height: 1.1;
    margin-top: 2px;
}

.fair-info {
    margin: 0;
    font-size: 13px;
    color: var(--text-dim);
    line-height: 1.55;
}

.fair-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding: 6px;
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
}

.fair-nav button {
    flex: 1;
    min-width: 80px;
    height: 36px;
    padding: 0 12px;
    border-radius: var(--radius-xs);
    background: transparent;
    color: var(--text-dim);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.4px;
    cursor: pointer;
    transition: all var(--dur-fast) var(--ease-out);
}

.fair-nav button:hover {
    color: var(--text-main);
}

.fair-nav button.is-active {
    background: var(--primary-wash);
    color: var(--primary);
}

.fair-content {
    width: 100%;
}

@media only screen and (max-width: 600px) {
    .modal-fair {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }
}
</style>
