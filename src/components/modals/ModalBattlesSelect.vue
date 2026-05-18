<template>
    <div class="modal-battles-select">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="select-head">
            <div class="head-title">Select Cases</div>
            <div class="select-filters">
                <div class="filter-search">
                    <svg width="16" height="16" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19.2895 15.7606L15.9977 12.4688C16.5962 11.2718 16.9952 9.87531 16.9952 8.4788C16.9952 3.79052 13.2047 0 8.51641 0C3.82812 0 0.0375977 3.79052 0.0375977 8.4788C0.0375977 13.1671 3.82812 16.9576 8.51641 16.9576C9.91292 16.9576 11.3094 16.5586 12.5064 15.9601L15.7982 19.2519C16.7957 20.2494 18.292 20.2494 19.2895 19.2519C20.1872 18.2544 20.1872 16.7581 19.2895 15.7606ZM8.51641 14.9626C4.92538 14.9626 2.03261 12.0698 2.03261 8.4788C2.03261 4.88778 4.92538 1.99501 8.51641 1.99501C12.1074 1.99501 15.0002 4.88778 15.0002 8.4788C15.0002 12.0698 12.1074 14.9626 8.51641 14.9626Z" />
                    </svg>
                    <input v-on:input="battlesSetFilterSearch(battlesSearch)" v-model="battlesSearch" type="text"
                        placeholder="Search cases..." />
                </div>
                <BattlesFilterSortCases />
                <BattlesFilterPrice />
            </div>
        </div>

        <div class="select-content">
            <transition name="fade" mode="out-in">
                <div v-if="socketBattles.connected === false" class="content-loading" key="loading">
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                </div>
                <div v-else-if="battlesGetBoxes.length > 0 || battlesGetBoxes.length === 0" class="list-data"
                    key="data">
                    <BattlesBoxElement v-for="box of battlesGetBoxes" v-bind:key="box._id" v-bind:box="box" />
                </div>
                <div v-else class="content-empty" key="empty">
                    There are no boxes.
                </div>
            </transition>
        </div>

        <div class="select-footer">
            <div class="footer-summary">
                <div class="cases-count"><span>{{ battlesGetCount }}</span> Cases</div>
                <div class="cases-value">
                    <img src="@/assets/img/coins.webp" alt="icon" />
                    <span>{{ battlesFormatValue(battlesGetCost).split(".")[0] }}</span>.{{ battlesFormatValue(battlesGetCost).split(".")[1] }}
                </div>
            </div>
            <button class="button-accept" v-on:click="modalsSetShow(null)">
                Add Cases
            </button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconClose from "@/components/icons/IconClose";
import ButtonLoading from "@/components/ButtonLoading";
import BattlesFilterSearch from "@/components/battles/BattlesFilterSearch";
import BattlesFilterPrice from "@/components/gameBattles/BattlesFilterPrice";
import BattlesFilterSortCases from "@/components/gameBattles/BattlesFilterSortCases";
import BattlesBoxElement from "@/components/gameBattles/BattlesBoxElement";

export default {
    name: "ModalBattlesSelect",
    components: {
        IconClose,
        ButtonLoading,
        BattlesFilterSearch,
        BattlesFilterPrice,
        BattlesFilterSortCases,
        BattlesBoxElement,
    },
    data() {
        return {
            battlesSearch: "",
        };
    },
    methods: {
        ...mapActions([
            "modalsSetShow",
            "battlesSendCreateSocket",
            "battlesSetFilterSearch", "battlesEmptySelected",
        ]),
        battlesFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100)
                .toFixed(2)
                .toString()
                .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        },
    },
    computed: {
        ...mapGetters([
            "socketBattles",
            "socketSendLoading",
            "battlesFilterSortCases",
            "battlesFilterSearch",
            "battlesFilterPrice",
            "battlesBoxes",
            "battlesSelected",
            "battlesFilterMode",
            "battlesFilterType",
            "battlesFilterLevel",
            "battlesFilterFunding",
            "battlesFilterPrivate",
            "battlesFilterAffiliate",
            "battlesFilterCursed",
            "battlesFilterTerminal",
        ]),
        battlesGetBoxes() {
            let boxes = [];
            for (const box of this.battlesBoxes) {
                if (box.name.toLowerCase().includes(this.battlesFilterSearch.toLowerCase().trim()) === true) {
                    boxes.push(box);
                }
            }
            if (this.battlesFilterPrice == "0 - 10") {
                boxes = boxes.filter((element) => element.amount <= 1000 * 10);
            } else if (this.battlesFilterPrice == "10 - 50") {
                boxes = boxes.filter((element) => element.amount > 1000 * 10 && element.amount <= 1000 * 50);
            } else if (this.battlesFilterPrice == "50 - 200") {
                boxes = boxes.filter((element) => element.amount > 1000 * 50 && element.amount <= 1000 * 200);
            } else if (this.battlesFilterPrice == "+200") {
                boxes = boxes.filter((element) => element.amount > 1000 * 200);
            }

            if (this.battlesFilterSortCases === "highest") {
                boxes.sort(function (a, b) { return b.amount - a.amount; });
            } else if (this.battlesFilterSortCases === "lowest") {
                boxes.sort(function (a, b) { return a.amount - b.amount; });
            } else if (this.battlesFilterSortCases === "popular") {
                boxes.sort(function (a, b) { return b.categories.indexOf('popular') - a.categories.indexOf('popular'); });
            } else if (this.battlesFilterSortCases === "newest") {
                boxes.sort(function (a, b) { return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); });
            } else if (this.battlesFilterSortCases === "oldest") {
                boxes.sort(function (a, b) { return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(); });
            }

            return boxes;
        },
        battlesGetCountPlayer() {
            let count = 2;
            if (this.battlesFilterMode === "2v2" || this.battlesFilterMode === "1v1v1v1") count = 4;
            else if (this.battlesFilterMode === "1v1v1") count = 3;
            else if (this.battlesFilterMode === "3v3") count = 6;
            return count;
        },
        battlesGetCount() {
            return this.battlesSelected.length;
        },
        battlesGetCost() {
            let cost = 0;
            for (let box of this.battlesSelected) {
                cost = Math.floor(cost + box.amount);
            }
            cost = Math.floor(cost + (cost * this.battlesGetCountPlayer * Math.floor(this.battlesFilterFunding)) / 100);
            return cost;
        },
    },
};
</script>

