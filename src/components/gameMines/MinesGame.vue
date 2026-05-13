<template>
  <div class="mines-game">
    <transition name="slide-fade">
      <div v-if="
        minesGame !== null &&
        minesGame.state === 'completed' &&
        minesGame.payout > 0
      " class="game-result">
        <div class="result-inner">
          <div class="result-label">You Won</div>
          <div class="result-multiplier">
            ×{{ parseFloat(minesGetWinMultiplier).toFixed(2) }}
          </div>
          <div class="result-amount">
            <img src="@/assets/img/coins.webp" alt="coin" />
            <div class="amount-value">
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
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
  pointer-events: none;
}

.mines-game .game-result .slide-fade-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.mines-game .game-result .slide-fade-enter {
  transform: scale(0.85);
  opacity: 0;
}

.mines-game .result-inner {
  min-width: 220px;
  padding: 20px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--win);
  box-shadow:
    0 0 0 1px rgba(46, 213, 115, 0.15),
    0 8px 32px rgba(0, 0, 0, 0.5),
    0 0 40px rgba(46, 213, 115, 0.25);
}

.mines-game .result-label {
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.mines-game .result-multiplier {
  font-family: "Poppins", "Inter", sans-serif;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.5px;
  line-height: 1;
  color: var(--win);
  text-shadow: 0 0 18px rgba(46, 213, 115, 0.45);
}

.mines-game .result-amount {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.mines-game .result-amount img {
  width: 18px;
  height: 18px;
}

.mines-game .result-amount .amount-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
}

.mines-game .result-amount .amount-value span {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-main);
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
  background: var(--bg-card);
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

</style>
