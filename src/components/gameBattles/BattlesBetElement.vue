<template>
  <div class="battles-bet-element" v-bind:class="{
    'element-winner':
      battlesGameData.game.state === 'completed' && bet.payout > 0,
    'element-lost':
      battlesGameData.game.state === 'completed' && bet.payout <= 0,
  }">
    <div class="element-top">
      <div v-if="bet !== null" class="inner-info">
        <div class="info-user">
          <div class="user-avatar">
            <AvatarImage v-bind:image="bet.bot ? battlesGetBotAvatar : bet.user.avatar" />
            <div v-if="!bet.bot" class="user-level">{{ bet.user.level }}</div>
            <div v-else class="user-level">bot</div>
          </div>

          <div class="name-amount"> <span class='user-name'
              v-html="bet.bot === true ? battlesGetBotName : bet.user.username"></span>
            <div class="info-amount">
              <img src="@/assets/img/coins.webp" alt="icon" />
              <div class="amount-value">
                <span>{{
                  battlesFormatValue(battlesGetOutcomeAmount).split(".")[0]
                }}</span>.{{ battlesFormatValue(battlesGetOutcomeAmount).split(".")[1] }}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="inner-actions">
        <div v-if="battlesGameData.game.options.funding > 0" class="actions-funding">
          <div class="funding-inner">
            <span>-{{ battlesGameData.game.options.funding }}%</span>
          </div>
        </div>
        <button v-on:click="
          authUser.user !== null &&
            authUser.user._id === battlesGameData.game.bets[0].user._id
            ? battlesBotButton()
            : battlesJoinButton()
          " v-click-sound class="button-bet" v-bind:disabled="socketSendLoading !== null">
          <transition name="fade" mode="out-in">
            <ButtonLoading v-if="
              socketSendLoading === 'BattlesJoin' ||
              socketSendLoading === 'BattlesCall'
            " />
            <div v-else class="inner-content">
              <!-- <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M37.185 37.0719C28.8979 45.359 15.4593 45.359 7.17213 37.0719C-1.11499 28.7847 -1.11499 15.3461 7.17213 7.05897C15.4593 -1.22815 28.8979 -1.22815 37.185 7.05897C45.4721 15.3461 45.4721 28.7847 37.185 37.0719Z"
                  fill="url(#paint0_linear_213_8454)" />
                <path
                  d="M22.1798 0.842839C26.8709 0.842839 31.5639 2.38696 35.4252 5.479C36.4161 6.27285 36.4843 7.76014 35.5862 8.6582L8.77526 35.4691C7.87721 36.3672 6.38992 36.3009 5.59606 35.3081C2.50402 31.4468 0.958008 26.7557 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942L22.1798 0.842839Z"
                  fill="#ffbc00" />
                <path
                  d="M29.3964 4.79314L4.90831 29.2813C3.97805 30.2115 2.38467 29.8402 1.98111 28.5878C1.29905 26.4715 0.958008 24.2681 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942C24.3851 0.840942 26.5886 1.18198 28.7049 1.86405C29.9553 2.26761 30.3267 3.86098 29.3983 4.79125L29.3964 4.79314Z"
                  fill="url(#paint1_linear_213_8454)" />
                <path
                  d="M7.17139 37.072C15.4585 45.361 28.8971 45.361 37.1842 37.072C45.4714 28.7849 45.4714 15.3463 37.1842 7.05914L7.17139 37.072Z"
                  fill="url(#paint2_linear_213_8454)" />
                <path
                  d="M43.4023 22.0645C43.4023 27.4964 41.3296 32.9264 37.186 37.0719C30.2744 43.9835 19.782 45.1316 11.6824 40.5144C10.5759 39.8835 10.3637 38.3792 11.2637 37.4792L37.5953 11.1476C38.4839 10.259 39.9863 10.4409 40.6097 11.5322C42.4702 14.7853 43.4005 18.423 43.4005 22.0626L43.4023 22.0645Z"
                  fill="url(#paint3_linear_213_8454)" />
                <path
                  d="M16.1305 39.8022C15.2078 40.7249 15.6398 42.3031 16.9054 42.6271C23.9288 44.4213 31.6892 42.5702 37.1874 37.0739C42.6838 31.5776 44.5348 23.8153 42.7406 16.7919C42.4166 15.5263 40.8403 15.0943 39.9157 16.017L16.1305 39.8022Z"
                  fill="url(#paint4_linear_213_8454)" />
                <path
                  d="M11.4636 11.3505C17.3805 5.43361 26.975 5.43361 32.8919 11.3505C38.8088 17.2675 38.8088 26.8619 32.8919 32.7788C26.975 38.6958 17.3805 38.6958 11.4636 32.7788C5.54664 26.8619 5.54664 17.2675 11.4636 11.3505Z"
                  fill="#3D2A14" />
                <mask id="mask0_213_8454" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12"
                  width="22" height="19">
                  <path d="M11.6035 12.5526H32.8973V30.7025H11.6035V12.5526Z" fill="white" />
                </mask>
                <g mask="url(#mask0_213_8454)">
                  <mask id="mask1_213_8454" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12"
                    width="22" height="19">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                      d="M20.8749 20.5271L21.9537 18.6586H25.5628L27.2775 21.6287L25.563 24.5983H23.0771C22.9152 22.9583 22.0901 21.5107 20.8749 20.5271ZM29.8392 28.4098H27.7635L26.7168 30.2225C27.8808 29.8305 28.9395 29.208 29.8392 28.4098ZM32.608 23.8987L31.4592 21.9092H27.7635L26.0491 24.8787L27.7638 27.8488H30.4184C31.4534 26.7534 32.2189 25.4011 32.608 23.8987ZM32.7804 20.1825L31.9454 21.6287L32.78 23.0742C32.856 22.603 32.896 22.1199 32.896 21.6275C32.896 21.1358 32.856 20.6532 32.7804 20.1825ZM30.4204 15.4084C31.4546 16.504 32.2198 17.856 32.6083 19.3581L31.4592 21.348L27.7634 21.348L26.0488 18.3782L27.7635 15.4084H30.4204ZM26.7154 13.0318C27.881 13.4244 28.9412 14.0477 29.8418 14.8474H27.7636L26.7154 13.0318ZM21.5264 12.8594L20.1565 15.1277L21.9501 18.0975H25.5628L27.2775 15.1277L25.9388 12.8092C25.2616 12.6471 24.5553 12.5608 23.829 12.5608C23.0363 12.5608 22.2643 12.6646 21.5264 12.8594ZM17.8192 14.8471C18.6631 14.1 19.6448 13.5085 20.7167 13.1147L19.6702 14.8471H17.8192ZM14.9963 19.5756C15.3661 17.9787 16.1571 16.5516 17.2393 15.4083H19.6702L19.8292 15.6716L21.4658 18.3815L20.42 20.1928C19.4699 19.5611 18.3303 19.1924 17.1062 19.1924C16.364 19.1924 15.653 19.3282 14.9963 19.5756ZM16.8792 22.7855V24.9399L16.5213 24.7672C16.1509 24.5884 16.048 24.2947 16.048 23.8991C16.048 23.5407 16.1874 23.219 16.4973 23.0248L16.8792 22.7855ZM17.3332 27.6139V25.4287L17.691 25.6013C18.0614 25.7799 18.1643 26.0736 18.1643 26.4692C18.1643 26.808 18.0027 27.1241 17.7299 27.3237L17.3332 27.6139ZM16.8792 27.9763L16.6973 27.9251C16.0465 27.7422 15.594 27.1456 15.594 26.4692C15.594 26.3436 15.6955 26.2421 15.8211 26.2421C15.9466 26.2421 16.048 26.3436 16.048 26.4692C16.048 26.808 16.2098 27.124 16.4824 27.3235L16.8792 27.614V25.3666L16.7 25.314C15.9578 25.096 15.594 24.7049 15.594 23.8991C15.594 23.1859 16.0009 22.6334 16.6916 22.4564L16.8792 22.4083V21.6619C16.8792 21.5363 16.9807 21.4349 17.1062 21.4349C17.2317 21.4349 17.3332 21.5363 17.3332 21.6619V22.4083L17.5206 22.4564C18.2116 22.6336 18.6183 23.1857 18.6183 23.8991C18.6183 24.0246 18.5168 24.1262 18.3913 24.1262C18.2658 24.1262 18.1643 24.0246 18.1643 23.8991C18.1643 23.5407 18.025 23.2192 17.7152 23.025L17.3332 22.7855V25.0018L17.5124 25.0545C18.2545 25.2724 18.6182 25.6636 18.6182 26.4692C18.6182 27.1456 18.1659 27.7422 17.5151 27.9251L17.3332 27.9763V28.7236C17.3332 28.8491 17.2317 28.9505 17.1062 28.9505C16.9807 28.9505 16.8792 28.849 16.8792 28.7234V27.9763ZM17.1062 30.6941C20.1397 30.6941 22.6076 28.2262 22.6076 25.1928C22.6076 22.1595 20.1399 19.6913 17.1062 19.6913C14.0726 19.6913 11.6047 22.1595 11.6047 25.1928C11.6047 28.2262 14.0727 30.6941 17.1062 30.6941ZM23.8292 30.6941C22.6981 30.6941 21.6049 30.4914 20.5691 30.0906C22.1034 29.0025 23.1066 27.2129 23.1066 25.1928C23.1066 25.1817 23.1062 25.1707 23.1062 25.1595H25.5628L27.2774 28.1291L25.94 30.4456C25.2622 30.6077 24.5556 30.6941 23.8292 30.6941Z"
                      fill="white" />
                  </mask>
                  <g mask="url(#mask1_213_8454)">
                    <path d="M11.6047 12.5608V30.6941H32.896V12.5608H11.6047Z" fill="url(#paint5_linear_213_8454)" />
                  </g>
                </g>
                <defs>
                  <linearGradient id="paint0_linear_213_8454" x1="22.1786" y1="0.843628" x2="22.1786" y2="43.2872"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ffbc00" />
                    <stop offset="1" stop-color="#ffbc00" />
                  </linearGradient>
                  <linearGradient id="paint1_linear_213_8454" x1="15.4374" y1="0.840942" x2="15.4374" y2="29.801"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ffbc00" />
                    <stop offset="1" stop-color="#ffbc00" />
                  </linearGradient>
                  <linearGradient id="paint2_linear_213_8454" x1="25.2855" y1="7.05914" x2="25.2855" y2="43.2888"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ffbc00" />
                    <stop offset="1" stop-color="#ffbc00" />
                  </linearGradient>
                  <linearGradient id="paint3_linear_213_8454" x1="27.0522" y1="10.5823" x2="27.0522" y2="43.2878"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ffbc00" />
                    <stop offset="1" stop-color="#ffbc00" />
                  </linearGradient>
                  <linearGradient id="paint4_linear_213_8454" x1="29.5196" y1="15.5227" x2="29.5196" y2="43.2894"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ffbc00" />
                    <stop offset="1" stop-color="#ffbc00" />
                  </linearGradient>
                  <linearGradient id="paint5_linear_213_8454" x1="22.2503" y1="12.5608" x2="22.2503" y2="30.6941"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ffbc00" />
                    <stop offset="1" stop-color="#ffbc00" />
                  </linearGradient>
                </defs>
              </svg> -->
              <div>
                {{
                  authUser.user !== null &&
                    authUser.user._id === battlesGameData.game.bets[0].user._id
                    ? "Call Bot"
                    : "Join Battle"
                }}
              </div>
            </div>
          </transition>
        </button>
      </div>
    </div>
    <div class="element-items">
      <div class="items-list">
        <BattlesItemElement v-for="(item, index) in battlesGetOutcomeItems" v-bind:key="index" v-bind:item="item" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import ButtonLoading from "@/components/ButtonLoading";
