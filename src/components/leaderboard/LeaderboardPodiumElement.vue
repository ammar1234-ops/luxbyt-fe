<template>
  <div class="leaderboard-podium-element">
    <div class="element-inner">
      <div class="inner-badge">
        <img class="rank-2" src="~@/assets/img/leaderboard/rank-2.webp" />
        <img class="rank-1" src="~@/assets/img/leaderboard/rank-1.webp" />
        <img class="rank-3" src="~@/assets/img/leaderboard/rank-3.webp" />
      </div>
      <div class="user-avatar">
        <AvatarImage v-bind:image="winner !== null && winner.user !== undefined && winner.user !== null
          ? winner.user.avatar
          : ''
          " />
      </div>
      <div class="element-username">{{ leaderboardGetUsername }}</div>
      <div class="badge">
        <div class="inner-wagered">
          Wagered
          <div class="inner-wrapper">
            <img src="@/assets/img/coins.webp" alt="coins-image" />
            <div class="wagered-value">
              <span v-if="winner !== null">{{
                leaderboardFormatValue(winner.points).split(".")[0]
              }}</span>
              <span v-else>0</span>
            </div>
          </div>
        </div>
        <div class="inner-prize">
          Prize
          <div class="inner-wrapper">
            <img src="@/assets/img/coins.webp" alt="coins-image" />
            <div class="prize-value" v-if="winner !== null">
              <span>{{
                leaderboardFormatValue(winner.prize).split(".")[0]
              }}</span>.{{ leaderboardFormatValue(winner.prize).split(".")[1] }}
            </div>
            <div class="prize-value" v-else><span>0</span>.00</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import AvatarImage from "@/components/AvatarImage";

