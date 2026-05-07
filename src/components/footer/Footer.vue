<template>
  <footer id="footer">
    <div class="footer-inner">
      <div class="inner-info">
        <router-link to="/" class="link-logo router-link-exact-active router-link-active" aria-current="page">
          <img src="@/assets/img/logo.webp" alt="logo" class="logo-small" />
        </router-link>
        <div class="info-text">
          Luxbyt is a leading crypto gaming experience! <br />
          Play Case Battles, Cases, Crash, Roulette, Blackjack and more.

          <!-- <div class="text-kinguin">For Kinguin</div> -->
        </div>
      </div>
      <div class="inner-links">
        <div class="links-section section-games">
          <div class="section-title">Our Games</div>

          <div class="section-content">
            <router-link to="/battles" class="section-text">Case Battles <div class="link-new">NEW</div></router-link>
            <router-link to="/cases" class="section-text">Cases <div class="link-new">NEW</div></router-link>
            <router-link to="/crash" class="section-text">Crash</router-link>
            <router-link to="/blackjack" class="section-text">Blackjack</router-link>
            <router-link to="/roulette" class="section-text">Roulette</router-link>

          </div>
        </div>
        <div class="links-section section-games">
          <div class="section-title">&nbsp</div>
          <div class="section-content">
            <router-link to="/slide" class="section-text">Slide</router-link>
            <router-link to="/mines" class="section-text">Mines</router-link>
            <router-link to="/towers" class="section-text">Towers</router-link>
            <router-link to="/plinko" class="section-text">Plinko</router-link>
          </div>
        </div>

        <!-- <div class="links-section section-featured">
          <div class="section-title">New Games</div>
          <div class="section-content">
            <router-link to="/battles" class="section-text">Case Battles <div class="link-new">NEW</div></router-link>
            <router-link to="/cases" class="section-text">Cases <div class="link-new">NEW</div></router-link>

            <router-link to="/upgrader" class="section-text">
              Upgrader
              <div class="link-new">NEW</div>
            </router-link>
          </div>
        </div> -->
        <div class="links-section section-about">
          <div class="section-title">About Us</div>
          <div class="section-content">
            <router-link to="/faq" class="section-text">FAQ</router-link>
            <router-link to="/terms" class="section-text">Terms of Service</router-link>
            <router-link to="/fair" class="section-text">Provably Fair</router-link>
            <a href="https://discord.gg/wUm54sUrgb" target="_blank">Support</a>
            <!-- <button data-v-19b897d0="">Support</button> -->
          </div>
        </div>

        <div class="links-section section-community">
          <div class="section-title">Community</div>
          <div class="section-content">
            <a href="https://discord.gg/wUm54sUrgb" target="_blank" class="link-discord">
              <svg width="18" height="13" viewBox="0 0 18 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M15.0846 1.74784C15.0846 1.74784 13.8674 0.404184 11.1036 0.209717V0.633982C11.1036 0.633982 12.6194 0.542161 14.4959 2.46804C13.0795 1.40556 11.059 0.739976 8.81457 0.739976C6.57022 0.739976 4.54965 1.40545 3.13327 2.46804C5.0097 0.542161 6.52557 0.633982 6.52557 0.633982V0.209717C3.7618 0.404184 2.54457 1.74784 2.54457 1.74784C0.438592 4.57628 0.319946 10.7639 0.319946 10.7639C2.3037 13.2566 4.7962 12.9385 4.7962 12.9385L5.71176 11.5596C4.53106 11.2266 3.68789 10.462 3.18113 9.86656C4.59496 10.9085 6.59523 11.5596 8.81457 11.5596C11.0339 11.5596 13.0342 10.9086 14.448 9.86656C13.9413 10.4619 13.0981 11.2266 11.9173 11.5596L12.833 12.9385C12.833 12.9385 15.3255 13.2567 17.3092 10.7639C17.3092 10.7639 17.1907 4.57628 15.0846 1.74784ZM6.16963 9.01371C5.37366 9.01371 4.72842 8.29891 4.72842 7.41702C4.72842 6.53523 5.37366 5.82034 6.16963 5.82034C6.96561 5.82034 7.61084 6.53523 7.61084 7.41702C7.61084 8.29882 6.96561 9.01371 6.16963 9.01371ZM11.4597 9.01371C10.6637 9.01371 10.0185 8.29891 10.0185 7.41702C10.0185 6.53523 10.6637 5.82034 11.4597 5.82034C12.2556 5.82034 12.9009 6.53523 12.9009 7.41702C12.9009 8.29882 12.2557 9.01371 11.4597 9.01371Z"
                  fill="url(#paint0_linear_103_950)" />
                <defs>
                  <linearGradient id="paint0_linear_103_950" x1="8.81457" y1="0.209717" x2="8.81457" y2="12.9517"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#ffbc00" />
                    <stop offset="1" stop-color="#ffbc00" />
                  </linearGradient>
                </defs>
              </svg>

            </a>
            <a href="https://x.com/luxbytcasino?s=21&t=LP4xnr3XEBfWW7q8H4dG5g" target="_blank" class="link-twitter">
              <svg width="16" height="14" viewBox="0 0 16 14" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M16 1.69446C15.405 1.97358 14.771 2.1586 14.11 2.24843C14.79 1.81424 15.309 1.13193 15.553 0.309528C14.919 0.713778 14.219 0.99932 13.473 1.15867C12.871 0.473154 12.013 0.048584 11.077 0.048584C9.261 0.048584 7.799 1.62495 7.799 3.55743C7.799 3.83549 7.821 4.10285 7.875 4.35738C5.148 4.21514 2.735 2.81738 1.114 0.688112C0.831 1.21321 0.665 1.81424 0.665 2.46125C0.665 3.67614 1.25 4.75307 2.122 5.37656C1.595 5.36586 1.078 5.20224 0.64 4.9445C0.64 4.95519 0.64 4.9691 0.64 4.983C0.64 6.68769 1.777 8.10364 3.268 8.42982C3.001 8.50789 2.71 8.54532 2.408 8.54532C2.198 8.54532 1.986 8.53249 1.787 8.48543C2.212 9.87464 3.418 10.896 4.852 10.9291C3.736 11.8627 2.319 12.4253 0.785 12.4253C0.516 12.4253 0.258 12.4124 0 12.3771C1.453 13.3792 3.175 13.9514 5.032 13.9514C11.068 13.9514 14.368 8.60414 14.368 3.96917C14.368 3.8141 14.363 3.66438 14.356 3.51572C15.007 3.02164 15.554 2.40457 16 1.69446Z"
                  fill="url(#paint0_linear_103_950)"></path>
              </svg>
            </a>
            <a href="https://www.instagram.com/luxbytcasino?igsh=N2tzMHlqYnlkbGlu" target="_blank" class="link-instagram">
              <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8 0C5.827 0 5.555.01 4.702.048 3.85.088 3.27.222 2.76.42a4.917 4.917 0 0 0-1.771 1.153A4.927 4.927 0 0 0 .42 2.76C.222 3.27.087 3.85.048 4.7.01 5.555 0 5.827 0 8s.01 2.445.048 3.3c.04.85.174 1.43.372 1.94.205.526.478.972.797 1.291s.765.592 1.291.797c.51.198 1.09.332 1.94.372.855.038 1.127.048 3.3.048s2.445-.01 3.3-.048c.85-.04 1.43-.174 1.94-.372a4.916 4.916 0 0 0 1.291-.797c.319-.319.592-.765.797-1.291.198-.51.332-1.09.372-1.94.038-.855.048-1.127.048-3.3s-.01-2.445-.048-3.3c-.04-.85-.174-1.43-.372-1.94a4.926 4.926 0 0 0-.797-1.291A4.911 4.911 0 0 0 13.24.42c-.51-.198-1.09-.332-1.94-.372C10.445.01 10.173 0 8 0zm0 1.44c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599s.453.546.599.92c.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.599-.28.11-.705.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.599 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.275-1.486.145-.373.319-.64.599-.92s.546-.453.92-.599c.282-.11.705-.24 1.485-.276.738-.034 1.096-.044 3.233-.044zm0 2.452a4.108 4.108 0 1 0 0 8.216 4.108 4.108 0 0 0 0-8.216zm0 6.775a2.667 2.667 0 1 1 0-5.334 2.667 2.667 0 0 1 0 5.334zm5.23-6.937a.96.96 0 1 1-1.92 0 .96.96 0 0 1 1.92 0z"
                  fill="url(#paint0_linear_103_950)"></path>
              </svg>
            </a>
            <a href="https://tiktok.com/" target="_blank" class="link-tiktok">
              <svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8.02 0H11.01C11.01 3.16 13.58 5.73 16.74 5.73V8.73C15.5 8.73 14.33 8.33 13.35 7.63V12.19C13.35 15.35 10.78 17.92 7.62 17.92C4.46 17.92 1.89 15.35 1.89 12.19C1.89 9.03 4.46 6.46 7.62 6.46C7.78 6.46 7.94 6.48 8.1 6.5V9.46C7.94 9.44 7.78 9.42 7.62 9.42C5.67 9.42 4.08 11.01 4.08 12.96C4.08 14.91 5.67 16.5 7.62 16.5C9.57 16.5 11.16 14.91 11.16 12.96V0H8.02Z"
                  fill="url(#paint0_linear_103_950)"></path>
              </svg>
            </a>
            <a href="https://kick.com/" target="_blank" class="link-kick">
              <svg width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M8 0L0 4v8l8 4 8-4V4L8 0zm0 2.18l5.5 2.75v5.5L8 13.18l-5.5-2.75v-5.5L8 2.18zM4 6.5l4 2 4-2v3l-4 2-4-2v-3z"
                  fill="url(#paint0_linear_103_950)"></path>
              </svg>
            </a>
            <!-- <a
              href="https://t.me/GoonCoin_SOL"
              target="_blank"
              class="link-telegram"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="100" height="100" fill="#0088cc">
                <path d="M45.5 123.6c47.9-20.1 79.8-33.5 95.8-40.2 45.6-19 55.1-22.3 61.3-22.4 1.4 0 4.5 0.3 6.5 2 1.7 1.5 2.1 3.5 2.3 4.9 0.2 1.4 0.5 4.4 0.3 6.8-1.2 13.5-6.4 46.2-9.1 61.2-6.1 32.2-12.7 64.4-13.5 67.5-0.6 2.4-1.9 5.9-4.2 7.6-2.1 1.6-5.3 2.2-7.5 2.3-2 0.1-4.6-0.3-6.9-2.2-1.8-1.5-22.6-15.6-34.5-26.1-4.7-4.1-9.8-8.5-10.4-8.8-1.6-1.1-3.9-2.2-6.6-2.1-2.6 0.1-5.1 1.2-6.9 2.4-2.2 1.4-9.5 6.5-18.2 12.8-8.6 6.1-15.7 11.2-16.1 11.4-0.6 0.4-1.3 0.7-2.1 0.7-1.2 0-3.1-0.9-4.1-3.3-0.8-2-15.7-44.9-23.2-67.3-0.2-0.7-0.4-1.4-0.4-2.2 0-1.6 0.5-3 2.8-4.2 2.2-1.2 55.6-23.3 64.2-27.1 2.8-1.2 5.6-2.4 8.4-3.6 1.2-0.5 2.5-1.1 3.7-1.6 1.1-0.5 2.1-1 2.9-1.3 0.7-0.3 1.3-0.6 1.6-0.8 0.5-0.3 0.8-0.4 1.2-0.2 0.4 0.2 0.4 0.8 0.3 1.2-0.2 0.5-0.4 1-0.6 1.4-0.4 0.7-0.9 1.5-1.4 2.3-1.9 2.8-4.2 6.3-6.7 10.1-7.7 11.3-18.5 26.8-24.2 34.3-1.3 1.6-2.3 3.2-3.2 4.8-0.5 1-1 1.9-1.3 2.7-0.3 0.7-0.5 1.4-0.6 2.1-0.1 0.6 0 1.3 0.2 1.7 0.3 0.5 1 0.7 1.6 0.7 0.5 0 0.9-0.1 1.2-0.2 1.2-0.5 2.2-0.9 3.2-1.4 2.5-1.3 4.9-2.5 7.3-3.8 14.3-7.9 26.3-14.5 35.9-19.8 16.6-9.2 29.6-16.3 38.8-21.4 1.2-0.7 2.3-1.3 3.3-1.9 0.9-0.6 1.8-1.1 2.5-1.6 0.6-0.5 1.1-0.9 1.5-1.2 0.4-0.4 0.6-0.7 0.7-1 0.1-0.4 0.1-0.7 0-1-0.1-0.3-0.4-0.4-0.7-0.4-0.6 0-1.4 0.2-2.3 0.4-1.3 0.3-2.8 0.7-4.5 1.1-7.1 1.9-17.8 5.1-31.7 9.7-15.4 5-38.3 12.8-68.6 23.3-1.8 0.6-3.7 1.3-5.6 1.9-1.2 0.4-2.2 0.2-3.1-0.5-0.9-0.6-1.5-1.5-1.8-2.3-0.2-0.5-0.3-1-0.4-1.4-0.1-0.5-0.1-0.9 0-1.3C41.2 125.4 42.7 124.7 45.5 123.6Z" fill="url(#paint0_linear_103_950)"/>
              </svg>
            </a> -->
            
            <!-- <a
              href="https://x.com/GoonCoin_SOL"
              target="_blank"
              class="link-twitter"
            >
              <svg
                width="16"
                height="14"
                viewBox="0 0 16 14"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16 1.69446C15.405 1.97358 14.771 2.1586 14.11 2.24843C14.79 1.81424 15.309 1.13193 15.553 0.309528C14.919 0.713778 14.219 0.99932 13.473 1.15867C12.871 0.473154 12.013 0.048584 11.077 0.048584C9.261 0.048584 7.799 1.62495 7.799 3.55743C7.799 3.83549 7.821 4.10285 7.875 4.35738C5.148 4.21514 2.735 2.81738 1.114 0.688112C0.831 1.21321 0.665 1.81424 0.665 2.46125C0.665 3.67614 1.25 4.75307 2.122 5.37656C1.595 5.36586 1.078 5.20224 0.64 4.9445C0.64 4.95519 0.64 4.9691 0.64 4.983C0.64 6.68769 1.777 8.10364 3.268 8.42982C3.001 8.50789 2.71 8.54532 2.408 8.54532C2.198 8.54532 1.986 8.53249 1.787 8.48543C2.212 9.87464 3.418 10.896 4.852 10.9291C3.736 11.8627 2.319 12.4253 0.785 12.4253C0.516 12.4253 0.258 12.4124 0 12.3771C1.453 13.3792 3.175 13.9514 5.032 13.9514C11.068 13.9514 14.368 8.60414 14.368 3.96917C14.368 3.8141 14.363 3.66438 14.356 3.51572C15.007 3.02164 15.554 2.40457 16 1.69446Z"
                ></path>
              </svg>
            </a>
            <a
              href="https://t.me/GoonCoin_SOL"
              target="_blank"
              class="link-telegram"
            >
              <img src="@/assets/img/telegram.png" alt="telegram" />
            </a>
            <a
              href="https://www.gooncoinsol.com/"
              target="_blank"
              class="link-telegram"
            >
              <img src="@/assets/img/site.png" alt="telegram" />
            </a> -->
          </div>
        </div>
      </div>
    </div>
    <div class="divider"></div>
    <div class="text-copy">
      Copyright © 2025 luxbyt.com. All rights reserved.
    </div>
  </footer>
