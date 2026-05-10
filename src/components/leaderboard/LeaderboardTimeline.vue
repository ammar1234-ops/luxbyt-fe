<template>
  <div class="lb-timeline" :class="{ 'is-done': finished }">

    <!-- Heading -->
    <div class="tl-heading">
      <span class="tl-heading-main">LEADERBOARD</span>
      <span class="tl-heading-accent">{{ finished ? 'ENDED' : 'ENDS' }}</span>
      <span v-if="!finished" class="tl-heading-pill">IN</span>
    </div>

    <!-- Countdown segments -->
    <div class="tl-countdown">
      <template v-for="(seg, idx) in timerSegments">
        <div
          class="seg"
          :class="{ 'seg-active': idx === leadingIndex }"
          :key="seg.label"
        >
          <div class="seg-value">{{ seg.value }}</div>
          <div class="seg-label">{{ seg.label }}</div>
        </div>
        <span v-if="idx < timerSegments.length - 1" class="seg-colon" :key="`c-${idx}`">:</span>
      </template>
    </div>

  </div>
</template>

<script>
export default {
  name: 'LeaderboardTimeline',
  props: {
    timer:    { type: String, default: '00:00:00:00' },
    finished: { type: Boolean, default: false },
    data:     { type: Object, default: null },
  },
  computed: {
    timerSegments() {
      const [d, h, m, s] = this.timer.split(':');
      return [
        { value: d, label: 'DAYS' },
        { value: h, label: 'HRS' },
        { value: m, label: 'MIN' },
        { value: s, label: 'SEC' },
      ];
    },
    leadingIndex() {
      const segs = this.timerSegments;
      const i = segs.findIndex(seg => parseInt(seg.value) > 0);
      return i === -1 ? segs.length - 1 : i;
    },
  },
};
</script>

<style scoped>
/* ── Shell ───────────────────────────────────────────────────── */
.lb-timeline {
  width: 100%;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  padding: 26px 32px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  position: relative;
  font-family: 'Outfit', sans-serif;
  z-index: 1;
}

/* ── Heading ─────────────────────────────────────────────────── */
.tl-heading {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: 'Montserrat', sans-serif;
  font-size: 16px;
  font-weight: 900;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.tl-heading-main {
  color: #fff;
}

.tl-heading-accent {
  color: var(--primary);
  text-shadow: 0 0 18px rgba(255, 188, 0, 0.35);
}

.is-done .tl-heading-accent {
  color: #ff4757;
  text-shadow: 0 0 18px rgba(255, 71, 87, 0.4);
}

.tl-heading-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 10px;
  border-radius: 5px;
  border: 1px solid rgba(33, 150, 243, 0.6);
  color: #2196f3;
  letter-spacing: 2px;
  font-size: 14px;
  text-shadow: 0 0 12px rgba(33, 150, 243, 0.5);
}

/* ── Countdown segments ──────────────────────────────────────── */
.tl-countdown {
  display: flex;
  align-items: center;
  gap: 6px;
}

.seg {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  min-width: 76px;
  padding: 10px 12px 8px;
  border-radius: 8px;
}

.seg-active {
  border: 1px solid rgba(33, 150, 243, 0.55);
}

.seg-active .seg-value {
  color: #2196f3;
  text-shadow: 0 0 18px rgba(33, 150, 243, 0.6);
}

.seg-value {
  font-family: 'Montserrat', sans-serif;
  font-size: 36px;
  font-weight: 900;
  color: #fff;
  line-height: 1;
  letter-spacing: -1px;
}

.is-done .seg-value { color: #ff4757; }

.seg-label {
  font-family: 'Montserrat', sans-serif;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 2px;
  color: rgba(255, 255, 255, 0.5);
}

.seg-active .seg-label {
  color: rgba(255, 255, 255, 0.85);
}

.seg-colon {
  font-family: 'Montserrat', sans-serif;
  font-size: 32px;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.4);
  line-height: 1;
  margin-top: -14px;
}

/* ── Responsive ──────────────────────────────────────────────── */
@container main (max-width: 600px) {
  .lb-timeline { padding: 20px 16px; gap: 14px; }
  .tl-heading { font-size: 13px; letter-spacing: 2px; }
  .tl-countdown { gap: 4px; }
  .seg { min-width: 56px; padding: 8px 8px 6px; }
  .seg-value { font-size: 26px; }
  .seg-colon { font-size: 22px; margin-top: -10px; }
}

@container main (max-width: 400px) {
  .seg { min-width: 44px; }
  .seg-value { font-size: 20px; }
  .seg-colon { font-size: 18px; }
}
</style>
