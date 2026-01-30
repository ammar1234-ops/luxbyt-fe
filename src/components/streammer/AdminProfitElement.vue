<template>
    <div class="admin-profit-element">
        <transition name="fade" mode="out-in">
            <div v-if="streammerStatsData.data === null || streammerStatsData.loading === true" class="element-loading"
                key="loading">
                <div class="element-loading"></div>
            </div>
            <div v-else class="element-content" key="content">
                <div class="element-title">{{ adminGetTitle }}</div>
                <span class="gradient-green">{{ formatValue(stats.amount) }}</span>
                <div class="element-date"></div>
            </div>
        </transition>
    </div>
</template>

<script>
import { mapGetters } from 'vuex';

export default {
    name: 'AdminProfitElement',
    props: ['type', 'stats'],
    methods: {
        formatValue(value) {
            if (this.type === '1')
                return value;
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    },
    computed: {
        ...mapGetters(['authUser', 'streammerStatsData']),
        adminGetTitle() {
            let title = this.type.toUpperCase();

            if (this.type === '1') {
                title = 'User Counts';
            }

            if (this.type === '2') {
                title = 'Total Wager';
            }

            if (this.type === '3') {
                title = 'Total Deposit';
            }

            if (this.type === '4') {
                title = 'Total Withdraw';
            }

            if (this.type === '5') {
                title = 'Total revenue';
            }

            if (this.type === '6') {
                title = 'Remaining revenue';
            }

            return title;
        }
    }
}
</script>

<style scoped>
.admin-profit-element {
    width: 100%;
    height: 230px;
    border-radius: 15px;
    background: #151A237a;
    box-shadow: 0px 1.5px 1px 0.2px #000000BB;
}

.admin-profit-element .element-loading {
    width: 100%;
    height: 100%;
    position: relative;
    border-radius: 15px;
    overflow: hidden;
}

.admin-profit-element .element-loading::after {
    width: 100%;
    height: 100%;
    position: absolute;
    content: '';
    top: 0;
    left: 0;
    animation-name: loading_animation;
    animation-duration: 1s;
    animation-timing-function: ease;
    animation-iteration-count: infinite;
    background: linear-gradient(to right, #ffffff00 0%, #FFFFFF1A 50%, #ffffff00 100%);
}

.admin-profit-element .element-loading.fade-leave-active {
    transition: opacity 0.5s;
}

.admin-profit-element .element-loading.fade-leave-to {
    opacity: 0;
}

.admin-profit-element .element-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: 25px 0;
}

.admin-profit-element .element-content.fade-enter-active {
    transition: opacity 0.5s;
}

.admin-profit-element .element-content.fade-enter-from {
    opacity: 0;
}

.admin-profit-element span {
    font-size: 32px;
  
    color: #e4bf51;
}

.admin-profit-element .element-title {
    text-align: center;
    font-size: 16px;
  
    color: #9D6B26;
}

.admin-profit-element .element-date {
    text-align: center;
    font-size: 14px;
  
    color: #a6a2ad;
}

@keyframes loading_animation {
    0% {
        transform: translateX(-100%);
    }

    50% {
        transform: translateX(100%);
    }

    100% {
        transform: translateX(100%);
    }
}
</style>
