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
        <div class="users-team">
          <div v-for="(bet, index) in battlesGetTeam1" v-bind:key="'t1-' + index" class="users-element">
            <div class="element-info">
              <AvatarImage v-if="bet !== null" v-bind:image="bet.bot === true ? battlesGetBotAvatar(index) : bet.user.avatar" />
              <IconSpinner v-else />
            </div>
          </div>
        </div>
        <div v-if="game.mode !== 'group'" class="team-vs-sep"><span class="vs-text">VS</span></div>
        <div class="users-team">
          <div v-for="(bet, index) in battlesGetTeam2" v-bind:key="'t2-' + index" class="users-element">
            <div class="element-info">
              <AvatarImage v-if="bet !== null" v-bind:image="bet.bot === true ? battlesGetBotAvatar(index + battlesGetHalfCount) : bet.user.avatar" />
              <IconSpinner v-else />
            </div>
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
    battlesGetHalfCount() {
      return Math.ceil(this.game.playerCount / 2);
    },
    battlesGetTeam1() {
      return this.battlesGetBets.slice(0, this.battlesGetHalfCount);
    },
    battlesGetTeam2() {
      return this.battlesGetBets.slice(this.battlesGetHalfCount);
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
  height: 120px;
  display: grid;
  align-items: center;
  grid-template-columns: minmax(0, 280px) minmax(0, 1fr) minmax(0, 280px);
  border-radius: 12px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  text-decoration: none;
  font-family: 'Outfit', sans-serif;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
  animation: fadeIn 0.4s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}

.battles-game-element:hover {
  transform: translateY(-2px);
  border-color: rgba(255, 188, 0, 0.4);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35), 0 0 16px rgba(255, 188, 0, 0.08);
}

.battles-game-element.element-completed {
  opacity: 0.65;
}

.battles-game-element .element-left {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  justify-content: center;
  border-right: 1px solid var(--glass-border);
  overflow: hidden;
  padding: 8px 12px;
  min-width: 0;
}

.battles-game-element .element-left span {
  text-wrap: nowrap;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.battles-game-element.element-crazy .element-left span {
  color: var(--accent);
}

.battles-game-element .rounds-box {
  height: 22px;
  padding: 0 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.3px;
  color: var(--primary);
  background: rgba(255, 188, 0, 0.1);
  border: 1px solid rgba(255, 188, 0, 0.2);
}

.battles-game-element.element-completed .rounds-box {
  color: #2ed573;
  background: rgba(46, 213, 115, 0.1);
  border-color: rgba(46, 213, 115, 0.25);
}

.battles-game-element.element-rolling .rounds-box {
  color: var(--accent);
  background: rgba(255, 71, 87, 0.1);
  border-color: rgba(255, 71, 87, 0.25);
}

.battles-game-element .left-users {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 6px;
  overflow: hidden;
  min-width: 0;
}

.battles-game-element .users-team {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.battles-game-element .team-vs-sep {
  padding: 0 2px;
  flex-shrink: 0;
}

.battles-game-element .vs-text {
  font-family: 'Montserrat', sans-serif;
  font-size: 9px;
  font-weight: 800;
  color: var(--primary);
  letter-spacing: 0.5px;
}

.battles-game-element .users-element {
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.battles-game-element .element-info {
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%;
  overflow: hidden;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  flex-shrink: 0;
}

.battles-game-element .element-info .avatar-image {
  width: 100%;
  height: 100%;
}

.battles-game-element .element-info svg {
  width: 16px;
  height: 16px;
  fill: var(--primary);
  animation: waiting_animation-323519d8 1.5s linear infinite both;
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
  padding: 0 24px;
  display: grid;
  grid-template-columns: 35% 1fr;
  align-items: center;
  gap: 14px;
  border-left: 1px solid var(--glass-border);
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
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.3px;
  color: var(--text-dim);
  text-transform: uppercase;
}

.battles-game-element .element-amount {
  width: 100%;
  height: 38px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
}

.battles-game-element .element-amount img {
  width: 20px;
  margin-right: 0;
}

.battles-game-element .element-amount span {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-dim);
}

.battles-game-element .element-amount span span {
  font-size: 17px;
  font-weight: 800;
  color: var(--text-main);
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
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.3px;
  text-decoration: none;
  transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
}

.battles-game-element a.button-join {
  width: 100%;
  color: #000;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  box-shadow: 0 4px 12px rgba(255, 188, 0, 0.25);
}

.battles-game-element a.button-join:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
  box-shadow: 0 6px 18px rgba(255, 188, 0, 0.4);
}

.battles-game-element a.link-watch {
  width: 100%;
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--glass-border);
}

.battles-game-element a.link-watch.link-full {
  width: 100%;
}

.battles-game-element a.link-watch:hover {
  color: var(--primary);
  background: rgba(255, 188, 0, 0.08);
  border-color: rgba(255, 188, 0, 0.3);
}

.battles-game-element a.link-watch svg {
  fill: currentColor;
  transition: fill 0.2s ease;
  width: 14px;
}

.battles-game-element a.link-watch.link-full svg {
  margin-right: 0;
}

@keyframes waiting_animation-323519d8 {
  0% {
    transform: rotate(0);
  }

  to {
    transform: rotate(1turn);
  }
}

@container main (max-width: 1024px) {
  .battles-game-element {
    grid-template-columns: minmax(0, 220px) minmax(0, 1fr) minmax(0, 220px);
  }
}

@container main (max-width: 860px) {
  .battles-game-element {
    grid-template-columns: minmax(0, 180px) minmax(0, 1fr) minmax(0, 180px);
  }

  .battles-game-element .element-info {
    width: 24px;
    height: 24px;
  }

  .battles-game-element .element-info svg {
    width: 13px;
    height: 13px;
  }

  .battles-game-element .users-team {
    gap: 3px;
  }
}

@container main (max-width: 768px) {
  .battles-game-element {
    height: auto;
    grid-template-rows: auto auto auto;
    grid-template-columns: 100%;
  }

  .battles-game-element .element-left {
    padding: 12px;
    flex-direction: column;
    gap: 8px;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid var(--glass-border);
    border-right: none;
  }

  .battles-game-element .left-users {
    flex-direction: column;
    gap: 4px;
  }

  .battles-game-element .users-team {
    justify-content: center;
  }

  .battles-game-element .element-info {
    width: 26px;
    height: 26px;
  }

  .battles-game-element .element-info svg {
    width: 14px;
    height: 14px;
  }

  .battles-game-element .element-right {
    padding: 10px 12px;
    border-top: 1px solid var(--glass-border);
    border-left: none;
    grid-template-columns: 1fr 1.6fr;
    gap: 10px;
  }

  .battles-game-element .element-amount { height: auto; }

  .battles-game-element .battle-price { display: none; }
  .battles-game-element .battle-mode { display: block; }

  .battles-game-element a.link-watch,
  .battles-game-element a.button-join {
    height: 34px;
    font-size: 12px;
  }
}
</style>
