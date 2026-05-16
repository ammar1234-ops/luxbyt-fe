<template>
  <div class="app-maintenance">
    <div class="page">
      <header class="header reveal d1">
        <div class="brand">
          <img :src="logo" alt="Luxbyt" />
          <span class="brand-name">LUXBYT</span>
        </div>
        <div class="status-chip">
          <span class="status-dot"></span>
          System Status: Maintenance
        </div>
      </header>

      <main class="main">
        <section class="card">
          <span class="eyebrow reveal d2">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94 0 .31.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" />
            </svg>
            Scheduled Maintenance
          </span>

          <h1 class="title">
            <span class="row reveal d3">We&rsquo;ll be back</span>
            <span class="row gold reveal d4">very shortly.</span>
          </h1>

          <p class="subtitle reveal d5">
            Luxbyt is <strong>currently under maintenance</strong> while we ship upgrades to the
            marketplace and gaming engines. Your balance, skins and trade history are safe &mdash;
            everything will be exactly where you left it once we&rsquo;re back online.
          </p>

          <div class="progress-wrap reveal d5">
            <div class="progress-meta">
              <span>Deployment Progress</span>
              <span class="live">Live</span>
            </div>
            <div class="progress-track">
              <div class="progress-bar"></div>
            </div>
          </div>

          <div class="actions reveal d6">
            <span class="label">Stay Updated</span>

            <a class="social" href="https://discord.gg/wUm54sUrgb" target="_blank" rel="noopener" aria-label="Discord">
              <svg viewBox="0 0 24 18" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.28 13.94c5.21 2.03 9.65 2.43 14.68-.74-.04.06-1.03 1.53-3.65 2.28.55.76 1.31 1.62 1.31 1.62 1.68 0 3.32-.48 4.74-1.4 1.1-.74 1.73-2.01 1.6-3.33-.22-2.27-.75-4.48-1.58-6.6C21.33 3.01 18.8 1.1 15.87.82c-.26-.02-.44-.02-.55-.02l-.29.29c3.37.96 5.05 2.45 5.08 2.51-5.18-2.62-11.29-2.65-16.51-.11 0 0 1.66-1.64 5.33-2.51L8.71.77c-.39 0-.75.04-1.14.09C4.86 1.32 2.59 3.18 1.62 5.74.77 7.95.22 10.27.01 12.63c-.11 1.25.48 2.48 1.51 3.2 1.36.9 2.98 1.38 4.62 1.38 0 0 .66-.87 1.33-1.64-2.49-.74-3.5-2.21-3.52-2.27l.47.24c.27.14.56.27.86.39zM8.17 12.33c-1.2-.04-2.14-1.05-2.1-2.27.04-1.14.96-2.06 2.1-2.1 1.2.04 2.14 1.05 2.1 2.27-.06 1.14-.96 2.06-2.1 2.1zm7.52 0c-1.2-.04-2.14-1.05-2.1-2.27.04-1.14.96-2.06 2.1-2.1 1.2.04 2.14 1.05 2.1 2.27-.04 1.14-.96 2.06-2.1 2.1z" />
              </svg>
            </a>

            <a class="social" href="https://x.com/luxbytmkt" target="_blank" rel="noopener" aria-label="X / Twitter">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            <a class="social" href="https://t.me/luxbytmkt" target="_blank" rel="noopener" aria-label="Telegram">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
              </svg>
            </a>

            <span class="spacer"></span>

            <span class="contact">
              Need help? <a href="mailto:support@luxbyt.com">support@luxbyt.com</a>
            </span>
          </div>
        </section>
      </main>

      <footer class="footer reveal d6">
        <span>&copy; {{ year }} Luxbyt. All rights reserved.</span>
        <span>
          Skin Marketplace
          <span class="dot"></span>
          Crypto Gaming Hub
          <span class="dot"></span>
          Provably Fair
        </span>
      </footer>
    </div>
  </div>
</template>

<script>
import logo from "@/assets/img/logo.png";

export default {
  name: "AppMaintenance",
  data() {
    return {
      logo,
      year: new Date().getFullYear(),
    };
  },
};
</script>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Archivo+Black&family=Space+Grotesk:wght@500;700&display=swap");

.app-maintenance {
  position: relative;
  width: 100%;
  min-height: 100vh;
  color: #ffffff;
  font-family: "Outfit", system-ui, -apple-system, sans-serif;
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.page {
  position: relative;
  z-index: 1;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 36px 48px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
}

.brand img {
  width: 44px;
  height: 44px;
  filter: drop-shadow(0 4px 18px rgba(255, 188, 0, 0.35));
}

.brand-name {
  font-family: "Archivo Black", sans-serif;
  font-size: 22px;
  letter-spacing: 0.5px;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 16px;
  background: rgba(26, 31, 41, 0.7);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  color: #b8bcd0;
  letter-spacing: 0.3px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ffbc00;
  box-shadow: 0 0 0 0 rgba(255, 188, 0, 0.6);
  animation: ping 2s ease-out infinite;
}

@keyframes ping {
  0% { box-shadow: 0 0 0 0 rgba(255, 188, 0, 0.55); }
  80%, 100% { box-shadow: 0 0 0 10px rgba(255, 188, 0, 0); }
}

.main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 0 40px;
}

