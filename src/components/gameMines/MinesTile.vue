<template>
  <div v-bind:class="{
    'mines-tile': true,
    'tile-revealed': minesGame !== null && isTileRevealed,
    'tile-completed': minesGame !== null && minesGame.state === 'completed',
  }">
    <transition name="fade" mode="out-in">
      <div class="tile-inner">
        <div class="inner-front">
          <div v-if="minesGame !== null && minesGetRevealedTile === 'coin'" class="front-coin">
            <img src="@/assets/img/coin_big.d7ac8d43.webp" alt="coin-icon" />
            <div v-if="isTileRevealed" class="coin-multiplier">
              <div class="multiplier-amount">
                <span>x{{
                  parseFloat(minesGetWinMultiplier).toFixed(2).split(".")[0]
                }}</span>.{{
                    parseFloat(minesGetWinMultiplier).toFixed(2).split(".")[1]
                  }}
              </div>
            </div>
          </div>
          <div v-else-if="minesGame !== null && minesGetRevealedTile === 'mine'" class="front-mine">
            <!-- <img src="@/assets/img/bomb.ebef82db.webp" alt="bomb" /> -->
            <svg width="58" height="54" viewBox="0 0 58 54" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_298_7875)">
                <path
                  d="M37.9686 46.9892C46.6234 38.2885 46.6234 24.1819 37.9686 15.4813C29.3138 6.78062 15.2817 6.78062 6.6269 15.4813C-2.02787 24.1819 -2.02787 38.2885 6.6269 46.9892C15.2817 55.6898 29.3138 55.6898 37.9686 46.9892Z"
                  fill="url(#paint0_linear_298_7875)" />
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M25.0674 9.12305C25.3121 16.2348 38.5934 24.562 44.0628 27.0327C44.0628 27.0146 44.0556 26.9965 44.052 26.9748C42.1737 17.2802 34.3114 10.2915 25.0674 9.12305Z"
                    fill="#BC9DA6" />
                </g>
                <g style="mix-blend-mode: soft-light">
                  <path
                    d="M12.8762 11.3007C1.12775 16.6291 -2.28344 35.9604 7.23047 42.2184C16.7444 48.4765 28.9462 42.2401 31.1448 35.2839C35.6678 20.9772 25.5962 15.3883 24.639 12.1906C23.6819 8.99279 19.713 8.19335 12.8726 11.2971L12.8762 11.3007Z"
                    fill="#8690A2" />
                </g>
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M34.1135 18.2352C36.4524 30.3136 33.6925 44.3707 21.6778 46.722C14.4524 48.1364 7.88548 46.6461 2.87305 41.9688C7.38891 50.2273 16.838 54.9986 26.5319 53.1031C38.5466 50.7518 46.3909 39.0532 44.052 26.9748C43.12 22.16 33.6601 15.902 34.1135 18.2316V18.2352Z"
                    fill="#CDB6BD" />
                </g>
                <g style="mix-blend-mode: screen" opacity="0.5">
                  <path
                    d="M28.0792 27.3907C29.8819 23.0896 26.0281 18.633 18.0687 19.1756C10.0877 19.8738 6.07917 26.1319 6.81682 28.3312C7.45372 30.5487 11.9876 31.652 11.9372 31.728C11.5774 32.8602 11.2751 33.9961 11.0268 35.1319C12.0272 35.1681 12.9843 35.2079 13.8911 35.2549C14.0746 34.4012 14.2905 33.5511 14.5388 32.701C14.5388 33.5547 14.5532 34.4012 14.5891 35.2513C14.8662 35.2766 15.1397 35.3092 15.4132 35.3417C16.8057 35.4249 18.0399 35.519 19.0834 35.6094C19.2094 34.7304 19.3605 33.8514 19.5368 32.9723C19.5332 32.9723 19.7095 35.0198 19.8031 35.6745C21.5087 35.8301 22.5414 35.9277 22.5414 35.9205C22.4802 34.5061 22.4406 33.0917 22.4262 31.6773C22.4766 31.6158 26.4779 31.7714 28.0792 27.3943V27.3907ZM14.4308 28.4289C10.6382 30.8706 9.00099 24.9273 13.1426 23.1801C19.033 21.1616 16.669 27.1375 14.4308 28.4289ZM16.9316 32.0535C16.7769 31.7895 16.6186 31.5254 16.4603 31.2613C16.3739 31.4603 16.2911 31.6592 16.2084 31.8582C16.2084 31.8546 15.0785 31.5833 14.9094 31.5254C14.8806 31.5181 16.2012 29.1777 16.7014 29.0077C17.1799 28.8232 18.3746 31.7569 18.3674 31.7605C17.8888 31.8509 17.4102 31.9486 16.9352 32.0571L16.9316 32.0535ZM21.4331 29.8614C15.9169 31.0985 18.8675 20.4526 24.1102 22.1455C28.6009 24.0048 23.5921 29.373 21.4331 29.8614Z"
                    fill="#8690A2" />
                </g>
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M25.4668 9.17719C25.492 9.91875 25.5172 10.3601 25.8014 11.1197C28.86 17.4755 34.9663 21.0169 41.4972 20.0981C38.0429 14.0787 32.336 10.0454 25.4668 9.17719Z"
                    fill="#BC9DA6" />
                </g>
                <path
                  d="M28.1584 3.18692L25.1934 9.45222C25.1934 9.45222 25.4165 12.3425 30.7275 16.6038C36.0422 20.8651 41.6628 19.2011 41.6628 19.2011L45.6317 15.9418L28.1584 3.18692Z"
                  fill="url(#paint1_linear_298_7875)" />
                <g style="mix-blend-mode: screen" opacity="0.5">
                  <path
                    d="M13.3728 12.9647C11.0231 12.8742 5.89552 18.738 6.95342 19.6677C8.01132 20.5973 18.6227 13.1672 13.3728 12.9647Z"
                    fill="#8690A2" />
                </g>
                <g style="mix-blend-mode: multiply" opacity="0.2">
                  <path
                    d="M26.9275 35.4757C24.6318 35.3635 23.5703 39.5488 25.1859 40.2506C26.7979 40.9524 32.0551 35.7289 26.9275 35.4757Z"
                    fill="#8D6A81" />
                </g>
                <g style="mix-blend-mode: multiply" opacity="0.2">
                  <path
                    d="M3.24751 32.1114C1.90534 32.8168 3.28349 36.8719 4.5177 36.9189C5.75192 36.9696 6.24129 30.5306 3.24751 32.1114Z"
                    fill="#8D6A81" />
                </g>
                <g style="mix-blend-mode: multiply" opacity="0.2">
                  <path
                    d="M29.7056 34.4664C30.0294 33.7972 28.9283 32.9507 28.5181 33.345C28.1079 33.7357 28.9823 35.964 29.7056 34.4664Z"
                    fill="#8D6A81" />
                </g>
                <g style="mix-blend-mode: screen" opacity="0.5">
                  <path
                    d="M18.335 12.4039C16.687 12.9755 14.6144 11.9952 16.5539 11.2138C18.4934 10.4325 20.4184 11.6841 18.335 12.4039Z"
                    fill="#8690A2" />
                </g>
                <path
                  d="M34.222 7.40472C33.4447 9.52451 32.7646 11.2826 32.7646 11.2826C32.7646 11.2826 32.4228 15.5257 29.4326 15.504C29.8284 15.8585 30.2566 16.2275 30.7316 16.6073C36.0463 20.8686 41.6668 19.2046 41.6668 19.2046L45.6358 15.9454L34.222 7.40834V7.40472Z"
                  fill="url(#paint2_linear_298_7875)" />
                <g style="mix-blend-mode: multiply" opacity="0.2">
                  <path
                    d="M37.4957 14.2633C39.2121 13.822 41.1156 13.7785 42.9724 13.9486L34.2249 7.40472C33.4477 9.52451 32.7676 11.2826 32.7676 11.2826C32.7676 11.2826 32.4257 15.5257 29.4355 15.504C29.8314 15.8585 30.2596 16.2275 30.7345 16.6073C32.4977 18.0217 34.2933 18.7814 35.9089 19.1684C33.9802 17.2838 34.4192 15.0591 37.4993 14.2705L37.4957 14.2633Z"
                    fill="#8D6A81" />
                </g>
                <path
                  d="M42.3536 16.3577C33.1096 15.3015 27.4387 5.96861 28.144 3.23387C28.8492 0.502752 55.088 17.8119 42.3536 16.3577Z"
                  fill="url(#paint3_linear_298_7875)" />
                <path
                  d="M37.539 11.5864L34.4805 10.2661C36.2508 12.6535 39.7628 14.8746 42.5371 16.3758C46.5024 16.7846 46.4844 15.2761 44.6169 13.1419C42.7602 12.592 41.0006 12.0747 41.0006 12.0747L37.539 11.5864Z"
                  fill="url(#paint4_linear_298_7875)" />
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M39.3565 12.867C34.8442 12.3497 32.0771 7.7954 32.4225 6.46059C32.768 5.12577 45.5743 13.576 39.3565 12.867Z"
                    fill="#AB6393" />
                </g>
                <path
                  d="M32.419 6.46066C32.5449 5.97231 34.3549 6.80069 36.2835 8.01251C36.2728 7.52417 36.2008 6.98879 36.0677 6.42087C33.0091 4.50004 30.0945 3.04585 28.8135 2.94818C29.0186 3.93573 29.4108 5.02456 29.9829 6.11339C31.2999 8.62385 33.1638 10.3421 34.5492 10.4759C33.0199 8.97835 32.2283 7.21307 32.4226 6.46066H32.419Z"
                  fill="#9998A9" />
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M35.1461 9.22058C35.1821 8.73224 36.9956 9.17718 39.0359 9.96938C36.5422 7.94003 32.6057 5.72981 32.4186 6.46052C32.1271 7.58553 34.0558 11.0112 37.3806 12.3605C35.9521 11.2355 35.0957 9.90427 35.1461 9.22058Z"
                    fill="#AB6393" />
                </g>
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M33.7576 34.6327C35.7798 27.8682 44.1171 33.0519 42.7605 37.9752C40.5548 45.9696 29.9218 50.8133 23.3003 48.4439C22.7792 48.093 30.1197 46.8016 33.7576 34.6327Z"
                    fill="#CDB6BD" />
                </g>
                <g style="mix-blend-mode: soft-light">
                  <path
                    d="M38.5291 46.4037C33.2504 51.4499 24.8663 54.8467 14.5968 50.1368C10.286 48.1617 8.77473 47.0512 6.17676 46.5267C11.218 51.8876 18.796 54.6188 26.5323 53.1031C31.3217 52.1662 35.4453 49.7425 38.5291 46.4037Z"
                    fill="#8690A2" />
                </g>
                <path
                  d="M42.897 16.383C34.5201 14.9361 28.9248 6.67397 28.493 2.95892C28.3023 2.99148 28.1835 3.08191 28.144 3.23746C27.4387 5.96858 33.1096 15.305 42.3536 16.3613C42.6739 16.3975 42.9689 16.4228 43.2388 16.4373C43.1273 16.4192 43.0193 16.4047 42.897 16.3866V16.383Z"
                  fill="#9998A9" />
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M42.9586 32.8203C42.6959 34.1407 37.374 29.4779 38.2052 27.2098C39.0364 24.9417 43.9013 28.049 42.9586 32.8203Z"
                    fill="#CDB6BD" />
                </g>
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M25.085 18.5173C34.4297 19.1214 39.489 22.3698 39.489 22.3698C35.1746 20.2501 30.3061 19.0816 25.085 18.5173Z"
                    fill="#CDB6BD" />
                </g>
                <g style="mix-blend-mode: screen" opacity="0.5">
                  <path
                    d="M27.8491 5.87094L29.0329 8.215C29.0329 8.215 27.8275 11.0257 27.0538 10.5554C26.2838 10.0852 27.8491 5.87094 27.8491 5.87094Z"
                    fill="#8690A2" />
                </g>
                <path
                  d="M34.4805 10.4108C34.4805 10.4108 38.3235 1.92082 39.5505 0.929659C40.7775 -0.0615026 44.3002 3.83442 47.0673 6.14954C49.8344 8.46466 53.2132 3.89591 53.2132 3.89591C53.2132 3.89591 56.5848 3.53779 57.1821 7.40477C57.1821 7.40477 53.0981 12.1906 49.1435 11.0836C45.189 9.97673 42.5191 5.83844 41.5008 5.20902C40.4824 4.5796 37.8485 12.6174 37.8485 12.6174C36.5279 12.2412 35.3764 11.5648 34.4805 10.4108Z"
                  fill="url(#paint5_linear_298_7875)" />
                <path
                  d="M41.9576 5.59236C41.9216 4.46735 41.6661 2.71292 41.3387 1.26959C41.2163 1.19362 41.0976 1.12489 40.9824 1.06702C41.3063 2.438 41.551 4.15988 41.6229 5.29573C41.7237 5.3717 41.8316 5.47299 41.9576 5.59236Z"
                  fill="url(#paint6_linear_298_7875)" />
                <path
                  d="M38.8522 9.80303C38.8918 9.69812 38.9313 9.59322 38.9745 9.48832C38.1613 9.10849 36.9271 8.71058 35.2827 8.68164C35.2287 8.7974 35.1783 8.90592 35.1279 9.01082C36.7975 9.02167 38.0462 9.42682 38.8522 9.80303Z"
                  fill="url(#paint7_linear_298_7875)" />
                <path
                  d="M37.784 3.6535C37.73 3.75479 37.676 3.85608 37.6221 3.95736C38.3525 4.7966 39.2845 5.64668 40.4143 6.25802C40.4683 6.16035 40.5259 6.0663 40.5799 5.97586C39.4428 5.36452 38.5109 4.49635 37.7876 3.6535H37.784Z"
                  fill="url(#paint8_linear_298_7875)" />
                <path
                  d="M55.3187 9.15918C55.4014 9.08683 55.4842 9.01449 55.5705 8.94214C53.6814 8.69254 51.9758 7.38305 51.9147 5.29944C51.8283 5.36817 51.7419 5.4369 51.6592 5.50563C51.7779 7.79905 53.4907 9.03619 55.3151 9.1628L55.3187 9.15918Z"
                  fill="url(#paint9_linear_298_7875)" />
                <path
                  d="M36.6289 5.89267C37.8739 6.07354 39.1009 6.70658 39.9249 7.21663C39.9717 7.11534 40.0221 7.01406 40.0689 6.91639C39.2449 6.40634 38.0394 5.78415 36.7836 5.58157C36.7333 5.68648 36.6793 5.78776 36.6289 5.89267Z"
                  fill="url(#paint10_linear_298_7875)" />
                <path
                  d="M43.6423 3.07845C43.5524 2.99887 43.4624 2.91929 43.3725 2.84332C43.0126 3.9213 42.6888 5.17292 42.624 6.2943C42.7248 6.40282 42.8291 6.51496 42.9371 6.63434C42.9479 5.52742 43.2717 4.21793 43.6423 3.08207V3.07845Z"
                  fill="url(#paint11_linear_298_7875)" />
                <path
                  d="M49.5899 6.68842C49.4855 6.71735 49.3776 6.74268 49.2732 6.76076C48.7767 8.52966 49.3596 9.9947 50.7629 11.2318C50.8745 11.2246 50.9824 11.2101 51.094 11.1957C49.5539 9.87894 48.9494 8.39582 49.5899 6.69203V6.68842Z"
                  fill="url(#paint12_linear_298_7875)" />
                <path
                  d="M47.06 10.1828C46.6678 8.94931 46.7793 7.49513 47.6393 6.52567C47.5422 6.47503 47.445 6.42076 47.3479 6.35565C46.5598 7.39384 46.4231 8.77568 46.7289 9.98027C46.8369 10.049 46.9484 10.1177 47.06 10.1792V10.1828Z"
                  fill="url(#paint13_linear_298_7875)" />
                <path
                  d="M44.9618 4.27218C44.8755 4.1926 44.7891 4.11663 44.7064 4.03705C44.3609 5.13311 44.253 6.63071 44.2422 7.97999C44.3465 8.08128 44.4581 8.18618 44.566 8.28747C44.5588 6.93457 44.6416 5.38633 44.9618 4.27218Z"
                  fill="url(#paint14_linear_298_7875)" />
                <g style="mix-blend-mode: multiply" opacity="0.3">
                  <path
                    d="M48.7981 8.89508C46.8802 8.16799 43.6453 5.35005 41.8714 3.71499C41.2273 3.12174 40.1982 3.29538 39.7808 4.0695C38.5501 6.35206 36.3588 10.3746 36.1609 10.465C36.0385 10.5229 35.3513 10.3818 34.5956 10.1575C34.5236 10.3167 34.4805 10.4108 34.4805 10.4108C35.3764 11.5611 36.5315 12.2412 37.8485 12.6174C37.8485 12.6174 40.4824 4.58316 41.5008 5.20897C42.5191 5.8384 45.1926 9.97668 49.1435 11.0836C53.0981 12.1905 57.1821 7.40472 57.1821 7.40472C57.0202 6.37015 56.664 5.63944 56.225 5.12215C54.2387 6.87297 50.7016 9.61856 48.7945 8.89508H48.7981Z"
                    fill="#A42F55" />
                </g>
                <path
                  d="M53.2163 3.89591C52.655 4.42043 55.0298 8.62744 57.1852 7.40477C57.0125 3.4148 53.2163 3.89591 53.2163 3.89591Z"
                  fill="url(#paint15_linear_298_7875)" />
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M14.7475 49.8222C6.45703 43.6039 7.00757 32.853 7.00757 32.853C7.95032 39.5343 9.71709 45.6983 14.7475 49.8222Z"
                    fill="#CDB6BD" />
                </g>
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M5.00684 38.4924C7.98263 41.9036 11.2103 43.4048 13.909 44.6239C9.45434 42.3124 5.00684 38.4924 5.00684 38.4924Z"
                    fill="#CDB6BD" />
                </g>
                <g style="mix-blend-mode: multiply">
                  <path
                    d="M18.9072 21.8995C34.5994 19.248 42.4293 24.902 42.4293 24.902C35.2651 21.5161 27.4028 20.713 18.9072 21.8995Z"
                    fill="#CDB6BD" />
                </g>
              </g>
              <defs>
                <linearGradient id="paint0_linear_298_7875" x1="37.8415" y1="45.2244" x2="4.6668" y2="15.6658"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#543E55" />
                  <stop offset="0.39" stop-color="#5E4F6A" />
                  <stop offset="1" stop-color="#6D6887" />
                </linearGradient>
                <linearGradient id="paint1_linear_298_7875" x1="41.8534" y1="19.7456" x2="29.3009" y2="8.16457"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#543E55" />
                  <stop offset="0.39" stop-color="#5E4F6A" />
                  <stop offset="1" stop-color="#6D6887" />
                </linearGradient>
                <linearGradient id="paint2_linear_298_7875" x1="37.6828" y1="15.9075" x2="48.7834" y2="30.3092"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#543E55" />
                  <stop offset="0.39" stop-color="#5E4F6A" />
                  <stop offset="1" stop-color="#6D6887" />
                </linearGradient>
                <linearGradient id="paint3_linear_298_7875" x1="39.7168" y1="27.9804" x2="35.4068" y2="-0.391406"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#412842" />
                  <stop offset="0.06" stop-color="#462F48" />
                  <stop offset="0.7" stop-color="#82788F" />
                  <stop offset="1" stop-color="#9A96AB" />
                </linearGradient>
                <linearGradient id="paint4_linear_298_7875" x1="35.6457" y1="5.94307" x2="54.4748" y2="33.1506"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#412842" />
                  <stop offset="0.06" stop-color="#462F48" />
                  <stop offset="0.7" stop-color="#82788F" />
                  <stop offset="1" stop-color="#9A96AB" />
                </linearGradient>
                <linearGradient id="paint5_linear_298_7875" x1="50.5605" y1="17.8566" x2="41.2011" y2="-0.28637"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#D4652C" />
                  <stop offset="1" stop-color="#FF9500" />
                </linearGradient>
                <linearGradient id="paint6_linear_298_7875" x1="44.113" y1="13.5466" x2="40.4006" y2="-0.782608"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint7_linear_298_7875" x1="38.5243" y1="14.9945" x2="34.8119" y2="0.66534"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint8_linear_298_7875" x1="41.4742" y1="14.2292" x2="37.7618" y2="-0.100018"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint9_linear_298_7875" x1="52.6742" y1="3.61513" x2="56.3859" y2="17.9407"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint10_linear_298_7875" x1="40.4234" y1="14.5012" x2="36.7111" y2="0.172033"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint11_linear_298_7875" x1="45.3249" y1="13.2322" x2="41.6125" y2="-1.09694"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint12_linear_298_7875" x1="50.6198" y1="11.86" x2="46.9074" y2="-2.46919"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint13_linear_298_7875" x1="48.2672" y1="12.4716" x2="44.5548" y2="-1.85753"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint14_linear_298_7875" x1="46.3533" y1="12.9643" x2="42.6417" y2="-1.3613"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D0034" />
                  <stop offset="0.26" stop-color="#AB0B27" />
                  <stop offset="0.66" stop-color="#BA171A" />
                  <stop offset="0.98" stop-color="#C01C16" />
                </linearGradient>
                <linearGradient id="paint15_linear_298_7875" x1="56.8132" y1="11.9668" x2="56.0881" y2="9.20887"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#D4652C" />
                  <stop offset="1" stop-color="#FF9500" />
                </linearGradient>
                <clipPath id="clip0_298_7875">
                  <rect width="57.0546" height="52.7486" fill="white" transform="translate(0.130859 0.770508)" />
                </clipPath>
              </defs>
            </svg>

            <div v-if="isTileRevealed" class="mine-text">BOOM</div>
          </div>
        </div>
        <div class="inner-back">
          <button v-on:click="minesRevealTile()" v-bind:class="{
            'button-reveal': true,
            'button-active': minesGame !== null,
          }" v-bind:disabled="socketSendLoading !== null ||
              minesGame === null ||
              minesGame.state === 'completed'
              ">
            <!-- <img src="@/assets/img/mini-logo.png" alt="tiles-logo"> -->
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "MinesTile",
  props: ["tile"],
  methods: {
    ...mapActions(["notificationShow", "minesSendRevealSocket"]),
    minesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    minesRevealTile() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      if (this.minesGame === null) {
        this.notificationShow({
          type: "error",
          message: "You have no running mines game at the moment.",
        });
        return;
      }

      const data = { tile: this.tile };
      this.minesSendRevealSocket(data);
    },
    minesFactorialNumber(number) {
      let value = number;
      for (let i = number; i > 1; i--) {
        value = value * (i - 1);
      }
      return value;
    },
  },
  computed: {
    ...mapGetters(["socketSendLoading", "authUser", "minesGame"]),
    minesGetRevealedTile() {
      let revealed = null;

      // if (this.minesGame.state === 'completed' && this.minesGame.deck[this.tile] === 'mine') {
      if (this.minesGame.state === "completed") {
        revealed = this.minesGame.deck[this.tile];
      } else {
        const index = this.minesGame.revealed.findIndex(
          (element) => element.tile === this.tile
        );
        if (index !== -1) {
          revealed = this.minesGame.revealed[index].value;
        }
      }

      return revealed;
    },
    minesGetTilePayout() {
      const index = this.minesGame.revealed.findIndex(
        (element) => element.tile === this.tile
      );

      const first =
        25 === index + 1
          ? 1
          : this.minesFactorialNumber(25) /
          (this.minesFactorialNumber(index + 1) *
            this.minesFactorialNumber(25 - (index + 1)));
      const second =
        25 - this.minesGame.minesCount === index + 1
          ? 1
          : this.minesFactorialNumber(25 - this.minesGame.minesCount) /
          (this.minesFactorialNumber(index + 1) *
            this.minesFactorialNumber(
              25 - this.minesGame.minesCount - (index + 1)
            ));

      let multiplier = 0.95 * (first / second);
      multiplier = multiplier < 1 ? 1 : multiplier;

      return Math.floor(this.minesGame.amount * multiplier);
    },
    minesGetWinMultiplier() {
      let multiplier = 0;
      const index = this.minesGame.revealed.findIndex(
        (element) => element.tile === this.tile
      );
      const first =
        25 === index + 1
          ? 1
          : this.minesFactorialNumber(25) /
          (this.minesFactorialNumber(index + 1) *
            this.minesFactorialNumber(25 - (index + 1)));
      const second =
        25 - this.minesGame.minesCount === index + 1
          ? 1
          : this.minesFactorialNumber(25 - this.minesGame.minesCount) /
          (this.minesFactorialNumber(index + 1) *
            this.minesFactorialNumber(
              25 - this.minesGame.minesCount - (index + 1)
            ));

      multiplier = 0.95 * (first / second);
      multiplier = multiplier < 1 ? 1.01 : multiplier;
      multiplier = Math.round(multiplier * 100) / 100;

      return multiplier;
    },
    isTileRevealed() {
      const index = this.minesGame.revealed.findIndex(
        (element) => element.tile === this.tile
      );
      return index !== -1;
    },
  },
};
</script>

