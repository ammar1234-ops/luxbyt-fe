<template>
    <div class="notifications">
        <transition-group name="slide">

            <NotificationsElement v-for="notification in notifications" v-bind:key="notification.id"
                v-bind:notification="notification" />

        </transition-group>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';
import NotificationsElement from '@/components/notifications/NotificationsElement';

export default {
    name: 'Notification',
    components: {
        NotificationsElement
    },
    computed: {
        ...mapGetters(['notifications'])
    }
}
</script>

<style scoped>
.notifications {
    position: fixed;
    right: 30px;
    bottom: 70px;
    z-index: 103;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
}

.notifications .slide-enter-active {
    transition: all 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.notifications .slide-leave-active {
    transition: all 0.35s cubic-bezier(0.55, 0, 0.68, 0.06);
    position: absolute;
}

.notifications .slide-enter {
    opacity: 0;
    transform: translate(40px, 0) scale(0.96);
}

.notifications .slide-leave-to {
    opacity: 0;
    transform: translate(60px, 0) scale(0.94);
}

.notifications .slide-move {
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

@media only screen and (max-width: 640px) {
    .notifications {
        right: 15px;
        left: 15px;
        bottom: 14px;
        align-items: stretch;
    }
}
</style>
