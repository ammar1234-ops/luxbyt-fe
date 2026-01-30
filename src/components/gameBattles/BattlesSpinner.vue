<template>
  <div ref="battles-spinner" class="battles-spinner">
    <div class="spinner-game">
      <div v-if="battlesGameData.game.state === 'pending'" class="info-waiting">
        <div class="info-inner">
          Awaiting EOS Block
          <div class="info-block">
            #{{ battlesGameData.game.fair.blockNum }}
          </div>
        </div>
      </div>

      <div v-for="(bet, index) in battlesGetBets" v-bind:key="index" class="game-element">
        <transition name="fade" mode="out-in">

          <div v-if="
            ['created', 'countdown'].includes(battlesGameData.game.state) ===
            true && bet === null
          " class="element-waiting">
            <svg width="25" height="27" viewBox="0 0 25 27" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M13.2869 6.62293C14.9566 6.62293 16.3102 5.26943 16.3102 3.5998C16.3102 1.93016 14.9566 0.57666 13.2869 0.57666C11.6172 0.57666 10.2637 1.93016 10.2637 3.5998C10.2637 5.26943 11.6172 6.62293 13.2869 6.62293Z" />
              <path
                d="M13.2864 26.4238C14.2881 26.4238 15.1002 25.6117 15.1002 24.6101C15.1002 23.6084 14.2881 22.7964 13.2864 22.7964C12.2847 22.7964 11.4727 23.6084 11.4727 24.6101C11.4727 25.6117 12.2847 26.4238 13.2864 26.4238Z" />
              <path
                d="M5.85686 9.39614C7.3597 9.39614 8.57799 8.1779 8.57799 6.67512C8.57799 5.17234 7.3597 3.9541 5.85686 3.9541C4.35403 3.9541 3.13574 5.17234 3.13574 6.67512C3.13574 8.1779 4.35403 9.39614 5.85686 9.39614Z" />
              <path
                d="M20.7148 23.0434C21.5496 23.0434 22.2264 22.3666 22.2264 21.5318C22.2264 20.697 21.5496 20.0203 20.7148 20.0203C19.8799 20.0203 19.2031 20.697 19.2031 21.5318C19.2031 22.3666 19.8799 23.0434 20.7148 23.0434Z" />
              <path
                d="M2.78032 16.5219C4.11575 16.5219 5.19833 15.4393 5.19833 14.104C5.19833 12.7686 4.11575 11.686 2.78032 11.686C1.44489 11.686 0.362305 12.7686 0.362305 14.104C0.362305 15.4393 1.44489 16.5219 2.78032 16.5219Z" />
              <path
                d="M23.7915 15.3134C24.459 15.3134 25 14.7724 25 14.105C25 13.4375 24.459 12.8965 23.7915 12.8965C23.1241 12.8965 22.583 13.4375 22.583 14.105C22.583 14.7724 23.1241 15.3134 23.7915 15.3134Z" />
              <path
                d="M4.36239 20.0367C3.53545 20.8636 3.53545 22.2015 4.36239 23.0284C5.18834 23.8553 6.5283 23.8553 7.35425 23.0284C8.18118 22.2015 8.18118 20.8636 7.35425 20.0367C6.5283 19.2088 5.18932 19.201 4.36239 20.0367Z" />
              <path
                d="M20.714 7.58346C21.2146 7.58346 21.6204 7.17767 21.6204 6.6771C21.6204 6.17654 21.2146 5.77075 20.714 5.77075C20.2134 5.77075 19.8076 6.17654 19.8076 6.6771C19.8076 7.17767 20.2134 7.58346 20.714 7.58346Z" />
            </svg>
            <div class="waiting-text">
              <div class="text-box"></div>
              WAITING FOR PLAYER
            </div>
          </div>
          <div v-else-if="
            ['created', 'countdown'].includes(battlesGameData.game.state) ===
            true && bet !== null
          " class="element-ready">
            <svg width="24" height="25" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <path d="M4 12.6111L8.92308 17.5L20 6.5" stroke="#90ec6b" stroke-width="3" stroke-linecap="round"
                  stroke-linejoin="round"></path>
              </g>
            </svg>
            <div class="ready-text">
              <div class="text-box"></div>
              <span>READY TO START</span>
            </div>
          </div>
          <div v-else-if="
            ['pending', 'rolling'].includes(battlesGameData.game.state) ===
            true
          " class="element-wheel">
            <BattlesReel v-bind:ref="'reel-' + (index + 1)" v-bind:style="battlesReelStyle"
              v-bind:reel="battlesReels[index + 1]" v-bind:pos="battlesReelsPos" v-bind:running="battlesRunning" />
          </div>
          <div v-else-if="
            ['completed'].includes(battlesGameData.game.state) === true
          " class="element-completed" v-bind:class="{ 'completed-winner': bet.payout > 0 }">
            <div class="completed-avatar">
              <AvatarImage v-bind:image="bet.bot ? battlesGetBotAvatar(index) : bet.user.avatar
                " />
            </div>
            <div class="completed-text">
              {{ bet.payout > 0 ? "WINNER" : "LOST" }}
            </div>
            <div class="completed-amount">
              <img src="@/assets/img/coins.webp" alt="icon" />
              <div class="amount-value">
                <span>{{ battlesFormatValue(bet.payout).split(".")[0] }}</span>.{{
                  battlesFormatValue(bet.payout).split(".")[1] }}
              </div>
            </div>
          </div>

        </transition>
        <IconBattles v-if="index + 1 !== battlesGameData.game.playerCount && (
          (battlesGameData.game.mode !== 'group' && ((battlesGameData.game.playerCount === 6 && index === 2) || (battlesGameData.game.playerCount === 4 && index === 1)))
          || (battlesGameData.game.mode === 'standard'))" class="vs-icon" v-bind:class="{
            'icon-dim': ['pending'].includes(battlesGameData.game.state) ===
              true
          }" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconVersusGradient from "@/components/icons/IconVersusGradient";