.card {
  width: 100%;
  max-width: 880px;
  position: relative;
  padding: 56px 64px;
  background:
    linear-gradient(rgba(255, 188, 0, 0.05) 1px, transparent 1px) 0 0 / 40px 40px,
    linear-gradient(90deg, rgba(255, 188, 0, 0.05) 1px, transparent 1px) 0 0 / 40px 40px,
    linear-gradient(180deg, rgba(26, 31, 41, 0.85) 0%, rgba(26, 31, 41, 0.55) 100%);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 24px;
  box-shadow:
    0 30px 80px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
  overflow: hidden;
}

.card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 1px;
  background: linear-gradient(90deg, transparent, #ffbc00, transparent);
  opacity: 0.7;
}

.card::after {
  content: "";
  position: absolute;
  top: -200px;
  right: -200px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(255, 188, 0, 0.18) 0%, transparent 60%);
  pointer-events: none;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 14px;
  background: rgba(255, 188, 0, 0.08);
  border: 1px solid rgba(255, 188, 0, 0.18);
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #ffbc00;
  margin-bottom: 28px;
}

.eyebrow svg {
  width: 12px;
  height: 12px;
}

.title {
  font-family: "Archivo Black", sans-serif;
  font-size: clamp(44px, 7vw, 84px);
  line-height: 1.02;
  letter-spacing: -1.5px;
  margin-bottom: 28px;
}

.title .row {
  display: block;
}

.title .gold {
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 6px 30px rgba(255, 188, 0, 0.25));
}

.subtitle {
  max-width: 620px;
  font-size: 17px;
  line-height: 1.7;
  font-weight: 300;
  color: #b8bcd0;
  margin-bottom: 40px;
}

.subtitle strong {
  color: #ffffff;
  font-weight: 500;
}

.progress-wrap {
  margin-bottom: 36px;
}

.progress-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  color: #b8bcd0;
  margin-bottom: 12px;
}

.progress-meta .live {
  color: #ffbc00;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.progress-meta .live::before {
  content: "";
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffbc00;
  animation: blink 1.2s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.progress-track {
  position: relative;
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 999px;
  overflow: hidden;
}

.progress-bar {
  position: absolute;
  inset: 0;
  width: 68%;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  border-radius: 999px;
  box-shadow: 0 0 18px rgba(255, 188, 0, 0.55);
}

.progress-bar::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.4) 50%, transparent 100%);
  animation: shimmer 2.2s linear infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.actions {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  padding-top: 36px;
  border-top: 1px solid #2a3142;
}

.label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  color: #b8bcd0;
  margin-right: 8px;
}

.social {
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  color: #ffffff;
  text-decoration: none;
  transition: transform 0.25s ease, background 0.25s ease, border-color 0.25s ease, color 0.25s ease;
}

.social svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

.social:hover {
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  border-color: transparent;
  color: #11151c;
  transform: translateY(-2px);
}

.spacer {
  flex: 1;
}

.contact {
  font-size: 14px;
  color: #b8bcd0;
}

.contact a {
  color: #ffbc00;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.2s ease;
}

.contact a:hover {
  opacity: 0.8;
}

.footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 12px;
  color: #b8bcd0;
  letter-spacing: 0.3px;
}

.footer .dot {
  width: 3px;
  height: 3px;
  background: #b8bcd0;
  border-radius: 50%;
  display: inline-block;
  margin: 0 10px;
  vertical-align: middle;
  opacity: 0.5;
}

.reveal {
  opacity: 0;
  transform: translateY(14px);
  animation: rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.reveal.d1 { animation-delay: 0.05s; }
.reveal.d2 { animation-delay: 0.18s; }
.reveal.d3 { animation-delay: 0.3s; }
.reveal.d4 { animation-delay: 0.42s; }
.reveal.d5 { animation-delay: 0.55s; }
.reveal.d6 { animation-delay: 0.68s; }

@keyframes rise {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .page { padding: 24px 18px; }
  .card { padding: 36px 26px; border-radius: 20px; }
  .title { letter-spacing: -1px; }
  .subtitle { font-size: 15px; }
  .actions { gap: 12px; }
  .label { flex-basis: 100%; margin-bottom: 4px; }
  .spacer { display: none; }
  .contact { flex-basis: 100%; margin-top: 8px; }
  .footer { flex-direction: column; gap: 8px; text-align: center; }
}

@media (max-width: 480px) {
  .brand-name { font-size: 18px; }
  .brand img { width: 36px; height: 36px; }
  .status-chip { padding: 7px 12px; font-size: 12px; }
  .eyebrow { font-size: 11px; }
}
</style>
