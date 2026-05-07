<template>
  <div class="game-info">
    <router-link to="/battles" class="link-back"><svg xmlns="http://www.w3.org/2000/svg" width="56.684" height="30.482"
        viewBox="0 0 56.684 30.482">
        <g id="Group_5" data-name="Group 5" transform="translate(-788.816 -167.77)">
          <line id="Line_1" data-name="Line 1" x1="56" transform="translate(789.5 183.5)" fill="none" stroke="#8add17"
            stroke-width="5" />
          <line id="Line_2" data-name="Line 2" x1="16" y2="15" transform="translate(789.5 168.5)" fill="none"
            stroke="#8add17" stroke-width="5" />
          <line id="Line_3" data-name="Line 3" x1="16" y1="14" transform="translate(789.5 183.5)" fill="none"
            stroke="#8add17" stroke-width="5" />
        </g>
      </svg>

      <span class="actions-text">Go Back</span></router-link>

    <div class="info-value">Battle Cost</div>
    <div v-if="battlesGetOption && battlesGetMode !== 'group'" class="info-text"
      v-bind:class="{ 'crazy': battlesGetOption === 'crazy', 'terminal': battlesGetOption === 'terminal' }">
      {{ battlesGetOption }}
    </div>
    <div v-else class="info-text" v-bind:class="{ 'group': battlesGetMode === 'group', }">
      {{ battlesGetMode
      }}
    </div>

    <div class="info-amount">
      <img src="@/assets/img/coins.webp" alt="icons-image" />
      <div class="amount-value">
        <span>{{ battlesFormatValue(battlesGetAmount).split(".")[0] }}</span>.{{
          battlesFormatValue(battlesGetAmount).split(".")[1] }}
      </div>
    </div>
    <div class="cases-list">
      <transition name="fade" mode="out-in">
        <div class="active-box">
          <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M13.5929 17.9381C12.7665 18.9266 11.7624 19.6335 10.5514 20.0105C7.89726 20.8366 5.47153 20.3932 3.36096 18.5603C2.16713 17.5235 1.44732 16.1705 1.03978 14.6462C0.758971 13.5961 0.643618 12.5217 0.686395 11.4449C0.813348 8.25342 2.0881 5.5744 4.4037 3.3892C5.94244 1.93716 7.7437 0.965076 9.80779 0.497036C10.8226 0.2669 11.8498 0.198803 12.8933 0.244685C14.7728 0.327301 16.5077 0.847104 18.1014 1.84431C18.1989 1.90529 18.3044 1.95836 18.4012 2.08962C18.0658 1.99786 17.7694 1.89992 17.4609 1.84555C16.2316 1.62862 15.0125 1.66616 13.7963 1.94355C12.0835 2.3342 10.5119 3.02976 9.12815 4.12019C7.6923 5.2517 6.58503 6.63673 5.93461 8.36478C5.46964 9.60011 5.31463 10.8829 5.44535 12.1849C5.59645 13.6903 6.19598 15.0262 7.15715 16.1969C7.94961 17.1621 8.91383 17.8891 10.1214 18.2343C11.2316 18.5516 12.3359 18.5578 13.3858 17.9796C13.4374 17.9511 13.4873 17.902 13.5929 17.9381Z"
              fill="url(#paint0_linear_769_3560)" />
            <path
              d="M3.86133 20.5189C4.17405 20.6575 4.43886 20.8711 4.73606 21.032C7.12845 22.328 9.56084 22.4138 12.0339 21.2851C14.1579 20.3158 15.7352 18.7487 16.9415 16.7741C17.3811 16.0545 17.755 15.2951 18.2497 14.6093C18.7081 13.9738 19.2833 13.5141 20.0754 13.3594C21.1967 13.1404 22.3138 13.7328 22.7615 14.7957C23.1834 15.797 23.0631 16.7872 22.6632 17.7523C21.9828 19.3943 20.8606 20.6941 19.4551 21.7557C17.8698 22.9529 16.0823 23.691 14.1323 24.0328C12.9589 24.2386 11.7817 24.2468 10.5996 24.0665C8.67487 23.7731 6.92424 23.061 5.3436 21.9284C4.78594 21.5289 4.31729 21.0312 3.86133 20.5189Z"
              fill="url(#paint1_linear_769_3560)" />
            <path
              d="M10.6523 5.62906C11.0091 5.14265 11.4783 4.78067 11.9733 4.45406C13.2501 3.61163 14.6296 2.99672 16.1414 2.74161C17.2644 2.55213 18.3851 2.58037 19.4294 3.13125C20.3551 3.61954 21.0042 4.35111 21.1973 5.39362C21.4948 6.99971 20.3664 8.43396 18.7744 8.37072C18.0731 8.34285 17.5054 8.02131 17.0508 7.49475C16.5865 6.95673 16.134 6.40963 15.5375 6.00352C14.5151 5.30737 13.3883 5.08355 12.1734 5.21677C11.6721 5.27173 11.2012 5.42259 10.7451 5.62898C10.7162 5.64212 10.6898 5.65722 10.6523 5.62906Z"
              fill="url(#paint2_linear_769_3560)" />
            <defs>
              <linearGradient id="paint0_linear_769_3560" x1="9.53944" y1="20.4096" x2="9.53944" y2="0.231201"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#8add17" />
                <stop offset="1" stop-color="#a4f324" />
              </linearGradient>
              <linearGradient id="paint1_linear_769_3560" x1="13.4436" y1="24.1949" x2="13.4436" y2="13.3142"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#8add17" />
                <stop offset="1" stop-color="#a4f324" />
              </linearGradient>
              <linearGradient id="paint2_linear_769_3560" x1="15.9487" y1="8.37274" x2="15.9487" y2="2.63574"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#8add17" />
                <stop offset="1" stop-color="#a4f324" />
              </linearGradient>
            </defs>
          </svg>
          {{ getActiveBoxName }}
        </div>
      </transition>
    </div>
    <div class="case-indicator-wrapper">
      <div class="case-indicator" v-for="box, index in battlesGetBoxes" v-bind:key="box._id + '-' + index"
        v-bind:class="{ 'indicator-active': index + 1 === battlesGetRound }">
      </div>
    </div>
    <div class="game-info element-cases-row"></div>
    <div class="info-cases">
      <div v-if="
        battlesGameData.game !== null &&
        battlesGameData.game.state === 'completed'
      " class="info-text">
        Completed
      </div>
      <div v-else class="info-running">
        <div v-if="
          battlesGameData.game !== null &&
          ['created', 'countdown', 'pending'].includes(
            battlesGameData.game.state
          ) === true
        " class="running-round">
          {{ battlesGetBoxes.length }} Boxes
        </div>
        <div v-else class="running-round">Box
          {{ battlesGetRound }} of {{ battlesGetBoxes.length }}
        </div>
      </div>



    </div>
    <BattlesGameBoxes v-bind:game="battlesGameData.game" v-bind:boxes="battlesGetBoxes" />

    <button v-on:click="battlesFairButton()" class="button-fair">
      <svg width="24" height="24" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_1087_18251)">
          <path
            d="M19.4304 5.90381C19.406 5.36695 19.406 4.85449 19.406 4.34204C19.406 3.92719 19.0887 3.60995 18.6739 3.60995C15.6236 3.60995 13.3053 2.73146 11.3775 0.852446C11.0847 0.584016 10.6454 0.584016 10.3526 0.852446C8.42475 2.73146 6.1065 3.60995 3.05616 3.60995C2.64131 3.60995 2.32407 3.92719 2.32407 4.34204C2.32407 4.85449 2.32407 5.36695 2.29967 5.90381C2.20206 11.0284 2.05564 18.0564 10.621 21.0091L10.865 21.0579L11.1091 21.0091C19.65 18.0564 19.528 11.0528 19.4304 5.90381ZM10.2794 13.005C10.1329 13.127 9.96213 13.2002 9.7669 13.2002H9.7425C9.54728 13.2002 9.35206 13.1026 9.23004 12.9562L6.96059 10.4427L8.05871 9.46661L9.84011 11.4432L13.7934 7.68521L14.7939 8.75893L10.2794 13.005Z"
            fill="url(#paint0_linear_1087_18251)" />
        </g>
        <defs>
          <linearGradient id="paint0_linear_1087_18251" x1="10.8646" y1="0.651123" x2="10.8646" y2="21.0579"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#6C9900" />
          </linearGradient>
          <clipPath id="clip0_1087_18251">
            <rect width="20.4068" height="20.4068" fill="white" transform="translate(0.658203 0.651367)" />
          </clipPath>
        </defs>
      </svg>
      <span class="actions-text">Provably Fair</span>

    </button>
    <button v-on:click="battlesCopyButton(battlesGetLink)" class="button-copy">
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_1087_18257)">
          <path
            d="M17.7018 0.216684C17.5722 0.0871257 17.3819 0.0391804 17.2065 0.0918073L1.97019 4.66272C1.29875 4.86413 0.847656 5.47041 0.847656 6.17163C0.847656 6.86312 1.312 7.47874 1.97693 7.66873L8.41133 9.50712L10.2497 15.9415C10.4397 16.6064 11.0553 17.0708 11.7471 17.0708C12.448 17.0708 13.0543 16.6197 13.2558 15.9483L17.8266 0.711942C17.8793 0.536464 17.8314 0.346243 17.7018 0.216684ZM1.84375 6.1714C1.84375 5.91371 2.00957 5.69085 2.2564 5.61681L15.6006 1.61354L8.66925 8.54489L2.25055 6.71098C2.01106 6.64252 1.84375 6.42075 1.84375 6.1714ZM12.3017 15.662C12.2276 15.9089 12.0048 16.0747 11.7468 16.0747C11.4977 16.0747 11.2759 15.9074 11.2075 15.6679L9.37359 9.2492L16.3049 2.31784L12.3017 15.662Z"
            fill="#A5EA01" />
        </g>
        <defs>
          <clipPath id="clip0_1087_18257">
            <rect width="17" height="17" fill="white" transform="translate(0.642578 0.402588)" />
          </clipPath>
        </defs>
      </svg>
      <span class="actions-text">Share Battle</span>

    </button>
  </div>


