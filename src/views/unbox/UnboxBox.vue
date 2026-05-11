<template>
    <div class="cases-box">
        <UnboxHeaderBox />
        <div v-if="socketUnbox.connected === false || unboxBoxData.loading === true" class="box-loading" key="loading">
        </div>
        <transition v-else name="fade" mode="out-in" key="data">
            <UnboxSpinner />
        </transition>
        <UnboxControls />

        <div class="box-items">
            <div class="items-title">
                CASE CONTENTS
            </div>
            <transition name="fade" mode="out-in">
                <div v-if="socketUnbox.connected === false || unboxBoxData.loading === true" class="content-loading"
                    key="loading">

                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>

                </div>
                <div v-else class="items-content" key="data">

                    <UnboxItemElement v-for="item of unboxGetBoxItems" v-bind:key="item._id" v-bind:item="item" />

                </div>
            </transition>

        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import UnboxHeaderBox from '@/components/gameUnbox/UnboxHeaderBox';
import UnboxSpinner from '@/components/gameUnbox/UnboxSpinner';
import UnboxControls from '@/components/gameUnbox/UnboxControls';
import UnboxItemElement from '@/components/gameUnbox/UnboxItemElement';

export default {
    name: 'UnboxBox',
    components: {
        UnboxHeaderBox,
        UnboxSpinner,
        UnboxControls,
        UnboxItemElement
    },
    methods: {
        ...mapActions([
            'unboxSetCount',
            'unboxSetGames',
            'unboxGetBoxDataSocket'
        ])
    },
    computed: {
        ...mapGetters([
            'socketUnbox',
            'unboxBoxData'
        ]),
        unboxGetBoxItems() {
            let items = this.unboxBoxData.box.items;
            let pos = 0;

            for (let item of items) {
                pos = pos + item.tickets;

                if (pos < 1000 - 1) { item.color = 'yellow'; }
                else if (pos < 5000 - 1) { item.color = 'red'; }
                else if (pos < 20000 - 1) { item.color = 'green'; }
                else if (pos < 50000 - 1) { item.color = 'purple'; }
                else { item.color = 'blue'; }
            }

            return items.sort((a, b) => {
                if (a.item.amountFixed > b.item.amountFixed) { return -1; }
                else if (a.item.amountFixed < b.item.amountFixed) {
                    return 1;
                }

                else {
                    if (a.tickets < b.tickets) { return -1; }
                    else if (a.tickets > b.tickets) { return 1; }

                    else { return 0; }
                    // return 0; 
                }
            });
        }
    },
    watch: {
        'socketUnbox.connected': {
            handler() {
                const boxId = this.$route.params.boxId;

                if ((this.unboxBoxData.box === null || this.unboxBoxData.box._id !== boxId) && this.unboxBoxData.loading === false) {
                    const data = { boxId: boxId };
                    this.unboxGetBoxDataSocket(data);
                }
            }
        }
    },
    created() {
        const boxId = this.$route.params.boxId;

        if (this.socketUnbox.connected === true && (this.unboxBoxData.box === null || this.unboxBoxData.box._id !== boxId) && this.unboxBoxData.loading === false) {
            const data = { boxId: this.$route.params.boxId };
            this.unboxGetBoxDataSocket(data);
        }
    },
    beforeDestroy() {
        this.unboxSetCount(1);
        this.unboxSetGames([]);
    }
}
</script>

<style scoped>
.cases-box {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    font-family: 'Outfit', sans-serif;
}

.cases-box .box-items {
    width: 100%;
    margin-top: 28px;
}

.cases-box .items-title {
    font-family: 'Montserrat', sans-serif;
    font-size: 13px;
    font-weight: 800;
    letter-spacing: 1.2px;
    color: var(--text-dim);
    text-transform: uppercase;
    margin-bottom: 12px;
}

.items-content {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    gap: 12px;
}

/* Desktop narrow + tablet — 6 per row */
@media (max-width: 1200px) {
    .items-content {
        grid-template-columns: repeat(6, minmax(0, 1fr));
    }
}

/* Tablet narrow / mobile wide — 4 per row */
@media (max-width: 768px) {
    .items-content {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
    }

    .cases-box .box-items { margin-top: 20px; }
}

/* Mobile — 3 per row */
@media (max-width: 480px) {
    .items-content {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
    }
}
</style>