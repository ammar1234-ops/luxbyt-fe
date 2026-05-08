<template>
  <div id="rain-card" class="rain-card">
    <div class="rain-animation-container" ref="rainAnim"></div>

    <div class="rain-info">
      <div class="rain-header-row">
        <div class="rain-title">LIVE RAIN</div>
        <div class="rain-timer">{{ rainTimer }}</div>
      </div>
      <div class="rain-amount">
        <img src="@/assets/img/gem.png" alt="Gem" class="gem-icon" />
        <span><span>{{ rainFormatValue(generalRain.active.amount).split(".")[0] }}</span>.{{
          rainFormatValue(generalRain.active.amount).split(".")[1]
        }}</span>
      </div>
    </div>

    <button
      class="join-rain-btn"
      v-on:click="rainClaimButton"
      v-bind:disabled="rainIsClaimed === true"
    >
      {{ rainIsClaimed === true ? "JOINED" : "JOIN RAIN" }}
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "RainJoin",
  data() {
    return {
      rainTimerInterval: null,
      rainDropInterval: null,
      rainTimer: "0:00",
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "generalClearRainActive",
      "modalsSetData",
      "modalsSetShow",
    ]),
    rainFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    rainStartTimer() {
      const endingTime =
        new Date(this.generalRain.active.updatedAt).getTime() + 1000 * 60 * 2;
      let timeLeft = Math.floor(
        (endingTime - (new Date().getTime() + this.generalTimeDiff)) / 1000
      );
      timeLeft = timeLeft <= 0 ? 0 : timeLeft;

      if (timeLeft === 0) {
        this.generalClearRainActive();
      }

      const mins = Math.floor((timeLeft % (60 * 60)) / 60);
      const secs = Math.floor(timeLeft % 60);
      this.rainTimer = `${mins}:${secs.toString().padStart(2, "0")}`;
    },
    rainClaimButton() {
      if (this.authUser.user === null) {
        this.notificationShow({ type: "error", message: "Please sign in to perform this action." });
        return;
      }
      this.modalsSetData({ typeCaptcha: "rainJoin", data: {} });
      this.modalsSetShow("Captcha");
    },
    spawnRaindrop() {
      const container = this.$refs.rainAnim;
      if (!container) return;
      const drop = document.createElement("div");
      drop.className = "raindrop";
      drop.style.left = Math.random() * 100 + "%";
      drop.style.animationDuration = (Math.random() * 0.5 + 0.5) + "s";
      drop.style.opacity = Math.random();
      container.appendChild(drop);
      setTimeout(() => drop.remove(), 1000);
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "authUser", "generalTimeDiff", "generalRain"]),
    rainIsClaimed() {
      return (
        this.authUser.user !== null &&
        this.generalRain.active.participants.some(
          (element) => element.user === this.authUser.user._id
        ) === true
      );
    },
  },
  beforeDestroy() {
    clearInterval(this.rainTimerInterval);
    clearInterval(this.rainDropInterval);
  },
  created() {
    this.rainTimerInterval = setInterval(() => this.rainStartTimer(), 500);
  },
  mounted() {
    this.rainDropInterval = setInterval(() => this.spawnRaindrop(), 50);
  },
};
</script>

<style scoped>
.rain-card {
  margin: 10px 20px;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)),
    url('~@/assets/img/liverain.png');
  background-size: cover;
  background-position: center;
  border-radius: 12px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
  box-shadow: 0 10px 30px rgba(255, 188, 0, 0.1);
  position: relative;
  overflow: hidden;
  min-height: 140px;
  z-index: 1;
  font-family: 'Outfit', sans-serif;
}

/* Rotating conic-gradient border */
.rain-card::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: conic-gradient(transparent, rgba(255, 188, 0, 0.8), transparent 30%);
  animation: rotate-border 4s linear infinite;
  z-index: -2;
}

.rain-card::after {
  content: '';
  position: absolute;
  inset: 2px;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.8)),
    url('~@/assets/img/liverain.png');
  background-size: cover;
  background-position: center;
  border-radius: 10px;
  z-index: -1;
}

@keyframes rotate-border {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* Falling raindrops */
.rain-animation-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
  border-radius: 10px;
}

.rain-animation-container >>> .raindrop {
  position: absolute;
  width: 2px;
  height: 15px;
  background: linear-gradient(to bottom, rgba(255, 188, 0, 0), rgba(255, 188, 0, 0.8));
  box-shadow: 0 0 10px rgba(255, 188, 0, 0.5);
  border-radius: 2px;
  animation: rain-fall linear infinite;
}

@keyframes rain-fall {
  from { transform: translateY(-20px); opacity: 0; }
  10%  { opacity: 1; }
  to   { transform: translateY(160px); opacity: 0; }
}

.rain-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  position: relative;
  z-index: 1;
}

.rain-header-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.rain-title {
  color: var(--primary);
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 1.5px;
}

.rain-timer {
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 4px;
  font-family: 'Space Grotesk', monospace, sans-serif;
  font-size: 13px;
  font-weight: 700;
  color: var(--primary);
  border: 1px solid rgba(255, 188, 0, 0.3);
  min-width: 48px;
  text-align: center;
}

.rain-amount {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 18px;
  color: var(--text-main);
}

.rain-amount .gem-icon {
  width: 28px;
  height: 28px;
  filter: drop-shadow(0 0 12px rgba(255, 188, 0, 0.4));
}

.join-rain-btn {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #000;
  border: none;
  padding: 8px 22px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 12px;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(255, 188, 0, 0.2);
  position: relative;
  z-index: 1;
}

.join-rain-btn:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 0 15px rgba(255, 188, 0, 0.4);
}

.join-rain-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
