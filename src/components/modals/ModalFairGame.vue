<template>
    <div class="modal-fair-game">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="game-head">
            <div class="head-eyebrow">Trust</div>
            <div class="head-title">Fairness</div>
        </div>

        <div class="game-element">
            <div class="element-label">Game ID</div>
            <div class="element-value">{{ modalsData.game._id }}</div>
        </div>

        <div v-if="modalsData.method !== 'roulette'" class="game-element">
            <div class="element-label">Server Seed (hashed)</div>
            <div class="element-value">{{ modalGetHash }}</div>
        </div>

        <div v-if="modalGetSeedServer !== ''" class="game-element">
            <div class="element-label">Server Seed</div>
            <div class="element-value">{{ modalGetSeedServer }}</div>
        </div>

        <div v-if="modalGetSeedPublic !== ''" class="game-element">
            <div class="element-label">Public Seed</div>
            <div class="element-value">{{ modalGetSeedPublic }}</div>
        </div>

        <div v-if="['towers', 'mines', 'unbox', 'upgrader', 'plinko'].includes(modalsData.game.method) === true" class="game-grid">
            <div class="game-element">
                <div class="element-label">Nonce</div>
                <div class="element-value">{{ modalsData.game.fair.nonce }}</div>
            </div>
            <div v-if="modalsData.game.fair.seed.seedClient !== null" class="game-element">
                <div class="element-label">Client Seed</div>
                <div class="element-value">{{ modalsData.game.fair.seed.seedClient }}</div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
    name: "ModalFairGame",
    methods: {
        ...mapActions(["notificationShow", "modalsSetShow"]),
        modalCopyButton(value) {
            const el = document.createElement("textarea");
            el.value = value;
            el.setAttribute("readonly", "");
            el.style.position = "absolute";
            el.style.left = "-9999px";
            document.body.appendChild(el);
            el.select();
            document.execCommand("copy");
            document.body.removeChild(el);

            this.notificationShow({
                type: "success",
                message: "Copied to your clipboard.",
            });
        },
    },
    computed: {
        ...mapGetters(["modalsData"]),
        modalGetHash() {
            let hash = "";
            if (this.modalsData.game.fair.seed !== undefined) {
                hash = this.modalsData.game.fair.seed.hash;
            } else {
                hash = this.modalsData.game.fair.hash;
            }
            return hash;
        },
        modalGetSeedServer() {
            let seed = "";
            if (this.modalsData.game.fair.seed !== undefined && this.modalsData.game.fair.seed.seedServer !== undefined) {
                seed = this.modalsData.game.fair.seed.seedServer;
            } else if (this.modalsData.game.fair.seedServer !== undefined) {
                seed = this.modalsData.game.fair.seedServer;
            }
            return seed;
        },
        modalGetSeedPublic() {
            let seed = "";
            if (this.modalsData.game.fair.seedPublic !== undefined) {
                seed = this.modalsData.game.fair.seedPublic;
            }
            return seed;
        },
    },
};
</script>

<style scoped>
.modal-fair-game {
    width: 580px;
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
    gap: 14px;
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
}

.modal-close:hover {
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.10);
}

.game-head {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-right: 36px;
    margin-bottom: 4px;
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
}

.game-element {
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.element-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: var(--text-dim);
}

.element-value {
    min-height: 44px;
    display: flex;
    align-items: center;
    padding: 10px 14px;
    border-radius: var(--radius-md);
    background: var(--bg-input);
    border: 1px solid var(--hairline);
    font-size: 13px;
    color: var(--text-mid);
    font-family: monospace;
    word-break: break-all;
}

.game-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
}

@media only screen and (max-width: 500px) {
    .modal-fair-game {
        padding: 22px 18px 20px 18px;
    }

    .head-title {
        font-size: 19px;
    }

    .game-grid {
        grid-template-columns: 1fr;
    }
}
</style>
