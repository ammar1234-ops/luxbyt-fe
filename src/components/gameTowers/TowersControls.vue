<template>
  <div class="container-actions">
    <div class="actions-controls">
      <div class="title">Welcome!</div>

      <div class="controls-input">
        <div class="input-title">Place your Bet</div>
        <div class="input-content">
          <img src="@/assets/img/coins.webp" alt="coins-image" />
          <input v-model="towersAmount" v-on:input="towersValidateInput" type="text" placeholder="Bet Amount"
            v-bind:disabled="towersGame !== null && towersGame.state !== 'completed'
              " />
          <div class="content-buttons">
            <button v-on:click="towersSetAmount('1/2x')" v-bind:disabled="towersGame !== null && towersGame.state !== 'completed'
              ">
              1/2
            </button>
            <button v-on:click="towersSetAmount('2x')" v-bind:disabled="towersGame !== null && towersGame.state !== 'completed'
              ">
              x2
            </button>
            <button v-on:click="towersSetAmount('max')" v-bind:disabled="towersGame !== null && towersGame.state !== 'completed'
              ">
              Max
            </button>
          </div>
        </div>
      </div>
      <div class="controls-risk">
        <button v-on:click="towersSetRisk('easy')" v-bind:class="{ 'button-active': towersRisk === 'easy' }"
          v-bind:disabled="towersGame !== null && towersGame.state !== 'completed'
            ">
          Easy
        </button>
        <button v-on:click="towersSetRisk('medium')" v-bind:class="{ 'button-active': towersRisk === 'medium' }"
          v-bind:disabled="towersGame !== null && towersGame.state !== 'completed'
            ">
          Medium
        </button>
        <button v-on:click="towersSetRisk('hard')" v-bind:class="{ 'button-active': towersRisk === 'hard' }"
          v-bind:disabled="towersGame !== null && towersGame.state !== 'completed'
            ">
          Hard
        </button>
      </div>
      <div class="controls-bet">
        <button v-if="towersGame === null || towersGame.state === 'completed'" v-on:click="towersBetButton()"
          class="button-create" v-bind:class="{
            'button-lose':
              towersGame !== null &&
              towersGame.state === 'completed' &&
              towersGame.payout <= 0,
          }" v-bind:disabled="socketSendLoading !== null">
          <div class="button-inner">
            <transition name="fade" mode="out-in">
              <ButtonLoading v-if="socketSendLoading === 'TowersBet'" />
              <div v-else class="inner-content">
                <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M37.185 37.0719C28.8979 45.359 15.4593 45.359 7.17213 37.0719C-1.11499 28.7847 -1.11499 15.3461 7.17213 7.05897C15.4593 -1.22815 28.8979 -1.22815 37.185 7.05897C45.4721 15.3461 45.4721 28.7847 37.185 37.0719Z"
                    fill="url(#paint0_linear_213_8454)" />
                  <path
                    d="M22.1798 0.842839C26.8709 0.842839 31.5639 2.38696 35.4252 5.479C36.4161 6.27285 36.4843 7.76014 35.5862 8.6582L8.77526 35.4691C7.87721 36.3672 6.38992 36.3009 5.59606 35.3081C2.50402 31.4468 0.958008 26.7557 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942L22.1798 0.842839Z"
                    fill="#ffbc00" />
                  <path
                    d="M29.3964 4.79314L4.90831 29.2813C3.97805 30.2115 2.38467 29.8402 1.98111 28.5878C1.29905 26.4715 0.958008 24.2681 0.958008 22.0646C0.958008 16.6327 3.03075 11.2027 7.17431 7.05724C11.3179 2.91179 16.7498 0.840942 22.1817 0.840942C24.3851 0.840942 26.5886 1.18198 28.7049 1.86405C29.9553 2.26761 30.3267 3.86098 29.3983 4.79125L29.3964 4.79314Z"
                    fill="url(#paint1_linear_213_8454)" />
                  <path
                    d="M7.17139 37.072C15.4585 45.361 28.8971 45.361 37.1842 37.072C45.4714 28.7849 45.4714 15.3463 37.1842 7.05914L7.17139 37.072Z"
                    fill="url(#paint2_linear_213_8454)" />
                  <path
                    d="M43.4023 22.0645C43.4023 27.4964 41.3296 32.9264 37.186 37.0719C30.2744 43.9835 19.782 45.1316 11.6824 40.5144C10.5759 39.8835 10.3637 38.3792 11.2637 37.4792L37.5953 11.1476C38.4839 10.259 39.9863 10.4409 40.6097 11.5322C42.4702 14.7853 43.4005 18.423 43.4005 22.0626L43.4023 22.0645Z"
                    fill="url(#paint3_linear_213_8454)" />
                  <path
                    d="M16.1305 39.8022C15.2078 40.7249 15.6398 42.3031 16.9054 42.6271C23.9288 44.4213 31.6892 42.5702 37.1874 37.0739C42.6838 31.5776 44.5348 23.8153 42.7406 16.7919C42.4166 15.5263 40.8403 15.0943 39.9157 16.017L16.1305 39.8022Z"
                    fill="url(#paint4_linear_213_8454)" />
                  <path
                    d="M11.4636 11.3505C17.3805 5.43361 26.975 5.43361 32.8919 11.3505C38.8088 17.2675 38.8088 26.8619 32.8919 32.7788C26.975 38.6958 17.3805 38.6958 11.4636 32.7788C5.54664 26.8619 5.54664 17.2675 11.4636 11.3505Z"
                    fill="#3D2A14" />
                  <mask id="mask0_213_8454" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12"
                    width="22" height="19">
                    <path d="M11.6035 12.5526H32.8973V30.7025H11.6035V12.5526Z" fill="white" />
                  </mask>
                  <g mask="url(#mask0_213_8454)">
                    <mask id="mask1_213_8454" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12"
                      width="22" height="19">
                      <path fill-rule="evenodd" clip-rule="evenodd"
                        d="M20.8749 20.5271L21.9537 18.6586H25.5628L27.2775 21.6287L25.563 24.5983H23.0771C22.9152 22.9583 22.0901 21.5107 20.8749 20.5271ZM29.8392 28.4098H27.7635L26.7168 30.2225C27.8808 29.8305 28.9395 29.208 29.8392 28.4098ZM32.608 23.8987L31.4592 21.9092H27.7635L26.0491 24.8787L27.7638 27.8488H30.4184C31.4534 26.7534 32.2189 25.4011 32.608 23.8987ZM32.7804 20.1825L31.9454 21.6287L32.78 23.0742C32.856 22.603 32.896 22.1199 32.896 21.6275C32.896 21.1358 32.856 20.6532 32.7804 20.1825ZM30.4204 15.4084C31.4546 16.504 32.2198 17.856 32.6083 19.3581L31.4592 21.348L27.7634 21.348L26.0488 18.3782L27.7635 15.4084H30.4204ZM26.7154 13.0318C27.881 13.4244 28.9412 14.0477 29.8418 14.8474H27.7636L26.7154 13.0318ZM21.5264 12.8594L20.1565 15.1277L21.9501 18.0975H25.5628L27.2775 15.1277L25.9388 12.8092C25.2616 12.6471 24.5553 12.5608 23.829 12.5608C23.0363 12.5608 22.2643 12.6646 21.5264 12.8594ZM17.8192 14.8471C18.6631 14.1 19.6448 13.5085 20.7167 13.1147L19.6702 14.8471H17.8192ZM14.9963 19.5756C15.3661 17.9787 16.1571 16.5516 17.2393 15.4083H19.6702L19.8292 15.6716L21.4658 18.3815L20.42 20.1928C19.4699 19.5611 18.3303 19.1924 17.1062 19.1924C16.364 19.1924 15.653 19.3282 14.9963 19.5756ZM16.8792 22.7855V24.9399L16.5213 24.7672C16.1509 24.5884 16.048 24.2947 16.048 23.8991C16.048 23.5407 16.1874 23.219 16.4973 23.0248L16.8792 22.7855ZM17.3332 27.6139V25.4287L17.691 25.6013C18.0614 25.7799 18.1643 26.0736 18.1643 26.4692C18.1643 26.808 18.0027 27.1241 17.7299 27.3237L17.3332 27.6139ZM16.8792 27.9763L16.6973 27.9251C16.0465 27.7422 15.594 27.1456 15.594 26.4692C15.594 26.3436 15.6955 26.2421 15.8211 26.2421C15.9466 26.2421 16.048 26.3436 16.048 26.4692C16.048 26.808 16.2098 27.124 16.4824 27.3235L16.8792 27.614V25.3666L16.7 25.314C15.9578 25.096 15.594 24.7049 15.594 23.8991C15.594 23.1859 16.0009 22.6334 16.6916 22.4564L16.8792 22.4083V21.6619C16.8792 21.5363 16.9807 21.4349 17.1062 21.4349C17.2317 21.4349 17.3332 21.5363 17.3332 21.6619V22.4083L17.5206 22.4564C18.2116 22.6336 18.6183 23.1857 18.6183 23.8991C18.6183 24.0246 18.5168 24.1262 18.3913 24.1262C18.2658 24.1262 18.1643 24.0246 18.1643 23.8991C18.1643 23.5407 18.025 23.2192 17.7152 23.025L17.3332 22.7855V25.0018L17.5124 25.0545C18.2545 25.2724 18.6182 25.6636 18.6182 26.4692C18.6182 27.1456 18.1659 27.7422 17.5151 27.9251L17.3332 27.9763V28.7236C17.3332 28.8491 17.2317 28.9505 17.1062 28.9505C16.9807 28.9505 16.8792 28.849 16.8792 28.7234V27.9763ZM17.1062 30.6941C20.1397 30.6941 22.6076 28.2262 22.6076 25.1928C22.6076 22.1595 20.1399 19.6913 17.1062 19.6913C14.0726 19.6913 11.6047 22.1595 11.6047 25.1928C11.6047 28.2262 14.0727 30.6941 17.1062 30.6941ZM23.8292 30.6941C22.6981 30.6941 21.6049 30.4914 20.5691 30.0906C22.1034 29.0025 23.1066 27.2129 23.1066 25.1928C23.1066 25.1817 23.1062 25.1707 23.1062 25.1595H25.5628L27.2774 28.1291L25.94 30.4456C25.2622 30.6077 24.5556 30.6941 23.8292 30.6941Z"
                        fill="white" />
                    </mask>
                    <g mask="url(#mask1_213_8454)">
                      <path d="M11.6047 12.5608V30.6941H32.896V12.5608H11.6047Z" fill="url(#paint5_linear_213_8454)" />
                    </g>
                  </g>
                  <defs>
                    <linearGradient id="paint0_linear_213_8454" x1="22.1786" y1="0.843628" x2="22.1786" y2="43.2872"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#ffbc00" />
                      <stop offset="1" stop-color="#ffbc00" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_213_8454" x1="15.4374" y1="0.840942" x2="15.4374" y2="29.801"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#ffbc00" />
                      <stop offset="1" stop-color="#ffbc00" />
                    </linearGradient>
                    <linearGradient id="paint2_linear_213_8454" x1="25.2855" y1="7.05914" x2="25.2855" y2="43.2888"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#ffbc00" />
                      <stop offset="1" stop-color="#ffbc00" />
                    </linearGradient>
                    <linearGradient id="paint3_linear_213_8454" x1="27.0522" y1="10.5823" x2="27.0522" y2="43.2878"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#ffbc00" />
                      <stop offset="1" stop-color="#ffbc00" />
                    </linearGradient>
                    <linearGradient id="paint4_linear_213_8454" x1="29.5196" y1="15.5227" x2="29.5196" y2="43.2894"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#ffbc00" />
                      <stop offset="1" stop-color="#ffbc00" />
                    </linearGradient>
                    <linearGradient id="paint5_linear_213_8454" x1="22.2503" y1="12.5608" x2="22.2503" y2="30.6941"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#ffbc00" />
                      <stop offset="1" stop-color="#ffbc00" />
                    </linearGradient>
                  </defs>
                </svg>
                Place Bet
              </div>
            </transition>
          </div>
        </button>
        <button v-else v-on:click="towersCashoutButton()" class="button-cashout"
          v-bind:disabled="socketSendLoading !== null">
          <div class="button-inner">
            <transition name="fade" mode="out-in">
              <ButtonLoading v-if="socketSendLoading === 'TowersCashout'" />
              <div v-else class="inner-content-cashout">
                <span>Cashout</span>
                <div class="content-amount-cashout">
                  <img src="@/assets/img/coins.webp" alt="icon" />
                  <div class="amount-value">
                    <span>{{
                      towersFormatValue(towersGetCashoutAmount).split(".")[0]
                    }}</span>.{{
                        towersFormatValue(towersGetCashoutAmount).split(".")[1]
                      }}
                  </div>
                </div>
              </div>
            </transition>
          </div>
        </button>
      </div>
    </div>
    <div class="actions-info">
      <router-link to="/fair/towers" class="link-fair">
        <svg width="16" height="13" viewBox="0 0 16 13" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clip-path="url(#clip0_271_6391)">
            <path
              d="M9.79985 1.05457H12.7998C13.2147 1.05457 13.5498 1.38972 13.5498 1.80457C13.5498 2.21941 13.2147 2.55457 12.7998 2.55457H10.1373C10.0155 3.15925 9.60063 3.65847 9.04985 3.89753V10.8046H12.7998C13.2147 10.8046 13.5498 11.1397 13.5498 11.5546C13.5498 11.9694 13.2147 12.3046 12.7998 12.3046H8.29985H3.79985C3.385 12.3046 3.04985 11.9694 3.04985 11.5546C3.04985 11.1397 3.385 10.8046 3.79985 10.8046H7.54985V3.89753C6.99907 3.65613 6.58422 3.15691 6.46235 2.55457H3.79985C3.385 2.55457 3.04985 2.21941 3.04985 1.80457C3.04985 1.38972 3.385 1.05457 3.79985 1.05457H6.79985C7.14203 0.599878 7.68578 0.304565 8.29985 0.304565C8.91391 0.304565 9.45766 0.599878 9.79985 1.05457ZM11.103 7.80457H14.4967L12.7998 4.89363L11.103 7.80457ZM12.7998 10.0546C11.3256 10.0546 10.0998 9.25769 9.84672 8.20535C9.78578 7.94753 9.87016 7.68269 10.0038 7.453L12.235 3.628C12.3522 3.42644 12.5678 3.30457 12.7998 3.30457C13.0319 3.30457 13.2475 3.42878 13.3647 3.628L15.5959 7.453C15.7295 7.68269 15.8139 7.94753 15.753 8.20535C15.4998 9.25769 14.2741 10.0546 12.7998 10.0546ZM3.77172 4.89363L2.07485 7.80457H5.47094L3.77172 4.89363ZM0.82094 8.20535C0.760003 7.94753 0.844378 7.68269 0.977972 7.453L3.20922 3.628C3.32641 3.42644 3.54203 3.30457 3.77407 3.30457C4.0061 3.30457 4.22172 3.42878 4.33891 3.628L6.57016 7.453C6.70375 7.68269 6.78813 7.94753 6.72719 8.20535C6.47172 9.25769 5.24594 10.0546 3.77172 10.0546C2.2975 10.0546 1.07407 9.25769 0.82094 8.20535Z"
              fill="url(#paint0_linear_271_6391)" fill-opacity="0.7" />
          </g>
          <defs>
            <linearGradient id="paint0_linear_271_6391" x1="8.28696" y1="0.304565" x2="8.28696" y2="12.3046"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
            <clipPath id="clip0_271_6391">
              <rect width="15" height="12" fill="white" transform="translate(0.799316 0.304565)" />
            </clipPath>
          </defs>
        </svg>

        Fairness
      </router-link>
      <button v-on:click="towersMuteButton()" class="button-sound">
        <svg v-if="soundTowers === 1" xmlns="http://www.w3.org/2000/svg" width="15" height="12" viewBox="0 0 15 12"
          fill="none">
          <path
            d="M7.44682 0.872785C7.72918 1.00046 7.91088 1.28038 7.91088 1.58975V11.0184C7.91088 11.3277 7.72918 11.6076 7.44682 11.7353C7.16445 11.863 6.83298 11.8114 6.60217 11.6052L3.28988 8.66121H1.62515C0.758401 8.66121 0.0537109 7.95652 0.0537109 7.08977V5.51834C0.0537109 4.65159 0.758401 3.9469 1.62515 3.9469H3.28988L6.60217 1.00292C6.83298 0.796668 7.16445 0.747561 7.44682 0.872785ZM10.489 4.11878L11.8395 5.46923L13.1899 4.11878C13.4207 3.88797 13.7939 3.88797 14.0223 4.11878C14.2506 4.34958 14.2531 4.7228 14.0223 4.95115L12.6718 6.3016L14.0223 7.65205C14.2531 7.88285 14.2531 8.25607 14.0223 8.48442C13.7915 8.71277 13.4183 8.71522 13.1899 8.48442L11.8395 7.13397L10.489 8.48442C10.2582 8.71522 9.885 8.71522 9.65665 8.48442C9.4283 8.25361 9.42584 7.8804 9.65665 7.65205L11.0071 6.3016L9.65665 4.95115C9.42584 4.72034 9.42584 4.34713 9.65665 4.11878C9.88745 3.89043 10.2607 3.88797 10.489 4.11878Z"
            fill="url(#paint0_linear_273_6395)" />
          <defs>
            <linearGradient id="paint0_linear_273_6395" x1="7.12455" y1="0.804504" x2="7.12455" y2="11.8047"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
          </defs>
        </svg>

        <svg v-else xmlns="http://www.w3.org/2000/svg" height="15" width="12" viewBox="0 0 640 512">
          <path
            d="M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"
            fill="url(#paint0_linear_273_6395)"></path>
          <defs>
            <linearGradient id="paint0_linear_273_6395" x1="7.12455" y1="0.804504" x2="7.12455" y2="11.8047"
              gradientUnits="userSpaceOnUse">
              <stop stop-color="#ffbc00" />
              <stop offset="1" stop-color="#ffbc00" />
            </linearGradient>
          </defs>
        </svg>
        {{ soundTowers === 1 ? "Mute" : "Unmute" }}
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ButtonLoading from "@/components/ButtonLoading";
import IconSkull from "@/components/icons/IconSkull";

