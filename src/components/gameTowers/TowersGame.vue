<template>
  <div class="towers-game">
    <div class="game-inner">
      <div class="inner-steps">
        <TowersRow v-for="row in 8" v-bind:key="row" v-bind:row="row - 1" />
      </div>
      <transition name="slide-fade">
        <div v-if="towersShowWin" class="game-result">
          <div class="result-inner">
            <div class="result-label">You Won</div>
            <div class="result-multiplier">
              ×{{ parseFloat(towersWinMultiplier).toFixed(2) }}
            </div>
            <div class="result-amount">
              <img src="@/assets/img/coins.webp" alt="coin" />
              <div class="amount-value">
                <span>{{ towersFormatValue(towersGame.payout).split(".")[0] }}</span>.{{
                  towersFormatValue(towersGame.payout).split(".")[1]
                }}
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import TowersRow from "@/components/gameTowers/TowersRow";

export default {
  name: "TowersGame",
  metaInfo: {
    title: "Towers - luxbyt.com",
  },
  components: {
    TowersRow,
  },
  methods: {
    towersFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
  computed: {
    ...mapGetters(["towersGame"]),
    towersShowWin() {
      return (
        this.towersGame !== null &&
        this.towersGame.state === "completed" &&
        this.towersGame.payout > 0
      );
    },
    towersWinMultiplier() {
      if (this.towersGame === null) return 0;
      const multiplierPerRow =
        this.towersGame.risk === "easy"
          ? 1.425
          : this.towersGame.risk === "medium"
            ? 1.9
            : 2.85;
      return Math.pow(multiplierPerRow, this.towersGame.revealed.length);
    },
  },
};
</script>

<style scoped>
.towers-game {
  position: relative;
  display: flex;
  align-items: center;
}

.towers-game .game-inner {
  width: 540px;
  height: 580px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
}

.towers-game .inner-steps {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column-reverse;
  justify-content: space-between;
  /* Floor on row spacing so rows never touch even if the container shrinks
     below `tile-rows * tile-height`. justify-content: space-between still
     distributes any extra space on top of this minimum. */
  gap: 8px;
}

@container main (max-width: 1024px) {
  .towers-game {
    width: 100%;
    justify-content: center;
  }

  .towers-game .game-inner {
    width: 100%;
    max-width: 540px;
    height: 460px;
    margin: 0 auto;
  }
}

@container main (max-width: 530px) {
  .towers-game .game-inner {
    padding: 16px;
    height: 400px;
  }
}

/* ---------- Win result overlay ----------
 * Sits absolutely centered on top of the tile grid when the round ends with
 * a positive payout. Mirrors the Mines overlay treatment: solid card surface
 * (var(--bg-card)) with a green border + glow so it reads cleanly against
 * the row colors underneath. Pointer-events: none keeps the underlying
 * revealed tiles inspectable (cursor change / hover still works through it).
 */
.towers-game .game-result {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
  pointer-events: none;
}

.towers-game .game-result .slide-fade-enter-active {
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.towers-game .game-result .slide-fade-enter {
  transform: scale(0.85);
  opacity: 0;
}

.towers-game .result-inner {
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

.towers-game .result-label {
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.towers-game .result-multiplier {
  font-family: "Poppins", "Inter", sans-serif;
  font-size: 34px;
  font-weight: 700;
  letter-spacing: -0.5px;
  line-height: 1;
  color: var(--win);
  text-shadow: 0 0 18px rgba(46, 213, 115, 0.45);
}

.towers-game .result-amount {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 4px;
}

.towers-game .result-amount img {
  width: 18px;
  height: 18px;
}

.towers-game .result-amount .amount-value {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
}

.towers-game .result-amount .amount-value span {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-main);
}
</style>