import BattlesItemElement from "@/components/gameBattles/BattlesItemElement";

export default {
  name: "BattlesBetElement",
  components: {
    AvatarImage,
    ButtonLoading,
    BattlesItemElement,
  },
  props: ["pos", "bet"],
  methods: {
    ...mapActions([
      "notificationShow",
      "battlesSendBotSocket",
      "battlesSendJoinSocket",
    ]),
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
        } else if (item.item.amountFixed > 20000 && item.item.amountFixed <= 100000) {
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
    battlesBotButton() {
      const data = { gameId: this.battlesGameData.game._id };
      this.battlesSendBotSocket(data);
    },
    battlesJoinButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      const data = { gameId: this.battlesGameData.game._id, slot: this.pos };
      this.battlesSendJoinSocket(data);
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "authUser", "battlesGameData", 'generalSettings']),
    battlesGetBotName() {
      let name = "Drake";

      if (this.pos === 2) {
        name = "Trump";
      } else if (this.pos === 3) {
        name = "Joker";
      } else if (this.pos === 4) {
        name = "James";
      } else if (this.pos === 5) {
        name = "Bowl";
      }

      return name;
    },
    battlesGetBotAvatar() {
      let avatar = require(`@/assets/img/avatar/bot${this.pos}.webp`);
      return avatar;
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
    battlesGetOutcomeItems() {
      let items = [];

      // console.log(this.battlesGameData.game)
      // const mode = this.battlesGameData.game.mode;
      // const cursed = this.battlesGameData.game.options?.cursed;
      const trust = this.battlesGameData.game.options?.trust;
      const trust1 = this.battlesGameData.game.options?.trust1;
      // const playerCount = this.battlesGameData.game.playerCount;
      // const funding = this.battlesGameData.game.options?.funding;
      if (this.bet !== null) {
        const isStreaming = this.battlesGameData.game.bets?.some(bet => bet.luck);

        for (const [index, outcome] of (this.battlesGameData.game.state ===
          "completed"
          ? this.bet.outcomes
          : this.bet.outcomes.slice(0, -1)
        ).entries()) {
          let pos = 0;
          // console.log(this.battlesGameData.game.state)
          // let flag = true;
          // const isBot = this.bet.bot;
          // const isLuck = this.bet.luck && !cursed;

          // if (mode === 'standard') {
          //   flag = cursed || !isBot;
          // } else if (mode === 'team') {
          //   if(funding > 0)
          //   {
          //     flag = cursed || this.bet.slot === 2 || this.bet.slot === 3 || !isBot;
          //     if (playerCount === 6)
          //       flag = cursed || this.bet.slot === 3 || this.bet.slot === 4 || this.bet.slot === 5 || !isBot;
          //   }
          //   else {
          //     flag = cursed || this.bet.slot === 0 || this.bet.slot === 1 || !isBot;
          //     if (playerCount === 6)
          //       flag = cursed || this.bet.slot === 0 || this.bet.slot === 1 || this.bet.slot === 2 || !isBot;
          //   }
          // }

          if (trust1 && !isStreaming) {
            for (const item of this.battlesGetItemsFormated(
              this.battlesGetBoxes[index].items
            )) {
              pos = pos + item.tickets2;
              if (outcome <= pos) {
                items.push(item);
                break;
              }
            }
          } else if (trust && !isStreaming) {
            for (const item of this.battlesGetItemsFormated(
              this.battlesGetBoxes[index].items
            )) {
              pos = pos + item.tickets1;
              if (outcome <= pos) {
                items.push(item);
                break;
              }
            }
          }
          else {
            for (const item of this.battlesGetItemsFormated(
              this.battlesGetBoxes[index].items
            )) {
              pos = pos + item.tickets;
              if (outcome <= pos) {
                items.push(item);
                break;
              }
            }
          }

        }
      }

      return items.reverse();
    },
    battlesGetOutcomeAmount() {
      let amount = 0;

      for (const item of this.battlesGetOutcomeItems) {
        amount = amount + item.item.amountFixed;
      }

      return amount;
    },
  },
};
</script>