</template>

<script>
import { mapActions } from "vuex";
import IconBattles from "@/components/icons/IconBattles";
import IconCrash from "@/components/icons/IconCrash";
import IconRoll from "@/components/icons/IconRoll";
import IconDuels from "@/components/icons/IconDuels";

export default {
  name: "Footer",
  components: {
    IconBattles,
    IconCrash,
    IconRoll,
    IconDuels,
  },
  methods: {
    ...mapActions(["modalsSetShow"]),
  },
};
</script>

<style>
footer#footer {
  width: calc(100% - 20px);
  display: flex;
  flex-direction: column;
  justify-self: center;
  margin: 0px 10px;
  padding: 40px 44px;
  /* padding: 10px 10px; */
  /* background: #1b2121; */
}

footer#footer .footer-inner {
  /* width: 1300px; */
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 10px 10px;
}

footer#footer .inner-info {
  width: 218px;
}

footer#footer a.link-logo {
  display: flex;
  align-items: center;
}

footer#footer a.link-logo img {
  height: 34px;
  margin-right: 8px;
}

footer#footer a.link-logo img.logo-small {
  width: 200px;
  height: auto;
}

footer#footer a.link-logo span {
  font-size: 23px;
  font-weight: 600;
  color: #e7eaf7;
}

footer#footer .info-text {
  font-family: Open Sans;
  font-weight: 400;
  margin-top: 20px;
  font-size: 15px;
  line-height: 34px;
  font-weight: 0;
  color: #ebfff3;
}