import IconGroupGradient from "@/components/icons/IconGroupGradient";
import ButtonLoading from "@/components/ButtonLoading";
import BattlesReel from "@/components/battles/BattlesReel";
import AvatarImage from "@/components/AvatarImage";
import IconBattles from '@/components/icons/IconBattles';
export default {
  name: "BattlesSpinner",
  components: {
    IconVersusGradient,
    IconGroupGradient,
    ButtonLoading,
    BattlesReel,
    AvatarImage,
    IconBattles
  },
  data() {
    return {
      battlesRunning: false,
      battlesReelsPosRepeater: null,
      battlesReelsPos: 20,
      battlesReels: {
        1: [],
        2: [],
        3: [],
        4: [],
        5: [],
        6: []
      },
      battlesReelStyle: {
        transform: "translateX(0px) translateY(-2416.5px)",
        transition: "none",
      },
    };
  },
  methods: {
    ...mapActions(["battlesSendCreateSocket"]),
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    battlesGetItemsFormated(items) {
      let pos = 0;

      for (let item of items) {
        pos = pos + item.tickets;

        if (item.item.amountFixed > 100000) {
          item.color = "gold";
        } else if (item.item.amountFixed > 50000 && item.item.amountFixed <= 100000) {
          item.color = "green";
        } else if (item.item.amountFixed > 5000 && item.item.amountFixed <= 20000) {
          item.color = "red";
        } else if (item.item.amountFixed > 2500 && item.item.amountFixed <= 5000) {
          item.color = "purple";
        } else if (item.item.amountFixed > 1000 && item.item.amountFixed <= 2500) {
          item.color = "blue";
        } else {
          item.color = "grey";
        }
      }

      return items;
    },
    battlesGetBoxItems(box) {
      let items = [];

      for (let item of this.battlesGetItemsFormated(box.items)) {
        const count = Math.floor(item.tickets / 1000);
        for (let i = 0; i < (count <= 0 ? 1 : count); i++) {
          items.push(item);
        }
      }

      return items;
    },
    battlesGetOutcomeItem(outcome, bet, items, price) {
      let outcomeItem = null;
      let pos = 0;
      // const mode = this.battlesGameData.game.mode;
      // const cursed = this.battlesGameData.game.options?.cursed;

      const trust = this.battlesGameData.game.options?.trust;
      const trust1 = this.battlesGameData.game.options?.trust1;
      const isStreaming = this.battlesGameData.game.bets?.some(bet => bet.luck);

      // const playerCount = this.battlesGameData.game.playerCount;
      // const funding = this.battlesGameData.game.options?.funding;
      // let flag = true;
      // const isBot = bet.bot;
      // const isLuck = bet.luck && !cursed;

      // if (mode === 'standard') {
      //   flag = cursed || !isBot;
      // } else if (mode === 'team') {
      //   if(funding>0)
      //   {
      //     flag = cursed || bet.slot === 2 || bet.slot === 3 || !isBot;
      //     if (playerCount === 6)
      //       flag = cursed || bet.slot === 3 || bet.slot === 4 || bet.slot === 5 || !isBot;
      //   }
      //   else{
      //     flag = cursed || bet.slot === 0 || bet.slot === 1 || !isBot;
      //     if (playerCount === 6)
      //       flag = cursed || bet.slot === 0 || bet.slot === 1 || bet.slot === 2 || !isBot;
      //   }
      // }

      if (trust1 && !isStreaming) {
        for (const item of this.battlesGetItemsFormated(items)) {
          pos = pos + item.tickets2;
          if (outcome <= pos) {
            outcomeItem = item;
            break;
          }
        }
        return outcomeItem;
      }
      else if (trust && !isStreaming) {
        for (const item of this.battlesGetItemsFormated(items)) {
          pos = pos + item.tickets1;
          if (outcome <= pos) {
            outcomeItem = item;
            break;
          }
        }
        return outcomeItem;
      } else {
        for (const item of this.battlesGetItemsFormated(items)) {
          pos = pos + item.tickets;
          if (outcome <= pos) {
            outcomeItem = item;
            break;
          }
        }
        return outcomeItem;
      }
    },
    battlesAddReels() {
      let items = this.battlesGetBoxItems(
        this.battlesGetBoxes[
        this.battlesGameData.game.bets[0].outcomes.length - 1
        ]
      );
      this.battlesReels = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
      for (const reel of Object.keys(this.battlesReels)) {
        for (let i = 0; i < 80; i++) {
          this.battlesReels[reel].push(
            items[Math.floor(Math.random() * items.length)]
          );
        }
      }
    },
    battlesGetReelsPos() {
      const offset =
        this.$refs["reel-1"][0].$el.getBoundingClientRect().top +
        this.$refs["reel-1"][0].$el.getBoundingClientRect().height / 2 -
        this.$refs["battles-spinner"].getBoundingClientRect().height / 2 -
        this.$refs["battles-spinner"].getBoundingClientRect().top;
      const pos = Math.round(Math.abs(offset + 2416.5) / 125) + 20;

      if (this.battlesReelsPos !== pos) {
        this.battlesReelsPos = pos;

        if (this.battlesRunning === true && this.soundBattles === 1) {
          this.soundTick.volume = this.soundVolume;
          this.soundTick.currentTime = 0;
          this.soundTick.play();
        }
      }

      this.battlesReelsPosRepeater = requestAnimationFrame(
        this.battlesGetReelsPos
      );
    },
    battlesCreateButton() {
      const boxes = this.battlesGameData.game.boxes.map((element) => ({
        _id: element.box._id,
        count: element.count,
      }));

      const data = {
        boxes: boxes,
        playerCount: this.battlesGameData.game.playerCount,
        mode: this.battlesGameData.game.mode,
        levelMin: this.battlesGameData.game.options.levelMin,
        funding: this.battlesGameData.game.options.funding,
        private: this.battlesGameData.game.options.private,
        affiliateOnly: this.battlesGameData.game.options.affiliateOnly,
        cursed: this.battlesGameData.game.options.cursed,
        terminal: this.battlesGameData.game.options.terminal,
      };
      this.battlesSendCreateSocket(data);
    },
    battlesGetBotAvatar(index) {
      let avatar = require(`@/assets/img/avatar/bot${index}.webp`);
      return avatar;
    },
  },
  computed: {
    ...mapGetters([
      "soundVolume",
      "soundBattles",
      "soundTick",
      "soundUnbox",
      "soundCash",
      "generalTimeDiff",
      "socketSendLoading",
      "authUser",
      "battlesGameData", 'generalSettings',
    ]),
    battlesGetBets() {
      let bets = [];

      for (let bet = 0; bet < this.battlesGameData.game.playerCount; bet++) {
        const index = this.battlesGameData.game.bets.findIndex(
          (element) => element.slot === bet
        );

        bets.push(
          index !== -1 ? this.battlesGameData.game.bets[index] : null
        );
      }

      return bets;
    },
    battlesGetBoxes() {
      let boxes = [];

      if (this.battlesGameData.game !== null) {
        for (const box of this.battlesGameData.game.boxes) {
          for (let i = 0; i < box.count; i++) {
            boxes.push(box.box);
          }
        }
      }

      return boxes;
    },
  },
  watch: {
    battlesGameData: {
      deep: true,
      handler(data, dataOld) {
        if (this.battlesGameData.game.state === "rolling") {
          this.battlesAddReels();
          this.battlesGetReelsPos();
          this.battlesRunning = true;

          for (const [
            index,
            bet,
          ] of this.battlesGameData.game.bets.entries()) {
            this.battlesReelStyle = {
              transform: "translateX(0px) translateY(-2416.5px)",
              transition: "none",
            };

            this.battlesReels[index + 1][60] = this.battlesGetOutcomeItem(
              bet.outcomes[bet.outcomes.length - 1],
              bet,
              this.battlesGetBoxes[bet.outcomes.length - 1].items,
              this.battlesGetBoxes[bet.outcomes.length - 1].amount
            );

            setTimeout(() => {
              const timeEnding =
                new Date(this.battlesGameData.game.updatedAt).getTime() +
                5000;
              let timeLeft =
                timeEnding - (new Date().getTime() + this.generalTimeDiff);
              timeLeft = timeLeft > 0 ? timeLeft : 0;

              this.battlesReelStyle = {
                transform:
                  "translateX(0px) translateY(-" +
                  (7364 +
                    (105 / 8) * Math.floor(Math.random() * (7 - 1 + 1)) +
                    1) +
                  "px)",
                transition:
                  "transform " +
                  timeLeft / 1000 +
                  "s cubic-bezier(0.1, 0, 0.2, 1)",
              };

              setTimeout(() => {
                this.battlesReelStyle = {
                  transform: "translateX(0px) translateY(-7416.5px)",
                  transition: "transform 0.25s cubic-bezier(0.1, 0, 0.2, 1)",
                };

                cancelAnimationFrame(this.battlesReelsPosRepeater);
                setTimeout(() => {
                  this.battlesRunning = false;

                  if (this.soundBattles === 1) {
                    this.soundUnbox.volume = this.soundVolume;
                    this.soundUnbox.currentTime = 0;
                    this.soundUnbox.play();
                  }
                }, 250);
              }, timeLeft + 100);
            }, 250);
          }
        } else if (this.battlesGameData.game.state === "completed") {
          if (this.soundBattles === 1) {
            this.soundCash.volume = this.soundVolume;
            this.soundCash.currentTime = 0;
            this.soundCash.play();
          }
        }
      },
    },
  },
};
</script>

