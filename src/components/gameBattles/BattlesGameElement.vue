<template>
  <router-link v-bind:to="'/battles/' + game._id" class="battles-game-element" v-bind:class="[
    'element-' + game.state,
    'element-' + game.mode,
    {
      'element-crazy': game.options.cursed === true,
      'element-terminal': game.options.terminal === true,
    },
  ]" enter-active-class="enter-active" move-class="list-move">
    <div class="element-left">
      <div class="rounds-box">{{ this.game.bets[0].outcomes.length }}/{{ battlesBoxCount }} Rounds</div>

      <div class="left-users">
        <div v-for="(bet, index) in battlesGetBets" v-bind:key="index" class="users-element">
          <div class="element-info">
            <AvatarImage v-if="bet !== null" v-bind:image="bet.bot === true ? battlesGetBotAvatar(index) : bet.user.avatar
              " />
            <IconSpinner v-else />
          </div>
          <div v-if="
            index + 1 !== game.playerCount && (
              (game.mode !== 'group' && ((game.playerCount===6 && index ===2) || (game.playerCount===4 && index ===1)))
              || (game.mode === 'standard'))
          " class="element-separator">
            <IconVersusGradient />
          </div>
        </div>
      </div>
      <span>
        <span v-if="game.options.cursed === true && game.mode !== 'group'" style="color: #f74b4a">Crazy
        </span>
        <span v-else-if="battlesGetMode === 'group'" style="color: #63852a">Group</span>
        <span v-else-if="battlesGetMode === 'team'" style="color: #a3a3f3">Team</span>
        <span v-else style="color: #fff">Normal</span>
      </span>
    </div>
    <!-- <div class="element-cases"> -->
    <BattlesGameOverViewBoxes v-bind:boxes="battlesGetBoxes" v-bind:currentRound="this.game.bets[0].outcomes.length"
      v-bind:state="this.game.state" />
    <!-- </div> -->


    <div class="element-right">
      <div class="price-box">
        <div class="element-amount">
          <img src="@/assets/img/coins.webp" alt="coins-image" />
          <div class="amount-value">
            <span>{{
              battlesFormatValue(
                game.amount -
                Math.floor((game.amount * game.options.funding) / 100)
              ).split(".")[0]
            }}</span>.{{
                battlesFormatValue(
                  game.amount -
                  Math.floor((game.amount * game.options.funding) / 100)
                ).split(".")[1]
              }}
          </div>
        </div>
        <div class="battle-price"><span>Battle Price</span></div>
        <div class="battle-mode">
          <span>
            <span v-if="game.options.cursed === true" style="color: #f74b4a">Crazy
            </span>
            <span v-else-if="battlesGetMode === 'group'" style="color: #63852a">Group</span>
            <span v-else-if="battlesGetMode === 'team'" style="color: #f3f3f3">Team</span>
            <span v-else style="color: #fff">Normal</span>
          </span>
        </div>
      </div>

      <div class="right-actions">
        <!---->

        <div class="right-info" v-if="game.state === 'created'">Waiting for players...</div>
        <div class="right-info" v-else-if="game.state === 'rolling'">Rolling...</div>
        <div class="right-info" v-else-if="game.state === 'completed'">$ <span>{{
          battlesFormatValue(
            battlesGetTotalPayouts
          ).split(".")[0]
            }}</span>.{{
              battlesFormatValue(
                battlesGetTotalPayouts
              ).split(".")[1]
            }}</div>
        <div class="right-info" v-else>Starting...</div>
        <router-link v-if="game.state === 'created'" v-bind:to="'/battles/' + game._id" class="button-join">

          <IconBattles />
          Join Battle
        </router-link>
        <router-link v-else v-bind:to="'/battles/' + game._id" class="link-watch link-full">
          <svg xmlns="http://www.w3.org/2000/svg" height="16" width="18" viewBox="0 0 576 512">
            <path
              d="M288 32c-80.8 0-145.5 36.8-192.6 80.6C48.6 156 17.3 208 2.5 243.7c-3.3 7.9-3.3 16.7 0 24.6C17.3 304 48.6 356 95.4 399.4C142.5 443.2 207.2 480 288 480s145.5-36.8 192.6-80.6c46.8-43.5 78.1-95.4 93-131.1c3.3-7.9 3.3-16.7 0-24.6c-14.9-35.7-46.2-87.7-93-131.1C433.5 68.8 368.8 32 288 32zM144 256a144 144 0 1 1 288 0 144 144 0 1 1 -288 0zm144-64c0 35.3-28.7 64-64 64c-7.1 0-13.9-1.2-20.3-3.3c-5.5-1.8-11.9 1.6-11.7 7.4c.3 6.9 1.3 13.8 3.2 20.7c13.7 51.2 66.4 81.6 117.6 67.9s81.6-66.4 67.9-117.6c-11.1-41.5-47.8-69.4-88.6-71.1c-5.8-.2-9.2 6.1-7.4 11.7c2.1 6.4 3.3 13.2 3.3 20.3z">
            </path>
          </svg>
          View Battle
        </router-link>
      </div>
    </div>
  </router-link>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import IconTerminalGradient from "@/components/icons/IconTerminalGradient";
