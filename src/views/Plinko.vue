<template>
  <div class="plinko">
    <div class="plinko-container">
      <img src="@/assets/img/plinko/plinko-man.webp" alt="Plinko-man" class="plinko-man" />
      <PlinkoGame v-bind:risk="plinkoRisk" />
      <div class="container-actions">
        <div class="actions-controls">
          <div class="controls-mode">
            <button v-on:click="plinkoSetMode('manual')" class="button-mode"
              v-bind:class="{ 'button-selected': plinkoMode === 'manual' }">
              Manual
            </button>
            <button v-on:click="plinkoSetMode('auto')" class="button-mode"
              v-bind:class="{ 'button-selected': plinkoMode === 'auto' }">
              Auto
            </button>
          </div>
          <div class="controls-input">
            <div class="input-title">Place your Bet</div>
            <div class="input-content">
              <img src="@/assets/img/coins.webp" />
              <input v-model="plinkoAmount" v-on:input="plinkoValidateInput" v-on:change="plinkoFormatInput"
                v-bind:disabled="plinkoGames.length >= 1" type="text" value="0.00" />
              <div class="content-buttons">
                <button v-on:click="plinkoSetAmount('1/2')" class="button-amount"
                  v-bind:class="{ 'button-active': plinkoGames.length === 0 }">
                  1/2
                </button>
                <button v-on:click="plinkoSetAmount('x2')" class="button-amount"
                  v-bind:class="{ 'button-active': plinkoGames.length === 0 }">
                  x2
                </button>
                <button v-on:click="plinkoSetAmount('max')" class="button-amount"
                  v-bind:class="{ 'button-active': plinkoGames.length === 0 }">
                  MAX
                </button>
              </div>
            </div>
          </div>
          <div class="controls-rows">
            <div class="rows-title">Number of Rows</div>
            <div class="rows-content">
              <PlinkoFilterRows />
            </div>
          </div>
          <div class="controls-risk">
            <button v-on:click="plinkoSetRisk('easy')" class="button-risk" v-bind:class="{
              'button-selected': plinkoRisk === 'easy',
              'button-active': plinkoGames.length === 0,
            }">
              Easy
            </button>
            <button v-on:click="plinkoSetRisk('medium')" class="button-risk" v-bind:class="{
              'button-selected': plinkoRisk === 'medium',
              'button-active': plinkoGames.length === 0,
            }">
              Medium
            </button>
            <button v-on:click="plinkoSetRisk('hard')" class="button-risk" v-bind:class="{
              'button-selected': plinkoRisk === 'hard',
              'button-active': plinkoGames.length === 0,
            }">
              Hard
            </button>
          </div>
          <div v-if="plinkoMode === 'auto'" class="controls-count">
            <div class="count-title">NUMBER OF BETS</div>
            <div class="count-content">
              <input v-model="plinkoCount" type="number" min="0" max="1000" />
              <svg v-if="Number(plinkoCount) === 0" fill="#fff" width="24px" height="24px" viewBox="0 0 24.00 24.00"
                xmlns="http://www.w3.org/2000/svg" stroke="#000" stroke-width="0.00024000000000000003"
                transform="matrix(1, 0, 0, 1, 0, 0)rotate(0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC"
                  stroke-width="0.8640000000000001"></g>
                <g id="SVGRepo_iconCarrier">
                  <path
                    d="M20.288 9.463a4.856 4.856 0 0 0-4.336-2.3 4.586 4.586 0 0 0-3.343 1.767c.071.116.148.226.212.347l.879 1.652.134-.254a2.71 2.71 0 0 1 2.206-1.519 2.845 2.845 0 1 1 0 5.686 2.708 2.708 0 0 1-2.205-1.518L13.131 12l-1.193-2.26a4.709 4.709 0 0 0-3.89-2.581 4.845 4.845 0 1 0 0 9.682 4.586 4.586 0 0 0 3.343-1.767c-.071-.116-.148-.226-.212-.347l-.879-1.656-.134.254a2.71 2.71 0 0 1-2.206 1.519 2.855 2.855 0 0 1-2.559-1.369 2.825 2.825 0 0 1 0-2.946 2.862 2.862 0 0 1 2.442-1.374h.121a2.708 2.708 0 0 1 2.205 1.518l.7 1.327 1.193 2.26a4.709 4.709 0 0 0 3.89 2.581h.209a4.846 4.846 0 0 0 4.127-7.378z">
                  </path>
                </g>
              </svg>
            </div>
          </div>
          <div class="controls-bet">
            <button v-if="plinkoMode !== 'auto' || plinkoAutoActive === false" v-on:click="plinkoCreateButton"
              class="button-create">
              <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M36.838 37.2984C28.5016 45.6347 14.9832 45.6347 6.64681 37.2984C-1.68956 28.962 -1.68956 15.4435 6.64681 7.10713C14.9832 -1.22923 28.5016 -1.22923 36.838 7.10713C45.1744 15.4435 45.1744 28.962 36.838 37.2984Z"
                  fill="url(#paint0_linear_456_73353)" />
                <path
                  d="M21.7444 0.85405C26.4634 0.85405 31.1843 2.40735 35.0685 5.51776C36.0652 6.31633 36.1339 7.81246 35.2305 8.71585L8.26019 35.6861C7.3568 36.5895 5.86067 36.5228 5.0621 35.5241C1.95169 31.6399 0.396484 26.9209 0.396484 22.2019C0.396484 16.7377 2.48154 11.2755 6.64972 7.10538C10.8179 2.93529 16.2821 0.852142 21.7463 0.852142L21.7444 0.85405Z"
                  fill="#9D6B26" />
                <path
                  d="M29.0039 4.82783L4.37026 29.4615C3.43447 30.3973 1.83162 30.0237 1.42567 28.7639C0.739549 26.635 0.396484 24.4185 0.396484 22.2019C0.396484 16.7377 2.48154 11.2755 6.64972 7.10538C10.8179 2.93529 16.2821 0.852142 21.7463 0.852142C23.9628 0.852142 26.1794 1.19521 28.3082 1.88133C29.5661 2.28728 29.9397 3.89013 29.0058 4.82592L29.0039 4.82783Z"
                  fill="url(#paint1_linear_456_73353)" />
                <path
                  d="M6.64648 37.2985C14.9829 45.6368 28.5013 45.6368 36.8377 37.2985C45.1741 28.9622 45.1741 15.4437 36.8377 7.1073L6.64648 37.2985Z"
                  fill="url(#paint2_linear_456_73353)" />
                <path
                  d="M43.0918 22.2018C43.0918 27.6659 41.0067 33.1282 36.8385 37.2983C29.8858 44.251 19.331 45.406 11.1833 40.7613C10.0703 40.1267 9.85685 38.6134 10.7621 37.7081L37.2502 11.22C38.1441 10.3262 39.6555 10.5091 40.2825 11.6069C42.1541 14.8793 43.0899 18.5386 43.0899 22.1999L43.0918 22.2018Z"
                  fill="url(#paint3_linear_456_73353)" />
                <path
                  d="M15.6593 40.0449C14.7311 40.9731 15.1657 42.5607 16.4388 42.8866C23.504 44.6915 31.3105 42.8294 36.8414 37.3004C42.3704 31.7714 44.2324 23.963 42.4275 16.8979C42.1016 15.6247 40.5159 15.1902 39.5859 16.1183L15.6593 40.0449Z"
                  fill="url(#paint4_linear_456_73353)" />
                <path
                  d="M10.9621 11.4242C16.9142 5.47209 26.5657 5.47209 32.5178 11.4242C38.4699 17.3763 38.4699 27.0277 32.5178 32.9798C26.5657 38.9319 16.9142 38.9319 10.9621 32.9798C5.01002 27.0277 5.01002 17.3763 10.9621 11.4242Z"
                  fill="#3D2A14" />
                <mask id="mask0_456_73353" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12"
                  width="22" height="19">
                  <path d="M11.1035 12.6333H32.5238V30.8911H11.1035V12.6333Z" fill="white" />
                </mask>
                <g mask="url(#mask0_456_73353)">
                  <mask id="mask1_456_73353" style="mask-type: luminance" maskUnits="userSpaceOnUse" x="11" y="12"
                    width="22" height="19">
                    <path fill-rule="evenodd" clip-rule="evenodd"
                      d="M20.4288 20.6551L21.514 18.7755H25.1445L26.8694 21.7633L25.1447 24.7505H22.6441C22.4812 23.1007 21.6512 21.6446 20.4288 20.6551ZM29.4463 28.5847H27.3583L26.3054 30.4081C27.4763 30.0138 28.5413 29.3876 29.4463 28.5847ZM32.2315 24.0468L31.0759 22.0454H27.3583L25.6338 25.0325L27.3586 28.0203H30.0289C31.0701 26.9184 31.8402 25.5581 32.2315 24.0468ZM32.405 20.3085L31.565 21.7633L32.4046 23.2173C32.4811 22.7433 32.5212 22.2574 32.5212 21.7621C32.5212 21.2674 32.4811 20.7819 32.405 20.3085ZM30.031 15.506C31.0714 16.6081 31.8411 17.9681 32.2319 19.4791L31.0759 21.4809L27.3582 21.4808L25.6334 18.4935L27.3583 15.506H30.031ZM26.304 13.1153C27.4765 13.5102 28.543 14.1372 29.4489 14.9416H27.3584L26.304 13.1153ZM21.0841 12.9418L19.7061 15.2236L21.5103 18.2111H25.1445L26.8694 15.2236L25.5227 12.8914C24.8416 12.7283 24.131 12.6414 23.4005 12.6414C22.603 12.6414 21.8264 12.7458 21.0841 12.9418ZM17.3549 14.9414C18.2038 14.1898 19.1913 13.5948 20.2696 13.1986L19.2169 14.9414H17.3549ZM14.5152 19.698C14.8872 18.0915 15.6829 16.6559 16.7716 15.5058H19.2169L19.3768 15.7707L21.0232 18.4967L19.9712 20.3188C19.0154 19.6834 17.869 19.3124 16.6377 19.3124C15.891 19.3124 15.1758 19.4491 14.5152 19.698ZM16.4094 22.9269V25.0941L16.0493 24.9203C15.6767 24.7405 15.5732 24.4451 15.5732 24.0471C15.5732 23.6866 15.7134 23.363 16.0252 23.1677L16.4094 22.9269ZM16.866 27.784V25.5858L17.2259 25.7594C17.5986 25.9391 17.7021 26.2345 17.7021 26.6325C17.7021 26.9733 17.5395 27.2913 17.2651 27.4921L16.866 27.784ZM16.4094 28.1486L16.2263 28.097C15.5716 27.9131 15.1165 27.3129 15.1165 26.6325C15.1165 26.5062 15.2186 26.4041 15.3449 26.4041C15.4712 26.4041 15.5732 26.5062 15.5732 26.6325C15.5732 26.9733 15.736 27.2912 16.0102 27.4919L16.4094 27.7841V25.5234L16.229 25.4704C15.4825 25.2512 15.1165 24.8577 15.1165 24.0471C15.1165 23.3297 15.5258 22.7739 16.2206 22.5959L16.4094 22.5475V21.7966C16.4094 21.6703 16.5114 21.5683 16.6377 21.5683C16.764 21.5683 16.866 21.6703 16.866 21.7966V22.5475L17.0546 22.5959C17.7496 22.7741 18.1588 23.3295 18.1588 24.0471C18.1588 24.1734 18.0567 24.2756 17.9305 24.2756C17.8042 24.2756 17.7021 24.1734 17.7021 24.0471C17.7021 23.6866 17.5619 23.3632 17.2503 23.1678L16.866 22.9269V25.1564L17.0463 25.2094C17.7928 25.4286 18.1587 25.8221 18.1587 26.6325C18.1587 27.3129 17.7036 27.9131 17.049 28.097L16.866 28.1486V28.9003C16.866 29.0266 16.7639 29.1285 16.6377 29.1285C16.5114 29.1285 16.4094 29.0264 16.4094 28.9001V28.1486ZM16.6377 30.8825C19.6892 30.8825 22.1718 28.4 22.1718 25.3486C22.1718 22.2972 19.6894 19.8144 16.6377 19.8144C13.586 19.8144 11.1035 22.2972 11.1035 25.3486C11.1035 28.4 13.5862 30.8825 16.6377 30.8825ZM23.4006 30.8825C22.2628 30.8825 21.1631 30.6786 20.1211 30.2754C21.6646 29.1809 22.6737 27.3806 22.6737 25.3486C22.6737 25.3374 22.6734 25.3263 22.6734 25.3151H25.1445L26.8693 28.3023L25.5239 30.6325C24.8422 30.7956 24.1314 30.8825 23.4006 30.8825Z"
                      fill="white" />
                  </mask>
                  <g mask="url(#mask1_456_73353)">
                    <path d="M11.1035 12.6414V30.8825H32.5212V12.6414H11.1035Z" fill="url(#paint5_linear_456_73353)" />
                  </g>
                </g>
                <defs>
                  <linearGradient id="paint0_linear_456_73353" x1="21.7424" y1="0.854858" x2="21.7424" y2="43.5506"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#9D6B26" />
                    <stop offset="1" stop-color="#9D6B26" />
                  </linearGradient>
                  <linearGradient id="paint1_linear_456_73353" x1="14.9619" y1="0.852142" x2="14.9619" y2="29.9843"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#9D6B26" />
                    <stop offset="1" stop-color="#9D6B26" />
                  </linearGradient>
                  <linearGradient id="paint2_linear_456_73353" x1="24.8682" y1="7.1073" x2="24.8682" y2="43.5522"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#9D6B26" />
                    <stop offset="1" stop-color="#9D6B26" />
                  </linearGradient>
                  <linearGradient id="paint3_linear_456_73353" x1="26.6445" y1="10.6514" x2="26.6445" y2="43.5512"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#9D6B26" />
                    <stop offset="1" stop-color="#9D6B26" />
                  </linearGradient>
                  <linearGradient id="paint4_linear_456_73353" x1="29.128" y1="15.6212" x2="29.128" y2="43.5529"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#9D6B26" />
                    <stop offset="1" stop-color="#9D6B26" />
                  </linearGradient>
                  <linearGradient id="paint5_linear_456_73353" x1="21.8124" y1="12.6414" x2="21.8124" y2="30.8825"
                    gradientUnits="userSpaceOnUse">
                    <stop stop-color="#9D6B26" />
                    <stop offset="1" stop-color="#9D6B26" />
                  </linearGradient>
                </defs>
              </svg>

              {{ plinkoMode === "auto" ? "Start Autobet" : "Place Bet" }}
            </button>
            <button v-else v-on:click="plinkoStopAuto" class="button-stop">
              Stop Autobet
            </button>
          </div>
        </div>
        <div class="actions-info">
          <router-link to="/fair/plinko" class="link-fair">
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 512">
              <path
                d="M384 32H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H398.4c-5.2 25.8-22.9 47.1-46.4 57.3V448H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H320 128c-17.7 0-32-14.3-32-32s14.3-32 32-32H288V153.3c-23.5-10.3-41.2-31.6-46.4-57.3H128c-17.7 0-32-14.3-32-32s14.3-32 32-32H256c14.6-19.4 37.8-32 64-32s49.4 12.6 64 32zm55.6 288H584.4L512 195.8 439.6 320zM512 416c-62.9 0-115.2-34-126-78.9c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C627.2 382 574.9 416 512 416zM126.8 195.8L54.4 320H199.3L126.8 195.8zM.9 337.1c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C242 382 189.7 416 126.8 416S11.7 382 .9 337.1z"
                fill="url(#paint0_linear_456_73373)"></path>
              <defs>
                <linearGradient id="paint0_linear_456_73373" x1="8.28696" y1="0.304565" x2="8.28696" y2="12.3046"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <clipPath id="clip0_456_73373">
                  <rect width="15" height="12" fill="white" transform="translate(0.798828 0.304565)" />
                </clipPath>
              </defs>
            </svg>

            Fairness
          </router-link>
          <!-- Mute button hidden -->
          <!-- <button v-on:click="plinkoMuteButton" class="button-sound">
            <svg v-if="soundPlinko === 1" xmlns="http://www.w3.org/2000/svg" height="16" width="18"
              viewBox="0 0 576 512">
              <path
                d="M301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3zM425 167l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0z"
                fill="url(#paint0_linear_456_73377)"></path>
              <defs>
                <linearGradient id="paint0_linear_456_73377" x1="7.12357" y1="0.804474" x2="7.12357" y2="11.8047"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
              </defs>
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 512">
              <path
                d="M533.6 32.5C598.5 85.2 640 165.8 640 256s-41.5 170.7-106.4 223.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C557.5 398.2 592 331.2 592 256s-34.5-142.2-88.7-186.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM473.1 107c43.2 35.2 70.9 88.9 70.9 149s-27.7 113.8-70.9 149c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C475.3 341.3 496 301.1 496 256s-20.7-85.3-53.2-111.8c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zm-60.5 74.5C434.1 199.1 448 225.9 448 256s-13.9 56.9-35.4 74.5c-10.3 8.4-25.4 6.8-33.8-3.5s-6.8-25.4 3.5-33.8C393.1 284.4 400 271 400 256s-6.9-28.4-17.7-37.3c-10.3-8.4-11.8-23.5-3.5-33.8s23.5-11.8 33.8-3.5zM301.1 34.8C312.6 40 320 51.4 320 64V448c0 12.6-7.4 24-18.9 29.2s-25 3.1-34.4-5.3L131.8 352H64c-35.3 0-64-28.7-64-64V224c0-35.3 28.7-64 64-64h67.8L266.7 40.1c9.4-8.4 22.9-10.4 34.4-5.3z"
                fill="url(#paint0_linear_456_73373)"></path>
            </svg>
            {{ soundPlinko === 1 ? "Mute" : "Unmute" }}
          </button> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import PlinkoFilterRows from "@/components/gamePlinko/PlinkoFilterRows";