<style scoped>
.battles-spinner {
  width: 100%;
  height: 350px;
  position: relative;
  border-radius: 8px;
  background: #0E1318;
}

.battles-spinner:after,
.battles-spinner:before {
  content: "";
  width: 0;
  height: 0;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
}

.battles-spinner:before {
  left: -3px;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
  border-left: 10px solid #48cc53;
}

.battles-spinner:after {
  right: -3px;
  border-top: 8px solid transparent;
  border-bottom: 8px solid transparent;
  border-right: 10px solid #48cc53;
}

.battles-spinner .spinner-game,
.battles-spinner .spinner-info {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.battles-spinner .info-countdown,
.battles-spinner .info-fairness,
.battles-spinner .info-waiting {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 18px;
  font-weight: 500;
  color: #fff;
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  text-align: center;
  z-index: 1;
}

.battles-spinner .info-waiting svg {
  width: 22px;
  height: 22px;
  margin-bottom: 12px;
  fill: #eee;
  animation: bet_loading_animation-52cf282e 1.5s linear infinite both;
}

.battles-spinner .info-waiting .info-block {
  font-size: 19px;
  color: #b4ff00;
  text-align: center;
}

.battles-spinner .info-countdown span,
.battles-spinner .info-fairness span {
  font-size: 22px;
  color: #fd3b31;
}

.battles-spinner .game-element {
  width: 50%;
  height: 100%;
  position: relative;
  display: flex;
  border-right: 1px solid #151A23;
}

.battles-spinner .game-element svg.vs-icon {
  position: absolute;
  right: -20px;
  top: calc(45% - 10px);
  width: 40px;
  height: 40px;
  transform: 0.3s;
  z-index: 2;
}

.battles-spinner .game-element svg.vs-icon.icon-dim {
  opacity: 0.2;
}

.battles-spinner .game-element:first-child {
  border-radius: 15px 0 0 15px;
}

.battles-spinner .game-element:last-child {
  border-right: none;
}

.battles-game.game-3 .battles-spinner .game-element {
  width: 33.33%;
}

.battles-game.game-4 .battles-spinner .game-element {
  width: 25%;
}

.battles-game.game-6 .battles-spinner .game-element {
  width: 16.666%;
}

.battles-game .element-completed,
.battles-game .element-ready,
.battles-game .element-waiting {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

}

.battles-game .element-completed {
  background: radial-gradient(50% 50% at 50% 50%,
      #FD3B310D 0,
      transparent 100%);
}

.battles-game .element-completed .completed-avatar {
  width: 80px;
  height: 80px;
  margin-bottom: 20px;
}

.battles-game .element-completed .completed-avatar .avatar-image {
  width: 100%;
  height: 100%;
  border-radius: 30%;
  border: 2px solid #ea727c;
  box-shadow: 0px 0px 10px 0px #a10f0a;
}

.battles-game .element-completed.completed-winner .completed-avatar .avatar-image {
  border: 2px solid #9D6B26;
  box-shadow: 0px 0px 10px 0px #9D6B26;
}

.battles-game .game-element:nth-child(2n-1) .element-completed.completed-winner .completed-avatar .avatar-image {
  animation: winnerBounceAnimation 5s ease-in-out infinite alternate;
}

.battles-game .game-element:nth-child(2n) .element-completed.completed-winner .completed-avatar .avatar-image {
  animation: winnerBounceAnimation 5s ease-in-out infinite alternate;
  animation-delay: 2.5s;

}

@keyframes winnerBounceAnimation {
  0% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-15px);
  }

  100% {
    transform: translateY(0);
  }
}