export default {
  name: "TowersControls",
  components: {
    ButtonLoading,
    IconSkull,
  },
  data() {
    return {
      towersAmount: null,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "soundSetTowers",
      "modalsSetShow",
      "towersSetRisk",
      "towersSendBetSocket",
      "towersSendCashoutSocket",
      "towersSetBetAmount",
    ]),
    towersFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    towersValidateInput() {
      this.towersAmount = this.towersAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.towersAmount =
        this.towersAmount.indexOf(".") >= 0
          ? this.towersAmount.substr(0, this.towersAmount.indexOf(".")) +
          "." +
          this.towersAmount
            .substr(this.towersAmount.indexOf(".") + 1, 2)
            .replace(".", "")
          : this.towersAmount;

      this.validateAndSetBetAmount();
    },
    validateAndSetBetAmount() {
      const amount = Math.floor(this.towersAmount * 1000);
      if (isNaN(amount) === true || amount <= 0) this.towersSetBetAmount(0);
      else this.towersSetBetAmount(amount);
    },
    towersSetAmount(action) {
      let amount = Math.floor(this.towersAmount * 1000);

      if (action === "1/2x") {
        amount = Math.floor(amount / 2);
      }
      if (action === "2x") {
        amount = Math.floor(amount * 2);
      } else if (action === "max") {
        amount =
          this.authUser.user.balance <= 300000
            ? this.authUser.user.balance
            : 300000;
      }
      if (amount >= Math.floor(this.authUser.user.balance)) {
        amount = Math.floor(this.authUser.user.balance);
      }
      this.towersAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);

      this.validateAndSetBetAmount();
    },
    towersBetButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      const amount = Math.floor(this.towersAmount * 1000);

      if (isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Your entered bet amount is invalid.",
        });
        return;
      }

      const data = { amount: amount, risk: this.towersRisk };
      this.towersSendBetSocket(data);
    },
    towersCashoutButton() {
      const data = {};
      this.towersSendCashoutSocket(data);
    },
    towersFairButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      this.modalsSetShow("FairSeed");
    },
    towersMuteButton() {
      if (this.soundTowers === 1) {
        this.soundSetTowers(0);
      } else {
        this.soundSetTowers(1);
      }
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "soundTowers",
      "authUser",
      "towersRisk",
      "towersGame",
    ]),
    towersGetCashoutAmount() {
      const multiplierPerRow =
        this.towersGame.risk === "easy"
          ? 1.425
          : this.towersGame.risk === "medium"
            ? 1.9
            : 2.85;
      return Math.floor(
        this.towersGame.amount *
        Math.pow(multiplierPerRow, this.towersGame.revealed.length)
      );
    },
  },
};
</script>

