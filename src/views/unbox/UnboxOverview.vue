<template>
    <div class="cases-overview">
        <UnboxHeaderOverview />
        <div class="overview-content">
            <transition name="fade" mode="out-in">
                <div v-if="socketUnbox.connected === false" class="content-loading" key="loading">

                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                    <div class="loading-placeholder"></div>
                </div>

                <div v-else-if="unboxGetBoxes.length > 0" class="content-list" key="data">
                    <UnboxBoxElement v-for="box of unboxGetBoxes" v-bind:key="box._id" v-bind:box="box" />
                </div>

                <div v-else class="content-empty" key="empty">There are no boxes.</div>
            </transition>
        </div>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import UnboxBoxElement from '@/components/gameUnbox/UnboxBoxElement';
import UnboxHeaderOverview from '@/components/gameUnbox/UnboxHeaderOverview';

export default {
    name: 'UnboxOverview',
    components: {
        UnboxHeaderOverview,
        UnboxBoxElement
    },
    computed: {
        ...mapGetters([
            'socketUnbox',
            'unboxFilterSearch',
            'unboxFilterSort',
            'unboxFilterPrice',
            'unboxFilterSelect',
            'unboxBoxes'
        ]),
        unboxGetBoxes() {
            let boxes = [];
            for (const box of this.unboxBoxes) {
                if (this.unboxFilterSelect === 'all' && box.name.toLowerCase().includes(this.unboxFilterSearch.toLowerCase().trim()) === true) {
                    boxes.push(box);
                } else if (box.categories.includes(this.unboxFilterSelect) === true && box.name.toLowerCase().includes(this.unboxFilterSearch.toLowerCase().trim()) === true) {
                    boxes.push(box);
                }
            }


            if (this.unboxFilterPrice == "0 - 10") {
                boxes = boxes.filter((element) => element.amount <= 1000 * 10);
            } else if (this.unboxFilterPrice == "10 - 50") {
                boxes = boxes.filter(
                    (element) =>
                        element.amount > 1000 * 10 && element.amount <= 1000 * 50
                );
            } else if (this.unboxFilterPrice == "50 - 200") {
                boxes = boxes.filter(
                    (element) =>
                        element.amount > 1000 * 50 && element.amount <= 1000 * 200
                );
            } else if (this.unboxFilterPrice == "+200") {
                boxes = boxes.filter((element) => element.amount > 1000 * 200);
            }

            if (this.unboxFilterSort === 'highest') {
                boxes.sort(function (a, b) { return b.amount - a.amount; });
            } else if (this.unboxFilterSort === 'lowest') {
                boxes.sort(function (a, b) { return a.amount - b.amount; });
            } else if (this.unboxFilterSort === "newest") {
                boxes.sort(function (a, b) {
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                });
            } else if (this.unboxFilterSort === "oldest") {
                boxes.sort(function (a, b) {
                    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                });
            }

            return boxes;
        }
    }
}
</script>

<style scoped>
.cases-overview {
    padding-top: 50px;
}

.cases-overview .overview-content {
    width: 100%;
    margin-top: 26px
}

.cases-overview .content-list,
.cases-overview .content-loading {
    width: 100%;
    display: grid;
    justify-content: center;
    grid-template-columns: repeat(5, minmax(140px, 280px));
    column-gap: 16px;
    row-gap: 16px;
}

.cases-overview .content-loading.fade-leave-active {
    transition: opacity .5s
}

.cases-overview .content-loading.fade-leave-to {
    opacity: 0
}

.cases-overview .loading-placeholder {
    width: 100%;
    aspect-ratio: 1;
    position: relative;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.03);
    border: 1px solid var(--glass-border);
    overflow: hidden;
}

.cases-overview .loading-placeholder:after {
    width: 100%;
    height: 100%;
    position: absolute;
    content: "";
    top: 0;
    left: 0;
    animation-name: cases-shimmer;
    animation-duration: 1.4s;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
    background: linear-gradient(90deg, rgba(255, 255, 255, 0) 0, rgba(255, 255, 255, 0.06) 50%, rgba(255, 255, 255, 0) 100%);
}

.cases-overview .content-empty {
    width: 100%;
    padding: 60px 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 1px dashed var(--glass-border);
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.02);
    font-size: 14px;
    font-weight: 600;
    color: var(--text-dim);
}

.cases-overview .content-empty.fade-enter-active,
.cases-overview .content-list.fade-enter-active {
    transition: opacity .5s
}

.cases-overview .content-empty.fade-enter-from,
.cases-overview .content-list.fade-enter-from {
    opacity: 0
}

@keyframes cases-shimmer {
    0%   { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
}

@container main (max-width: 1150px) {

    .cases-overview .content-list,
    .cases-overview .content-loading {
        grid-template-columns: repeat(4, minmax(140px, 280px));
    }
}

@container main (max-width: 1024px) {
    .cases-overview {
        padding-top: 20px;
    }

    /* Tablet: 3 per row */
    .cases-overview .content-list,
    .cases-overview .content-loading {
        grid-template-columns: repeat(3, minmax(140px, 280px));
    }
}

@container main (max-width: 768px) {
    .cases-overview {
        padding-top: 0px;
    }

    /* Mobile: 2 per row */
    .cases-overview .content-list,
    .cases-overview .content-loading {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        column-gap: 12px;
        row-gap: 12px;
    }
}
</style>