.battles-game .element-waiting svg {
  width: 20px;
  height: 20px;
  fill: #eee;
  animation: bet_loading_animation-52cf282e 1.5s linear infinite both;
}

.battles-game .ready-text,
.battles-game .waiting-text {
  display: flex;
  text-align: center;
  align-items: center;
  margin-top: 9px;
  font-size: 14px;
  font-weight: 500;
  color: #eee;
}

.battles-game .ready-text {
  color: #90ec6b;
}

.battles-game .completed-text {
  color: #ea727c;
}

.battles-game .element-completed.completed-winner .completed-text {
  color: #00c795;
}

.battles-game .avatar-image {
  width: 32px;
  height: 32px;
  margin-top: 6px;
  border-radius: 5px;
}

.battles-game .completed-amount {
  margin-top: 8px;
  display: flex;
  align-items: center;
}

.battles-game .completed-amount img {
  width: 18px;
  height: 18px;
  margin-right: 8px;
}

.battles-game .amount-value {
  font-size: 12px;
  font-weight: 600;
  color: #bbbfd0;
}

.battles-game .amount-value span {
  font-size: 15px;

  color: #fff;
}

.battles-game .completed-action {
  height: 35px;
  margin-top: 35px;
}

.battles-game button.button-recreate {
  width: 200px;
  height: 100%;
  position: relative;
  padding: 1px;
}