<style scoped>
.modal-battles-select {
    width: 1020px;
    max-width: calc(100vw - 24px);
    height: 80vh;
    position: relative;
    padding: 24px 24px 20px 24px;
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

.select-head {
    display: flex;
    align-items: center;
    gap: 16px;
    padding-right: 48px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--hairline);
}

.head-title {
    font-size: 18px;
    font-weight: 800;
    color: var(--text-main);
    flex-shrink: 0;
}

.select-filters {
    flex: 1;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    min-width: 0;
}

.filter-search {
    flex: 1;
    max-width: 320px;
    position: relative;
}

.filter-search svg {
    position: absolute;
    top: 50%;
    left: 12px;
    transform: translateY(-50%);
    fill: var(--text-dim);
    pointer-events: none;
    transition: fill var(--dur-fast) var(--ease-out);
}

.filter-search input {
    width: 100%;
    height: 38px;
    padding: 0 14px 0 36px;
    border: 1px solid var(--hairline);
    border-radius: var(--radius-md);
    font-size: 13px;
    font-weight: 500;
    color: var(--text-main);
    background: var(--bg-input);
    outline: none;
    transition: border-color var(--dur-fast) var(--ease-out);
}

.filter-search input:focus {
    border-color: var(--primary-edge-strong);
}

.filter-search:focus-within svg {
    fill: var(--primary);
}

.filter-search input::placeholder {
    color: var(--text-faint);
}

.select-content {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: thin;
    scrollbar-color: var(--primary-edge) transparent;
    padding-right: 4px;
}

.select-content::-webkit-scrollbar { width: 5px; }
.select-content::-webkit-scrollbar-track { background-color: transparent; }
.select-content::-webkit-scrollbar-thumb { background-color: var(--primary-edge); border-radius: 3px; }

.list-data {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
}

.content-loading {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
}

.loading-placeholder {
    height: 200px;
    border-radius: var(--radius-md);
    background: var(--bg-card);
    border: 1px solid var(--hairline);
    position: relative;
    overflow: hidden;
}

.loading-placeholder::after {
    content: "";
    position: absolute;
    inset: 0;
    animation: loading_animation 1.4s ease infinite;
    background: linear-gradient(to right, transparent 0%, rgba(255, 255, 255, 0.04) 50%, transparent 100%);
}

.content-empty {
    height: 280px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-dim);
}

.select-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding-top: 16px;
    border-top: 1px solid var(--hairline);
}

.footer-summary {
    display: flex;
    align-items: center;
    gap: 14px;
    flex-wrap: wrap;
}

.cases-count {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 12px;
    border-radius: var(--radius-xs);
    background: var(--primary-wash);
    border: 1px solid var(--primary-edge);
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.4px;
    text-transform: uppercase;
    color: var(--primary);
}

.cases-count span {
    color: var(--text-main);
    font-size: 14px;
    font-weight: 800;
}

.cases-value {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--text-main);
    font-size: 16px;
    font-weight: 800;
}

.cases-value img {
    width: 18px;
    height: 18px;
}

.button-accept {
    min-width: 180px;
    height: 44px;
    padding: 0 22px;
    border-radius: var(--radius-sm);
    background: var(--grad-primary);
    color: var(--primary-on);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: var(--shadow-primary-sm);
    transition: all var(--dur-fast) var(--ease-out);
}

.button-accept:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
}

@keyframes loading_animation {
    0% { transform: translateX(-100%); }
    50%, 100% { transform: translateX(100%); }
}

@media only screen and (max-width: 1024px) {
    .list-data,
    .content-loading {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media only screen and (max-width: 768px) {
    .modal-battles-select {
        height: calc(100vh - 32px);
        padding: 20px 16px 18px 16px;
    }

    .select-head {
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
    }

    .select-filters {
        width: 100%;
        justify-content: flex-start;
    }
}

@media only screen and (max-width: 540px) {
    .list-data,
    .content-loading {
        grid-template-columns: 1fr;
    }

    .select-footer {
        flex-direction: column;
        align-items: stretch;
        gap: 10px;
    }

    .button-accept {
        width: 100%;
    }
}
</style>
