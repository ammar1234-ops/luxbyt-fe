<template>
  <div class="admin-stats">
      <div class="filters-container">
          <button v-on:click="adminSetType('all')" class="filter-button" v-bind:class="{ 'button-active': type === 'all' }">All</button>
          <button v-on:click="adminSetType('deposit')" class="filter-button" v-bind:class="{ 'button-active': type === 'deposit' }">Deposit</button>
          <button v-on:click="adminSetType('withdraw')" class="filter-button" v-bind:class="{ 'button-active': type === 'withdraw' }">Withdraw</button>
      </div>
      <div class="stats-list">
          <div class="list-header">
              <div class="header-date">User</div>
              <div class="header-date">Sender</div>
              <div class="header-npc">Type</div>
              <div class="header-limiteds">Amount</div>
              <div class="header-robux">Date</div>
              <div class="header-steam">Method</div>
          </div>
          <div class="list-content">
              <transition name="fade" mode="out-in">
                  <div v-if="adminCryptoTransactionList.data === null || adminCryptoTransactionList.loading === true" class="content-loading"
                      key="loading">
                      <LoadingAnimation />
                  </div>
                  <div v-else-if="adminCryptoTransactionList.data.length > 0" class="content-list" key="data">
                    <AdminCryptoTransactionsElement v-for="transaction in adminCryptoTransactionList.data"
                        v-bind:key="transaction._id" v-bind:transaction="transaction" />
                  </div>
                  <div v-else class="content-empty" key="empty">No transactions found.</div>
              </transition>
          </div>
          <div class="list-pagination">
              <button v-on:click="adminSetPage(adminCryptoTransactionList.page - 1)" class="button-prev"
                  v-bind:disabled="adminCryptoTransactionList.page <= 1">
                  <div class="button-inner">
                      <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                              d="M11.2788 4.30337C11.2297 4.2954 11.18 4.29173 11.1302 4.29237H2.66447L2.84907 4.20651C3.02951 4.12111 3.19366 4.00487 3.33417 3.86307L5.70819 1.48906C6.02085 1.19059 6.07339 0.710444 5.83269 0.351417C5.55254 -0.0311676 5.0153 -0.114237 4.63269 0.165907C4.60178 0.188552 4.5724 0.213237 4.54479 0.2398L0.251817 4.53278C-0.0836794 4.8679 -0.0839745 5.41152 0.251146 5.74702C0.251361 5.74723 0.251602 5.74747 0.251817 5.74769L4.54479 10.0407C4.88056 10.3755 5.42418 10.3747 5.75903 10.039C5.78538 10.0125 5.80999 9.98443 5.83269 9.95481C6.07339 9.59578 6.02085 9.11564 5.70819 8.81717L3.33847 6.43886C3.21249 6.31275 3.06766 6.20701 2.90917 6.12547L2.65159 6.00956H11.083C11.5216 6.02585 11.9064 5.71946 11.9888 5.28834C12.0647 4.82027 11.7468 4.3793 11.2788 4.30337Z" />
                      </svg>
                  </div>
              </button>
              <div class="pagination-info">
                  PAGE <span class="text-green-gradient">{{ adminCryptoTransactionList.page }}</span> /
                  {{ Math.ceil(adminCryptoTransactionList.count / 12) <= 0 ? '1' : Math.ceil(adminCryptoTransactionList.count / 12) }} </div>
                      <button v-on:click="adminSetPage(adminCryptoTransactionList.page + 1)" class="button-next"
                          v-bind:disabled="adminCryptoTransactionList.page >= Math.ceil(adminCryptoTransactionList.count / 12)">
                          <div class="button-inner">
                              <svg width="12" height="11" viewBox="0 0 12 11" fill="none"
                                  xmlns="http://www.w3.org/2000/svg">
                                  <path
                                      d="M0.721245 4.30337C0.770346 4.2954 0.820037 4.29173 0.869755 4.29237H9.33553L9.15093 4.20651C8.97049 4.12111 8.80634 4.00487 8.66583 3.86307L6.29181 1.48906C5.97915 1.19059 5.92661 0.710444 6.16731 0.351417C6.44746 -0.0311676 6.9847 -0.114237 7.36731 0.165907C7.39822 0.188552 7.4276 0.213237 7.45521 0.2398L11.7482 4.53278C12.0837 4.8679 12.084 5.41152 11.7489 5.74702C11.7486 5.74723 11.7484 5.74747 11.7482 5.74769L7.45521 10.0407C7.11944 10.3755 6.57582 10.3747 6.24097 10.039C6.21462 10.0125 6.19001 9.98443 6.16731 9.95481C5.92661 9.59578 5.97915 9.11564 6.29181 8.81717L8.66153 6.43886C8.78751 6.31275 8.93234 6.20701 9.09083 6.12547L9.34841 6.00956H0.917005C0.478396 6.02585 0.0935841 5.71946 0.0111866 5.28834C-0.0647192 4.82027 0.253177 4.3793 0.721245 4.30337Z" />
                              </svg>
                          </div>
                      </button>
              </div>
          </div>
      </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import LoadingAnimation from '@/components/LoadingAnimation';
import AdminCryptoTransactionsElement from "@/components/admin/AdminCryptoTransactionsElement";
import AdminFilterSort from '@/components/admin/AdminFilterSort';

