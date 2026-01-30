<template>
    <div class="affiliate-users">
        <div class="affiliate-header">
            <div class="header-title">REFERRALS</div>
            <!-- <div class="users-filters">
                <AffiliateFilterSearch />
                <AffiliateFilterSort />
            </div> -->
        </div>

        <div class="users-list">
            <div class="list-header">
                <div class="header-username">User</div>
                <div class="header-date">Date Referred</div>
                <div class="header-balance balance-wager">Wagered</div>
                <!-- <div class="header-balance">Commission</div> -->
                <div class="header-balance balance-deposit">Deposit</div>
                <div class="header-balance balance-withdraw">WithDraw</div>
                <div class="header-balance">Balance</div>
            </div>
            <div class="list-content">
                <transition name="fade" mode="out-in">
                    <div v-if="users.length > 0" class="content-list" key="data">

                        <AffiliateUsersElement v-for="user in users" v-bind:key="user._id" v-bind:user="user" />

                    </div>
                    <div v-else class="content-empty" key="empty">No users found.</div>
                </transition>
            </div>
            <div class="list-pagination">
                <!-- <button v-on:click="adminSetPage(streammerUserList.page - 1)" class="button-prev"
                    v-bind:disabled="streammerUserList.page <= 1">
                    <div class="button-inner">
                        <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M11.2788 4.30337C11.2297 4.2954 11.18 4.29173 11.1302 4.29237H2.66447L2.84907 4.20651C3.02951 4.12111 3.19366 4.00487 3.33417 3.86307L5.70819 1.48906C6.02085 1.19059 6.07339 0.710444 5.83269 0.351417C5.55254 -0.0311676 5.0153 -0.114237 4.63269 0.165907C4.60178 0.188552 4.5724 0.213237 4.54479 0.2398L0.251817 4.53278C-0.0836794 4.8679 -0.0839745 5.41152 0.251146 5.74702C0.251361 5.74723 0.251602 5.74747 0.251817 5.74769L4.54479 10.0407C4.88056 10.3755 5.42418 10.3747 5.75903 10.039C5.78538 10.0125 5.80999 9.98443 5.83269 9.95481C6.07339 9.59578 6.02085 9.11564 5.70819 8.81717L3.33847 6.43886C3.21249 6.31275 3.06766 6.20701 2.90917 6.12547L2.65159 6.00956H11.083C11.5216 6.02585 11.9064 5.71946 11.9888 5.28834C12.0647 4.82027 11.7468 4.3793 11.2788 4.30337Z" />
                        </svg>
                    </div>
                </button> -->
                <!-- <div class="pagination-info">
                    PAGE <span class="text-green-gradient">{{ streammerUserList.page }}</span> /
                    {{ Math.ceil(streammerUserList.count / 12) <= 0 ? '1' : Math.ceil(streammerUserList.count / 12) }}
                        </div> -->
                <!-- <button v-on:click="adminSetPage(streammerUserList.page + 1)" class="button-next"
                            v-bind:disabled="streammerUserList.page >= Math.ceil(streammerUserList.count / 12)">
                            <div class="button-inner">
                                <svg width="12" height="11" viewBox="0 0 12 11" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M0.721245 4.30337C0.770346 4.2954 0.820037 4.29173 0.869755 4.29237H9.33553L9.15093 4.20651C8.97049 4.12111 8.80634 4.00487 8.66583 3.86307L6.29181 1.48906C5.97915 1.19059 5.92661 0.710444 6.16731 0.351417C6.44746 -0.0311676 6.9847 -0.114237 7.36731 0.165907C7.39822 0.188552 7.4276 0.213237 7.45521 0.2398L11.7482 4.53278C12.0837 4.8679 12.084 5.41152 11.7489 5.74702C11.7486 5.74723 11.7484 5.74747 11.7482 5.74769L7.45521 10.0407C7.11944 10.3755 6.57582 10.3747 6.24097 10.039C6.21462 10.0125 6.19001 9.98443 6.16731 9.95481C5.92661 9.59578 5.97915 9.11564 6.29181 8.81717L8.66153 6.43886C8.78751 6.31275 8.93234 6.20701 9.09083 6.12547L9.34841 6.00956H0.917005C0.478396 6.02585 0.0935841 5.71946 0.0111866 5.28834C-0.0647192 4.82027 0.253177 4.3793 0.721245 4.30337Z" />
                                </svg>
                            </div>
                        </button> -->
            </div>
        </div>

    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import LoadingAnimation from '@/components/LoadingAnimation';
import AffiliateFilterSearch from '@/components/affiliate/AffiliateFilterSearch';
import AffiliateFilterSort from '@/components/affiliate/AffiliateFilterSort';
import AffiliateUsersElement from '@/components/affiliate/AffiliateUsersElement';