footer#footer .text-copy {
  font-family: Open Sans;
  font-weight: 400;
  font-size: 15px;
  display: flex;
  justify-content: center;
  position: relative;
  margin-top: 20px;
  color: #ebfff3;
  height: 60px;
}

footer#footer .text-kinguin {
  margin-top: 20px;
  font-size: 10px !important;
}

footer#footer .inner-links {
  width: 70%;
  max-width: 700px;
  display: grid;
  justify-items: start;
  justify-content: space-between;
  align-items: start;
  grid-template-columns: repeat(4, minmax(0px, 1000px));
  gap: 4px;
}

footer#footer .section-title {
  font-family: ADLaM Display;

  font-size: 17px;
  font-weight: 400;
  color: #ffbc00;
}

.section-group {
  width: 150px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.divider {
  /* Line 3 */
  margin: 30px 30px 0 0;
  width: 100%;
  height: 0px;

  opacity: 0.1;
  /* Primary/Green/Light */
  border: 1.06183px solid #ebfff3;

  /* Inside auto layout */
}

footer#footer .section-content {
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  margin-top: 20px;
  gap: 10px;
}

footer#footer .section-content .section-text {
  font-size: 16px;
  font-family: Inter;
  font-weight: 500;
  font-weight: 0;
  color: #fff;
  /* justify-content: space-between; */
}