</template>

<script>
import { mapGetters, mapActions } from "vuex";
import BattlesGameBoxes from "@/components/gameBattles/BattlesGameBoxes";
// import BattlesGameBoxes from "@/components/battles/BattlesGameBoxes";
export default {
  name: "BattlesHeaderInfo",
  components: {
    BattlesGameBoxes,
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "soundSetBattles",
      "modalsSetData",
      "modalsSetShow",
    ]),
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    battlesFairButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      this.modalsSetData({ game: this.battlesGameData.game });
      this.modalsSetShow("FairGame");
    },
    battlesCopyButton(value) {
      const el = document.createElement("textarea");
      el.value = value;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);

      this.notificationShow({
        type: "success",
        message: "Copied to your clipboard.",
      });
    },
  },
  computed: {
    ...mapGetters(["soundBattles", "authUser", "battlesGameData"]),
    battlesGetAmount() {
      let amount = 0;

      if (this.battlesGameData.game !== null) {
        amount = this.battlesGameData.game.amount;
      }

      return amount;
    },
    battlesGetState() {
      let state = "Waiting to start...";

      if (this.battlesGameData.game !== null) {
        if (this.battlesGameData.game.state === "pending") {
          state = "Awaiting EOS Block";
        } else if (this.battlesGameData.game.state === "completed") {
          state = "Game Ended";
        }
      }

      return state;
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
    battlesGetRound() {
      let round = 1;
      if (
        this.battlesGameData.game !== null &&
        this.battlesGameData.game.bets[0].outcomes !== undefined &&
        this.battlesGameData.game.bets[0].outcomes.length >= 1
      ) {
        round = this.battlesGameData.game.bets[0].outcomes.length;
      }

      return round;
    },
    battlesGetMode() {
      let mode = "";

      if (this.battlesGameData.game !== null) {
        mode = this.battlesGameData.game.mode;
      }

      return mode;
    },

    battlesGetOption() {
      let option = "";

      if (this.battlesGameData.game !== null) {
        if (
          this.battlesGameData.game.options.cursed === true &&
          this.battlesGameData.game.options.terminal === false
        ) {
          option = "crazy";
        } else if (
          this.battlesGameData.game.options.cursed === false &&
          this.battlesGameData.game.options.terminal === true
        ) {
          option = "terminal";
        }
      }

      return option;
    },
    battlesGetLink() {
      let link = "luxbyt.com/battles/";

      if (this.battlesGameData.game !== null) {
        link = "luxbyt.com/battles/" + this.battlesGameData.game._id;
      }

      return link;
    },
    getActiveBoxName() {
      let boxName = this.battlesGetBoxes[this.battlesGetRound - 1]?.name;
      return boxName;
    },
  },
};
</script>

