<template>
    <div class="affiliate-users-element">
        <div class="element-user">
            <div class="user-content">
                <div class="content-avatar">
                    <AvatarImage v-bind:image="user.user.avatar" />
                </div>
                <div v-html="user.user.username" class="content-username"></div>
                <div class="content-rank" v-bind:class="['rank-' + user.user.rank]">{{ user.user.rank.toUpperCase() }}
                </div>
            </div>
        </div>
        <div class="element-date">
            <div class="balance-content">
                <div class="content-value">
                    {{ adminGetDate() }}
                </div>
            </div>
        </div>
        <div class="element-balance balance-bet">
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.bet).split('.')[0] }}</span>.{{
                        adminFormatValue(user.bet).split('.')[1] }}
                </div>
            </div>
        </div>
        <div class="element-balance balance-depo">
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.deposit).split('.')[0] }}</span>.{{
                        adminFormatValue(user.deposit).split('.')[1] }}
                </div>
            </div>
        </div>
        <div class="element-balance balance-wd">
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.withdraw).split('.')[0] }}</span>.{{
                        adminFormatValue(user.withdraw).split('.')[1] }}
                </div>
            </div>
        </div>

        <div class="element-balance">
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.user.balance + user.user.vault.amount).split('.')[0] }}</span>.{{
                        adminFormatValue(user.user.balance + user.user.vault.amount).split('.')[1] }}
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapActions } from 'vuex';
import AvatarImage from '@/components/AvatarImage';

export default {
    name: 'AffiliateUsersElement',
    components: {
        AvatarImage
    },
    props: [
        'user'
    ],
    methods: {
        ...mapActions([
            'modalsSetShow',
            'modalsSetData'
        ]),
        adminFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        },
        adminViewButton() {
            this.modalsSetData({ user: this.user });
            this.modalsSetShow('AdminUser');
        },
        convertDate() {
            const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' };
            const dateObj = new Date(date);
            return dateObj.toLocaleString('en-US', options).replace(',', '');
        },
        adminGetDate() {
            const date = new Date(this.user.createdAt);
            return (date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear();
        }
    },
    created() {
        // console.log("dsd1", JSON.stringify(this.user.bet, null, 2));
    }
}
</script>

<style scoped>
.affiliate-users-element {
    width: 100%;
    display: grid;
    font-size: 14px;
    border-radius: 5px;
    height: 40px;
    padding: 0 10px;
    padding-left: 25px;
    color: #ccc;
    align-items: center;
    grid-template-columns: 250px 250px calc(25% - 125px) calc(25% - 125px) calc(25% - 125px) calc(25% - 125px);
}

.affiliate-users-element:nth-child(odd) {
    background-color: #0e444046;
}

.affiliate-users-element .element-user .user-content {
    display: grid;
    align-items: center;

    cursor: pointer;
    grid-template-columns: 40px 3fr 2fr;
    gap: 5px;
}

.affiliate-users-element .element-user .user-content .content-avatar {
    width: 30px;
    height: 30px;
    border-radius: 20%;
    overflow: hidden;
}

.affiliate-users-element .element-user .user-content .content-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.affiliate-users-element .element-date {
    font-size: 14px;
}

.affiliate-users-element .element-balance .balance-content {
    display: grid;
    align-items: center;

    cursor: pointer;
    grid-template-columns: 25px 1fr;

}

.affiliate-users-element .element-balance .balance-content img {
    width: 20px;
    height: 20px;
    object-fit: cover;
}

@container main (max-width: 1024px) {
    .affiliate-users-element {
        grid-template-columns: 200px 200px calc(25% - 100px) calc(25% - 100px) calc(25% - 100px) calc(25% - 100px);
    }
}

@container main (max-width: 768px) {
    .affiliate-users-element {
        height: 80px;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        grid-template-rows: 1fr 1fr;
    }

    .affiliate-users-element .element-user {
        grid-column: span 2;
        grid-row: 1 / 2;
    }

    .affiliate-users-element .element-user .content-rank,
    .affiliate-users-element .element-date {
        display: none;
    }

    .affiliate-users-element .element-balance.balance-bet {
        grid-column: 1 / 4;
        grid-row: 2 / 2;
    }

    .affiliate-users-element .element-balance.balance-depo {
        grid-column: 2 / 4;
        grid-row: 2 / 2;
    }

    .affiliate-users-element .element-balance.balance-wd {
        grid-column: 3 / 4;
        grid-row: 2 / 2;
    }

    .affiliate-users-element .element-balance {
        grid-column: 4 / 4;
        grid-row: 2 / 2;
    }

    .affiliate-users-element .element-balance .balance-content {
        padding-left: 5px;
    }
}
</style>
