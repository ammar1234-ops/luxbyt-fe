<template>
  <div class="affiliate-users-element">
    <div class="element-user">
      <div class="user-content">
        <div class="content-avatar">
          <AvatarImage v-bind:image="user.user.avatar" />
        </div>
        <div v-html="user.user.username" class="content-username"></div>
        <div class="content-rank" v-bind:class="['rank-' + user.user.rank]">{{ user.user.rank.toUpperCase() }}</div>
      </div>
    </div>
    <div class="element-date">
      <div class="cell-label">Date Referred</div>
      <div class="cell-value">{{ adminGetDate() }}</div>
    </div>
    <div class="element-balance balance-bet">
      <div class="cell-label">Wagered</div>
      <div class="cell-value cell-value-amount">
        <img src="@/assets/img/coins.webp" alt="coins" />
        <span class="amount-whole">{{ adminFormatValue(user.bet).split('.')[0] }}</span><span
          class="amount-decimal">.{{ adminFormatValue(user.bet).split('.')[1] }}</span>
      </div>
    </div>
    <div class="element-balance balance-depo">
      <div class="cell-label">Deposit</div>
      <div class="cell-value cell-value-amount">
        <img src="@/assets/img/coins.webp" alt="coins" />
        <span class="amount-whole">{{ adminFormatValue(user.deposit).split('.')[0] }}</span><span
          class="amount-decimal">.{{ adminFormatValue(user.deposit).split('.')[1] }}</span>
      </div>
    </div>
    <div class="element-balance balance-wd">
      <div class="cell-label">Withdraw</div>
      <div class="cell-value cell-value-amount">
        <img src="@/assets/img/coins.webp" alt="coins" />
        <span class="amount-whole">{{ adminFormatValue(user.withdraw).split('.')[0] }}</span><span
          class="amount-decimal">.{{ adminFormatValue(user.withdraw).split('.')[1] }}</span>
      </div>
    </div>
    <div class="element-balance balance-bal">
      <div class="cell-label">Balance</div>
      <div class="cell-value cell-value-amount">
        <img src="@/assets/img/coins.webp" alt="coins" />
        <span class="amount-whole">{{ adminFormatValue(user.user.balance + user.user.vault.amount).split('.')[0]
        }}</span><span class="amount-decimal">.{{ adminFormatValue(user.user.balance + user.user.vault.amount).split('.')[1]
        }}</span>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex';
import AvatarImage from '@/components/AvatarImage';

export default {
  name: 'AffiliateUsersElement',
  components: { AvatarImage },
  props: ['user'],
  methods: {
    ...mapActions(['modalsSetShow', 'modalsSetData']),
    adminFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    },
    adminViewButton() {
      this.modalsSetData({ user: this.user });
      this.modalsSetShow('AdminUser');
    },
    adminGetDate() {
      const date = new Date(this.user.createdAt);
      return (date.getMonth() + 1) + '/' + date.getDate() + '/' + date.getFullYear();
    },
  },
};
</script>

<style scoped>
/* ===== DESKTOP: table row ===== */
.affiliate-users-element {
  width: 100%;
  display: grid;
  grid-template-columns: 250px 200px 1fr 1fr 1fr 1fr;
  align-items: center;
  font-size: 13px;
  color: #ccc;
  height: 56px;
  padding: 0 16px;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.affiliate-users-element:nth-child(odd) {
  background-color: rgba(255, 188, 0, 0.03);
}

.affiliate-users-element:hover {
  background-color: rgba(255, 188, 0, 0.07);
}

/* User cell */
.affiliate-users-element .element-user .user-content {
  display: grid;
  align-items: center;
  grid-template-columns: 32px 1fr auto;
  gap: 10px;
  min-width: 0;
}

.affiliate-users-element .content-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  background: #0d0d0d;
}

.affiliate-users-element .content-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.affiliate-users-element .content-username {
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.affiliate-users-element .content-rank {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.5px;
  padding: 3px 7px;
  border-radius: 5px;
  background: rgba(255, 255, 255, 0.05);
  color: #888;
}

.affiliate-users-element .content-rank.rank-admin {
  background: rgba(253, 59, 49, 0.15);
  color: #fd3b31;
}

.affiliate-users-element .content-rank.rank-mod {
  background: rgba(0, 199, 77, 0.15);
  color: #00c74d;
}

.affiliate-users-element .content-rank.rank-partner {
  background: rgba(255, 188, 0, 0.15);
  color: #ffbc00;
}

/* Cell label (hidden on desktop, shown on mobile) */
.affiliate-users-element .cell-label {
  display: none;
}

.affiliate-users-element .cell-value {
  font-size: 13px;
  color: #ddd;
}

/* Amount cells */
.affiliate-users-element .cell-value-amount {
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
}

.affiliate-users-element .cell-value-amount img {
  width: 16px;
  height: 16px;
  align-self: center;
}

.affiliate-users-element .amount-whole {
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}

.affiliate-users-element .amount-decimal {
  font-size: 11px;
  color: #777;
}

@container main (max-width: 1024px) {
  .affiliate-users-element {
    grid-template-columns: 200px 160px 1fr 1fr 1fr 1fr;
    font-size: 12px;
  }
}

/* ===== MOBILE: card layout ===== */
@container main (max-width: 768px) {
  .affiliate-users-element {
    display: flex;
    flex-direction: column;
    height: auto;
    padding: 14px;
    gap: 12px;
    background: #0d0d0d;
    border: 1px solid #1f1f1f;
    margin-bottom: 8px;
  }

  .affiliate-users-element:nth-child(odd) {
    background: #0d0d0d;
  }

  .affiliate-users-element:hover {
    background: #0d0d0d;
    border-color: rgba(255, 188, 0, 0.25);
  }

  /* Top row: avatar + name + date pill on the right */
  .affiliate-users-element .element-user {
    width: 100%;
    display: flex;
    align-items: center;
    padding-bottom: 12px;
    border-bottom: 1px solid #1f1f1f;
  }

  .affiliate-users-element .element-user .user-content {
    width: 100%;
    grid-template-columns: 36px 1fr auto;
    gap: 12px;
  }

  .affiliate-users-element .content-avatar {
    width: 36px;
    height: 36px;
  }

  .affiliate-users-element .content-username {
    font-size: 14px;
  }

  /* Date moves into top row */
  .affiliate-users-element .element-date {
    display: none;
  }

  /* Stats grid: 2x2 labeled cells */
  .affiliate-users-element .element-balance {
    width: auto;
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  .affiliate-users-element .cell-label {
    display: block;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
    color: #777;
  }

  /* Lay the 4 balance cells in a 2x2 grid */
  .affiliate-users-element .balance-bet {
    grid-area: bet;
  }

  .affiliate-users-element .balance-depo {
    grid-area: depo;
  }

  .affiliate-users-element .balance-wd {
    grid-area: wd;
  }

  .affiliate-users-element .balance-bal {
    grid-area: bal;
  }

  /* We need a grid wrapper — convert the host to grid for the balance cells.
     Use a pseudo-trick: make the host flex column, but force the balance cells
     to a 2-column grid by wrapping them visually via display:contents? Simpler:
     use grid on host and place .element-user as full-width row. */
  .affiliate-users-element {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "user user"
      "bet depo"
      "wd bal";
    gap: 12px;
  }

  .affiliate-users-element .element-user {
    grid-area: user;
  }

  .affiliate-users-element .amount-whole {
    font-size: 15px;
  }
}

@container main (max-width: 420px) {
  .affiliate-users-element .content-rank {
    display: none;
  }

  .affiliate-users-element .amount-whole {
    font-size: 14px;
  }
}
</style>