<style>
.game-info {
  width: 100%;
  display: grid;
  grid-template-columns: 100px 110px calc(100% - 340px - 24px) 130px;
  grid-template-rows: 35px 35px 70px;
  justify-items: center;
  align-items: center;
  gap: 8px;
}

.game-info a.link-back {
  width: 100px !important;
  grid-column: 1/1;
  grid-row: 1/1;

}

.game-info a.link-back:hover {
  color: #fff;
}

.game-info .info-value {
  grid-column: 2/2;
  grid-row: 1/1;
  font-size: 12px;
  color: #ffbc00;
}

.game-info .info-text {
  grid-column: 1/1;
  grid-row: 2/2;
  color: #e8eb46;
  text-transform: capitalize;
}

.game-info .info-text.crazy {
  color: rgb(236, 129, 5);
}

.game-info .info-text.group {
  color: #ffbc00;
}

.game-info .info-text.terminal {
  color: #0f72e4;
}

.game-info .info-amount {
  width: 100%;

  display: flex;

  align-items: center;
  padding: 0 5px;
  font-size: 15px;
  font-weight: 500;
  color: #fff;
  grid-column: 2/2;
  grid-row: 2/2;
  height: 35px;
  background: #0d0d0d;
  border-radius: 5px;
  overflow-x: auto;
}

