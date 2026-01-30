<template>
    <div class="admin-dashboard">
        <div class="admin-profit">

            <AdminProfitElement type="1"
                v-bind:stats="streammerStatsData.data === null ? null : streammerStatsData.data.stats.users" />
            <AdminProfitElement type="2"
                v-bind:stats="streammerStatsData.data === null ? null : streammerStatsData.data.stats.wager" />
            <AdminProfitElement type="3"
                v-bind:stats="streammerStatsData.data === null ? null : streammerStatsData.data.stats.deposit" />
            <AdminProfitElement type="4"
                v-bind:stats="streammerStatsData.data === null ? null : streammerStatsData.data.stats.withdraw" />
            <AdminProfitElement type="5"
                v-bind:stats="streammerStatsData.data === null ? null : streammerStatsData.data.stats.revenue" />
            <AdminProfitElement type="6"
                v-bind:stats="streammerStatsData.data === null ? null : streammerStatsData.data.stats.cashOut" />

        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import AdminProfitElement from '@/components/streammer/AdminProfitElement';

export default {
    name: 'AdminDashboard',
    components: {
        AdminProfitElement
    },
    data() {
        return {
        }
    },
    methods: {
        ...mapActions([
            'streammerGetStatsDataSocket'
        ]),
        adminSetMode(mode) {
            this.adminMode = mode;
        }
    },
    computed: {
        ...mapGetters([
            'generalTimeDiff',
            'streammerStatsData'
        ])
    },
    created() {
        if (this.streammerStatsData.loading === false) {
            const data = {};
            this.streammerGetStatsDataSocket(data);
        }
    }
}
</script>

<style scoped>
.admin-dashboard {
    width: 100%;
    display: flex;
}

.admin-dashboard .admin-profit {
    width: 100%;
    display: grid;
    gap: 20px;
    grid-template-columns: repeat(6, minmax(100px, 400px));
}

.admin-dashboard .admin-growth {
    width: 100%;
    margin-top: 30px;
}

.admin-dashboard .growth-header {
    width: 100%;
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.admin-dashboard .growth-header:before {
    content: '';
    height: 1px;
    position: absolute;
    top: 16px;
    left: 135px;
    right: 273px;
    background: #333;
}

.admin-dashboard .header-title {
    font-size: 24px;
  
    color: #ffffff;
}

.admin-dashboard .header-actions {
    display: flex;
    align-items: center;
}

.admin-dashboard .header-actions button {
    margin-right: 22px;
    font-size: 16px;
  
    color: #908e92;
    transition: color 0.3s ease;
}

.admin-dashboard .header-actions button:last-of-type {
    margin-right: 0;
}

.admin-dashboard .header-actions button.button-active {
    color: #ffffff;
}

.admin-dashboard .growth-content {
    width: 100%;
    height: 250px;
    margin-top: 25px;
    border-radius: 15px;
    background: radial-gradient(180% 125% at 50% 15%, #032B4F00 0%, #241D2E 100%);
    border: 1px solid #39393a;
    overflow: hidden;
}

.admin-dashboard .content-chart {
    width: 100%;
    height: 100%;
    position: relative;
    background: repeating-linear-gradient(#212732 0 1px, transparent 1px 100%),
        repeating-linear-gradient(90deg, #212732 0 1px, transparent 1px 100%);
    background-size: 7.69% 41.66px;
}

.admin-dashboard .chart-graph {
    position: absolute;
    top: 0;
    bottom: -6px;
    left: -6px;
    right: -6px;
}

@media only screen and (max-width: 550px) {

    .admin-dashboard .growth-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .admin-dashboard .growth-header:before {
        right: 0;
    }

    .admin-dashboard .header-actions {
        margin-top: 17px;
    }

}

@container main (max-width: 1100px) {
    .admin-dashboard .admin-profit {
        grid-template-columns: repeat(5, minmax(100px, 400px));
    }
}

@container main (max-width: 1024px) {
    .admin-dashboard .admin-profit {
        grid-template-columns: repeat(4, minmax(100px, 400px));
    }
}

@container main (max-width: 768px) {
    .admin-dashboard .admin-profit {
        grid-template-columns: repeat(3, minmax(100px, 400px));
    }
}

@container main (max-width: 450px) {
    .admin-dashboard .admin-profit {
        grid-template-columns: repeat(2, minmax(100px, 400px));
    }
}
</style>