import PlinkoGame from "@/components/gamePlinko/PlinkoGame";

export default {
  name: "Plinko",
  metaInfo: {
    title: "Plinko luxbyt.com",
  },
  components: {
    PlinkoFilterRows,
    PlinkoGame,
  },
  data() {
    return {
      plinkoMode: "manual",
      plinkoAutoActive: false,
      plinkoAutoInfinite: false,
      plinkoAmount: "0.00",
      plinkoRisk: "easy",
      plinkoCount: 0,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "plinkoSendCreateSocket",
      "plinkoClearGames",
      "soundSetPlinko",
      "socketConnectPlinko",
    ]),
    plinkoValidateInput() {
      this.plinkoAmount = this.plinkoAmount
        .replace(",", ".")
        .replace(/[^\d.]/g, "");
      this.plinkoAmount =
        this.plinkoAmount.indexOf(".") >= 0
          ? this.plinkoAmount.substr(0, this.plinkoAmount.indexOf(".")) +
          "." +
          this.plinkoAmount
            .substr(this.plinkoAmount.indexOf(".") + 1, 2)
            .replace(".", "")
          : this.plinkoAmount;
    },
    plinkoFormatInput() {
      this.plinkoAmount = Number(this.plinkoAmount).toFixed(2);
    },
    plinkoSetMode(mode) {
      if (mode === "manual") {
        this.plinkoAutoInfinite = false;
        this.plinkoAutoActive = false;
      }

      this.plinkoMode = mode;
    },
    plinkoSetAmount: function (action) {
      if (this.plinkoGames.length >= 1) {
        return;
      }

      let amount = Math.floor(this.plinkoAmount * 1000);

      if (action === "1/2") {
        amount = Math.floor(amount / 2);
      } else if (action === "x2") {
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

      this.plinkoAmount = parseFloat(Math.floor(amount / 10) / 100).toFixed(2);
    },
    plinkoSetRisk(risk) {
      if (this.plinkoGames.length >= 1) {
        return;
      }

      this.plinkoRisk = risk;
    },
    plinkoCreateButton() {
      if (this.plinkoMode === "auto") {
        if (Math.floor(this.plinkoCount) === 0) {
          this.plinkoAutoInfinite = true;
        }

        this.plinkoAutoActive = true;
      }

      this.plinkoSendCreate();
    },
    plinkoStopAuto() {
      this.plinkoAutoInfinite = false;
      this.plinkoAutoActive = false;
    },
    async plinkoSendCreate() {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        this.plinkoStopAuto();
        return;
      }

      const amount = Math.floor(Number(this.plinkoAmount).toFixed(2) * 1000);
      this.plinkoAmount = Number(this.plinkoAmount).toFixed(2);
      this.plinkoCount = Math.floor(this.plinkoCount);

      if (amount === null || isNaN(amount) === true || amount <= 0) {
        this.notificationShow({
          type: "error",
          message: "Please enter a valid bet amount.",
        });
        this.plinkoStopAuto();
        return;
      }

      if (
        this.plinkoMode === "auto" &&
        (this.plinkoCount === null ||
          isNaN(this.plinkoCount) === true ||
          this.plinkoCount < 0)
      ) {
        this.notificationShow({
          type: "error",
          message: "Please enter a valid bet number.",
        });
        this.plinkoStopAuto();
        return;
      }

      const data = {
        amount: amount,
        rows: this.plinkoFilterRows,
        risk: this.plinkoRisk,
      };
      await this.plinkoSendCreateSocket(data);

      if (this.plinkoMode === "auto") {
        if (this.plinkoAutoInfinite === false)
          this.plinkoCount = this.plinkoCount - 1;

        if (this.plinkoCount >= 1 || this.plinkoAutoInfinite === true) {
          setTimeout(() => {
            if (this.plinkoAutoActive === true) {
              this.plinkoSendCreate();
            }
          }, 750);
        } else {
          this.plinkoStopAuto();
        }
      }
    },
    plinkoMuteButton() {
      if (this.soundPlinko === 1) {
        this.soundSetPlinko(0);
      } else {
        this.soundSetPlinko(1);
      }
    },
  },
  computed: {
    ...mapGetters([
      "generalSettings",
      "authUser",
      "plinkoGames",
      "soundPlinko",
      "plinkoFilterRows",
      "socketSendLoading",
    ]),
  },
  beforeRouteLeave(to, from, next) {
    this.plinkoAutoInfinite = false;
    this.plinkoAutoActive = false;

    this.plinkoClearGames();
    next();
  },
  created() {
    this.socketConnectPlinko();
  },
  // created() {
  //     if(this.generalSettings.games.plinko.enabled === false) {
  //         // this.$router.push({ name: 'Blackjack' });
  //     }
  // }
};
</script>