footer#footer .section-content a:first-of-type {
  margin-top: 0;
}

footer#footer .section-content a,
footer#footer .section-content button {
  display: flex;
  align-items: center;
  margin-top: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #f1f1f1;
  transition: color 0.3s ease;
}

footer#footer .section-content a .link-hot {
  background: #fd3b31;
}

section-content a:hover {
  color: #fff;
}

footer#footer .section-content a .link-hot,
footer#footer .section-content a .link-new {
  height: 16px;
  display: flex;
  align-items: center;
  margin-left: 8px;
  padding: 0 3px;
  border-radius: 3px;
  font-size: 10px;

  color: #fff;
}

footer#footer .section-content a .link-new {
  background: #ffbc00;
}

footer#footer .section-content a .link-hot,
footer#footer .section-content a .link-new {
  height: 16px;
  display: flex;
  align-items: center;
  margin-left: 8px;
  padding: 2px 5px;
  border-radius: 3px;
  font-size: 8px;
  font-weight: 700;
  color: #02140a;
}

footer#footer .links-section:last-child {
  margin-right: 0;
}

footer#footer .section-content a.link-twitter {
  background: transparent;
}

footer#footer .section-content a.link-youtube {
  width: 20px;
  height: 20px;
  border-radius: 5px;
  display: flex;

  justify-content: center;
  align-content: center;
  align-items: center;
  margin-top: 0;

}

