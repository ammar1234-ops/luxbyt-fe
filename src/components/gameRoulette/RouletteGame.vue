<template>
  <div class="roulette-game">
    <transition name="fade" mode="out-in">
      <div v-if="
        rouletteData.game !== null &&
        ['created', 'pending', 'fairness'].includes(
          rouletteData.game.state
        ) === true
      " class="game-info" key="info">
        <div v-if="rouletteData.game.state === 'fairness'" class="info-fairness">
          Waiting for eos block
          <span>#{{ rouletteData.game.fair.blockNum }}</span>
        </div>
        <div v-else class="info-countdown">
          Rolling
          <div class="countdown-text">
            <span>{{ rouletteCountdownText.split("")[0] }}</span>
            <span>{{ rouletteCountdownText.split("")[1] }}</span>
            <span>.</span>
            <span>{{ rouletteCountdownText.split("")[2] }}</span>
            <span>{{ rouletteCountdownText.split("")[3] }}</span>
          </div>
        </div>
      </div>
      <div v-else class="game-selector" key="selector">
        <svg width="136" height="136" viewBox="0 0 140 146" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="8" width="136" height="136" rx="3" stroke="#B4FF00" stroke-width="4" />
          <path
            d="M68.5048 23.0069C69.19 24.1566 70.8653 24.126 71.508 22.952L79.1346 9.02178C79.7724 7.85676 78.9137 6.43734 77.5857 6.46161L61.8286 6.74961C60.5006 6.77388 59.6943 8.22373 60.3743 9.36467L68.5048 23.0069Z"
            fill="#B4FF00" />
        </svg>
      </div>
    </transition>

    <div class="game-reel" v-bind:style="rouletteReelStyle">
      <div v-for="i in 8" v-bind:key="i" class="reel-row">
        <div class="reel-chip reel-chip--red"></div>
        <div class="reel-chip reel-chip--black"></div>
        <div class="reel-chip reel-chip--red"></div>
        <div class="reel-chip reel-chip--black"></div>
        <div class="reel-chip reel-chip--red"></div>
        <div class="reel-chip reel-chip--black"></div>
        <div class="reel-chip reel-chip--bait"></div>
        <div class="reel-chip reel-chip--green"></div>
        <div class="reel-chip reel-chip--bait"></div>
        <div class="reel-chip reel-chip--red"></div>
        <div class="reel-chip reel-chip--black"></div>
        <div class="reel-chip reel-chip--red"></div>
        <div class="reel-chip reel-chip--black"></div>
        <div class="reel-chip reel-chip--red"></div>
        <div class="reel-chip reel-chip--black"></div>
      </div>
    </div>
  </div>
</template>

<script>
// import mixins from '@/mixins';
import { mapGetters } from "vuex";

export default {
  name: "RouletteGame",
  // mixins: [
  //     mixins
  // ],
  data() {
    return {
      rouletteEndTimeout: null,
      rouletteCountdownRepeater: null,
      rouletteCountdownText: "0000",
      rouletteOrder: [1, 14, 2, 13, 3, 12, 4, 0, 11, 5, 10, 6, 9, 7, 8],
      rouletteReelStyle: {
        transform: "translate(0px, -50%)",
        transition: "none",
      },
    };
  },
  methods: {
    roulettePlayWheel() {
      if (this.soundRoulette !== 1 || this.soundVolume <= 0) return;
      try {
        this.soundWheel.volume = this.soundVolume;
        this.soundWheel.currentTime = 0;
        this.soundWheel.play().catch(() => { /* autoplay blocked, ignore */ });
      } catch (err) { /* ignore */ }
    },
    rouletteStopWheel() {
      try {
        this.soundWheel.pause();
        this.soundWheel.currentTime = 0;
      } catch (err) { /* ignore */ }
    },
    rouletteStartCountdown() {
      const timeEnding =
        new Date(this.rouletteData.game.createdAt).getTime() + 1000 * 13;
      const timeLeft = Math.floor(
        (timeEnding - (new Date().getTime() + this.generalTimeDiff)) / 10
      );

      this.rouletteCountdownText = String(
        timeLeft < 100
          ? "00" + timeLeft
          : timeLeft < 1000
            ? "0" + timeLeft
            : timeLeft
      );

      if (timeLeft <= 0) {
        this.rouletteCountdownText = "0000";
      } else {
        this.rouletteCountdownRepeater = requestAnimationFrame(
          this.rouletteStartCountdown
        );
      }
    },
  },
  computed: {
    ...mapGetters([
      "soundVolume",
      "soundRoulette",
      "soundWheel",
      "generalTimeDiff",
      "rouletteData",
      "testData",
    ]),
  },
  watch: {
    "rouletteData.game": {
      handler(data, oldData) {
        if (data.state === "created") {
          const index = this.rouletteOrder.indexOf(
            this.rouletteData.history[0].outcome
          );

          let itemWidth = window.innerWidth > 640 ? 125 : 65;
          let transIniDiff = window.innerWidth > 640 ? 5575 : 2827;
          this.rouletteReelStyle = {
            transform:
              "translate(" + (transIniDiff - itemWidth * index) + "px, -50%)",
            transition: "none",
          };

          this.rouletteStartCountdown();
        } else if (data.state === "rolling") {
          const index = this.rouletteOrder.indexOf(
            this.rouletteData.game.outcome
          );

          let offset =
            Math.abs(parseInt(this.rouletteData.game._id.substr(0, 8), 16)) % 9;
          offset = offset === 4 ? 3 : offset;

          const timeEnding =
            new Date(this.rouletteData.game.updatedAt).getTime() + 5000;
          let timeLeft =
            timeEnding - (new Date().getTime() + this.generalTimeDiff);
          timeLeft = timeLeft > 0 ? timeLeft : 0;

          let transDiff = window.innerWidth > 640 ? 3750 : 1950;
          let itemWidth = window.innerWidth > 640 ? 125 : 65;
          let itemDiffWidth = window.innerWidth > 640 ? 12.5 : 7.5;
          this.rouletteReelStyle = {
            transform:
              "translate(" +
              (-transDiff - itemWidth * index - itemDiffWidth * offset) +
              "px, -50%)",
            transition:
              "transform " +
              timeLeft / 1000 +
              "s cubic-bezier(0.05, 0.85, 0.25, 1)",
          };
          this.roulettePlayWheel();

          let transDiff1 = window.innerWidth > 640 ? 3800 : 1975;
          this.rouletteEndTimeout = setTimeout(() => {
            this.rouletteReelStyle = {
              transform:
                "translate(" + (-transDiff1 - itemWidth * index) + "px, -50%)",
              transition: "transform 0.2s linear",
            };
            this.rouletteStopWheel();
          }, timeLeft + 500);
        }
      },
      deep: true,
    },
  },
  beforeDestroy() {
    clearTimeout(this.rouletteEndTimeout);
    cancelAnimationFrame(this.rouletteCountdownRepeater);
    this.rouletteStopWheel();
  },
};
</script>