<style scoped>
.plinko {
  /* width: 1300px; */
  width: 100%;
  padding: 70px 0 70px 0;
  overflow: hidden;

  /* margin-bottom: 100px; */

}

.plinko .plinko-container {
  width: calc(100% - 20px);
  display: flex;
  position: relative;
  margin: 0 10px;
  background-size: cover;
  border-radius: 10px;
}

.plinko .plinko-man {
  height: 100px;
  background-size: cover;
  position: absolute;
  bottom: 0;
  right: 430px;
  transform: translateX(-50%);
  z-index: 10;
}

.plinko .container-actions {
  margin-top: 39px;
  margin-right: 58px;
  width: 380px;
  height: 650px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 32px 24px;
  border-radius: 18px;

  background: #151A23;
  backdrop-filter: blur(25.148555755615234px);
}

.plinko .actions-controls {
  width: 100%;
  /* width: 380px; */
}

.plinko .controls-mode {
  width: 100%;
  display: flex;
}

.plinko .controls-mode button.button-mode {
  width: calc(50% - 7.5px);
  height: 39px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 15px;
  border-radius: 13px;
  font-size: 14px;
  color: #D8DADB;
  background-color: #0E1318;
}

.plinko .controls-mode button:last-of-type {
  margin-right: 0;
}