footer#footer .section-content a.link-youtube svg {
  background: #ffbc00;
  width: 20px;
  height: 15px;
  fill: #02140a;
  border-radius: 5px;


}

footer#footer .section-content a.link-twitter svg {
  fill: #53b5ff;
}

footer#footer .section-content a.link-instagram svg {
  fill: url(#paint0_linear_103_950);
}

footer#footer .section-content a.link-tiktok svg {
  fill: url(#paint0_linear_103_950);
}

footer#footer .section-content a.link-kick svg {
  fill: url(#paint0_linear_103_950);
}

footer#footer .section-content a.link-discord {
  color: #ffbc00;
}

footer#footer .section-content a.link-twitter,
footer#footer .section-content a.link-instagram,
footer#footer .section-content a.link-tiktok,
footer#footer .section-content a.link-kick,
footer#footer .section-content a.link-telegram {
  background: transparent;
}

footer#footer .section-content a.link-telegram img {
  width: 17px;
  height: 17px;
}

footer#footer .section-content a.link-discord,
footer#footer .section-content a.link-telegram,
footer#footer .section-content a.link-twitter,
footer#footer .section-content a.link-instagram,
footer#footer .section-content a.link-tiktok,
footer#footer .section-content a.link-kick {
  width: 32px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 0;
  border-radius: 6px;
  transition: all 0.3s ease;
  opacity: 0.85;
}

