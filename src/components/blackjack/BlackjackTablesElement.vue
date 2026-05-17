<template>
  <router-link
    v-bind:to="'/blackjack/table/' + (table.table + 1)"
    class="blackjack-tables-element"
    v-bind:class="[
      `suit-${suit}`,
      `state-${blackjackDerivedState}`,
      { 'state-full': blackjackIsFull },
    ]"
    v-bind:aria-label="blackjackAriaLabel"
  >
    <div class="element-header">
      <div class="header-name">Table {{ table.table + 1 }}</div>
    </div>

    <div class="element-suit">
      <svg v-if="suit === 'spade'" class="suit-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3.5c-1 1.6-3.7 4.5-6.3 6.8C7 12.8 4.5 15.5 4.5 18.6c0 3.4 2.6 5.9 5.6 5.9 1.7 0 3.2-.8 4-2-.2 1.7-.9 3.6-2.4 5h8.6c-1.5-1.4-2.2-3.3-2.4-5 .8 1.2 2.3 2 4 2 3 0 5.6-2.5 5.6-5.9 0-3.1-2.5-5.8-5.2-8.3C19.7 8 17 5.1 16 3.5Z" />
      </svg>
      <svg v-else-if="suit === 'heart'" class="suit-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 27.5s-11-6.8-11-14.3c0-3.6 2.6-6.2 5.9-6.2 2.2 0 4 1.2 5.1 3.1C17.1 8.2 18.9 7 21.1 7 24.4 7 27 9.6 27 13.2c0 7.5-11 14.3-11 14.3Z" />
      </svg>
      <svg v-else-if="suit === 'diamond'" class="suit-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3 5 16l11 13 11-13L16 3Z" />
      </svg>
      <svg v-else class="suit-icon" viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 4c-2.6 0-4.7 2.1-4.7 4.7 0 1 .3 1.9.8 2.7-.6-.3-1.3-.5-2.1-.5-2.6 0-4.7 2.1-4.7 4.7 0 2.6 2.1 4.7 4.7 4.7 1.6 0 3-.8 3.9-2 -.2 1.8-.9 3.7-2.5 5.2h8.6c-1.6-1.5-2.3-3.4-2.5-5.2.9 1.2 2.3 2 3.9 2 2.6 0 4.7-2.1 4.7-4.7 0-2.6-2.1-4.7-4.7-4.7-.8 0-1.5.2-2.1.5.5-.8.8-1.7.8-2.7C20.7 6.1 18.6 4 16 4Z" />
      </svg>
    </div>

    <div class="element-footer">
      <div class="footer-state">
        <svg
          v-if="blackjackDerivedState === 'countdown'"
          class="state-ring"
          viewBox="0 0 32 32"
          aria-hidden="true"
        >
          <circle class="state-ring-track" cx="16" cy="16" r="13" />
          <circle
            class="state-ring-progress"
            cx="16"
            cy="16"
            r="13"
            v-bind:style="{ '--ring-dashoffset': blackjackRingOffset }"
          />
        </svg>
        <span class="state-pill">{{ blackjackStateLabel }}</span>
      </div>

      <div class="footer-meta">
        <span
          v-if="blackjackDerivedState === 'countdown' && blackjackCountdown !== null"
          class="meta-timer"
        >
          {{ blackjackCountdown }}s
        </span>
        <span class="meta-count">
          <strong>{{ table.players.length }}</strong>
          <span class="meta-divider">/</span>
          <span class="meta-cap">5</span>
        </span>
      </div>
    </div>
  </router-link>
</template>

<script>
import { mapGetters } from "vuex";

const STATE_LABELS = {
  waiting: "Waiting",
  countdown: "Betting",
  live: "Live",
  completed: "Settling",
};

