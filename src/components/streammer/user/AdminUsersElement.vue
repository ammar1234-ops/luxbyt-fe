<template>
    <div class="admin-users-element">
        <div class="element-user">
            <div class="user-title">USERNAME</div>
            <div class="user-content">
                <div class="content-avatar">
                    <AvatarImage v-bind:image="user.avatar" />
                </div>
                <div v-html="user.username" class="content-username"></div>
                <div class="content-rank" v-bind:class="['rank-' + user.rank]">{{ user.rank.toUpperCase() }}</div>
            </div>
        </div>
        <!-- <div class="element-rbxid">
            <div class="rbxid-title">RBX ID</div>
            <div class="rbxid-content">
                {{user.robloxId}}
            </div>
        </div> -->
        <div class="element-balance">
            <div class="balance-title">Deposit</div>
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.stats.deposit).split('.')[0] }}</span>.{{
                        adminFormatValue(user.stats.deposit).split('.')[1] }}
                </div>
            </div>
        </div>
        <div class="element-balance">
            <div class="balance-title">WithDraw</div>
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.stats.withdraw).split('.')[0] }}</span>.{{
                        adminFormatValue(user.stats.withdraw).split('.')[1] }}
                </div>
            </div>
        </div>
        <div class="element-balance">
            <div class="balance-title">Wagered</div>
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.stats.bet).split('.')[0] }}</span>.{{
                        adminFormatValue(user.stats.bet).split('.')[1] }}
                </div>
            </div>
        </div>
        <div class="element-balance">
            <div class="balance-title">BALANCE</div>
            <div class="balance-content">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <div class="content-value">
                    <span>{{ adminFormatValue(user.balance).split('.')[0] }}</span>.{{
                        adminFormatValue(user.balance).split('.')[1] }}
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapActions } from 'vuex';
import AvatarImage from '@/components/AvatarImage';

export default {
    name: 'AdminUsersElement',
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
        }
    }
}
</script>

<style scoped>
.admin-users-element {
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
}

.admin-users-element:nth-child(odd) {
    border-radius: 8px;
    background: #0d0d0d7a;
}

.admin-users-element .element-user {
    width: 35%;
    display: flex;
    flex-direction: column;
}

.admin-users-element .element-rbxid,
.admin-users-element .element-balance {
    width: 25%;
    display: flex;
    flex-direction: column;
}

.admin-users-element .element-option {
    width: 15%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
}

.admin-users-element .user-title,
.admin-users-element .rbxid-title,
.admin-users-element .balance-title,
.admin-users-element .option-title {
    display: none;
    font-size: 13px;
    font-weight: 600;
    color: #767c8b;
}

.admin-users-element .user-content {
    display: flex;
    align-items: center;
}

.admin-users-element .content-avatar {
    width: 26px;
    height: 26px;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    border-radius: 50%;
    border: 1px solid #9e9e9e;
    overflow: hidden;
}

.admin-users-element .content-avatar .avatar-image {
    width: 100%;
    height: 100%;
}

.admin-users-element .content-username {
    margin-left: 10px;
    font-size: 14px;
    font-weight: 400;
    color: #fff;
}

.admin-users-element .content-rank {
    margin-left: 17px;
    font-size: 12px;
  
    color: #ffffff;
}

.admin-users-element .content-rank.rank-partner {
    color: #d6b233;
}

.admin-users-element .content-rank.rank-mod {
    color: #ffb703;
}

.admin-users-element .content-rank.rank-admin {
    color: #00c74d;
}

.admin-users-element .rbxid-content {
    font-size: 14px;
    font-weight: 400;
    color: #bbbfd0;
}

.admin-users-element .balance-content {
    display: flex;
    align-items: center;
}

.admin-users-element .balance-content img {
    width: 18px;
    height: 18px;
    margin-right: 10px;
}

.admin-users-element .content-value {
    font-size: 10px;
    font-weight: 600;
    color: #bbbfd0;
}

.admin-users-element .content-value span {
    font-size: 14px;
  
    color: #ffffff;
}

.admin-users-element .option-content {
    display: flex;
    align-items: center;
}

.admin-users-element .option-content button {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 600;
    color: #bbbfd0;
    transition: color 0.3s ease;
}

.admin-users-element .option-content button:hover {
    color: #ffffff;
}

.admin-users-element .option-content button svg {
    margin-right: 8px;
    fill: #bbbfd0;
    transition: fill 0.3s ease;
}

.admin-users-element .option-content button:hover svg {
    fill: #ffffff;
}

@container main (max-width: 768px) {

    .admin-users-element {
        height: auto;
        flex-direction: column;
        align-items: flex-start;
        padding: 10px 20px;
    }

    .admin-users-element .element-user,
    .admin-users-element .element-rbxid,
    .admin-users-element .element-balance,
    .admin-users-element .element-option {
        width: 100%;
    }

    .admin-users-element .element-rbxid,
    .admin-users-element .element-balance,
    .admin-users-element .element-option {
        margin-top: 10px;
    }

    .admin-users-element .element-option {
        align-items: flex-start;
    }

    .admin-users-element .user-title,
    .admin-users-element .rbxid-title,
    .admin-users-element .balance-title,
    .admin-users-element .option-title {
        display: block;
    }

    .admin-users-element .user-content,
    .admin-users-element .rbxid-content,
    .admin-users-element .balance-content,
    .admin-users-element .option-content {
        margin-top: 5px;
    }

}
</style>
