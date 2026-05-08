<template>
  <div class="app-loader">
    <div class="loader-logo">
      <span class="lux">LUX</span>
      <img class="logo-img" src="@/assets/img/logo.png" alt="LUXBYT" />
      <span class="byt">BYT</span>
    </div>
  </div>
</template>

<script>
export default {
  name: "AppLoader",
};
</script>

<style scoped>
.app-loader {
  width: 100%;
  height: 100%;
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-dark, #060606);
  z-index: 100;
  font-family: 'Outfit', sans-serif;
}

/* ============ LUX [icon] BYT logo (shimmer) ============ */
.loader-logo {
  display: flex;
  align-items: center;
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-style: italic;
  font-size: 56px;
  letter-spacing: -2.5px;
  gap: 8px;
}

.loader-logo .lux,
.loader-logo .byt {
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  animation: loader-shine 4s linear infinite;
}

.loader-logo .lux {
  background-image: linear-gradient(90deg, #ffffff 0%, #a5a5a5 50%, #ffffff 100%);
  padding-right: 8px;
}

.loader-logo .byt {
  background-image: linear-gradient(90deg, #ffbc00 0%, #ff9d00 50%, #ffbc00 100%);
  padding-left: 8px;
  padding-right: 12px;
  animation-duration: 3s;
}

.loader-logo .logo-img {
  height: 64px;
  width: auto;
  transform-origin: center;
  /* Heartbeat pulse: scale + glow intensify together, ease-in-out for weight. */
  animation: loader-pulse 1.6s ease-in-out infinite;
}

@keyframes loader-shine {
  0%   { background-position: 0% center; }
  100% { background-position: 200% center; }
}

@keyframes loader-pulse {
  0%, 100% {
    transform: scale(1);
    filter: drop-shadow(0 0 14px rgba(255, 188, 0, 0.55));
  }
  50% {
    transform: scale(1.18);
    filter: drop-shadow(0 0 34px rgba(255, 188, 0, 0.95));
  }
}

@media (max-width: 560px) {
  .loader-logo { font-size: 38px; gap: 5px; }
  .loader-logo .logo-img { height: 44px; }
}
</style>
