<template>
  <div class="roll-game">
    <div class="game-timer">
      <div class="timer-text">{{ rollText }}</div>
      <div class="timer-progress">
        <div class="timer-progress-inner" v-bind:style="{ width: (100 / 13) * rollTimer + '%' }"></div>
      </div>
    </div>
    <div class="game-spinner">
      <div class="spinner-selector"></div>
      <div class="inner-reel" v-bind:style="rollReelStyle">
        <RollCard v-for="(multiplier, index) in rollGetMultipliers" v-bind:key="index"
          v-bind:multiplier="multiplier"
          v-bind:is-landed="index === landedIndex" />
      </div>
    </div>
    <!-- <div class="game-win">
      <transition name="fade-slide" mode="out-in">
        <RollGameWin
          v-if="rollWin === true && rollGetWinAmount > 0"
          v-bind:winAmount="rollGetWinAmount"
          v-bind:multiplier="rollGame.outcome"
        />
      </transition>
    </div> -->
  </div>
</template>

<script>
import CryptoJS from "crypto-js";
import { mapGetters } from "vuex";
import RollCard from "@/components/roll/RollCard";
import RollGameWin from "@/components/roll/RollGameWin";

export default {
  name: "RollGame",
  components: {
    RollCard,
    RollGameWin,
  },
  data() {
    return {
      rollTimerRepeater: null,
      rollEndTimeout: null,
      rollLandedTimeout: null,
      rollTimer: 0,
      rollText: "LOADING...",
      rollReelStyle: { transform: "translateX(0px)", transition: "none" },
      rollWin: false,
      landedIndex: null,
    };
  },
  methods: {
    rollIsHashDivisible(combined, mod) {
      let val = 0;

      let o = combined.length % 4;
      for (let i = o > 0 ? o - 4 : 0; i < combined.length; i += 4) {
        val = ((val << 16) + parseInt(combined.substring(i, i + 4), 16)) % mod;
      }

      return val === 0;
    },
    rollPlayWheel() {
      if (this.soundRoll !== 1 || this.soundVolume <= 0) return;
      try {
        this.soundWheel.volume = this.soundVolume;
        this.soundWheel.currentTime = 0;
        this.soundWheel.play().catch(() => { /* autoplay blocked, ignore */ });
      } catch (err) { /* ignore */ }
    },
    rollStopWheel() {
      try {
        this.soundWheel.pause();
        this.soundWheel.currentTime = 0;
      } catch (err) { /* ignore */ }
    },
    rollStartTimer() {
      const timeEnding =
        new Date(this.rollGame.createdAt).getTime() + 1000 * 13;
      this.rollTimer =
        (timeEnding - (new Date().getTime() + this.generalTimeDiff)) / 1000;

      this.rollText = "ROLLING IN " + this.rollTimer.toFixed(2) + "s";

      if (this.rollTimer <= 0) {
        this.rollTimer = 0;
        this.rollText = "ROLLING...";
      } else {
        this.rollTimerRepeater = requestAnimationFrame(this.rollStartTimer);
      }
    },
  },
  computed: {
    ...mapGetters([
      "generalTimeDiff",
      "authUser",
      "rollGame",
      "rollBets",
      "rollHistory",
      "soundRoll",
      "soundVolume",
      "soundWheel",
    ]),
    rollGetMultipliers() {
      let multipliers = [];

      if (this.rollGame !== null) {
        for (let row = 0; row < 3; row++) {
          for (let card = 0; card < 20; card++) {
            if (row === 0 && card === 9) {
              multipliers.push(this.rollHistory[0].outcome / 100);
            } else if (
              (this.rollGame.state === "rolling" ||
                this.rollGame.state === "completed") &&
              row === 2 &&
              card === 9
            ) {
              multipliers.push(this.rollGame.outcome / 100);
            } else {
              const gameId =
                row === 0 ? this.rollHistory[0]._id : this.rollGame._id;
              const mod = parseInt(100 / (0.05 * 100));
              let combined = CryptoJS.SHA256(card + gameId).toString();

              if (this.rollIsHashDivisible(combined, mod) === true) {
                multipliers.push(1);
                continue;
              }

              const h = parseInt(combined.slice(0, 52 / 4), 16);
              const e = Math.pow(2, 52);

              multipliers.push(Math.floor((100 * e - h) / (e - h)) / 100);
            }
          }
        }
      }

      return multipliers;
    },
    rollGetWinAmount() {
      let win = 0;

      if (this.authUser.user !== null && this.rollGame.outcome !== undefined) {
        for (const bet of this.rollBets.filter(
          (element) => element.user._id === this.authUser.user._id
        )) {
          if (this.rollGame.outcome >= bet.multiplier) {
            win = win + Math.floor(bet.amount * (bet.multiplier / 100));
          }
        }
      }

      return win;
    },
  },
  watch: {
    rollGame: {
      handler(data, oldData) {
        if (data.state === "created") {
          this.rollWin = false;
          this.landedIndex = null;
          clearTimeout(this.rollLandedTimeout);

          // Start of new round: rest with the previous outcome's card CENTER
          // (row 0, col 9 = index 9) at the spinner center. Math:
          //   reelCenter (3718) - cardIdx (9) * pitch (124) - cardHalfWidth (60) = 2542
          // Matches the snap-back resting point so end → start sync is exact.
          this.rollReelStyle = {
            transform: "translateX(2542px)",
            transition: "none",
          };

          this.rollStartTimer();
        } else if (data.state === "rolling") {
          const offset = Math.abs(parseInt(data._id.substr(0, 8), 16)) % 9;

          const timeEnding = new Date(this.rollGame.updatedAt).getTime() + 5000;
          let timeLeft =
            timeEnding - (new Date().getTime() + this.generalTimeDiff);
          timeLeft = timeLeft > 0 ? timeLeft : 0;

          // Animated spin lands with _id-derived offset jitter for visual flair.
          this.rollReelStyle = {
            transform: "translateX(" + (-2365.9 - offset * 13.9) + "px)",
            transition:
              "transform " +
              timeLeft / 1000 +
              "s cubic-bezier(0.05, 0.85, 0.25, 1)",
          };
          this.rollPlayWheel();
          setTimeout(() => {
            this.rollWin = true;
            // Index 49 (row 2 col 9) is the outcome card now centered on the
            // selector. Hold is-landed for 900ms — long enough for the pop
            // (500ms, ends before snap-back) AND the glow/ring (900ms, which
            // trail through the snap-back slide and fade out shortly after
            // the reel resettles).
            this.landedIndex = 49;
            clearTimeout(this.rollLandedTimeout);
            this.rollLandedTimeout = setTimeout(() => {
              this.landedIndex = null;
            }, 900);
          }, timeLeft);

          // Snap-back: 500ms after the spin lands, slide so the outcome
          // card's CENTER (row 2, col 9 = index 49) is at the spinner center.
          // Math: reelCenter (3718) - 49 * 124 - 60 = -2418
          // Diff vs. start (2542 - (-2418) = 4960 = 40 * 124) — exactly the
          // 40-card rewind from row 2 col 9 → row 0 col 9. End and start now
          // both anchor on the card center.
          this.rollEndTimeout = setTimeout(() => {
            this.rollReelStyle = {
              transform: "translateX(-2418px)",
              transition: "transform 0.2s linear",
            };
            this.rollStopWheel();
          }, timeLeft + 500);
        } else {
          this.rollTimer = 0;
          this.rollText = "ROLLING...";
        }
      },
      deep: true,
    },
  },
  beforeDestroy() {
    cancelAnimationFrame(this.rollTimerRepeater);
    clearTimeout(this.rollEndTimeout);
    clearTimeout(this.rollLandedTimeout);
    this.rollStopWheel();
  },
};
</script>

