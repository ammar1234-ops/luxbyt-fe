<template>
  <div class="home-methods">
    <!-- <div class="methods-title">
            <div class="methods-title-line"></div>
            <span>OUR DEPOSIT METHODS</span>
            <div class="methods-title-line"></div>
        </div> -->
    <div class="methods-list">
      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/sol.png" alt="" />
        <div class="text">SOL</div>
      </router-link>

      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/btc.png" alt="" />
        <div class="text">BTC</div>
      </router-link>
      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/eth.png" alt="" />
        <div class="text">ETH</div>
      </router-link>
      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/ltc.png" alt="" />
        <div class="text">LTC</div>
      </router-link>
      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/doge.png" alt="" />
        <div class="text">DOGE</div>
      </router-link>
      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/trx.png" alt="" />
        <div class="text">TRX</div>
      </router-link>
      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/usdt_trc20.png" alt="" />
        <div class="text">TRC</div>
      </router-link>
      <router-link to="/deposit/crypto" class="home-method-element">
        <img src="@/assets/img/cashier/usdt_erc20.png" alt="" />
        <div class="text">ERC</div>
      </router-link>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "HomeDepositMethods",
  methods: {
    ...mapActions(["notificationShow", "modalsSetShow"]),
    homeCashierButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      this.modalsSetShow("Cashier");
    },
  },
  computed: {
    ...mapGetters(["authUser"]),
  },
};
</script>

<style scoped>
.home .home-methods {
  width: 100%;
  /* height: 37px; */
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 10px;
  /* margin-top: 20px; */
  /* padding-top: 20px; */
  /* border-top: 1px solid #20252d; */
}

.home .methods-title {
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  display: flex;
  width: 100%;
  gap: 20px;
  justify-content: space-between;
  align-items: center;
}

.home .methods-title .methods-title-line {
  flex: 1 1;
  background-color: #99999933;
  height: 3px;
  /* width: 50%; */
}

.home .methods-list {
  width: 97%;
  margin-top: 15px;
  padding: 12px 25px;
  display: flex;
  align-items: center;
  border-radius: 8px;
  /* border: 1px solid #28e4e4; */
  background: #151B2154;
  overflow-x: scroll;
  gap: 20px;
  justify-content: center;
}

a.home-method-element {
  display: flex;
  height: 40px;
  /* margin-right: 30px; */
  color: rgb(255, 243, 177);
  font-size: 30px;
  align-items: center;
  gap: 20px;
}

a.home-method-element img {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  transition: transform 0.3s ease;
}

a.home-method-element img:hover {
  transform: scale(1.1);
}

a.home-method-element:last-child {
  margin-right: 0;
}

@container main (max-width: 1024px) {
  .home .methods-list {
    padding-left: calc((100% - 320px) / 9);
    padding-right: calc((100% - 320px) / 9);
    gap: calc((100% - 320px) / 9);
  }

  a.home-method-element .text {
    display: none;
  }
}

@container main (max-width: 400px) {
  .home .methods-list {
    /* padding-left: 9px;
    padding-right: 9px; */
    gap: 9px;
    overflow-x: scroll;
  }
}
</style>