.plinko .controls-mode button.button-mode.button-selected {
  background-color: #050708;

}

.plinko .controls-input {
  width: 100%;
  margin-top: 24px;
}

.plinko .input-title {
  width: 100%;
  font-size: 13px;
  color: #fff;
}

.plinko .input-content {
  width: 100%;
  position: relative;
  margin-top: 12px;
  border-radius: 13px;

  background-color: #0E1318;
}

.plinko .input-content img {
  width: 17px;
  position: absolute;
  top: 50%;
  left: 18px;
  transform: translate(0, -50%);
}

.plinko .input-content input {
  width: 100%;
  height: 58px;
  padding: 0 160px 0 48px;
  font-size: 15px;
  color: #ffffff;
  background-color: transparent;
}

.plinko .input-content input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.plinko .content-buttons {
  height: 100%;
  position: absolute;
  display: flex;
  align-items: center;
  top: 0;
  right: 0;
}

.plinko .content-buttons button.button-amount {
  margin: 0 15px;
  padding: 0;
  font-size: 14px;
  color: #fff;
  transition: all 0.3s ease;
  cursor: not-allowed;
}

.plinko .content-buttons button.button-amount.button-active {
  cursor: pointer;
}

.plinko .content-buttons button.button-amount.button-active:hover {
  color: #ffffff;
}