.battles-game button.button-recreate:before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  background: #9D6B26;
}

.battles-game button.button-recreate .button-inner,
.battles-game button.button-recreate:before {
  width: 100%;
  height: 100%;
  -webkit-clip-path: polygon(7px 0,
      calc(100% - 7px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 7px) 100%,
      7px 100%,
      0 75%,
      0 25%);
  clip-path: polygon(7px 0,
      calc(100% - 7px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 7px) 100%,
      7px 100%,
      0 75%,
      0 25%);
}

.battles-game button.button-recreate .button-inner {
  display: flex;
  justify-content: center;
  align-items: center;
  background: #9D6B26;
}

.battles-game button.button-recreate .button-loading.fade-leave-active {
  transition: opacity 0.1s;
}

.battles-game button.button-recreate .button-loading.fade-leave-to {
  opacity: 0;
}

.battles-game button.button-recreate .inner-content.fade-enter-active {
  transition: opacity 0.1s;
}

.battles-game button.button-recreate .inner-content.fade-enter {
  opacity: 0;
}

.battles-game button.button-recreate .inner-content {
  display: flex;
  align-items: center;
  font-size: 14px;

  color: #fff;
}

.battles-game button.button-recreate .inner-content svg {
  margin-right: 8px;
  fill: #fff;
}

