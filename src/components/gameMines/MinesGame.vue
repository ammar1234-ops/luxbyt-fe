<template>
  <div class="mines-game">
    <transition name="slide-fade">
      <div v-if="
        minesGame !== null &&
        minesGame.state === 'completed' &&
        minesGame.payout > 0
      " class="game-result">
        <div class="result-inner">
          <div class="inner-multiplier">
            x{{ parseFloat(minesGetWinMultiplier).toFixed(2) }}
          </div>
          <div class="inner-won">
            YOU WON
            <img src="@/assets/img/coins.webp" alt="icon" />
            <div class="won-value">
              <span>{{
                minesFormatValue(minesGetPayoutAmount).split(".")[0]
              }}</span>.{{ minesFormatValue(minesGetPayoutAmount).split(".")[1] }}
            </div>
          </div>
        </div>
      </div>
    </transition>
    <div class="game-inner">
      <div class="inner-tiles">
        <MinesTile v-for="tile in 25" v-bind:key="tile" v-bind:tile="tile - 1" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import MinesTile from "@/components/gameMines/MinesTile";

export default {
  name: "MinesGame",
  components: {
    MinesTile,
  },
  methods: {
    minesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    minesFactorialNumber(number) {
      let value = number;
      for (let i = number; i > 1; i--) {
        value = value * (i - 1);
      }
      return value;
    },
  },
  computed: {
    ...mapGetters(["minesGame"]),
    minesGetWinMultiplier() {
      let multiplier = 0;

      const first =
        25 === this.minesGame.revealed.length
          ? 1
          : this.minesFactorialNumber(25) /
          (this.minesFactorialNumber(this.minesGame.revealed.length) *
            this.minesFactorialNumber(25 - this.minesGame.revealed.length));
      const second =
        25 - this.minesGame.minesCount === this.minesGame.revealed.length
          ? 1
          : this.minesFactorialNumber(25 - this.minesGame.minesCount) /
          (this.minesFactorialNumber(this.minesGame.revealed.length) *
            this.minesFactorialNumber(
              25 - this.minesGame.minesCount - this.minesGame.revealed.length
            ));

      multiplier = 0.95 * (first / second);
      multiplier = multiplier < 1 ? 1.01 : multiplier;
      multiplier = Math.round(multiplier * 100) / 100;

      return multiplier;
    },
    minesGetPayoutAmount() {
      return Math.floor(this.minesGame.amount * this.minesGetWinMultiplier);
    },
  },
};
</script>

<style scoped>
.mines-game {
  width: calc(100% - 380px);
  position: relative;
  align-content: center;
  padding-left: 16px;
  padding-right: 16px;
}

.mines-game .game-result {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
}

.mines-game .game-result .slide-fade-enter-active {
  transition: all 0.3s;
}

.mines-game .game-result .slide-fade-enter {
  transform: translateY(20px);
  opacity: 0;
}

.mines-game .result-inner {
  width: 230px;
  height: 140px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  background: rgba(255, 188, 0, 0.08);
  border: 2px solid #ffbc00;
}

.mines-game .inner-multiplier {
  font-size: 28px;
  color: #2ed573;
}

.mines-game .inner-won {
  display: flex;
  align-items: center;
  margin-top: 8px;
  font-size: 12px;

  color: #fff;
}

.mines-game .inner-won img {
  width: 20px;
  height: 20px;
  margin-left: 10px;
}

.mines-game .won-value {
  margin-left: 8px;
  font-size: 12px;
  color: #2ed573;
}

.mines-game .won-value span {
  font-size: 15px;
  color: #2ed573;
}

.mines-game .game-inner {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: row-reverse;
  justify-content: center;
  align-items: center;
  border-radius: 18px;

  background: #0d0d0d;

  mix-blend-mode: lighten;
}

.mines-game .inner-tiles {
  position: relative;
  max-height: 100%;
  display: grid;
  aspect-ratio: 1/1;
  grid-template-columns: repeat(5, minmax(0px, 120px));
  grid-template-rows: repeat(5, minmax(0px, 120px));
  gap: 16px;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
}

@container main (max-width: 768px) {
  .mines .mines-game {
    width: 100%;
    max-height: 500px;
    position: relative;
    padding-right: 16px;
  }

  .mines-game .game-inner {
    max-height: 500px;
    padding-left: 0;
  }

  .mines-game .inner-tiles {
    padding: 16px;
    max-height: 500px;
  }
}

@container main (max-width: 600px) {
  .mines .mines-game {
    height: auto;
  }
}

@container main (max-width: 425px) {
  .mines .mines-game {
    padding: 0;
  }

  .mines-game .game-inner {
    border-radius: 8px;
  }

  .mines-game .inner-tiles {
    padding: 8px;
  }

  .mines-game .inner-tiles {
    gap: 8px;
  }
}

.mines-game .game-result {
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 1;
}

.mines-game .game-result .slide-fade-enter-active {
  transition: all 0.3s;
}

.mines-game .game-result .slide-fade-enter {
  transform: translateY(20px);
  opacity: 0;
}

.mines-game .result-inner {
  width: 230px;
  height: 140px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  background: rgba(255, 188, 0, 0.08);
  border: 2px solid #ffbc00;
}

.mines-game .inner-multiplier {
  font-size: 38px;

  color: #ffbc00;
}

.mines-game .inner-won {
  display: flex;
  align-items: center;
  margin-top: 8px;
  font-size: 12px;

  color: #fff;
}

.mines-game .won-value {
  margin-left: 8px;
  font-size: 12px;

  color: #ffbc00;
}

.mines-game .won-value span {
  font-size: 15px;

  color: #ffbc00;
}
</style>