<style scoped>
.roll-game {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 18px;
  border-radius: 16px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
}

.roll-game .game-timer {
  width: min(70%, 560px);
  margin: 0 auto;
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 4px;
}

.roll-game .timer-text {
  text-align: center;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--text-main);
  margin-bottom: 8px;
}

.roll-game .timer-progress {
  width: 100%;
  height: 6px;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  border-radius: 999px;
  overflow: hidden;
}

.roll-game .timer-progress-inner {
  height: 100%;
  border-radius: 999px;
  background: var(--grad-primary);
  box-shadow: 0 0 12px rgba(255, 188, 0, 0.45);
  transition: width 0.2s linear;
}

.roll-game .game-spinner {
  width: 100%;
  height: 240px;
  position: relative;
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.roll-game .game-spinner::before,
.roll-game .game-spinner::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 160px;
  pointer-events: none;
  z-index: 1;
}

.roll-game .game-spinner::before {
  left: 0;
  background: linear-gradient(to right, var(--bg-card) 0%, var(--bg-card) 40%, rgba(26, 31, 41, 0.7) 70%, rgba(26, 31, 41, 0) 100%);
}

.roll-game .game-spinner::after {
  right: 0;
  background: linear-gradient(to left, var(--bg-card) 0%, var(--bg-card) 40%, rgba(26, 31, 41, 0.7) 70%, rgba(26, 31, 41, 0) 100%);
}

.roll-game .spinner-selector {
  width: 2px;
  height: 80%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: var(--primary);
  box-shadow: 0 0 12px rgba(255, 188, 0, 0.6);
  z-index: 2;
}

.roll-game .spinner-selector::before {
  content: "";
  width: 0;
  height: 0;
  position: absolute;
  top: -2px;
  left: -6px;
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-top: 12px solid var(--primary);
  filter: drop-shadow(0 0 6px rgba(255, 188, 0, 0.6));
}

.roll-game .spinner-selector::after {
  content: "";
  width: 0;
  height: 0;
  position: absolute;
  bottom: -2px;
  left: -6px;
  border-left: 7px solid transparent;
  border-right: 7px solid transparent;
  border-bottom: 12px solid var(--primary);
  filter: drop-shadow(0 0 6px rgba(255, 188, 0, 0.6));
}

.roll-game .inner-reel {
  display: flex;
  flex-shrink: 0;
}

.roll-game .game-win {
  position: absolute;
  top: 170px;
  left: 50%;
  transform: translate(-50%, 0);
  z-index: 10;
}

.roll-game .game-win .fade-slide-enter-active,
.roll-game .game-win .fade-slide-leave-active {
  transition: all 0.3s ease;
}

.roll-game .game-win .fade-slide-enter,
.roll-game .game-win .fade-slide-leave-to {
  transform: translateY(-30px);
  opacity: 0;
}

@media only screen and (max-width: 768px) {
  .roll-game {
    padding: 12px;
    border-radius: 12px;
  }

  .roll-game .game-timer {
    width: 100%;
  }

  .roll-game .game-spinner {
    height: 190px;
    margin-top: 16px;
  }

  .roll-game .game-spinner::before,
  .roll-game .game-spinner::after {
    width: 90px;
  }

  .roll-game .spinner-selector {
    height: 95%;
  }
}

@media only screen and (max-width: 480px) {
  .roll-game .game-spinner {
    height: 160px;
  }

  .roll-game .game-spinner::before,
  .roll-game .game-spinner::after {
    width: 60px;
  }

  .roll-game .spinner-selector {
    height: 100%;
  }
}
</style>