export default {
  name: "LeaderboardPodiumElement",
  components: {
    AvatarImage,
  },
  props: ["position", "winner"],
  methods: {
    leaderboardFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
  computed: {
    leaderboardGetUsername() {
      let username = "Empty";

      if (
        this.winner !== null &&
        this.winner.user !== undefined &&
        this.winner.user !== null
      ) {
        username = this.winner.user.username;
      } else if (this.winner !== null && this.winner.user === null) {
        username = "Anonymous";
      }

      return username;
    },
  },
};
</script>

<style scoped>
.leaderboard-podium-element {
  width: 200px;
  height: 234px;
  margin-right: 100px;
  border-radius: 8px;
}

.leaderboard-podium-element:first-child {
  transform: rotate(-2deg);
  border: 1px solid#93A4C3;
  background: radial-gradient(71.04% 33.46% at 50% 99.83%,
      #8B8B8B40 0%,
      #8B8B8B00 100%),
    linear-gradient(0deg, #31293f 0%, #1d1826 100%);
  box-shadow: 0px 8px 0px -4px #93a4c3,
    0px 16px 101.3px 0px #8B8B8B24;

  width: 271;
  height: 358;
  top: 38px;
  left: 28px;
  border-top-left-radius: 141.81px;
  border-top-right-radius: 141.81px;
  border-bottom-right-radius: 8.27px;
  border-bottom-left-radius: 8.27px;
  background: #255259;
}

.leaderboard-podium-element:nth-child(2) {
  border: 1px solid #edcb4c;
  background: radial-gradient(71.04% 33.46% at 50% 99.83%,
      #8B8B8B40 0%,
      #8B8B8B00 100%),
    linear-gradient(0deg, #31293f 0%, #1d1826 100%);
  box-shadow: 0px 10px 0px -4px #edcb4c,
    0px 0px 45px 0px #DEC30008 inset,
    0px 0px 195.7px 0px #E5C90017;

  width: 271;
  height: 358;
  top: 38px;
  left: 28px;
  border-top-left-radius: 141.81px;
  border-top-right-radius: 141.81px;
  border-bottom-right-radius: 8.27px;
  border-bottom-left-radius: 8.27px;
  background: #255259;
}

.leaderboard-podium-element:nth-child(3) {
  transform: rotate(2deg);
  border: 1px solid #be6f34;
  background: radial-gradient(71.04% 33.46% at 50% 99.83%,
      #8B8B8B40 0%,
      #8B8B8B00 100%),
    linear-gradient(0deg, #31293f 0%, #1d1826 100%);
  box-shadow: 0px 8px 0px -4px #be6f34,
    0px 16px 101.3px 0px #C48C2917;

  width: 271;
  height: 358;
  top: 38px;
  left: 28px;
  border-top-left-radius: 141.81px;
  border-top-right-radius: 141.81px;
  border-bottom-right-radius: 8.27px;
  border-bottom-left-radius: 8.27px;
  background: #255259;
}

.leaderboard-podium-element:nth-child(3) {
  margin-right: 0;
}

.leaderboard-podium-element:first-child,
.leaderboard-podium-element:nth-child(3) {
  margin-top: 40px;
}

.leaderboard-podium-element .element-inner,
.leaderboard-podium-element .element-loading {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding: 25px 10px 10px 10px;
}

.leaderboard-podium-element .element-loading {
  border-radius: 8px;
  overflow: hidden;
}

.leaderboard-podium-element .element-loading:after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation: loading_animation-7458ab88 1s ease infinite;
  background: linear-gradient(90deg,
      hsla(0, 0%, 100%, 0) 0,
      hsla(0, 0%, 100%, 0.1) 50%,
      hsla(0, 0%, 100%, 0));
}

.leaderboard-podium-element .inner-badge {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 6px;
  top: -60px;
  left: -40px;

  border-radius: 0 0 5px 5px;
}

.leaderboard-podium-element:first-child .inner-badge {
  top: -50px;
  left: -30px;
}

.leaderboard-podium-element .inner-badge img.rank-1 {
  width: 77px;
  height: 74px;
}

.leaderboard-podium-element .inner-badge img.rank-2 {
  width: 62px;
  height: 61px;
}

.leaderboard-podium-element .inner-badge img.rank-3 {
  width: 49px;
  height: 59px;
}

.leaderboard-podium-element:first-child .inner-badge img.rank-1,
.leaderboard-podium-element:first-child .inner-badge img.rank-3 {
  display: none;
}

.leaderboard-podium-element:nth-child(2) .inner-badge img.rank-2,
.leaderboard-podium-element:nth-child(2) .inner-badge img.rank-3 {
  display: none;
}

.leaderboard-podium-element:nth-child(3) .inner-badge {
  top: -40px;
  left: -20px;
}

.leaderboard-podium-element:nth-child(3) .inner-badge img.rank-1,
.leaderboard-podium-element:nth-child(3) .inner-badge img.rank-2 {
  display: none;
}

.leaderboard-podium-element .inner-badge svg {
  fill: #fff;
}

.leaderboard-podium-element .avatar-image {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #1a1522;
}

.avatar-image img {
  width: 100%;
  height: 100%;
}

.element-username {
  color: #fff;
  text-align: center;
  font-family: Poppins;
  font-size: 13px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
}

.leaderboard-podium-element .inner-username {
  max-width: 120px;
  margin-top: 12px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.leaderboard-podium-element .badge {
  width: 130%;
  height: 60px;
  display: flex;
  flex-direction: row;
  gap: 22%;
  justify-content: center;
  margin-top: 12px;
  padding-top: 5px;
  border-radius: 5px;
  background: #26373e;
}

.leaderboard-podium-element .inner-prize,
.leaderboard-podium-element .inner-wagered {
  display: flex;
  flex-direction: column;
  gap: 5px;
  align-items: center;
  margin-top: 0px;
  color: #fff;
  font-family: Poppins;
  font-size: 13px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  width: 30%;
}

/* .leaderboard-podium-element .inner-prize {
  width: 130%;
  height: 60px;
  justify-content: center;
  margin-top: 12px;
  border-radius: 5px;
  background: #26373e;
} */
.leaderboard-podium-element .inner-wrapper {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  min-width: 45px;
  height: 100%;
  border-radius: 5px;
  background: #255259;
  justify-content: center;
  margin-bottom: 5px;
}

.leaderboard-podium-element .inner-prize .inner-wrapper img,
.leaderboard-podium-element .inner-wagered .inner-wrapper img {
  width: 15px;
  height: 15px;
  margin-left: 5px;
  margin-right: 3px;
  margin-bottom: 3px;
}

/* .leaderboard-podium-element .inner-prize img {
  width: 15px;
  margin-left: 5px;
  margin-right: 3px;
  margin-bottom: 0px;
} */

.leaderboard-podium-element .prize-value,
.leaderboard-podium-element .wagered-value {
  color: #fff;
  font-family: Poppins;
  font-size: 11.5px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
}

.leaderboard-podium-element .prize-value {
  font-size: 12px;
}

.leaderboard-podium-element .prize-value span,
.leaderboard-podium-element .wagered-value span {
  font-size: 12px;

  color: #fff;
}

.leaderboard-podium-element .prize-value span {
  color: #fff;
}

@keyframes loading_animation-7458ab88 {
  0% {
    transform: translateX(-100%);
  }

  50% {
    transform: translateX(100%);
  }

  to {
    transform: translateX(100%);
  }
}

/* 
@container main (max-width: 800px) {
  .leaderboard-podium-element {
    margin-right: 30px;
  }
} */

@container main (max-width: 768px) {
  .leaderboard-podium-element .badge {
    max-width: 290px;
  }

  .leaderboard-podium-element {
    width: 50%;
    height: 170px;
    margin-top: 0px;
    margin-right: auto;
    margin-left: auto;
  }

  .leaderboard-podium-element:first-child {
    grid-column: 1/1;
    grid-row: 2/2;
    width: 80%;
    margin-right: 0px;
    margin-top: 10px;
  }

  .leaderboard-podium-element:nth-child(2) {
    grid-column: 1/3;
    max-width: 300px;
    grid-row: 1/1;
  }

  .leaderboard-podium-element:nth-child(3) {
    grid-column: 2/2;
    grid-row: 2/2;
    width: 80%;
    margin-left: 0px;
    margin-top: 10px;
  }

  .leaderboard-podium-element .avatar-image {
    width: 40px;
    height: 40px;
  }

  .leaderboard-podium-element .element-inner {
    padding: 15px 10px 10px 10px;
  }
}

@container main (max-width: 425px) {

  .leaderboard-podium-element .inner-prize,
  .leaderboard-podium-element .inner-wagered {
    font-size: 11px;
  }

  .leaderboard-podium-element .inner-prize .inner-wrapper img,
  .leaderboard-podium-element .inner-wagered .inner-wrapper img {
    width: 10px;
    height: 10px;
    margin-left: 5px;
    margin-right: 3px;
    margin-bottom: 3px;
  }
}
</style>