import IconCursedGradient from "@/components/icons/IconCursedGradient";
import IconVersusGradient from "@/components/icons/IconVersusGradient";
import IconGroupGradient from "@/components/icons/IconGroupGradient";
import IconSpinner from "@/components/icons/IconSpinner";
import BattlesGameOverViewBoxes from "@/components/gameBattles/BattlesGameOverViewBoxes";
import IconBattles from '@/components/icons/IconBattles';

export default {
  name: "BattlesGameElement",
  props: ["game"],
  components: {
    AvatarImage,
    IconTerminalGradient,
    IconCursedGradient,
    IconVersusGradient,
    IconGroupGradient,
    IconSpinner,
    BattlesGameOverViewBoxes,
    IconBattles
  },
  methods: {
    ...mapActions(["notificationShow", "battlesSendJoinSocket"]),
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    battlesGetRank(user) {
      let rank = user.rakeback;

      if (user.rank !== "user") {
        rank = user.rank;
      }

      return rank;
    },
    battlesGetLevelColor(user) {
      let color = "";

      if (user.level >= 2 && user.level < 26) {
        color = "blue";
      } else if (user.level >= 26 && user.level < 51) {
        color = "green";
      } else if (user.level >= 51 && user.level < 76) {
        color = "orange";
      } else if (user.level >= 76 && user.level < 100) {
        color = "red";
      } else if (user.level >= 100) {
        color = "purple";
      }

      return color;
    },
    battlesJoinButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      const data = { gameId: this.game._id, slot: this.game.bets.length };
      this.battlesSendJoinSocket(data);
    },
    battlesGetBotAvatar(pos) {
      let avatar = require(`@/assets/img/avatar/bot${pos}.webp`);
      return avatar;
    },

  },
  computed: {
    ...mapGetters(["socketSendLoading", "authUser", "battlesFilterType"]),
    battlesGetMode() {
      let mode = "standard";
      if (this.game.mode === "group") {
        mode = "group";
      } else if (this.game.mode === 'team') {
        mode = 'team';
      }
      return mode;
    },

    battlesGetOption() {
      let option = "";
      if (
        this.game.options.cursed === true &&
        this.game.options.terminal === false
      ) {
        option = "CURSED";
      } else if (
        this.game.options.cursed === false &&
        this.game.options.terminal === true
      ) {
        option = "TERMINAL";
      }

      return option;
    },
    battlesGetBets() {
      let bets = [];

      for (let bet = 0; bet < this.game.playerCount; bet++) {
        const index = this.game.bets.findIndex(
          (element) => element.slot === bet
        );

        bets.push(index !== -1 ? this.game.bets[index] : null);
      }

      return bets;
    },
    battlesGetTotalPayouts() {
      let payout = 0;
      this.game.bets.forEach(bet => {
        payout += bet.payout;
      })
      return payout;
    },
    battlesGetBoxes() {
      let boxes = [];
      for (const box of this.game.boxes) {
        for (let i = 0; i < box.count; i++) {
          boxes.push(box.box);
        }
      }

      return boxes;
    },
    battlesBoxCount() {
      let count = 0;
      for (const box of this.game.boxes) {
        for (let i = 0; i < box.count; i++) {
          count++;
        }
      }

      return count;
    },
  },

};
</script>

<style scoped>
.battles-game-element {
  width: 100%;
  height: 110px;
  display: grid;
  align-items: center;
  grid-template-columns: 340px calc(100% - 680px) 340px;
  margin-top: 15px;
  border-radius: 8px;
  background: #060606;
  backdrop-filter: blur(14.123956680297852px);
  animation: fadeIn 1s ease-in-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}


.battles-game-element:hover {
  scale: 1.005;
}

.battles-game-element:first-child {
  margin-top: 0;
}

.battles-game-element .element-left {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: center;
  justify-content: center;
  border-right: 1px solid #262c3a;
}

.battles-game-element .element-left span {
  text-wrap: nowrap;
  font-size: 13px;
  font-weight: 600;
  color: #626c7e;
}

.battles-game-element.element-crazy .element-left span {
  color: #fc3b30;
}

.battles-game-element .rounds-box {
  height: 24px;
  padding: 0 9px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #4babce;
  background: #191e275e;
}

.battles-game-element.element-completed {
  opacity: 0.7;
}

.battles-game-element.element-completed .rounds-box {
  color: gold;
}

.battles-game-element.element-rolling .rounds-box {
  color: #aaa;
}