export default {
    name: 'AffiliateUsers',
    props: ["users"],
    components: {
        AffiliateFilterSearch,
        AffiliateFilterSort,
        AffiliateUsersElement
    },
    methods: {
        ...mapActions([
        ]),
        adminSetPage(page) {
            if (this.streammerUserList.page === page) { return; }
            if (page < 1 || page > Math.ceil(this.streammerUserList.count / 12)) { return; }

            this.streammerSetUserListPage(page);

            const data = { page: this.streammerUserList.page, search: this.streammerFilterSearch, sort: this.streammerFilterSort.toLowerCase() };
            this.streammerGetUserListSocket(data);
        }
    },
    created() {
        // console.log("dsd", JSON.stringify(this.users, null, 2));
    }
}
</script>

<style scoped>
.affiliate-users {
    margin-top: 10px;
    width: 100%;
    display: flex;
    flex-direction: column;
}

.affiliate-users .affiliate-header {
    width: 100%;
    display: flex;
    position: relative;
    justify-content: space-between;
    align-items: center;
}

.affiliate-users .header-title {
    margin-left: 10px;
    font-size: 24px;
    color: #9D6B26;
    height: 45px;
}

.affiliate-users .users-list {
    width: 100%;
    padding-top: 15px;

    /* padding-right: 30px; */
}

.affiliate-users .list-header {

    width: 100%;
    display: grid;
    grid-template-columns: 250px 250px calc(25% - 125px) calc(25% - 125px) calc(25% - 125px) calc(25% - 125px);
    align-items: center;
    padding: 0 10px;
    padding-left: 30px;
    font-size: 16px;
    color: #eee;
    height: 50px;
    background: #151B21;
    border-top-left-radius: 10px;
    border-top-right-radius: 10px;

}

.affiliate-users .header-username {
    width: 100%;
}

.affiliate-users .header-balance {
    width: 100%;
}

.affiliate-users .header-option {

    display: flex;
    justify-content: flex-end;
}

.affiliate-users .list-content {
    width: 100%;
    margin-top: 10px;
    padding: 10px 0;
    border-top: 1px solid #081f18;
    border-bottom: 1px solid #081f18;
}

.affiliate-users .content-loading {
    width: 100%;
    height: 330px;
    display: flex;
    justify-content: center;
    align-items: center;
}

.affiliate-users .content-loading.fade-leave-active {
    transition: opacity 0.5s;
}

.affiliate-users .content-loading.fade-leave-to {
    opacity: 0;
}

.affiliate-users .content-list {
    width: 100%;
}

.affiliate-users .content-empty {
    width: 100%;
    height: 192px;
    display: flex;
    justify-content: center;
    align-items: center;

    font-size: 12px;
    font-weight: 600;
    color: #ddd;
}

.affiliate-users .content-list.fade-enter-active,
.affiliate-users .content-empty.fade-enter-active {
    transition: opacity 0.5s;
}

.affiliate-users .content-list.fade-enter-from,
.affiliate-users .content-empty.fade-enter-from {
    opacity: 0;
}

.affiliate-users .list-pagination {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 25px;
}

.affiliate-users .list-pagination button {
    width: 52px;
    height: 37px;
    position: relative;
    padding: 1px;
    z-index: 1;
    border-radius: 25px;
    background: #49865b;
    box-shadow: 0 2px 0 0 #172b29;
}

.affiliate-users .list-pagination button:disabled {
    cursor: not-allowed;
}

.affiliate-users .list-pagination button:before {
    content: '';
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: -1;
}

.affiliate-users .list-pagination button:disabled:before {
    /* background: #151A23; */
}

.affiliate-users .list-pagination button .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    /* background: #151A23; */
}

.affiliate-users .list-pagination button:disabled .button-inner {
    /* background: #151A23; */
    /* box-shadow: inset 0px 2px 4px #00000059; */
}

.affiliate-users .list-pagination button .button-inner svg {
    fill: #fff;
}

.affiliate-users .list-pagination button:disabled .button-inner svg {
    fill: #aaa;
}

.affiliate-users .pagination-info {
    font-size: 12px;
    color: #fff;
}

.affiliate-users .users-filters {
    display: flex;
    flex-direction: row;
    width: 500px;
    height: auto;
    gap: 8px;
}

@container main (max-width: 1024px) {
    .affiliate-users .list-header {
        grid-template-columns: 200px 200px calc(25% - 100px) calc(25% - 100px) calc(25% - 100px) calc(25% - 100px);
    }

    .affiliate-users .users-list {
        width: 100%;
        padding-right: 0;
    }

    /* 
    .affiliate-users .list-header {
        display: none;
    } */

    /* .affiliate-users .users-filters {
        width: 100%;
    } */

}

@container main (max-width: 768px) {
    .affiliate-users .affiliate-header {
        flex-direction: column;
        align-items: start;
    }

    .affiliate-users .list-header {
        height: 80px;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        grid-template-rows: 1fr 1fr;
    }



    .affiliate-users .list-header .header-username {
        grid-column: span 2;
        grid-row: 1/1;
    }

    .affiliate-users .list-header .header-date {
        grid-column: span 2;
        grid-row: 1/1;
    }

    .affiliate-users .list-header .header-balance {
        grid-column: span 1;
        grid-row: 2/2;
    }

    .affiliate-users .users-filters {
        display: flex;
        flex-direction: row;
        width: 100%;
        height: auto;
        gap: 8px;
    }
}
</style>
