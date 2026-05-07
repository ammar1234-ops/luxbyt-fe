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
    grid-template-columns: repeat(4, minmax(150px, 350px));
    column-gap: 20px;
    row-gap: 10px;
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

    border-radius: 18px;
    background: #060606;
    overflow: hidden
}

.cases-overview .loading-placeholder:after {
    width: 100%;
    height: 100%;
    position: absolute;
    content: "";
    top: 0;
    left: 0;
    animation-name: loading_animation-400baee6;
    animation-duration: 1s;
    animation-timing-function: ease;
    animation-iteration-count: infinite;
    background: linear-gradient(90deg, hsla(0, 0%, 100%, 0) 0, hsla(0, 0%, 100%, .1) 50%, hsla(0, 0%, 100%, 0))
}

.cases-overview .content-empty {
    width: 100%;
    height: 220px;
    display: flex;
    justify-content: center;
    align-items: center;

    font-size: 14px;
  
    color: #626c7e
}

.cases-overview .content-empty.fade-enter-active,
.cases-overview .content-list.fade-enter-active {
    transition: opacity .5s
}

.cases-overview .content-empty.fade-enter-from,
.cases-overview .content-list.fade-enter-from {
    opacity: 0
}

@keyframes loading_animation-400baee6 {
    0% {
        transform: translateX(-100%)
    }

    50% {
        transform: translateX(100%)
    }

    to {
        transform: translateX(100%)
    }
}

@container main (max-width: 1150px) {

    .cases-overview .content-list,
    .cases-overview .content-loading {
        grid-template-columns: repeat(3, minmax(150px, 350px));
    }
}

@container main (max-width: 1024px) {
    .cases-overview {
        padding-top: 20px;
    }
}



@container main (max-width: 800px) {
    /* .cases-overview .overview-content {
        margin-top: 10px;
    } */

    .cases-overview .content-list,
    .cases-overview .content-loading {
        grid-template-columns: repeat(2, minmax(100px, 350px));
    }
}

@container main (max-width: 768px) {
    .cases-overview {
        padding-top: 0px;
    }
}

@container main (max-width: 550px) {

    .cases-overview .content-list,
    .cases-overview .content-loading {
        grid-template-columns: repeat(1, minmax(100px, 350px));

    }
}

@container main (max-width: 425px) {}
</style>