<style scoped>
.towers .towers-container .container-actions {
  /* width: 100%; */
  max-width: 368px;
  margin-right: 48px;
  height: 480px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  /* padding: 32px 24px; */
  padding-bottom: 24px;
  padding-top: 12px;
  padding-left: 24px;
  padding-right: 24px;
  border-radius: 18px;
  background: #0d0d0d;
}

.title {
  /* Welcome! */
  justify-self: center;
  width: 127px;
  height: 37px;
  left: calc(50% - 127px / 2 - 0.38px);
  /* top: 11.72px; */
  margin-bottom: 22px;
  font-family: "Poppins";
  font-style: normal;
  font-weight: 600;
  font-size: 24.4879px;
  line-height: 37px;
  /* identical to box height */
  text-transform: capitalize;

  background: #ffbc00;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.towers .actions-controls,
.towers .controls-input {
  width: 100%;
}

.towers .input-title {
  width: 100%;
  /* font-family: Inter; */
  font-size: 13.84px;
  font-weight: 400;
  line-height: 16.75px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;

  color: #ffffff;
}

.towers .input-content {
  position: relative;
  margin-top: 12px;
 
  display: flex;
  align-items: center;

  height: 44px;
  gap: 0px;
  border-radius: 13px;
  border: 0px 1.06px 1.06px 0px;
  opacity: 1;

  background: #060606;
}

.towers .input-content img {
  width: 20px;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translateY(-50%);
}

.towers .input-content input {
  width: 100%;
  height: 58px;
  padding: 0 170px 0 40px;

  font-size: 15px;
  font-weight: 300;
  color: #fff;
}

.towers .content-buttons {
  height: 98%;
  position: absolute;
  display: flex;
  align-items: center;
  top: 0;

  right: 0;
  padding: 1.5px;
  gap: 4.5px;
}

.towers .content-buttons button {
  /* margin: 0 15px; */
  font-size: 14px;
  font-weight: 300;
  color: #ffffff;
  background: #0d0d0d;

  /* padding: 9.9px 13.21px 10.33px 12.78px; */
  height: 100%;
  width: 50px;
  gap: 0px;
  border-radius: 13px;
}

.towers .content-buttons button:not([disabled]):hover {
  color: #fff;
}

.towers .controls-risk {
  width: 100%;
  display: flex;
  margin-top: 18px;
 
  width: Fixed (327.92px) px;
  height: 50px;
  padding: 5px;
  gap: 8px;
  border-radius: 13px;
  border: 0px 1.06px 1.06px 0px;
  justify-content: space-between;
}

.towers .controls-risk button {
  width: 30%;
  margin: 5px; 
  max-width: 100px;
  
  font-size: 14px;
  font-weight: 300;
  color: #9499b3;
  width: Fixed (91px) px;
  height: 37px;
  gap: 0px;
  border-radius: 13px;
  opacity: 1;

  background:#141414;
}

.towers .controls-risk button:last-of-type {
  
}

.towers .controls-risk button.button-active {
  color: #141414;
  background: #ffbc00;
}

.towers .controls-bet {
  width: 100%;
  margin-top: 32px;
}

.towers .controls-bet button.button-cashout,
.towers .controls-bet button.button-create {
  width: 100%;
  height: 55px;
  display: flex;
  justify-content: center;
  align-items: center;

  font-weight: 300;
  color: #fff;

  font-size: 20.7px;
  font-weight: 400;
  line-height: 27.01px;
  text-align: left;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  /* min-width: 322px; */
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffbc00;
  border-radius: 19.8742px;
  backdrop-filter: blur(19.87421226501465px);
}

.towers .controls-bet button.button-cashout {
  background: linear-gradient(180deg, #ffbc00 0%, #ff9d00 100%);
  box-shadow: 0px 0px 10.6469px 3.19407px rgba(255, 188, 0, 0.67);
}

.towers .controls-bet button.button-create:not([disabled]):hover {
  background: #ffbc00;
}

.towers .controls-bet button.button-cashout:not([disabled]):hover {
  background: #ff9d00;
}

.towers .controls-bet button.button-cashout img {
  width: 23px !important;
  height: 23px !important;
  margin-left: 12px;
}

.towers .controls-bet button.button-cashout .button-amount {
  margin-left: 10px;
  font-size: 12px;
  font-weight: 300;
  color: #fff;
}

.towers .controls-bet button.button-cashout .button-amount span {
  font-size: 15px;
  font-weight: 300;
  color: #fff;
}

.towers .actions-info {
  width: 100%;
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
}

.towers .actions-info a.link-fair,
.towers .actions-info button.button-sound {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 91px;
  height: 32px;
  border-radius: 19px;
  opacity: 1;
  background: #060606;
  color: #ffbc00;

  /* font-family: ADLaM Display; */
  font-size: 10.65px;
  font-weight: 400;
  line-height: 13.89px;
  letter-spacing: 0.2555255889892578px;
  text-align: center;
  text-underline-position: from-font;
  text-decoration-skip-ink: none;
}

.towers .actions-info a.link-fair:hover,
.towers .actions-info button.button-sound:hover {
  color: #fff;
}

.towers .actions-info a.link-fair svg,
.towers .actions-info button.button-sound svg {
  width: 16px;
  margin-right: 8px;
  fill: #9499b3;
  transition: fill 0.3s ease;
}

.towers .actions-info a.link-fair:hover svg,
.towers .actions-info button.button-sound:hover svg {
  fill: #fff;
}

@container main (max-width: 1330px) {
  .towers {
    width: 100%;
    padding: 20px 10px;
  }
}

@container main (max-width: 1024px) {
  .title {
    display: none;
  }

  .towers .towers-container {
    flex-direction: column-reverse;
  }

  .towers .container-actions {
    /* max-width: 100% !important; */
    max-width: 480px !important;
    align-self: center !important;
    height: auto;
    margin-top: 0px !important;
    margin-right: 0px !important;
  }
}

button.button-cashout .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

button.button-create .inner-content,
button.button-cashout .inner-content {
  display: flex;
  flex-direction: row;
  gap: 12px;
  justify-content: center;
  align-items: center;
  /* font-size: 15px; */
  font-weight: 400;
  color: #ffffff;
}

.inner-content-cashout {
  display: flex;
  align-items: center;
  /* font-size: 14px; */
  font-weight: 400;
  color: #ffffff;
}

.content-amount-cashout {
  display: flex;
  align-items: center;
  margin-left: 9px;
}

.content-amount-cashout img {
  width: 13px;
  height: 13px;
  margin-right: 5px;
}

.content-amount-cashout .amount-value {
  /* font-size: 12px; */
  /* font-weight: 600; */
  color: #eee;
}

.content-amount-cashout .amount-value span {
  /* font-size: 14px; */
  /*  */
  color: #ffffff;
}

@container main (max-width: 640px) {
  .title {
    margin-bottom: 12px;
  }

  /*
  .towers .container-actions {
    width: 100%;
    height: auto;
    padding: 15px 15px;
    border-radius: 12px;
  }

  .towers .input-title {
    font-size: 12px;
  }

  .towers .input-content img {
    width: 17px;
    left: 16px;
  }

  .towers .input-content {
    margin-top: 5px;
  }

  .towers .input-content input {
    height: 47px;
    padding: 0 160px 0 40px;
    font-size: 12px;
  }

  .towers .content-buttons button {
    font-size: 12px;
  }

  .towers .controls-risk {
    margin-top: 8px;
  }

  .towers .controls-risk button {
    width: calc(33.33% - 8px);
    height: 30px;
    margin-right: 12px;
    font-size: 12px;
  }

  .towers .controls-bet {
    margin-top: 15px;
  }

  .towers .controls-bet button.button-cashout .button-amount {
    margin-left: 10px;
    font-size: 11px;
    font-weight: 300;
    color: #fff;
  }

  .towers .controls-bet button.button-cashout img {
    width: 18px !important;
    height: 18px !important;
    margin-left: 12px;
  }

  .towers .controls-bet button.button-cashout .button-amount span {
    font-size: 12px;
    font-weight: 300;
    color: #fff;
  }

  .towers .actions-info {
    margin-top: 17px;
  }

  .towers .actions-info a.link-fair,
  .towers .actions-info button.button-sound {
    width: calc(50% - 8px);
    height: 36px;
    font-size: 12px;
  } */
}

@container main (max-width: 530px) {
  .towers .towers-container {
    flex-direction: column-reverse;
  }

  .towers .container-actions {
    /* max-width: 100% !important; */
    max-width: 95% !important;
    align-self: center !important;
    height: auto;
    padding: 12px !important;
  }

  .towers .controls-risk {
    /* gap: 9px; */
  }
}

@container main (max-width: 425px) {
  .towers .container-actions {
    /* max-width: 100% !important; */
    max-width: 100% !important;
    align-self: center !important;
    height: auto;
    padding: 12px !important;
  }

  .towers .controls-risk {
    /* gap: 9px; */
  }
}
</style>
