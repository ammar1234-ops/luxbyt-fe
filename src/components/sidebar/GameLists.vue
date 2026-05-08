<template>
  <div id="game-menu-dropdown" v-bind:class="{
    'minimized-desktop': inSidebar && generalSidebarDesktopShow !== true,
  }">
    <div class="game-menu-item-content">
      <router-link to="/battles" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-fist-raised game-menu-item-icon"></i>

            <div class="game-menu-item-inner-text">Case Battles</div>
          </div>
        </div>
      </router-link>
      <router-link to="/cases" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-box-open game-menu-item-icon"></i>

            <div class="game-menu-item-inner-text">Cases</div>
          </div>
        </div>
      </router-link>
      <router-link to="/crash" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-chart-line game-menu-item-icon"></i>
            <div class="game-menu-item-inner-text">Crash</div>
          </div>
        </div>
      </router-link>
      <router-link to="/blackjack" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-clone game-menu-item-icon"></i>
            <div class="game-menu-item-inner-text">Blackjack</div>
          </div>
        </div>
      </router-link>
      <router-link to="/roulette" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-circle-notch game-menu-item-icon"></i>
            <div class="game-menu-item-inner-text">Roulette</div>
          </div>
        </div>
      </router-link>
      <router-link to="/mines" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-bomb game-menu-item-icon"></i>
            <div class="game-menu-item-inner-text">Mines</div>
          </div>
        </div>
      </router-link>
      <!-- <router-link to="/mbattles" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clip-path="url(#clip0_0_1352)">
                <path
                  d="M18.4915 9.51198L19.4915 8.18198C19.6372 7.98932 19.7083 7.75042 19.6915 7.50943C19.6748 7.26844 19.5714 7.04165 19.4005 6.87098C18.6585 6.09457 17.8072 5.43058 16.8735 4.89998C16.646 4.77753 16.3799 4.74787 16.1311 4.81722C15.8822 4.88656 15.6698 5.04953 15.5385 5.27198L14.5645 6.89498"
                  stroke="url(#paint0_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M6.49955 8.52096C7.78128 7.43296 9.35688 6.74949 11.0271 6.557C12.6973 6.36451 14.387 6.67164 15.8826 7.43955C17.3783 8.20746 18.6126 9.40165 19.4295 10.8711C20.2464 12.3405 20.6091 14.0192 20.4719 15.6949C20.3347 17.3705 19.7036 18.9678 18.6585 20.2848C17.6135 21.6017 16.2013 22.5792 14.6007 23.0936C13 23.6079 11.2828 23.636 9.66621 23.1744C8.0496 22.7127 6.60619 21.782 5.51855 20.5"
                  stroke="url(#paint1_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M18.206 5.793L20.5 3.5"
                  stroke="url(#paint2_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22 2L23.5 0.5"
                  stroke="url(#paint3_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M22 4.5L23.5 5.5"
                  stroke="url(#paint4_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M19.5 2L18.5 0.5"
                  stroke="url(#paint5_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  opacity="0.5"
                  d="M12.5 11.5H3.5"
                  stroke="url(#paint6_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M1.5 11.5H0.5"
                  stroke="url(#paint7_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  opacity="0.5"
                  d="M10.5 14.5H3.5"
                  stroke="url(#paint8_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M1.5 14.5H0.5"
                  stroke="url(#paint9_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  opacity="0.5"
                  d="M7.5 17.5H3.5"
                  stroke="url(#paint10_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M1.5 17.5H0.5"
                  stroke="url(#paint11_linear_0_1352)"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </g>
              <defs>
                <linearGradient
                  id="paint0_linear_0_1352"
                  x1="17.1292"
                  y1="4.78052"
                  x2="17.1292"
                  y2="9.51198"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint1_linear_0_1352"
                  x1="13.0094"
                  y1="6.5011"
                  x2="13.0094"
                  y2="23.5011"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint2_linear_0_1352"
                  x1="19.353"
                  y1="3.5"
                  x2="19.353"
                  y2="5.793"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint3_linear_0_1352"
                  x1="22.75"
                  y1="0.5"
                  x2="22.75"
                  y2="2"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint4_linear_0_1352"
                  x1="22.75"
                  y1="4.5"
                  x2="22.75"
                  y2="5.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint5_linear_0_1352"
                  x1="19"
                  y1="0.5"
                  x2="19"
                  y2="2"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint6_linear_0_1352"
                  x1="8"
                  y1="11.5"
                  x2="8"
                  y2="12.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint7_linear_0_1352"
                  x1="1"
                  y1="11.5"
                  x2="1"
                  y2="12.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint8_linear_0_1352"
                  x1="7"
                  y1="14.5"
                  x2="7"
                  y2="15.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint9_linear_0_1352"
                  x1="1"
                  y1="14.5"
                  x2="1"
                  y2="15.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint10_linear_0_1352"
                  x1="5.5"
                  y1="17.5"
                  x2="5.5"
                  y2="18.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <linearGradient
                  id="paint11_linear_0_1352"
                  x1="1"
                  y1="17.5"
                  x2="1"
                  y2="18.5"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stop-color="#ffbc00" />
                  <stop offset="1" stop-color="#ffbc00" />
                </linearGradient>
                <clipPath id="clip0_0_1352">
                  <rect width="24" height="24" fill="white" />
                </clipPath>
              </defs>
            </svg>
            <div class="game-menu-item-inner-text">VS Mines</div>
          </div>
        </div>
      </router-link> -->


      <router-link to="/towers" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-chess-rook game-menu-item-icon"></i>
            <div class="game-menu-item-inner-text">Towers</div>
          </div>
        </div>
      </router-link>
      <router-link to="/plinko" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-bowling-ball game-menu-item-icon"></i>
            <div class="game-menu-item-inner-text">Plinko</div>
          </div>
        </div>
      </router-link>
      <router-link to="/slide" class="router-link">
        <div class="game-menu-item">
          <div class="game-menu-item-inner">
            <i class="fas fa-sliders-h game-menu-item-icon"></i>
            <div class="game-menu-item-inner-text">Slide</div>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>
