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

}

.cases-box .box-items {
    width: 100%;
    margin-top: 15px
}

.cases-box .items-title {
    font-size: 15px;
    font-weight: 600;
    color: #9D6B26;
}

.items-content {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    margin-top: 15px;
    display: grid;
    grid-template-columns: repeat(7, minmax(100px, 300px));
    gap: 10px;
}

@container main (max-width: 1200px) {
    .items-content {
        grid-template-columns: repeat(6, minmax(100px, 300px));
    }
}

@container main (max-width: 1024px) {
    .items-content {
        grid-template-columns: repeat(5, minmax(100px, 300px));
    }
}

@container main (max-width: 850px) {
    .items-content {
        grid-template-columns: repeat(4, minmax(100px, 300px));
    }
}

@container main (max-width: 650px) {
    .items-content {
        grid-template-columns: repeat(3, minmax(100px, 300px));
    }
}

@container main (max-width: 475px) {
    .items-content {
        grid-template-columns: repeat(2, minmax(100px, 300px));
    }
}
</style>