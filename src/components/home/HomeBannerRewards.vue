<template>
  <div class="home-banner-rewards">
    <div class="rewards-title">
      <div class="header">RAKEBACK</div>
      <div class="sub-text">Your level decides your % back!</div>
    </div>
    <div class="rewards-action">
      <div class="action-amount">
        <img src="@/assets/img/coins.webp" alt="" />
        <div v-if="
          authUser.user !== null &&
          authUser.user.rakeback !== undefined &&
          authUser.user.rakeback !== null &&
          authUser.user.rakeback.available !== null
        " class="amount-value">
          <span>{{
            rewardsFormatValue(authUser.user.rakeback.available).split(".")[0]
          }}</span>.{{
              rewardsFormatValue(authUser.user.rakeback.available).split(".")[1]
            }}
        </div>
        <div v-else class="amount-value"><span>0</span>.00</div>
      </div>
      <button v-if="authUser.user !== null" v-on:click="rewardsClaimButton()" v-click-sound class="button-claim"
        v-bind:disabled="socketSendLoading !== null">
        CLAIM
      </button>
      <button v-else v-on:click="modalsSetShow('Login')" v-click-sound class="button-claim"
        v-bind:disabled="socketSendLoading !== null">
        LOG IN
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "HomeBannerRewards",
  components: {},
  data() {
    return {
      homeBanners: ["Rain"],
      homePosition: 0,
      homeDirection: null,
      homeInterval: null,
    };
  },
  methods: {
    ...mapActions(["modalsSetShow", "rakebackSendClaimSocket"]),
    homeStartInterval() {
      clearInterval(this.homeInterval);
      this.homeInterval = setInterval(() => {
        this.homeNextButton();
      }, 6000);
    },
    homePreviousButton() {
      this.homeDirection = "left";
      this.homePosition =
        this.homePosition === 0
          ? this.homeBanners.length - 1
          : this.homePosition - 1;
      this.homeStartInterval();
    },
    homeNextButton() {
      this.homeDirection = "right";
      this.homePosition =
        this.homePosition >= this.homeBanners.length - 1
          ? 0
          : this.homePosition + 1;
      this.homeStartInterval();
    },
    rewardsFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    rewardsClaimButton() {
      const data = {};
      this.rakebackSendClaimSocket(data);
    },
  },
  computed: {
    ...mapGetters(["authUser", "socketSendLoading"]),
    rewardsGetRakebackInfo() {
      if (this.authUser.user === null) return null;
      const xp = this.authUser.user.xp / 1000;
      let info = null;

      if (xp >= 100000 && xp < 250000) {
        info = { name: "bronze", percentage: 0.05 };
      } else if (xp >= 250000 && xp < 500000) {
        info = { name: "silver", percentage: 0.1 };
      } else if (xp >= 500000 && xp < 1000000) {
        info = { name: "gold", percentage: 0.15 };
      } else if (xp >= 1000000 && xp < 2000000) {
        info = { name: "platinum", percentage: 0.2 };
      } else if (xp >= 2000000) {
        info = { name: "titanium", percentage: 0.25 };
      }

      return info;
    },
    rewardsGetRakebackProgress() {
      let progress = 0;

      if (this.rewardsGetRakebackInfo !== null) {
        progress = (100 / 0.25) * this.rewardsGetRakebackInfo.percentage;
      }

      return progress;
    },
  },
  beforeUnmount() {
    clearInterval(this.homeInterval);
  },
  mounted() {
    this.homeStartInterval();
  },
};
</script>

<style scoped>
.home-banner-rewards {
  width: 100%;
  max-width: 400px;
  padding: 25px 30px;
  border-radius: 17px;
  background: #0d0d0d;
  box-shadow: 0px 6px 10px #F1F1F126;
  display: flex;
  flex-direction: column;
  /* flex: 1 1 100px; */
  gap: 20px;
  align-items: center;
}

/* Title */
.rewards-title {
  font-family: "Poppins", sans-serif;
  font-weight: 700;
  font-size: 22px;
  text-align: center;
  background: #ffbc00;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-fill-color: transparent;
}

.rewards-title .sub-text {
  font-size: 12px;
}

/* Action Section */
.rewards-action {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: row;
  gap: 20px;
  width: 100%;
  max-width: 420px;
}

/* Coin and Value */
.action-amount {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: #ffffff10;
  padding: 10px 15px;
  border-radius: 12px;
  min-width: 140px;
  justify-content: center;
}

.action-amount img {
  width: 28px;
  height: 28px;
}

.amount-value {
  font-size: 20px;
  font-weight: bold;
  color: #fff;
  display: flex;
  gap: 2px;
}

.amount-value span {
  color: #ffbc00;
}

/* Buttons */
.button-claim {
  padding: 10px 20px;
  background-color: #ffbc00;
  color:#141414;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.button-claim:disabled {
  background-color: #ffbc0066;
  cursor: not-allowed;
}

.button-claim:hover:not(:disabled) {
  background-color: #1a1a1a;
}

@media (max-width: 1500px) {

  .action-amount {
    padding: 8px 0px;
  }

  .action-amount img {
    width: 20px;
    height: 20px;
  }

  .amount-value {
    font-size: 18px;
    gap: 2px;
  }

  .button-claim {
    padding: 10px 10px;
  }

}

@media (max-width: 1392px) {
  .action-amount {
    min-width: 100px;
  }
}
</style>