<style scoped>
.battles-bet-element {
  width: calc(50% - 9px);
}

.battles-game.game-3 .battles-bet-element {
  width: calc(33.33% - 10px);
}

.battles-game.game-4 .battles-bet-element {
  width: calc(25% - 4.5px);
}

.battles-game.game-6 .battles-bet-element {
  width: calc(16.666% - 4.5px);
}

/* Team mode: each team has only half the players, so panels fill their
   team's row (not the whole game's row). 2v2 -> 50%, 3v3 -> 33.33%. */
.battles-game.game-4 .team-body .battles-bet-element {
  width: calc(50% - 4.5px);
}

.battles-game.game-6 .team-body .battles-bet-element {
  width: calc(33.33% - 6px);
}

.battles-bet-element .element-top {
  width: 100%;
  height: 65px;

  margin-left: 20px;
  margin-bottom: 25px;
  border-radius: 8px;

}

.battles-bet-element .inner-info {
  width: 100%;
  height: 100%;
  display: flex;

  align-items: center;
}

.battles-bet-element .info-user {
  display: flex;
  flex-direction: row;
  align-items: center;
  font-size: 15px;

  color: #fff;
}

.battles-bet-element .info-user span {
  max-width: 150px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.battles-bet-element .user-avatar {
  width: 71.89px;
  height: 71.89px;
  margin-right: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  border-radius: 50%;
  position: relative;
}

.battles-bet-element .user-avatar .avatar-image {
  width: 80%;
  height: 80%;
  border-radius: 50%;
  position: relative;
}

.battles-bet-element .user-level {
  position: absolute;
  width: 28.76px;
  height: 28.76px;
  left: -14px;
  bottom: -14px;
  background: var(--primary);
  color: #000;
  border-radius: 88.9694px;
  display: flex;
  font-size: 12px;
  font-weight: 700;
  justify-content: center;
  align-items: center;
}

.battles-bet-element .info-amount {
  display: flex;
  align-items: center;
  width: fit-content !important;
}

.battles-bet-element .info-amount img {
  width: 18px;
  height: 18px;
  margin-right: 8px;
}

.battles-bet-element .amount-value {
  font-size: 11px;
  font-weight: 600;
}

.battles-bet-element .amount-value span {
  font-size: 15px;
  color: #fff;
}

.battles-bet-element .inner-actions {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.battles-bet-element .inner-actions .actions-funding .funding-inner {
  color: var(--primary);
  text-shadow: 0px 3.833px 3.833px #0000003B;
}

.battles-bet-element button.button-bet {
  width: 110px;
  height: 35px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #000;
  font-weight: 700;
  border-radius: 5px;
  transition: filter 0.2s ease, transform 0.2s ease;
}

.battles-bet-element button.button-bet svg {
  position: relative;
  display: flex;
}

.battles-bet-element button.button-bet div {
  align-self: center;
  position: relative;
  display: flex;
  color: #000;
}

.battles-bet-element button.button-bet:not(:disabled):hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
}

.battles-bet-element button.button-bet:disabled {
  cursor: not-allowed;
}

.battles-bet-element button.button-bet .button-bonus {
  height: 21px;
  display: flex;
  align-items: center;
  margin-left: 8px;
  padding: 0 4px;
  border-radius: 3px;
  font-size: 11px;

  color: #fff;
  background: #fd3b31;
}

.battles-bet-element .items-list {

  width: 100%;
  display: grid;
  grid-template-columns: 100%;
  gap: 8px;
  justify-items: center;

}

.battles-game.game-2 .battles-bet-element .items-list {
  grid-template-columns: calc(50% - 4px) calc(50% - 4px);
  justify-items: stretch;
  gap: 8px;

}

.battles-game.game-3 .battles-bet-element .items-list {
  width: 100%;
  display: grid;
  grid-template-columns: 50% 50%;
  gap: 8px;
  justify-items: center;
}


@container main (max-width: 1024px) {
  .battles-bet-element .items-list {

    gap: 8px;
  }

  .battles-bet-element button.button-bet {
    font-size: 12px;
  }
}

@container main (max-width: 768px) {
  .battles-bet-element .element-top {
    margin-left: 0;
    height: 110px;
    margin-bottom: 0;
  }

  .battles-bet-element .info-user {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-size: 15px;
  
    color: #fff;
  }

  .battles-bet-element .user-avatar {
    width: 64px;
    height: 64px;
    margin-right: 0;
  }

  .battles-bet-element .user-level {
    width: 20px;
    height: 20px;
    left: -10px;
    bottom: -10px;
    font-size: 8px;
  }

  .battles-bet-element .name-amount {
    margin-left: 18px;
  }

  .battles-bet-element .user-name {
    margin-left: 18px;
  }

  .battles-game.game-3 .battles-bet-element .items-list {

    width: 100%;
    display: grid;
    grid-template-columns: 100%;
    gap: 8px;
    justify-items: center;

  }

  /* Mobile FFA: split player panels into 2 rows so each cell isn't squeezed
     below avatar width. .content-bets already has flex-wrap: wrap, so
     widening the panels naturally wraps them into 2 rows. */
  .battles-game.game-4 .battles-bet-element {
    width: calc(50% - 4px);
    margin-bottom: 12px;
  }

  .battles-game.game-6 .battles-bet-element {
    width: calc(33.33% - 6px);
    margin-bottom: 12px;
  }

  /* Team mode: panels already fit in one row inside their team-body,
     so no inter-row gap is needed. */
  .battles-game.game-4 .team-body .battles-bet-element,
  .battles-game.game-6 .team-body .battles-bet-element {
    margin-bottom: 0;
  }

  /* Items inside each panel: single column on mobile (one item per row). */
  .battles-game.game-4 .battles-bet-element .items-list,
  .battles-game.game-6 .battles-bet-element .items-list {
    grid-template-columns: 100%;
    gap: 8px;
    justify-items: center;
  }

}
</style>