.battles-spinner .element-wheel {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.battles-spinner .element-seperator {
  width: 1px;
  height: 100%;
  position: relative;
  background: #151A23;
}

.battles-game.game-created .battles-spinner .element-seperator {
  background: #151A23;
}

.battles-spinner .inner-element:last-child .element-seperator {
  display: none;
}

.battles-spinner .seperator-box {
  width: 35px;
  height: 28px;
  position: absolute;
  top: 50%;
  left: -17px;
  transform: translateY(-50%);
  padding: 1px;
}

.battles-spinner .seperator-box:before {
  content: "";
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background: #9D6B26;
  -webkit-clip-path: polygon(5px 0,
      calc(100% - 5px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 5px) 100%,
      5px 100%,
      0 75%,
      0 25%);
  clip-path: polygon(5px 0,
      calc(100% - 5px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 5px) 100%,
      5px 100%,
      0 75%,
      0 25%);
}

.battles-game.game-created .battles-spinner .seperator-box:before {
  background: #151A23;
}

.battles-spinner .box-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.battles-game.game-created .battles-spinner .box-inner {
  mix-blend-mode: luminosity;
}

.battles-spinner .box-inner svg {
  width: 16px;
  height: 16px;
}

.battles-game.game-created .battles-spinner .box-inner svg {
  mix-blend-mode: luminosity;
  opacity: 0.8;
}

@keyframes bet_loading_animation-52cf282e {
  0% {
    transform: rotate(0);
  }

  to {
    transform: rotate(1turn);
  }
}

@container main (max-width: 768px) {


  .battles-game .element-completed .completed-avatar {
    width: 60px;
    height: 60px;
  }

  .battles-spinner .game-element svg.vs-icon {
    position: absolute;
    right: -10px;
    top: calc(45% - 5px);
    width: 20px;
    height: 20px;
    transform: 0.3s;
    z-index: 2;
  }
}

@container main (max-width: 450px) {
  .battles-game .element-completed .completed-avatar {
    width: 40px;
    height: 40px;
  }
}
</style>
