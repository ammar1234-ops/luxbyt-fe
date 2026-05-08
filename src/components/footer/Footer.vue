<template>
  <footer id="footer" class="footer">
    <div class="footer-container">
      <div class="footer-top">
        <div class="footer-brand">
          <router-link to="/" class="link-logo footer-logo-alt">
            <span class="lux">LUX</span>
            <span class="logo-img-orbit">
              <img class="logo-img" src="@/assets/img/logo.png" alt="LUXBYT" />
            </span>
            <span class="byt">BYT</span>
          </router-link>

          <p class="footer-desc">
            Luxbyt is the premier destination for Counter-Strike 2 enthusiasts,
            offering a cutting-edge marketplace and an unparalleled gaming experience.
            Our platform is built on the foundations of security, transparency, and
            fairness, ensuring every trade and every game is conducted with the highest
            standards of integrity. Join thousands of players worldwide and elevate
            your CS2 journey with the most trusted name in the industry.
          </p>

          <div class="footer-legal-info">
            <p class="footer-legal-text">
              Luxbyt is owned and operated by Luxbyt Global N.V., registration number:
              154822, registered address: Abraham de Veerstraat 9, Willemstad, Curaçao.
            </p>
            <p class="footer-legal-text">
              The payment agent is Luxbyt Payments Ltd, whose registered office is at
              22 Arch. Makariou III Avenue, 2nd floor, Office 202, Nicosia, 1065,
              Cyprus, and whose registration number is HE 452109.
            </p>
          </div>
        </div>

        <div class="footer-links">
          <div class="link-group">
            <h4>Platform</h4>
            <router-link to="/marketplace">Marketplace</router-link>
            <router-link to="/leaderboard">Leaderboard</router-link>
            <router-link to="/rewards">Rewards</router-link>
            <router-link to="/affiliate">Affiliates</router-link>
          </div>
          <div class="link-group">
            <h4>Games</h4>
            <router-link to="/roulette">Roulette</router-link>
            <router-link to="/crash">Crash</router-link>
            <router-link to="/mines">Mines</router-link>
            <router-link to="/battles">Case Battles</router-link>
            <router-link to="/plinko">Plinko</router-link>
            <router-link to="/blackjack">Blackjack</router-link>
            <router-link to="/towers">Towers</router-link>
            <router-link to="/slide">Slide</router-link>
          </div>
          <div class="link-group">
            <h4>Support</h4>
            <router-link to="/faq">FAQ</router-link>
            <a href="https://discord.gg/wUm54sUrgb" target="_blank" rel="noopener">Support Ticket</a>
            <a href="https://discord.gg/wUm54sUrgb" target="_blank" rel="noopener">Live Chat</a>
            <router-link to="/terms">Terms of Service</router-link>
          </div>
        </div>
      </div>

      <div class="footer-socials">
        <a href="https://x.com/luxbytcasino" target="_blank" rel="noopener" aria-label="Twitter"><i class="fab fa-twitter"></i></a>
        <a href="https://discord.gg/wUm54sUrgb" target="_blank" rel="noopener" aria-label="Discord"><i class="fab fa-discord"></i></a>
        <a href="https://www.instagram.com/luxbytcasino" target="_blank" rel="noopener" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
        <a href="#" aria-label="Steam"><i class="fab fa-steam"></i></a>
      </div>

      <div class="footer-bottom">
        <div class="footer-copy">© {{ year }} Luxbyt. All rights reserved.</div>
        <div class="footer-legal">
          <div class="age-limit-badge">18+</div>
          <img src="@/assets/img/gambleaware.png" alt="GambleAware" class="gamble-aware-img" />
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
  computed: {
    year() {
      return new Date().getFullYear();
    },
  },
};
</script>

<style scoped>
.footer {
  width: 100%;
  background: #0a0a0c;
  border-top: 1px solid var(--glass-border);
  padding: 80px 0 40px;
  margin-top: 80px;
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
}

/* ============ Top: brand + links ============ */
.footer-top {
  display: grid;
  grid-template-columns: 1.5fr 2fr;
  gap: 80px;
  margin-bottom: 60px;
}

.footer-brand {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

/* Logo (LUX [icon] BYT, with shimmer) */
.link-logo {
  display: inline-flex;
  align-items: center;
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-style: italic;
  font-size: 32px;
  letter-spacing: -1.6px;
  gap: 5px;
  text-decoration: none;
  cursor: default;
  margin-bottom: 5px;
  width: fit-content;
}

.link-logo .lux,
.link-logo .byt {
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
  animation: footer-logo-shine 4s linear infinite;
}

.link-logo .lux {
  background-image: linear-gradient(90deg, #ffffff 0%, #a5a5a5 50%, #ffffff 100%);
  padding-right: 5px;
}

.link-logo .byt {
  background-image: linear-gradient(90deg, #ffbc00 0%, #ff9d00 50%, #ffbc00 100%);
  padding-left: 5px;
  padding-right: 7px;
  animation-duration: 3s;
}

.link-logo .logo-img-orbit { display: inline-flex; }

.link-logo .logo-img {
  height: 36px;
  width: auto;
  filter: drop-shadow(0 0 12px var(--primary));
}

@keyframes footer-logo-shine {
  0%   { background-position: 0% center; }
  100% { background-position: 200% center; }
}

.footer-desc {
  color: var(--text-dim);
  line-height: 1.8;
  font-size: 15px;
  max-width: 500px;
  margin: 0;
}

.footer-legal-info {
  display: flex;
  flex-direction: column;
  gap: 15px;
  margin-top: 10px;
}

.footer-legal-text {
  color: var(--text-dim);
  font-size: 13px;
  line-height: 1.6;
  opacity: 0.8;
  margin: 0;
}

/* Link groups */
.footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.link-group {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.link-group h4 {
  color: #fff;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin: 0 0 4px 0;
}

.link-group a {
  color: var(--text-dim);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.link-group a:hover { color: var(--primary); }

/* ============ Socials ============ */
.footer-socials {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.footer-socials a {
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-dim);
  text-decoration: none;
  font-size: 16px;
  transition: all 0.3s ease;
}

.footer-socials a:hover {
  background: var(--primary);
  color: #000;
  transform: translateY(-3px);
}

/* ============ Bottom ============ */
.footer-bottom {
  border-top: 1px solid var(--glass-border);
  padding-top: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.footer-copy {
  color: var(--text-dim);
  font-size: 14px;
}

.footer-legal {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 15px;
  white-space: nowrap;
}

.age-limit-badge {
  border: 2px solid #555;
  color: #999;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.gamble-aware-img {
  height: 24px;
  filter: grayscale(1) brightness(0) invert(0.75);
  transition: filter 0.3s ease;
}

.gamble-aware-img:hover {
  filter: grayscale(0) brightness(1) invert(0);
}

/* ============ Responsive ============ */
@media (max-width: 1024px) {
  .footer { padding: 60px 0 30px; margin-top: 60px; }
  .footer-top {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 768px) {
  .footer-container { padding: 0 16px; }
  .footer-top { gap: 30px; margin-bottom: 40px; }
  .footer-links {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
  }
  .link-logo { font-size: 28px; }
  .link-logo .logo-img { height: 32px; }
  .footer-bottom { flex-direction: column; align-items: flex-start; }
}

@media (max-width: 500px) {
  .footer-links { grid-template-columns: 1fr; }
}
</style>