.plinko .controls-rows {
  width: 100%;
  margin-top: 24px;
}

.plinko .rows-title {
  width: 100%;
  /*    */
  font-size: 13px;

  color: #fff;
}

.plinko .rows-content {
  width: 100%;
  margin-top: 12px;
}

.plinko .controls-risk {
  width: 100%;
  display: flex;
  margin-top: 18px;
  justify-content: space-between;
  padding-left: 10px;
  padding-right: 10px;
}

.plinko .controls-risk button.button-risk {
  width: calc(33.33% - 20px);
  height: 39px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 15px;
  border-radius: 13px;
  font-size: 14px;
  color: #676865;
  background-color: #0E1318;
  cursor: not-allowed;
}

.plinko .controls-risk button.button-risk.button-active {
  cursor: pointer;
}

.plinko .controls-risk button:last-of-type {
  margin-right: 0;
}

.plinko .controls-risk button.button-risk.button-selected {
  color: #f7f8f4;
  background: #050708;


}

.plinko .controls-count {
  width: 100%;
  margin-top: 24px;
}

.plinko .count-title {
  width: 100%;
  /*    */
  font-size: 13px;

  color: #fff;
}

.plinko .count-content {
  width: 100%;
  position: relative;
  margin-top: 12px;
}

.plinko .count-content input {
  width: 100%;
  height: 58px;
  padding: 0 17px;
  border-radius: 8px;
  font-size: 15px;

  color: #ffffff;
  background-color: #0E1318;
  -moz-appearance: textfield;
}