export default {
  name: "BlackjackTablesElement",
  props: {
    table: { type: Object, required: true },
    suit: { type: String, default: "spade" },
  },
  data() {
    return {
      blackjackCountdown: null,
      blackjackRingOffset: 0,
      blackjackTimerRaf: null,
    };
  },
  computed: {
    ...mapGetters(["generalTimeDiff"]),
    blackjackIsFull() {
      return this.table.players.length >= 5;
    },
    blackjackDerivedState() {
      const map = {
        created: "waiting",
        countdown: "countdown",
        running: "live",
        completed: "completed",
      };
      return map[this.table.game.state] || "waiting";
    },
    blackjackStateLabel() {
      if (this.blackjackIsFull && this.blackjackDerivedState === "waiting") {
        return "Full";
      }
      return STATE_LABELS[this.blackjackDerivedState] || "Waiting";
    },
    blackjackAriaLabel() {
      return `Table ${this.table.table + 1} (${this.suit}), ${this.blackjackStateLabel}, ${this.table.players.length} of 5 players`;
    },
  },
  methods: {
    blackjackTickTimer() {
      const end = new Date(this.table.game.updatedAt).getTime() + 10000;
      const now = Date.now() + this.generalTimeDiff;
      const remaining = (end - now) / 1000;
      if (remaining <= 0) {
        this.blackjackCountdown = null;
        this.blackjackRingOffset = 0;
        return;
      }
      this.blackjackCountdown = remaining.toFixed(1);
      const circumference = 2 * Math.PI * 13;
      this.blackjackRingOffset = circumference * (1 - remaining / 10);
      this.blackjackTimerRaf = requestAnimationFrame(this.blackjackTickTimer);
    },
    blackjackResetTimer() {
      if (this.blackjackTimerRaf !== null) {
        cancelAnimationFrame(this.blackjackTimerRaf);
        this.blackjackTimerRaf = null;
      }
      if (this.blackjackDerivedState === "countdown") {
        this.blackjackTickTimer();
      } else {
        this.blackjackCountdown = null;
        this.blackjackRingOffset = 0;
      }
    },
  },
  watch: {
    "table.game.state"() {
      this.blackjackResetTimer();
    },
    "table.game.updatedAt"() {
      if (this.blackjackDerivedState === "countdown") {
        this.blackjackResetTimer();
      }
    },
  },
  mounted() {
    this.blackjackResetTimer();
  },
  beforeUnmount() {
    if (this.blackjackTimerRaf !== null) {
      cancelAnimationFrame(this.blackjackTimerRaf);
    }
  },
};
</script>

<style scoped>
a.blackjack-tables-element {
  --card-accent: var(--primary);
  --card-accent-soft: rgba(255, 188, 0, 0.18);
  --card-accent-deep: rgba(255, 188, 0, 0.45);
  --card-accent-conic: conic-gradient(transparent, rgba(255, 188, 0, 0.9), transparent 30%);

  width: calc(25% - 12px);
  margin-top: 16px;
  margin-right: 16px;
  position: relative;
  display: flex;
  flex-direction: column;
  isolation: isolate;
  border-radius: 16px;
  background: var(--bg-card);
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  text-decoration: none;
}

a.blackjack-tables-element.suit-spade {
  --card-accent: #c8ccd6;
  --card-accent-soft: rgba(200, 204, 214, 0.16);
  --card-accent-deep: rgba(200, 204, 214, 0.40);
  --card-accent-conic: conic-gradient(transparent, rgba(200, 204, 214, 0.85), transparent 30%);
}

a.blackjack-tables-element.suit-diamond {
  --card-accent: #ff9d00;
  --card-accent-soft: rgba(255, 157, 0, 0.18);
  --card-accent-deep: rgba(255, 157, 0, 0.45);
  --card-accent-conic: conic-gradient(transparent, rgba(255, 157, 0, 0.9), transparent 30%);
}

a.blackjack-tables-element.suit-heart {
  --card-accent: var(--loss);
  --card-accent-soft: rgba(255, 71, 87, 0.18);
  --card-accent-deep: rgba(255, 71, 87, 0.45);
  --card-accent-conic: conic-gradient(transparent, rgba(255, 71, 87, 0.9), transparent 30%);
}

a.blackjack-tables-element.suit-club {
  --card-accent: var(--win);
  --card-accent-soft: rgba(46, 213, 115, 0.18);
  --card-accent-deep: rgba(46, 213, 115, 0.45);
  --card-accent-conic: conic-gradient(transparent, rgba(46, 213, 115, 0.9), transparent 30%);
}

a.blackjack-tables-element:nth-child(1),
a.blackjack-tables-element:nth-child(2),
a.blackjack-tables-element:nth-child(3),
a.blackjack-tables-element:nth-child(4) {
  margin-top: 0;
}

a.blackjack-tables-element:nth-child(4n) {
  margin-right: 0;
}

a.blackjack-tables-element::before {
  content: "";
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: var(--hairline);
  z-index: -2;
  transition: background 0.2s ease;
}

a.blackjack-tables-element::after {
  content: "";
  position: absolute;
  inset: 1px;
  border-radius: 15px;
  background:
    radial-gradient(ellipse 80% 70% at 50% 45%, var(--card-accent-soft), transparent 70%),
    var(--bg-card);
  z-index: -1;
}

a.blackjack-tables-element:hover {
  transform: translateY(-3px);
  box-shadow:
    0 16px 36px -12px rgba(0, 0, 0, 0.7),
    0 0 32px var(--card-accent-soft);
}

a.blackjack-tables-element:hover::before {
  background: var(--card-accent);
}

a.blackjack-tables-element.state-live::before,
a.blackjack-tables-element.state-completed::before {
  background: var(--card-accent-conic);
  animation: card-rotate-border 4s linear infinite;
}

a.blackjack-tables-element.state-countdown::before {
  background: var(--card-accent);
  animation: card-pulse 1.6s ease-in-out infinite;
}

a.blackjack-tables-element.state-full::before {
  background: var(--hairline);
  animation: none;
}

a.blackjack-tables-element.state-full {
  opacity: 0.78;
}