<script>
import { mapGetters } from "vuex";
export default {
  name: "GameLists",
  props: {
    inSidebar: {
      type: Boolean,
      default: true,
    },
  },
  components: {},
  data() {
    return {};
  },
  methods: {},
  computed: {
    ...mapGetters(["generalSidebarDesktopShow"]),
  },
};
</script>
<style scoped>
#game-menu-dropdown {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
}

.game-menu-item-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.game-menu-item-content .router-link {
  width: 100%;
  color: rgb(221, 221, 221);
}

.game-menu-item {
  width: 100%;
  height: 56px;
  align-content: center;
  /* padding-left: 20px; */
}

.game-menu-item-title {
  display: flex;
  width: 208px;
  height: 32px;
  justify-content: space-between;
  margin-top: 10px;
  margin-left: 20px;
}

.game-menu-item-title .game-menu-item-title-text {
  font-family: ADLaM Display;
  font-size: 18px;
  font-weight: 400;
  background: #FEFDFE;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.game-menu-item .game-menu-item-inner {
  margin-left: 20px;
  display: flex;
  align-items: center;
  width: 176px;
  height: 24px;
}

.game-menu-item .game-menu-item-inner .game-menu-item-icon {
  width: 24px;
  font-size: 18px;
  color: var(--primary);
  text-align: center;
  flex-shrink: 0;
  transition: color 0.2s ease;
}

.game-menu-item-content .router-link:hover .game-menu-item-icon,
.router-link-active .game-menu-item-icon {
  color: #fff;
}

.game-menu-item .game-menu-item-inner .game-menu-item-inner-text {
  margin-left: 20px;
  font-family: Inter;
  font-weight: 600;
  font-size: 14px;
  background: #FEFDFE;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  /* color: rgb(221, 221, 221); */
  align-self: center;
  display: flex;
}


#game-menu-dropdown.minimized-desktop .game-menu-item-title {
  display: none;
}

#game-menu-dropdown.minimized-desktop .game-menu-item .game-menu-item-inner {
  width: 100%;
  margin-left: 0;
  justify-content: center;
}

#game-menu-dropdown.minimized-desktop .game-menu-item .game-menu-item-inner .game-menu-item-inner-text {
  display: none;
}

/* Always show labels when not in minimized sidebar context (e.g., in navbar dropdown) */
#game-menu-dropdown:not(.minimized-desktop) .game-menu-item .game-menu-item-inner .game-menu-item-inner-text {
  display: flex;
}

.game-menu-item-content .router-link:hover,
.router-link-active {
  background: #0d0d0d;
  border-left: #FEFDFE 5px solid;
  color: rgb(255, 255, 255) !important;
}

@media only screen and (max-width: 1024px) {
  #game-menu-dropdown {
    width: 100%;
  }

  .game-menu-item-title {
    display: none;
  }

  .game-menu-item {
    height: 46px;
  }

  #game-menu-dropdown.minimized-desktop .game-menu-item .game-menu-item-inner .game-menu-item-inner-text {
    display: flex;
  }

  #game-menu-dropdown.minimized-desktop .game-menu-item .game-menu-item-inner {
    width: 100%;
    margin-left: 0;
    justify-content: flex-start;
    padding-left: 20px;
  }
}
</style>
