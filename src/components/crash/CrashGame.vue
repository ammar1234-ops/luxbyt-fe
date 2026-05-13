<template>
  <div class="crash-game" v-bind:class="{
    'state-rolling': crashGame !== null && crashGame.state === 'rolling' && crashMultiplier > 150000,
    'state-ended': crashGame !== null && crashGame.state === 'completed'
  }">
    <div class="game-graph" ref="crashGraph">
      <canvas id="canvas-graph"></canvas>
    </div>
    <div v-if="crashGame !== null" class="game-inner">
      <div v-if="crashGame.state === 'completed'" class="inner-completed">
        <div class="completed-multiplier">
          {{ parseFloat(crashGame.outcome / 100).toFixed(2) }}
        </div>
        <div class="completed-over">Round Over</div>
      </div>
      <div v-else-if="crashGame.state === 'rolling'" class="inner-rolling">
        <div class="rolling-multiplier">
          <span class="gradient-green">{{
            parseFloat(Math.floor(crashMultiplier / 1000) / 100).toFixed(2)
          }}</span>
        </div>
        <div class="rolling-payout">Current Payout</div>
        <transition name="fade">
          <div v-if="
            authUser.user !== null &&
            crashBets.some(
              (element) =>
                element.user._id === authUser.user._id &&
                element.multiplier === undefined
            ) === true
          " class="rolling-amount">
            <img src="@/assets/img/coins.webp" alt="icon" />
            <div class="amount-value">
              <span>+{{
                crashFormatValue(crashGetPayoutAmount).split(".")[0]
              }}</span>.{{ crashFormatValue(crashGetPayoutAmount).split(".")[1] }}
            </div>
          </div>
        </transition>
      </div>
      <div v-else class="inner-waiting">
        <div class="waiting-timer">{{ crashText }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import CrashGraph from "@/components/crash/CrashGraph";
import IconInfo from "@/components/icons/IconInfo";

export default {
  name: "CrashGame",
  components: {
    IconInfo,
  },
  data() {
    return {
      crashTimerRepeater: null,
      crashRunRepeater: null,
      crashGraphInstance: null,
      crashWidth: 0,
      crashProfitInfo: false,
      crashText: "STARTING IN 20.00s",
      crashMultiplier: 1.0001,
    };
  },
  methods: {
    crashFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString();
    },
    crashSetProfitInfo(value) {
      this.crashProfitInfo = value;
    },
    crashStartTimer() {
      const timeEnding =
        new Date(this.crashGame.createdAt).getTime() + 1000 * 6;
      const timeLeft =
        (timeEnding - (new Date().getTime() + this.generalTimeDiff)) / 1000;

      this.crashText = "STARTING IN " + timeLeft.toFixed(2) + "s";

      if (timeLeft <= 0) {
        this.crashText = "PENDING...";
      } else {
        this.crashTimerRepeater = requestAnimationFrame(this.crashStartTimer);
      }
    },
    crashStartMutiplier() {
      const elapsed =
        new Date().getTime() +
        this.generalTimeDiff -
        new Date(this.crashGame.updatedAt).getTime();
      const multiplier = Math.floor(
        100000 * Math.pow(Math.E, 0.00006 * elapsed)
      );

      this.crashMultiplier = multiplier === 100000 ? 100001 : multiplier;

      CrashGraph.Engine.multi = this.crashMultiplier / 100000;

      this.crashRunRepeater = requestAnimationFrame(this.crashStartMutiplier);
    },
    handleResize() {
      const parent = this.$refs.crashGraph;
      const newWidth = parent.clientWidth - 10;
      const newHeight = parent.clientHeight - 10;

      if (this.crashGraphInstance) {
        this.crashGraphInstance.configPlotSettings({
          width: newWidth,
          height: newHeight,
        });
      }
    },
  },
  computed: {
    ...mapGetters(["authUser", "generalTimeDiff", "crashGame", "crashBets"]),
    crashGetPayoutAmount() {
      return Math.floor(
        this.crashBets[
          this.crashBets.findIndex(
            (element) => element.user._id === this.authUser.user._id
          )
        ].amount *
        (this.crashMultiplier / 100000)
      );
    },
  },
  watch: {
    crashGame: {
      handler(data, oldData) {
        if (data.state === "created") {
          CrashGraph.Engine.multi = 1.0001;
          CrashGraph.Engine.gameState = "STARTING";

          this.crashStartTimer();
        } else if (data.state === "rolling") {
          CrashGraph.Engine.multi = 1.0001;
          CrashGraph.Engine.gameState = "IN_PROGRESS";

          this.crashMultiplier = 1.0001;
          this.crashStartMutiplier();
        } else if (data.state === "completed") {
          CrashGraph.Engine.multi = data.outcome / 100;
          CrashGraph.Engine.gameState = "ENDED";

          cancelAnimationFrame(this.crashRunRepeater);
        }
      },
      deep: true,
    },
  },
  mounted() {
    let canvas = document.querySelector("#canvas-graph");

    this.crashWidth = this.$refs.crashGraph.clientWidth - 10;
    this.crashHeight = this.$refs.crashGraph.clientHeight - 10;
    this.crashGraphInstance = new CrashGraph.Graph();
    this.crashGraphInstance.startRendering(canvas, {
      width: this.crashWidth,
      height: this.crashHeight,
      height: canvas.innerWidth > 640 ? 535 : 340,
    });
    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(this.$refs.crashGraph);

    CrashGraph.Engine.multi = 1;

    if (this.crashGame.state === "created") {
      CrashGraph.Engine.gameState = "STARTING";
      this.crashStartTimer();
    } else if (this.crashGame.state === "rolling") {
      CrashGraph.Engine.gameState = "IN_PROGRESS";
      this.crashStartMutiplier();
    } else {
      this.crashText = "PENDING...";
    }
  },
  beforeDestroy() {
    // ... existing cleanup
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  },
  destroyed() {
    cancelAnimationFrame(this.crashTimerRepeater);
    cancelAnimationFrame(this.crashRunRepeater);
    this.crashGraphInstance.stopRendering();
  },
};
</script>

