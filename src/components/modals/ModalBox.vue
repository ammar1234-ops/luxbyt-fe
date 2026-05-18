<template>
    <div class="modal-box">
        <button class="modal-close" v-on:click="modalsSetShow(null)" aria-label="Close">
            <svg viewBox="0 0 14 14" width="12" height="12" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 1L1 13M1 1l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
            </svg>
        </button>

        <div class="box-head">
            <div class="head-info">
                <img v-bind:src="modalsData.box.image" class="info-image" />
                <div class="info-text">
                    <div class="text-name">{{ modalsData.box.name }}</div>
                    <div class="text-amount">
                        <img src="@/assets/img/coins.webp" alt="icon" />
                        <div class="amount-value">
                            <span>{{ modalFormatValue(modalsData.box.amount).split('.')[0] }}</span>.{{ modalFormatValue(modalsData.box.amount).split('.')[1] }}
                        </div>
                    </div>
                </div>
            </div>
            <div class="head-title">Case Contains</div>
        </div>

        <div class="box-items">
            <UnboxItemElement v-for="(item, index) in battlesGetBoxItems" v-bind:key="index" v-bind:item="item" />
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import IconClose from '@/components/icons/IconClose';
import UnboxItemElement from '@/components/gameUnbox/UnboxItemElement';

export default {
    name: 'ModalBox',
    components: {
        IconClose,
        UnboxItemElement
    },
    data() {
        return {}
    },
    methods: {
        ...mapActions(['modalsSetShow']),
        modalFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    },
    computed: {
        ...mapGetters(['socketUnbox', 'socketBattles', 'modalsData']),
        battlesGetBoxItems() {
            let items = [...this.modalsData.box.items];
            items.sort((a, b) => b.item.amountFixed - a.item.amountFixed);
            return items;
        }
    }
}
</script>

<style scoped>
.modal-box {
    width: 1020px;
    max-width: calc(100vw - 24px);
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

.box-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding-right: 48px;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--hairline);
}

.head-info {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
}

.info-image {
    height: 56px;
    flex-shrink: 0;
    filter: drop-shadow(0 4px 12px rgba(255, 188, 0, 0.2));
}

.info-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.text-name {
    font-size: 15px;
    font-weight: 700;
    color: var(--text-main);
}

.text-amount {
    display: flex;
    align-items: center;
    gap: 8px;
}

.text-amount img {
    width: 16px;
    height: 16px;
}

.amount-value {
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dim);
}

.amount-value span {
    font-size: 14px;
    color: var(--primary);
    font-weight: 800;
}

.head-title {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--primary);
    flex-shrink: 0;
}

.box-items {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 8px;
    max-height: 60vh;
    overflow-y: auto;
    overflow-x: hidden;
    padding-right: 4px;
    scrollbar-width: thin;
    scrollbar-color: var(--primary-edge) transparent;
}

.box-items::-webkit-scrollbar { width: 5px; }
.box-items::-webkit-scrollbar-track { background-color: transparent; }
.box-items::-webkit-scrollbar-thumb { background-color: var(--primary-edge); border-radius: 3px; }

@media only screen and (max-width: 1024px) {
    .box-items {
        grid-template-columns: repeat(4, 1fr);
    }
}

@media only screen and (max-width: 768px) {
    .modal-box {
        padding: 20px 16px 18px 16px;
    }

    .info-text {
        display: none;
    }

    .box-items {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media only screen and (max-width: 450px) {
    .box-items {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
