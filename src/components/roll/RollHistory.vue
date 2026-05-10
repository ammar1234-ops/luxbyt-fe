<template>
    <div class="roll-history">
        <transition-group class="history-list" name="list" tag="div">

            <RollHistoryElement v-for="game of rollHistory" v-bind:key="game._id" v-bind:game="game" />

        </transition-group>
    </div>
</template>

<script>
    import { mapGetters } from 'vuex';
    import RollHistoryElement from '@/components/roll/RollHistoryElement';

    export default {
        name: 'RollHistory',
        components: {
            RollHistoryElement
        },
        computed: {
            ...mapGetters([
                'rollHistory'
            ])
        }
    }
</script>

<style scoped>
    .roll-history {
        width: 100%;
        display: flex;
        align-items: center;
        margin-top: 12px;
        padding: 10px;
        border-radius: 12px;
        background: var(--bg-card);
        border: 1px solid var(--glass-border);
    }

    .roll-history .history-title {
        margin-right: 15px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.4px;
        text-transform: uppercase;
        color: var(--text-dim);
    }

    .roll-history .history-list {
        width: 100%;
        display: flex;
        gap: 6px;
        overflow-x: auto;
        scrollbar-width: none;
    }

    .roll-history .history-list::-webkit-scrollbar {
        display: none;
    }

    .roll-history .list-enter-active {
        transition: all 0.5s;
    }

    .roll-history .list-enter {
        opacity: 0;
        transform: translateX(-15px);
    }

    @media only screen and (max-width: 768px) {
        .roll-history {
            padding: 8px;
            border-radius: 10px;
        }
    }
</style>