.plinko .count-content svg {
  position: absolute;
  top: 50%;
  right: 17px;
  transform: translate(0, -50%);
}

.plinko .count-content input::-webkit-outer-spin-button,
.plinko .count-content input::-webkit-inner-spin-button {
  -webkit-appearance: none;
}

.plinko .controls-bet {
  width: 100%;
  margin-top: 22px;
}

.plinko .controls-bet button.button-create,
.plinko .controls-bet button.button-stop {
  width: 100%;
  height: 68px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 20px;

  /* font-family: ADLaM Display; */
  font-size: 20.83px;
  font-weight: 400;
  color: #ffffff;
  transition: all 0.3s ease;
  gap: 10px;
}

.plinko .controls-bet button.button-create:disabled,
.plinko .controls-bet button.button-stop:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.plinko .controls-bet button.button-create {
  background: #9D6B26;
  backdrop-filter: blur(19.9923095703125px);
}

.plinko .controls-bet button.button-stop {
  background:  #9c201ae0;
  backdrop-filter: blur(19.9923095703125px);
}

.plinko .controls-bet button.button-create:hover {
  background-color: #6B482079;
}

.plinko .controls-bet button.button-active {
  opacity: 1;
  cursor: pointer;
}

.plinko .actions-info {
  width: 100%;
  display: flex;
  justify-content: space-between;
  padding: 1 0px;
  margin-top: 24px;
}

