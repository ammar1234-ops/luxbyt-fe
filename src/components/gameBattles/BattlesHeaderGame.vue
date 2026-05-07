<template>
  <div class="game-header">
    <div class="header-left">
      <router-link to="/battles" class="link-back router-link-active">GO BACK</router-link>
    </div>

    <div class="header-actions">
      <button v-on:click="battlesCopyButton(battlesGetLink)" class="button-copy">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512">
          <path
            d="M579.8 267.7c56.5-56.5 56.5-148 0-204.5c-50-50-128.8-56.5-186.3-15.4l-1.6 1.1c-14.4 10.3-17.7 30.3-7.4 44.6s30.3 17.7 44.6 7.4l1.6-1.1c32.1-22.9 76-19.3 103.8 8.6c31.5 31.5 31.5 82.5 0 114L422.3 334.8c-31.5 31.5-82.5 31.5-114 0c-27.9-27.9-31.5-71.8-8.6-103.8l1.1-1.6c10.3-14.4 6.9-34.4-7.4-44.6s-34.4-6.9-44.6 7.4l-1.1 1.6C206.5 251.2 213 330 263 380c56.5 56.5 148 56.5 204.5 0L579.8 267.7zM60.2 244.3c-56.5 56.5-56.5 148 0 204.5c50 50 128.8 56.5 186.3 15.4l1.6-1.1c14.4-10.3 17.7-30.3 7.4-44.6s-30.3-17.7-44.6-7.4l-1.6 1.1c-32.1 22.9-76 19.3-103.8-8.6C74 372 74 321 105.5 289.5L217.7 177.2c31.5-31.5 82.5-31.5 114 0c27.9 27.9 31.5 71.8 8.6 103.9l-1.1 1.6c-10.3 14.4-6.9 34.4 7.4 44.6s34.4 6.9 44.6-7.4l1.1-1.6C433.5 260.8 427 182 377 132c-56.5-56.5-148-56.5-204.5 0L60.2 244.3z">
          </path>
        </svg>
      </button>
      <button v-on:click="battlesFairButton()" class="button-fair">
        <svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 512">
          <path
            d="M384 32H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H398.4c-5.2 25.8-22.9 47.1-46.4 57.3V448H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H320 128c-17.7 0-32-14.3-32-32s14.3-32 32-32H288V153.3c-23.5-10.3-41.2-31.6-46.4-57.3H128c-17.7 0-32-14.3-32-32s14.3-32 32-32H256c14.6-19.4 37.8-32 64-32s49.4 12.6 64 32zm55.6 288H584.4L512 195.8 439.6 320zM512 416c-62.9 0-115.2-34-126-78.9c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C627.2 382 574.9 416 512 416zM126.8 195.8L54.4 320H199.3L126.8 195.8zM.9 337.1c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C242 382 189.7 416 126.8 416S11.7 382 .9 337.1z">
          </path>
        </svg>
        FAIRNESS
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconTerminalGradient from "@/components/icons/IconTerminalGradient";
import IconCursedGradient from "@/components/icons/IconCursedGradient";
import IconSoundOn from "@/components/icons/IconSoundOn";
import IconSoundOff from "@/components/icons/IconSoundOff";
import BattlesGameBoxes from "@/components/battles/BattlesGameBoxes";

export default {
  name: "BattlesHeaderGame",
  components: {
    IconTerminalGradient,
    IconCursedGradient,
    IconSoundOn,
    IconSoundOff,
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
        this.battlesGameData.game.bets[0].outcomes !== undefined &&
        this.battlesGameData.game.bets[0].outcomes.length >= 1
      ) {
        round = this.battlesGameData.game.bets[0].outcomes.length;
      }

      return round;
    },
    battlesGetOption() {
      let option = "";

      if (
        this.battlesGameData.game.options.cursed === true &&
        this.battlesGameData.game.options.terminal === false
      ) {
        option = "CURSED MODE";
      } else if (
        this.battlesGameData.game.options.cursed === false &&
        this.battlesGameData.game.options.terminal === true
      ) {
        option = "TERMINAL MODE";
      }

      return option;
    },
    battlesGetLink() {
      let link = "https://luxbyt.com/battles/";

      if (this.battlesGameData.game !== null) {
        link =
          process.env.VUE_APP_HOST_URL +
          "/battles/" +
          this.battlesGameData.game._id;
      }

      return link;
    },
  },
};
</script>

<style scoped>
.battles-game .game-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
}

.battles-game .header-actions,
.battles-game .header-left {
  display: flex;
  align-items: center;
}

.battles-game a.link-back,
.battles-game button.button-copy,
.battles-game button.button-fair {
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;

  font-size: 14px;

  color: #767c8b;
  background: #0d0d0d;
  box-shadow: 0 2px 0 0 #191e27;
}

.battles-game button.button-copy {
  margin-right: 8px;
  padding: 0 12px;
}

.battles-game a.link-back:hover,
.battles-game button.button-fair:hover {
  color: #fff;
}

.battles-game button.button-copy svg,
.battles-game button.button-fair svg {
  width: 21px;
  fill: #767c8b;
  transition: fill 0.3s ease;
}

.battles-game button.button-fair svg {
  width: 16px;
  margin-right: 8px;
}

.battles-game button.button-copy:hover svg,
.battles-game button.button-fair:hover svg {
  fill: #fff;
}
</style>