<style scoped>
.mines-tile {
  width: 90px;
  height: 90px;
  width: 100%;
  height: 100%;
  perspective: 1000px;
}

.mines-tile .tile-inner {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transform: rotateY(-180deg);
}

.mines-tile.tile-completed .tile-inner,
.mines-tile.tile-revealed .tile-inner {
  transform: rotateY(0deg);
  animation: tile-reveal-cffb6eec 0.4s linear forwards;
}

@keyframes tile-reveal-cffb6eec {
  0% {
    transform: rotateY(-180deg);
  }

  50% {
    transform: rotateY(-180deg);
  }

  to {
    transform: rotateY(0deg);
  }
}

.mines-tile .inner-back,
.mines-tile .inner-front {
  width: 100%;
  height: 100%;
  position: absolute;
  backface-visibility: hidden;
}

.mines-tile .inner-front {
  width: 100%;
  height: 100%;
  opacity: 0.6;
  transition: all 0.3s ease;
}

.mines-tile.tile-revealed .inner-front {
  opacity: 1;
}

.mines-tile .front-coin {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 20%;
  /* background: linear-gradient(135deg, #c5a803, #b86908); */
  border-style: inset;
  opacity: 1;
}

.mines-tile .front-coin img {
  width: 80px;
}

.mines-tile .coin-multiplier {
  width: 62px;
  height: 29px;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  border-radius: 5px;

  background: linear-gradient(180deg,
      #2ed57399 0%,
      #2ed57366 100%);
  backdrop-filter: blur(6px);
}

.mines-tile .multiplier-amount {
  font-size: 15px;
  font-weight: 300;
  color: #fff;
}

.mines-tile .multiplier-amount span {
  font-size: 18px;
  font-weight: 300;
  color: #fff;
}

.mines-tile .front-mine {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  background: #ff4757;
}

.mines-tile .front-mine img {
  width: 90px;
}

.mines-tile .mine-text {
  width: 72px;
  height: 29px;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(-15deg);
  border-radius: 5px;

  font-size: 15px;
  font-weight: 300;
  color: #ffffff;
  background: #1f1f1f;
}

.mines-tile .inner-back {
  width: 100%;
  height: 100%;
  transform: rotateY(-180deg);
}

.mines-tile .inner-back button.button-reveal {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 20%;
  background: #060606;

  cursor: not-allowed;
}

.mines-tile .inner-back button.button-reveal.button-active {
  opacity: 1;
  cursor: pointer;
}

.mines-tile .inner-back button.button-reveal img {
  width: 64px;
  height: 64px;
  mix-blend-mode: luminosity;
  transition: all 0.3s ease;
  opacity: 1;
}

.mines-tile .inner-back button.button-reveal.button-active:hover img {
  opacity: 0.1;
}

/* ---------- Mobile icon scaling ----------
 * On phones the 5x5 grid shrinks tile width to ~45-60px. The desktop
 * `width: 80px` coin and the intrinsic 58x54 bomb SVG overflow that, so
 * scale both to a percentage of the tile and cap at a sensible max. */
@container main (max-width: 768px) {
  .mines-tile .front-coin img {
    width: 65%;
    max-width: 56px;
    height: auto;
  }

  .mines-tile .front-mine svg {
    width: 65%;
    max-width: 48px;
    height: auto;
  }

  .mines-tile .coin-multiplier {
    width: 50px;
    height: 22px;
  }

  .mines-tile .multiplier-amount {
    font-size: 12px;
  }

  .mines-tile .multiplier-amount span {
    font-size: 14px;
  }

  .mines-tile .mine-text {
    width: 54px;
    height: 22px;
    font-size: 12px;
  }
}

@container main (max-width: 425px) {
  .mines-tile .front-coin img {
    width: 60%;
    max-width: 40px;
  }

  .mines-tile .front-mine svg {
    width: 60%;
    max-width: 36px;
  }
}
</style>