@keyframes card-rotate-border {
  to { transform: rotate(360deg); }
}

@keyframes card-pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

/* ===== Header ===== */
a.blackjack-tables-element .element-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px 8px;
  gap: 8px;
}

a.blackjack-tables-element .header-name {
  font-family: "Poppins", "Inter", sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.2px;
  color: var(--text-main);
}

/* ===== Suit hero ===== */
a.blackjack-tables-element .element-suit {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 20px;
  position: relative;
}

a.blackjack-tables-element .element-suit::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, var(--card-accent-soft), transparent 60%);
  pointer-events: none;
}

a.blackjack-tables-element .suit-icon {
  width: 88px;
  height: 88px;
  color: var(--card-accent);
  fill: currentColor;
  filter:
    drop-shadow(0 0 24px var(--card-accent-deep))
    drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6));
  transition: transform 0.3s ease, filter 0.3s ease;
}

a.blackjack-tables-element:hover .suit-icon {
  transform: scale(1.08);
  filter:
    drop-shadow(0 0 32px var(--card-accent-deep))
    drop-shadow(0 10px 18px rgba(0, 0, 0, 0.7));
}

a.blackjack-tables-element.state-live .suit-icon {
  animation: suit-pulse 2.4s ease-in-out infinite;
}

@keyframes suit-pulse {
  0%, 100% {
    filter:
      drop-shadow(0 0 20px var(--card-accent-deep))
      drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6));
  }
  50% {
    filter:
      drop-shadow(0 0 36px var(--card-accent-deep))
      drop-shadow(0 8px 16px rgba(0, 0, 0, 0.6));
  }
}

/* ===== Footer ===== */
a.blackjack-tables-element .element-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px 14px;
  gap: 8px;
}

a.blackjack-tables-element .footer-state {
  position: relative;
  display: flex;
  align-items: center;
}

a.blackjack-tables-element .state-ring {
  position: absolute;
  top: 50%;
  left: -2px;
  width: 28px;
  height: 28px;
  transform: translateY(-50%) rotate(-90deg);
  pointer-events: none;
}

a.blackjack-tables-element .state-ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.06);
  stroke-width: 2;
}

a.blackjack-tables-element .state-ring-progress {
  fill: none;
  stroke: var(--card-accent);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 81.68;
  stroke-dashoffset: var(--ring-dashoffset, 0);
  filter: drop-shadow(0 0 4px var(--card-accent-deep));
  transition: stroke-dashoffset 0.1s linear;
}

a.blackjack-tables-element .state-pill {
  position: relative;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid var(--hairline);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: var(--text-dim);
  z-index: 1;
}

a.blackjack-tables-element.state-live .state-pill {
  background: var(--card-accent);
  border-color: var(--card-accent);
  color: #0a0a0a;
  box-shadow: 0 0 14px var(--card-accent-deep);
}

a.blackjack-tables-element.state-countdown .state-pill {
  background: rgba(0, 0, 0, 0.5);
  border-color: var(--card-accent);
  color: var(--card-accent);
  margin-left: 32px;
}

a.blackjack-tables-element.state-completed .state-pill {
  background: rgba(255, 255, 255, 0.06);
  color: var(--text-dim);
}

a.blackjack-tables-element.state-full .state-pill {
  background: rgba(255, 71, 87, 0.12);
  border-color: rgba(255, 71, 87, 0.4);
  color: var(--loss);
}

a.blackjack-tables-element .footer-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: "Inter", "Poppins", sans-serif;
  font-variant-numeric: tabular-nums;
}

a.blackjack-tables-element .meta-timer {
  font-size: 11px;
  font-weight: 700;
  color: var(--card-accent);
  text-shadow: 0 0 8px var(--card-accent-soft);
}

a.blackjack-tables-element .meta-count {
  display: flex;
  align-items: baseline;
  gap: 2px;
  font-size: 11px;
  color: var(--text-dim);
}

a.blackjack-tables-element .meta-count strong {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-main);
}

a.blackjack-tables-element .meta-divider {
  color: var(--text-dim);
  opacity: 0.5;
}

/* ===== Responsive ===== */
@container main (max-width: 900px) {
  a.blackjack-tables-element {
    width: calc(50% - 8px);
  }
  a.blackjack-tables-element:nth-child(3),
  a.blackjack-tables-element:nth-child(4) {
    margin-top: 16px;
  }
  a.blackjack-tables-element:nth-child(4n) {
    margin-right: 16px;
  }
  a.blackjack-tables-element:nth-child(2n) {
    margin-right: 0;
  }
}

@container main (max-width: 480px) {
  a.blackjack-tables-element {
    width: 100%;
    margin-right: 0;
  }
  a.blackjack-tables-element:nth-child(n + 2) {
    margin-top: 12px;
  }
  a.blackjack-tables-element .suit-icon {
    width: 76px;
    height: 76px;
  }
}
</style>