export default {
  name: 'AdminCryptoTransactions',
  components: {
      LoadingAnimation,
      AdminCryptoTransactionsElement,
      AdminFilterSort
  },
  data () {
    return {
      type: "all"
    }
  },
  methods: {
      ...mapActions(['adminGetCryptoTransactionListSocket', 'adminSetCryptoTransactionListPage']),
      adminSetPage(page) {
          if (this.adminCryptoTransactionList.page === page) { return; }
          if (page < 1 || page > Math.ceil(this.adminCryptoTransactionList.count / 12)) { return; }

          this.adminSetCryptoTransactionListPage(page);

          const data = { page: this.adminCryptoTransactionList.page, type: this.type };
          this.adminGetCryptoTransactionListSocket(data);
    },
    adminSetType(value) {
      if (!value) {
        return;
      } else {
        this.type = value;
        const data = { page: this.adminCryptoTransactionList.page, type: value };
        this.adminGetCryptoTransactionListSocket(data);
      }
    }
  },
  computed: {
      ...mapGetters(['adminCryptoTransactionList'])
  },
  created() {
      if (this.adminCryptoTransactionList.loading === false) {
        const data = { page: this.adminCryptoTransactionList.page, type: this.type };
        this.adminGetCryptoTransactionListSocket(data);
      }
  }
}
</script>

<style scoped>
.admin-stats {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.filters-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  flex-wrap: wrap;
  gap: 10px;
  width: 100%;
  padding: 0;
  margin-bottom: 20px;
}

.filters-container .filter-button {
  min-width: 90px;
  height: 36px;
  padding: 0 20px;
  border-radius: 5px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
  background: transparent;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
}

.filters-container .filter-button:hover {
  color: var(--text-dim);
  background: var(--bg-active);
  border-color: var(--hairline);
}

.filters-container .filter-button.button-active {
  color: var(--primary);
  background: rgba(255,188,0,.1);
  border-color: rgba(255,188,0,.3);
}

.filters-container .filter-button.button-active:hover {
  background: rgba(255,188,0,.15);
  border-color: rgba(255,188,0,.4);
}

@media only screen and (max-width: 768px) {
  .filters-container {
    gap: 8px;
    margin-bottom: 15px;
  }

  .filters-container .filter-button {
    min-width: auto;
    flex: 1;
    padding: 0 16px;
    height: 34px;
    font-size: 13px;
  }
}

@media only screen and (max-width: 480px) {
  .filters-container {
    gap: 6px;
    margin-bottom: 12px;
  }

  .filters-container .filter-button {
    flex: 1 1 calc(33.333% - 8px);
    min-width: 0;
    padding: 0 12px;
    height: 32px;
    font-size: 12px;
  }
}

.admin-stats .stats-list {
  width: 100%;
  padding-top: 15px;
}

.admin-stats .list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  font-size: 14px;

  color: var(--text-dim);
}

.admin-stats .header-date,
.admin-stats .header-npc,
.admin-stats .header-steam,
.admin-stats .header-gift,
.admin-stats .header-crypto,
.admin-stats .header-cc,
.admin-stats .header-profit {
  width: 10%;
}


.admin-stats .header-limiteds,
.admin-stats .header-robux {
  width: 15%;
}

.admin-stats .header-profit {
  display: flex;
  justify-content: flex-end;
}

.admin-stats .list-content {
  width: 100%;
  margin-top: 20px;
  padding: 20px 0;
  border-top: 1px solid var(--bg-card);
  border-bottom: 1px solid var(--bg-card);
}

.admin-stats .content-loading {
  width: 100%;
  height: 330px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.admin-stats .content-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.admin-stats .content-loading.fade-leave-to {
  opacity: 0;
}

.admin-stats .content-list {
  width: 100%;
}

.admin-stats .content-empty {
  width: 100%;
  height: 192px;
  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 12px;
  font-weight: 600;
  color: var(--text-dim);
}

.admin-stats .content-list.fade-enter-active,
.admin-stats .content-empty.fade-enter-active {
  transition: opacity 0.5s;
}

.admin-stats .content-list.fade-enter-from,
.admin-stats .content-empty.fade-enter-from {
  opacity: 0;
}

.admin-stats .list-pagination {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 25px;
}

.admin-stats .list-pagination button {
  width: 52px;
  height: 37px;
  position: relative;
  padding: 1px;
  z-index: 1;
}

.admin-stats .list-pagination button:disabled {
  cursor: not-allowed;
}

.admin-stats .list-pagination button .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--bg-dark);
}

.admin-stats .list-pagination button:disabled .button-inner {
  background: var(--bg-dark);
  box-shadow: inset 0px 2px 4px #00000059;
}

.admin-stats .list-pagination button .button-inner svg {
  fill: var(--primary);
}

.admin-stats .list-pagination button:disabled .button-inner svg {
  fill: var(--text-dim);
}

.admin-stats .pagination-info {
  font-size: 12px;

  color: var(--text-dim);
}

@media only screen and (max-width: 1250px) {

  .admin-stats .stats-list {
      width: 100%;
      padding-top: 0;
      padding-right: 0;
  }

  .admin-stats .list-header {
      display: none;
  }

  .admin-stats .list-content {
      margin-top: 0;
      padding: 0 0 20px 0;
      border-top: none;
  }

}
</style>