<style scoped>
.crash-game {
  width: 100%;
  height: 600px;
  position: relative;
  border-radius: 14px;
  background: transparent;
  overflow: hidden;
  z-index: 1;
  container-type: inline-size;
  container-name: crash-game-container;
}

.crash-game::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: var(--hairline);
  z-index: -2;
}

.crash-game::after {
  content: '';
  position: absolute;
  inset: 1px;
  background: var(--bg-card);
  border-radius: 13px;
  z-index: -1;
}

.crash-game.state-rolling::before {
  background: conic-gradient(transparent, rgba(255, 188, 0, 0.85), transparent 30%);
  animation: crash-rotate-border 4s linear infinite;
}

.crash-game.state-ended::before {
  background: var(--loss);
  animation: none;
}

@keyframes crash-rotate-border {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.crash-game .game-graph {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}

.crash-game .game-info {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 8px;
  top: 18px;
  right: 24px;
  z-index: 2;
}

.crash-game .info-network {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--glass-border);
}

.crash-game .info-network span {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: var(--text-dim);
}

.crash-game .network-point {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--win);
  box-shadow: 0 0 8px var(--win);
}

.crash-game .game-inner {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 1;
}

.crash-game .inner-completed,
.crash-game .inner-rolling {
  position: absolute;
  top: 24px;
  left: 28px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.crash-game .inner-waiting {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.crash-game .completed-multiplier,
.crash-game .rolling-multiplier {
  color: var(--primary);
  text-shadow: 0px 0px 30px rgba(255, 188, 0, 0.4);
  font-size: 60px;
  font-weight: 700;
  letter-spacing: -1.5px;
  line-height: 1;
}

.crash-game .completed-multiplier {
  color: var(--loss);
  text-shadow: 0px 0px 30px rgba(255, 71, 87, 0.5);
}

.crash-game .completed-over,
.crash-game .rolling-payout {
  color: var(--text-dim);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  margin-top: 8px;
}

.crash-game .completed-over {
  color: var(--loss);
  opacity: 0.85;
}

.crash-game .rolling-amount {
  display: flex;
  align-items: center;
  margin-top: 14px;
  padding: 6px 12px;
  border-radius: 8px;
  background: rgba(46, 213, 115, 0.1);
  border: 1px solid rgba(46, 213, 115, 0.25);
}

.crash-game .rolling-amount img {
  width: 18px;
  height: 18px;
  margin-right: 8px;
}

.crash-game .amount-value {
  font-size: 13px;
  font-weight: 500;
  color: var(--text-dim);
}

.crash-game .amount-value span {
  font-size: 16px;
  font-weight: 700;
  color: var(--win);
}

.crash-game .waiting-timer {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--primary);
  text-align: center;
}

@container main (max-width: 768px) {
  .crash-game {
    height: 320px;
    border-radius: 12px;
  }

  .crash-game .inner-completed,
  .crash-game .inner-rolling {
    top: 16px;
    left: 18px;
  }

  .crash-game .completed-multiplier,
  .crash-game .rolling-multiplier {
    font-size: 42px;
  }

  .crash-game .completed-over,
  .crash-game .rolling-payout {
    font-size: 11px;
    margin-top: 4px;
  }

  .crash-game .rolling-amount img {
    width: 14px;
    height: 14px;
  }

  .crash-game .amount-value span {
    font-size: 13px;
  }

  .crash-game .waiting-timer {
    font-size: 22px;
  }
}
</style>