<style scoped>
.roulette-game {
  width: 100%;
  height: 132px;

  position: relative;
  display: flex;
  justify-content: center;
  margin-top: 20px;
  border-radius: 5px;
  overflow: hidden;
}

.roulette-game::before {
  content: "";
  width: 10%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(90deg, var(--bg-card) 10%, transparent 100%);
  z-index: 1;
}

.roulette-game::after {
  content: "";
  width: 10%;
  height: 100%;
  position: absolute;
  top: 0;
  right: 0;
  background: linear-gradient(270deg, var(--bg-card) 10%, transparent 100%);
  z-index: 1;
}

.roulette-game .game-info {
  width: 100%;
  height: 100%;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;

  left: 0;
  border-radius: 8px;
  background: rgba(13, 13, 13, 0.62);   /* var(--bg-card) at ~62% opacity */
  z-index: 5;
}

.roulette-game .game-info.fade-enter-active,
.roulette-game .game-info.fade-leave-active {
  transition: opacity 0.3s;
}

.roulette-game .game-info.fade-enter-from,
.roulette-game .game-info.fade-leave-to {
  opacity: 0;
}

.roulette-game .info-text {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-dim);
}

.roulette-game .info-fairness {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
}

.roulette-game .info-countdown {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
}

.roulette-game .info-fairness span {
  margin-top: 3px;
  font-size: 22px;
  color: var(--primary);
}

.roulette-game .countdown-text {
  display: flex;
  align-items: center;
  margin-top: 3px;
}

.roulette-game .countdown-text span {
  width: 13px;
  text-align: center;
  font-size: 22px;
  color: var(--primary);
}

.roulette-game .countdown-text span:nth-child(3) {
  width: auto;
}

.roulette-game .game-selector {
  /* width: 120px;
  height: 120px; */
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -6px);
  z-index: 5;
}

/*
.roulette-game .game-selector:before {
  content: "";
  width: 3px;
  height: 100%;
  position: absolute;
  left: 0;
  background: #d4af3c;
}

.roulette-game .game-selector:before {
  top: 0;
}

.roulette-game .game-selector:after {
  bottom: 0;
}

.roulette-game .game-selector svg {
  width: 13px;
  position: absolute;
  fill: #d4af3c;
}

.roulette-game .game-selector svg:nth-child(1) {
  top: -39px;
  left: 6px;
  transform: rotate(-45deg);
}

.roulette-game .game-selector svg:nth-child(2) {
  top: -39px;
  right: 6px;
  transform: rotate(45deg);
}

.roulette-game .game-selector svg:nth-child(3) {
  bottom: -39px;
  left: 6px;
  transform: rotate(-135deg);
}

.roulette-game .game-selector svg:nth-child(4) {
  bottom: -39px;
  right: 6px;
  transform: rotate(135deg);
} */

.roulette-game .game-reel {
  position: absolute;
  top: 50%;
  padding-right: 25px;
  display: flex;
  align-items: center;
  transform: translate();
}

.roulette-game .reel-row {
  display: flex;
  align-items: center;
}

.roulette-game .reel-chip {
  width: 123px;
  height: 125px;
  border-radius: 10px;
  margin: 0 1px;
}

.roulette-game .reel-chip--green {
  background-color: #649A08;
}

.roulette-game .reel-chip--bait {
  background-color: #6A6A6E;
}

.roulette-game .reel-chip--red {
  background-color: #A62224;
}

.roulette-game .reel-chip--black {
  background-color: #02131F;
}

@container main (max-width: 640px) {
  .roulette-game {
    height: 80px;
    margin-top: 5px;
    border-radius: 2px;
  }

  .roulette-game::before {
    width: 100px;
  }

  .roulette-game::after {
    width: 100px;
  }

  .roulette-game .game-reel {
    padding-right: 15px;
    border-radius: 10px;
  }

  .roulette-game .reel-chip {
    width: 63px;
    height: 65px;
  }

  .roulette-game .game-selector {
    /* width: 120px;
  height: 120px; */
    position: absolute;
    top: 0;
    left: 50%;
    transform: translate(-50%, 4px);
    z-index: 5;
  }

  .roulette-game .game-selector svg {
    width: 70px;
    height: 70px;
  }
}
</style>