.plinko .actions-info a.link-fair,
.plinko .actions-info button.button-sound {
  width: calc(50% - 68px);
  /* min-width: 131px;
    height: 41px; */

  width: 91px;
  height: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 13px;
  /* font-size: 14px; */
  font-size: 10.65px;
  color: #9D6B26;
  background: #0E1318;
  transition: all 0.3s ease;
}

.plinko .actions-info button.button-sound {
  background: #0E1318;
}

.plinko .actions-info a.link-fair:hover,
.plinko .actions-info button.button-sound:hover {
  color: #fff;
}

.plinko .actions-info a.link-fair svg,
.plinko .actions-info button.button-sound svg {
  width: 16px;
  margin-right: 8px;
  transition: fill 0.3s ease;
}

/* 
.plinko .actions-info a.link-fair:hover svg,
.plinko .actions-info button.button-sound:hover svg {
  fill: #fff;
} */

@container main (max-width: 1024px) {
  .plinko {
    padding-top: 30px;
  }

  .plinko .container-actions {
    margin-right: 20px;
  }
}

@container main (max-width: 900px) {
  .plinko {
    width: 100%;
    padding: 0px 0px;
  }

  .plinko .plinko-container {
    flex-direction: column;
    align-items: center;
    /* flex-direction: column-reverse; */
  }

  .plinko .container-actions {
    width: 100%;
    max-width: 380px;
    height: auto;
    margin-top: 15px;
    margin-right: 0;
    margin-bottom: 20px;
  }

  .plinko .plinko-man {
    display: none;
  }
}

