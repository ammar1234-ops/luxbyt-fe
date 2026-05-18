<template>
    <div class="cases">
        <h1 class="sr-only">CS2 Cases — Open Provably-Fair Cases on Luxbyt</h1>
        <transition name="slide-fade" mode="out-in">
            <router-view />
        </transition>
    </div>
</template>

<script>
import { mapActions } from 'vuex';
import { seoMeta } from '@/utils/seo';

export default {
    name: 'Unbox',
    metaInfo: seoMeta({
        title: 'CS2 Cases — Open Provably-Fair Cases',
        description: 'Open CS2 cases on Luxbyt with crypto. Provably-fair, instant payouts, real-skin withdrawals.',
        path: '/cases',
        breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'Cases', path: '/cases' },
        ],
    }),
    methods: {
        ...mapActions([
            'socketConnectUnbox',
            'socketDisconnectUnbox'
        ])
    },
    computed: {
        unboxGetRouteName() {
            return this.$route.name;
        }
    },
    created() {
        this.socketConnectUnbox();
    },
    beforeRouteLeave(to, from, next) {
        this.socketDisconnectUnbox();
        next();
    }
}
</script>

<style scoped>
.cases {
    width: 100%;
    min-height: calc(100vh - 112px);
    padding: 70px 10px;
    /* padding: 10px 10px */
    padding: 0 10px;
}

.cases .slide-fade-enter-active {
    transition: all .3s ease-out
}

.cases .slide-fade-enter {
    opacity: 0
}

/* 
@container main (max-width: 1024px) {
    .cases {
        width: 100%;
        padding: 15px 10px
    }
} */

@container main (max-width: 768px) {
    .cases {
        padding: 12px 10px 0;
    }
}
</style>