.battles-game-element .left-users {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.battles-game-element .users-element {
  display: flex;
  align-items: center;
  margin-right: 6px;
}

.battles-game-element .users-element:last-child {
  margin-right: 0;
}

.battles-game-element .element-info {
  width: 36px;
  height: 36px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  overflow: hidden;
  background: #ffffff48;
}

.battles-game-element .element-info .avatar-image {
  width: 100%;
  height: 100%;
}

.battles-game-element .element-info svg {
  width: 22px;
  height: 22px;
  fill: #25da5b;
  animation: waiting_animation-323519d8 1.5s linear infinite both;
}

.battles-game-element .element-separator {
  margin-left: 6px;
  font-size: 12px;

  color: #596076;
}

.battles-game-element .element-cases {
  width: 100%;
  height: 110px;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}




.battles-game-element .cases-list {
  height: 100%;
  display: flex;
  align-items: center;

}

.battles-game-element .cases-list img {
  height: 76px;
  margin-right: 15px;
}

.battles-game-element .element-right {
  width: 100%;
  height: 100%;
  padding: 0 30px;
  display: grid;
  grid-template-columns: 30% 60%;
  justify-content: center;
  gap: 10%;
  border-left: 1px solid #262c3a;
}

.battles-game-element .price-box {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* gap: 3px; */
}

.battles-game-element .battle-price {
  display: block;
}

.battles-game-element .battle-mode {
  display: none;
}

.battles-game-element .price-box span {
  font-size: 13px;
  font-weight: 500;
  color: #cdd5e2;
}

.battles-game-element .element-amount {
  width: 100%;
  height: 42px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
}

.battles-game-element .element-amount img {
  width: 21px;
  margin-right: 10px;
}

.battles-game-element .element-amount span {
  font-size: 12px;

  color: #bbb;
}

.battles-game-element .element-amount span span {
  font-size: 15px;

  color: #fff;
}

.battles-game-element .element-right .element-amount {
  display: flex;
  align-items: center;
}

.battles-game-element .element-right .element-amount img {
  width: 21px;
  margin-right: 10px;
}

.battles-game-element .element-right .amount-value {
  font-size: 12px;

  color: #bbb;
}

.battles-game-element .element-right .amount-value span {
  font-size: 15px;

  color: #fff;
}

.battles-game-element .right-actions {
  width: 100%;
  height: 100%;
  display: flex;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
}

.battles-game-element .right-actions .right-info {
  color: white
}

.battles-game-element a.link-watch,
.battles-game-element a.button-join {
  height: 42px;
  display: flex;

  justify-content: center;
  align-items: center;
  border-radius: 5px;
  font-size: 14px;
  font-weight: 500;
}

.battles-game-element a.button-join {
  /* width: calc(100% - 54px); */
  width: 100%;

  color: #fff;
  background: #ffbc00;
  backdrop-filter: blur(11.326859474182129px);

  box-shadow: 0px 0px 6.07px 1.82px #ffbc0033;
}

.battles-game-element a.button-join:hover {
  backdrop-filter: blur(5px);
}

.battles-game-element a.link-watch {
  width: 46px;
  color: #fff;
  background: #060606;
  backdrop-filter: blur(11.326859474182129px);

  box-shadow: 0px 0px 6.07px 1.82px #ffbc0033;
}

.battles-game-element a.link-watch.link-full {
  width: 100%;
}

.battles-game-element a.link-watch:hover {
  color: #fff;
  background: #1a1a1a;
  border: 1px solid #ffffff;
}

.battles-game-element a.link-watch svg {
  fill: #fff;
  transition: fill 0.3s ease;
}

.battles-game-element a.link-watch.link-full svg {
  margin-right: 8px;
}

.battles-game-element a.link-watch:hover svg {
  fill: #fff;
}

@keyframes waiting_animation-323519d8 {
  0% {
    transform: rotate(0);
  }

  to {
    transform: rotate(1turn);
  }
}

@container main (max-width: 768px) {
  .battles-game-element {
    height: 100%;
    grid-template-rows: 100px 110px 100px;
    grid-template-columns: 100%;
    /* grid-gap: 10px 30px; */
  }

  .battles-game-element .element-left {
    /* grid-column: 1/4; */
    border-bottom: 1px solid #262c3a;
    border-right: none;
  }

  .battles-game-element .element-left span {
    display: none;
  }

  .battles-game-element .element-right {
    /* grid-column: 1/4; */
    border-top: 1px solid #262c3a;
    border-left: none;
    display: grid;
    /* padding: 0 25px; */
    /* padding-right: 20px; */
    /* grid-template-columns: 30% 70%; */
  }

  .battles-game-element .battle-price {
    display: none;
  }

  .battles-game-element .battle-mode {
    display: block;
  }
}
</style>