@container main (max-width: 900px) {
  .plinko .container-actions {
    padding: 19px 17px;
    border-radius: 12px;
  }

  .plinko .controls-mode button.button-mode {
    height: 30px;
    margin-right: 10px;
    font-size: 12px;
  }

  .plinko .controls-input {
    margin-top: 14px;
  }

  .plinko .input-title {
    font-size: 12px;
  }

  .plinko .input-content {
    margin-top: 2px;
  }

  .plinko .input-content img {
    width: 14px;
  }

  .plinko .input-content input {
    height: 46px;
    padding: 0 160px 0 38px;
    font-size: 13px;
  }

  .plinko .content-buttons button.button-amount {
    margin: 0 15px;
    font-size: 12px;
  }

  .plinko .controls-rows {
    margin-top: 10px;
  }

  .plinko .rows-title {
    font-size: 12px;
  }

  .plinko .rows-content {
    width: 100%;
    margin-top: 4px;
  }

  .plinko .controls-risk {
    margin-top: 8px;
  }

  .plinko .controls-risk button.button-risk {
    width: calc(33.33% - 1px);
    height: 30px;
    margin-right: 3px;
    font-size: 12px;
  }

  .plinko .controls-count {
    margin-top: 14px;
  }

  .plinko .count-title {
    width: 100%;
    /*    */
    font-size: 12px;
  
    color: #fff;
  }

  .plinko .count-content {
    width: 100%;
    position: relative;
    margin-top: 12px;
  }

  .plinko .count-content input {
    height: 46px;
    padding: 0 17px;
    border-radius: 8px;
    font-size: 13px;
  }

  .plinko .controls-bet {
    margin-top: 15px;
  }
}
</style>