footer#footer .section-content a.link-discord:hover,
footer#footer .section-content a.link-telegram:hover,
footer#footer .section-content a.link-twitter:hover,
footer#footer .section-content a.link-instagram:hover,
footer#footer .section-content a.link-tiktok:hover,
footer#footer .section-content a.link-kick:hover {
  opacity: 1;
  transform: translateY(-2px);
}

footer#footer .section-content a.link-discord svg {
  width: 20px;
  height: 20px;
}

footer#footer .section-content a.link-twitter svg {
  width: 18px;
  height: 18px;
}

footer#footer .section-content a.link-instagram svg {
  width: 18px;
  height: 18px;
}

footer#footer .section-content a.link-tiktok svg {
  width: 18px;
  height: 20px;
}

footer#footer .section-content a.link-kick svg {
  width: 18px;
  height: 18px;
}

footer#footer .section-content a,
footer#footer .section-content button {
  display: flex;
  align-items: center;
  margin-top: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #cabfdd;
  transition: color 0.3s ease;
}

footer#footer .section-content a:hover,
footer#footer .section-content button:hover {
  color: #fff !important;
}

footer#footer .section-content a.link-discord svg {
  fill: #cabfdd;
}

footer#footer .links-section.section-community .section-content {
  flex-direction: row;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

@container main (max-width: 1024px) {
  footer#footer {
    padding: 10px 10px;
  }
}

@container main (max-width: 910px) {
  footer#footer {
    padding: 10px 10px;
  }

  footer#footer .inner-info {
    width: 100%;
    margin-top: 20px;
  }

  footer#footer .footer-inner {
    display: flex;
    flex-direction: column-reverse;
  }

  footer#footer .inner-links {
    width: 100%;
    max-width: none;
    display: grid;
    justify-items: start;
    justify-content: space-between;
    align-items: start;
    grid-template-columns: repeat(4, minmax(0px, 1000px));
    gap: 4px;
    margin-bottom: 30px;
  }
}

@container main (max-width: 700px) {
  footer#footer .inner-links {
    grid-template-columns: repeat(4, minmax(0px, 1000px));
    row-gap: 20px;
  }
}

@container main (max-width: 600px) {
  footer#footer .inner-links {
    grid-template-columns: repeat(2, minmax(0px, 1000px));
  }
}

/* @container main (max-width: 450px) {
  footer#footer .inner-links {
    width: 100%;
    display: grid;

    justify-items: space-between;
    justify-content: space-between;
    align-items: start;
    grid-template-columns: repeat(2, minmax(0px, 1000px));
  }
} */
</style>
