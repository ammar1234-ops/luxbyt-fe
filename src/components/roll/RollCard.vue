<template>
  <div
    class="roll-card"
    v-bind:class="[tierClass, { 'is-win': isWin, 'is-landed': isLanded }]"
  >
    <div class="card-content">
      <div class="card-amount" v-if="rollGetPotential > 0">
        <img src="@/assets/img/coins.webp" alt="coins" />
        <div class="amount-value">
          <span>{{ rollFormatValue(rollGetPotential).split(".")[0] }}</span>.{{
            rollFormatValue(rollGetPotential).split(".")[1]
          }}
        </div>
      </div>
      <div class="card-multiplier">
        <span class="multi-x">×</span>{{ parseFloat(multiplier).toFixed(2) }}
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "RollCard",
  props: {
    multiplier: { type: [Number, String], required: true },
    isLanded: { type: Boolean, default: false },
  },
  methods: {
    rollFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString();
    },
  },
  computed: {
    ...mapGetters(["authUser", "rollGame", "rollBets"]),
    rollGetPotential() {
      let potential = 0;

      if (this.authUser.user !== null) {
        for (const bet of this.rollBets.filter(
          (element) => element.user._id === this.authUser.user._id
        )) {
          if (this.multiplier >= bet.multiplier / 100) {
            potential =
              potential + Math.floor(bet.amount * (bet.multiplier / 100));
          }
        }
      }

      return potential;
    },
    rollGetMinBetMultiplier() {
      let multiplier = 0;

      if (this.authUser.user !== null) {
        for (const bet of this.rollBets.filter(
          (element) => element.user._id === this.authUser.user._id
        )) {
          if (multiplier === 0 || bet.multiplier < multiplier) {
            multiplier = bet.multiplier;
          }
        }
      }
      return multiplier / 100;
    },
    tierClass() {
      const m = parseFloat(this.multiplier);
      if (m >= 20) return "tier-high";
      if (m >= 5) return "tier-mid";
      if (m >= 2) return "tier-low";
      return "tier-base";
    },
    isWin() {
      return (
        this.rollGetMinBetMultiplier > 0 &&
        this.multiplier >= this.rollGetMinBetMultiplier
      );
    },
  },
};
</script>

<style scoped>
.roll-card {
  --tier-color: var(--text-dim);
  --tier-rgb: 148, 153, 179;
  width: 120px;
  height: 150px;
  position: relative;
  flex-shrink: 0;
  margin-right: 4px;
  border-radius: 14px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.roll-card:last-of-type { margin-right: 0; }

.roll-card.tier-low  { --tier-color: var(--win);     --tier-rgb:  46, 213, 115; }
.roll-card.tier-mid  { --tier-color: var(--primary); --tier-rgb: 255, 188,   0; }
.roll-card.tier-high { --tier-color: var(--accent);  --tier-rgb: 255,  71,  87; }

.roll-card.is-win {
  border-color: rgba(var(--tier-rgb), 0.45);
  background:
    linear-gradient(180deg,
      rgba(var(--tier-rgb), 0.07) 0%,
      rgba(var(--tier-rgb), 0.02) 60%,
      transparent 100%),
    var(--bg-dark);
}

.roll-card .card-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 6px;
  padding: 12px 10px;
  position: relative;
  z-index: 1;
}

.roll-card .card-amount {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--glass-border);
}

.roll-card .card-amount img {
  width: 11px;
  height: 11px;
}

.roll-card .amount-value {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-dim);
  letter-spacing: 0.2px;
}

.roll-card .amount-value span {
  font-size: 12px;
  color: var(--text-main);
}

.roll-card .card-multiplier {
  font-family: "Poppins", "Inter", sans-serif;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: -0.5px;
  color: var(--tier-color);
  text-shadow: 0 0 0 transparent;
  transition: text-shadow 0.2s ease;
}

.roll-card.is-win .card-multiplier {
  text-shadow: 0 0 14px rgba(var(--tier-rgb), 0.45);
}

.roll-card .card-multiplier .multi-x {
  font-size: 14px;
  font-weight: 600;
  opacity: 0.65;
  margin-right: 2px;
}

/* ---------- Landed celebration ----------
 * Two-phase timing relative to RollGame.vue's snap-back at timeLeft + 500ms:
 *   - Pop ends at 500ms with scale: 1, so the card has settled before the
 *     200ms snap-back slide starts.
 *   - Glow + ring run 900ms, trailing through the snap-back slide and
 *     fading out shortly after the card has resettled at its new resting
 *     position. The trailing light reads as "this is where it landed"
 *     rather than a hard cut at the slide.
 * RollGame.vue holds is-landed for the full 900ms.
 */
.roll-card.is-landed {
  z-index: 4;
  animation: card-land-pop 500ms cubic-bezier(0.16, 1, 0.3, 1);
}

.roll-card.is-landed::before {
  content: "";
  position: absolute;
  inset: -8px;
  border-radius: 20px;
  background:
    radial-gradient(circle at center,
      rgba(var(--tier-rgb), 0.55) 0%,
      rgba(var(--tier-rgb), 0.18) 35%,
      transparent 70%);
  z-index: -1;
  pointer-events: none;
  animation: card-land-glow 900ms ease-out forwards;
}

.roll-card.is-landed::after {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: 15px;
  border: 1.5px solid rgba(var(--tier-rgb), 0.85);
  box-shadow:
    0 0 0 1px rgba(var(--tier-rgb), 0.25),
    0 0 24px rgba(var(--tier-rgb), 0.55);
  pointer-events: none;
  animation: card-land-ring 900ms ease-out forwards;
}

@keyframes card-land-pop {
  0%   { transform: scale(1); }
  35%  { transform: scale(1.085); }
  100% { transform: scale(1); }
}

@keyframes card-land-glow {
  0%   { opacity: 0; transform: scale(0.8); }
  30%  { opacity: 1; transform: scale(1.1); }
  100% { opacity: 0; transform: scale(1.4); }
}

@keyframes card-land-ring {
  0%   { opacity: 0; }
  20%  { opacity: 1; }
  100% { opacity: 0; }
}

/* NOTE: card width/margin are intentionally NOT responsive.
   The reel-position math in RollGame.vue (translateX magic numbers) is
   tuned to a 124px pitch (120px width + 4px margin). Changing either
   breaks end-of-spin alignment and round-to-round sync. */
</style>
