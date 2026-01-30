<template>
    <div class="cases">
        <transition name="slide-fade" mode="out-in">
            <router-view />
        </transition>
    </div>
</template>

<script>
import { mapActions } from 'vuex';

export default {
    name: 'Unbox',
    metaInfo: {
        title: 'Cases - luxbyt.com'
    },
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

/* @container main (max-width: 768px) {
    .cases {
        width: 100%;
        padding: 0px 10px;
    }
} */
</style>