.game-info .info-amount img {
  width: 18px;
  margin: 0 5px;
}

.game-info .info-cases {
  display: flex;
  justify-content: center;
  width: 100%;
  grid-column: 3/3;
  grid-row: 1/1;
  gap: 10px;
  font-style: normal;
  font-size: 22.2045px;
  line-height: 29px;
  -webkit-text-stroke: 1px #F3C624;
  -webkit-text-fill-color: #ffbc00;
}

.game-info .cases-list {
  grid-column: 3/3;
  grid-row: 2/2;
  display: flex;
  flex-direction: row;
  gap: 5px;
  -webkit-text-stroke: 0.5px #a4f324;
  -webkit-text-fill-color: #8add17;

}

.game-info .active-box {
  display: flex;
  align-items: center;
  font-size: 16px;
  display: flex;
  gap: 8px;
}

.game-info .element-cases-row {
  grid-column: 1/5;
  grid-row: 3/3;
  height: 62px;
  background: #060606;
}

/* comes from BattlesGameBoxes */
.game-info .element-cases {
  grid-column: 3/3;
  grid-row: 3/3;
  height: 62px;
}

.game-info .case-indicator-wrapper {
  grid-column: 2/5;
  grid-row: 4/4;
  justify-content: center;
  display: flex;
  flex-direction: row;
  gap: 8px;
  margin-bottom: 12px;
  max-width: 768px;

  flex-wrap: wrap;
}

.game-info .case-indicator {
  width: 10px;
  height: 10px;
  background: #A5A292;
  opacity: 0.3;
  border-radius: 50%;
}

.game-info .case-indicator.indicator-active {
  background: linear-gradient(180deg, #FFEB49 0%, #F8A008 100%);
  opacity: 1;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter,
.fade-leave-to

/* .fade-leave-active in <2.1.8 */
  {
  opacity: 0.5;
}

.game-info button.button-copy {
  grid-column: 4/4;
  grid-row: 1/1;
}

.game-info button.button-fair {
  grid-column: 4/4;
  grid-row: 2/2;
}

.game-info a.link-back,
.game-info button.button-copy,
.game-info button.button-fair {
  width: 130px;
  height: 35px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  border-radius: 5px;
  /*    */
  font-size: 12px;

  color: #ffbc00;

  background: #1a1a1a;
}


.game-info a.link-back svg,
.game-info button.button-copy svg,
.game-info button.button-fair svg {
  width: 24px;
  transition: fill 0.3s ease;
  width: 18px;
  margin-right: 8px;
}

.game-info button.button-copy:hover svg,
.game-info button.button-fair:hover svg {
  fill: #fff;
}

.game-info a.link-back .actions-text,
.game-info button.button-copy .actions-text,
.game-info button.button-fair .actions-text {
  color: #ffbc00;
}

@container main (max-width: 768px) {
  .game-info {

    grid-template-columns: 74px calc(100% - 144px - 24px) 35px 35px;
    gap: 8px;
  }


  .game-info a.link-back {
    width: 100% !important;
  }

  .game-info a.link-back svg {
    display: none;
  }

  .game-info .info-cases,
  .game-info .cases-list {
    grid-column: 2/2;
  }

  .game-info .info-amount {
    grid-column: span 2;
    grid-row: 2/2;
    padding: 0;
  }

  .game-info .element-cases {
    grid-column: 1/5;


  }

  .game-info .case-indicator-wrapper {
    grid-column: span 4;
  }

  .game-info button.button-fair {
    grid-column: 3/3;
    grid-row: 1/1;
  }


  .game-info button.button-copy,
  .game-info button.button-fair {
    width: 35px;
    padding: 0;
    justify-content: center;
  }

  .game-info a.link-back svg,
  .game-info button.button-copy svg,
  .game-info button.button-fair svg {
    margin-right: 0;
  }

  .game-info .info-value,
  .game-info button.button-copy .actions-text,
  .game-info button.button-fair .actions-text {
    display: none;
  }
}
</style>
