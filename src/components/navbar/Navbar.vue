<template>
  <nav id="navbar" v-bind:class="{
    minimized: generalSidebarDesktopShow !== true,
  }">
    <div class="navbar-primary">
      <div class="navbar-left">
        <router-link to="/" class="link-logo">
          <img class="logo-icon" src="@/assets/img/logo.webp" />
          <img class="mobile-logo-icon" src="@/assets/img/icon-logo.webp" />
        </router-link>
        <!-- <router-link to="/rewards" class="router-link">
          <svg
            width="19"
            height="17"
            viewBox="0 0 19 17"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6.5625 1.31654C6.1481 1.31654 5.75067 1.48116 5.45764 1.77419C5.16462 2.06721 5 2.46464 5 2.87904C5 3.29344 5.16462 3.69087 5.45764 3.9839C5.75067 4.27692 6.1481 4.44154 6.5625 4.44154H8.125V8.19154H1.5625C1.1481 8.19154 0.750671 8.02692 0.457646 7.7339C0.16462 7.44087 0 7.04344 0 6.62904V6.00404C0 5.14071 0.7 4.44154 1.5625 4.44154H4.22333C3.81818 3.83967 3.66128 3.10451 3.78544 2.38968C3.9096 1.67485 4.3052 1.03565 4.88958 0.60565C5.47396 0.175649 6.2019 -0.0118845 6.9213 0.0822351C7.64071 0.176355 8.29591 0.544845 8.75 1.11071C9.20409 0.544845 9.85929 0.176355 10.5787 0.0822351C11.2981 -0.0118845 12.026 0.175649 12.6104 0.60565C13.1948 1.03565 13.5904 1.67485 13.7146 2.38968C13.8387 3.10451 13.6818 3.83967 13.2767 4.44154H16.5625C17.425 4.44154 18.125 5.14154 18.125 6.00404V6.62904C18.125 7.49238 17.425 8.19154 16.5625 8.19154H9.375V4.44154H10.9375C11.2465 4.44154 11.5486 4.3499 11.8056 4.17821C12.0625 4.00652 12.2628 3.76249 12.3811 3.47699C12.4993 3.19148 12.5303 2.87731 12.47 2.57421C12.4097 2.27112 12.2609 1.99271 12.0424 1.77419C11.8238 1.55567 11.5454 1.40685 11.2423 1.34657C10.9392 1.28628 10.6251 1.31722 10.3396 1.43548C10.054 1.55374 9.81002 1.75401 9.63833 2.01096C9.46664 2.26792 9.375 2.57001 9.375 2.87904V4.44154H8.125V2.87904C8.125 2.01571 7.425 1.31654 6.5625 1.31654ZM8.125 9.44154H1.25V15.0665C1.25 15.5638 1.44754 16.0407 1.79917 16.3924C2.15081 16.744 2.62772 16.9415 3.125 16.9415H8.125V9.44154ZM9.375 9.44154V16.9415H15C15.4973 16.9415 15.9742 16.744 16.3258 16.3924C16.6775 16.0407 16.875 15.5638 16.875 15.0665V9.44154H9.375Z"
              fill="url(#paint0_linear_103_962)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_103_962"
                x1="9.0625"
                y1="0.0584602"
                x2="9.0625"
                y2="16.9415"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
            </defs>
          </svg>

          <div class="text">Rewards</div>
        </router-link>
        <router-link to="/leaderboard" class="router-link">
          <svg
            width="18"
            height="19"
            viewBox="0 0 18 19"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill-rule="evenodd"
              clip-rule="evenodd"
              d="M3.43001 1.68417V2.39917C2.56751 2.5225 1.71418 2.67417 0.870848 2.85167C0.713022 2.88511 0.574241 2.97828 0.483536 3.1117C0.392832 3.24511 0.357231 3.40844 0.384181 3.5675C0.594654 4.80419 1.21231 5.93509 2.13903 6.78059C3.06576 7.62609 4.24843 8.1377 5.49918 8.23417C6.16505 8.77836 6.94715 9.16214 7.78501 9.35583C7.70539 10.3017 7.38619 11.2117 6.85751 12H6.24168C5.37835 12 4.67918 12.7 4.67918 13.5625V15.75H4.05418C3.5569 15.75 3.07999 15.9475 2.72836 16.2992C2.37673 16.6508 2.17918 17.1277 2.17918 17.625C2.17918 17.97 2.45918 18.25 2.80418 18.25H15.3042C15.4699 18.25 15.6289 18.1842 15.7461 18.0669C15.8633 17.9497 15.9292 17.7908 15.9292 17.625C15.9292 17.1277 15.7316 16.6508 15.38 16.2992C15.0284 15.9475 14.5515 15.75 14.0542 15.75H13.4292V13.5625C13.4292 12.6992 12.7292 12 11.8667 12H11.2508C10.7224 11.2116 10.4035 10.3016 10.3242 9.35583C11.1621 9.16189 11.9442 8.77783 12.61 8.23333C13.8609 8.13705 15.0438 7.62552 15.9707 6.78C16.8976 5.93449 17.5153 4.80348 17.7258 3.56667C17.7525 3.40761 17.7167 3.2444 17.6259 3.11115C17.535 2.9779 17.3962 2.88492 17.2383 2.85167C16.3908 2.67263 15.5376 2.52171 14.68 2.39917V1.68333C14.6799 1.5309 14.6242 1.38374 14.5232 1.26956C14.4222 1.15537 14.283 1.08203 14.1317 1.06333C12.4473 0.853652 10.7516 0.748728 9.05418 0.749166C7.33501 0.749166 5.64085 0.855833 3.97668 1.06333C3.82555 1.08222 3.68651 1.15564 3.5857 1.26981C3.48488 1.38397 3.42922 1.53102 3.42918 1.68333L3.43001 1.68417ZM3.43001 3.875C3.43001 4.87167 3.69001 5.80833 4.14418 6.62C3.5809 6.36741 3.07724 5.99882 2.66613 5.5383C2.25501 5.07779 1.94568 4.53571 1.75835 3.9475C2.31337 3.8398 2.87074 3.7445 3.43001 3.66167V3.875ZM14.68 3.875V3.66167C15.2417 3.745 15.7992 3.84 16.3517 3.9475C16.1644 4.53574 15.8551 5.07783 15.444 5.53835C15.0328 5.99888 14.5292 6.36745 13.9658 6.62C14.4355 5.78145 14.6815 4.83612 14.68 3.875Z"
              fill="url(#paint0_linear_103_966)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_103_966"
                x1="9.05493"
                y1="0.749165"
                x2="9.05493"
                y2="18.25"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
            </defs>
          </svg>

          <div class="text">Weekly Tournament</div>
        </router-link>
        <router-link class="router-link" to="/affiliates">
          <svg
            width="21"
            height="21"
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g clip-path="url(#clip0_103_969)">
              <path
                d="M4.71004 10.5001C4.71004 9.49265 4.76482 8.50423 4.86839 7.55266C1.85118 8.26358 0.126613 9.51184 0.125061 10.4989C0.125061 10.4993 0.125061 10.4998 0.125061 10.5001C0.125061 10.5005 0.125061 10.5011 0.125061 10.5014C0.126613 11.4876 1.85118 12.7367 4.86839 13.4471C4.76487 12.4952 4.71004 11.5076 4.71004 10.5001Z"
                fill="url(#paint0_linear_103_969)"
              />
              <path
                d="M5.1722 15.4526C4.02119 15.2258 2.9565 14.9183 2.02125 14.5371C1.54684 14.3441 1.11468 14.1344 0.724304 13.9102C1.7341 16.6854 3.93957 18.891 6.71463 19.9008C6.49059 19.5106 6.28115 19.078 6.08785 18.6034C5.70627 17.668 5.39952 16.6035 5.1722 15.4526Z"
                fill="url(#paint1_linear_103_969)"
              />
              <path
                d="M15.0775 5.54691C16.2288 5.7744 17.2933 6.08115 18.2287 6.46239C18.7031 6.65603 19.1353 6.86564 19.5256 7.08928C18.5159 4.31463 16.3104 2.10921 13.535 1.0993C13.7594 1.48933 13.969 1.9219 14.1622 2.39613C14.5434 3.33144 14.8507 4.3963 15.0775 5.54691Z"
                fill="url(#paint2_linear_103_969)"
              />
              <path
                d="M13.072 5.2435C12.3613 2.2248 11.1116 0.5 10.125 0.5C9.13803 0.5 7.8889 2.2248 7.17798 5.2435C8.12932 5.13941 9.11757 5.08521 10.125 5.08521C11.1324 5.08521 12.1206 5.13941 13.072 5.2435Z"
                fill="url(#paint3_linear_103_969)"
              />
              <path
                d="M5.1722 5.54691C5.39946 4.3963 5.70627 3.33144 6.0878 2.39613C6.28109 1.9219 6.49053 1.48939 6.71457 1.0993C3.93957 2.10921 1.7341 4.31457 0.724304 7.08928C1.11468 6.86559 1.5469 6.65603 2.02125 6.46239C2.95656 6.08115 4.02119 5.7744 5.1722 5.54691Z"
                fill="url(#paint4_linear_103_969)"
              />
              <path
                d="M15.3817 7.55266C15.485 8.50429 15.54 9.49265 15.54 10.5001C15.54 11.5076 15.485 12.4952 15.3817 13.4471C18.3987 12.7366 20.1233 11.4876 20.1249 10.5014C20.1249 10.501 20.1249 10.5004 20.1249 10.5001C20.1249 10.4997 20.1249 10.4992 20.1249 10.4989C20.1233 9.51184 18.3987 8.26358 15.3817 7.55266Z"
                fill="url(#paint5_linear_103_969)"
              />
              <path
                d="M15.0775 15.4526C14.8507 16.6034 14.5434 17.668 14.1622 18.6033C13.969 19.078 13.7594 19.5105 13.535 19.9007C16.3104 18.891 18.5159 16.6854 19.5256 13.9101C19.1353 14.1343 18.7031 14.3441 18.2287 14.537C17.2933 14.9183 16.2289 15.2258 15.0775 15.4526Z"
                fill="url(#paint6_linear_103_969)"
              />
              <path
                d="M7.17798 15.7566C7.8889 18.7748 9.13808 20.4999 10.125 20.4999C11.1116 20.4999 12.3612 18.7747 13.072 15.7566C12.1205 15.8599 11.1324 15.915 10.125 15.915C9.11757 15.915 8.12932 15.8599 7.17798 15.7566Z"
                fill="url(#paint7_linear_103_969)"
              />
              <path
                d="M13.4268 7.19843C12.4213 7.06578 11.3179 6.98997 10.1251 6.98997C8.93231 6.98997 7.82894 7.06578 6.8234 7.19843C6.69103 8.20397 6.61499 9.30734 6.61499 10.5001C6.61499 11.6927 6.69103 12.7961 6.8234 13.8014C7.82894 13.9343 8.93231 14.0102 10.1251 14.0102C11.3179 14.0102 12.4213 13.9343 13.4268 13.8014C13.5592 12.7961 13.6352 11.6927 13.6352 10.5001C13.6352 9.30734 13.5591 8.20397 13.4268 7.19843Z"
                fill="url(#paint8_linear_103_969)"
              />
            </g>
            <defs>
              <linearGradient
                id="paint0_linear_103_969"
                x1="2.49672"
                y1="7.55266"
                x2="2.49672"
                y2="13.4471"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint1_linear_103_969"
                x1="3.71947"
                y1="13.9102"
                x2="3.71947"
                y2="19.9008"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint2_linear_103_969"
                x1="16.5303"
                y1="1.0993"
                x2="16.5303"
                y2="7.08928"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint3_linear_103_969"
                x1="10.125"
                y1="0.5"
                x2="10.125"
                y2="5.2435"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint4_linear_103_969"
                x1="3.71944"
                y1="1.0993"
                x2="3.71944"
                y2="7.08928"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint5_linear_103_969"
                x1="17.7533"
                y1="7.55266"
                x2="17.7533"
                y2="13.4471"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint6_linear_103_969"
                x1="16.5303"
                y1="13.9101"
                x2="16.5303"
                y2="19.9007"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint7_linear_103_969"
                x1="10.125"
                y1="15.7566"
                x2="10.125"
                y2="20.4999"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient
                id="paint8_linear_103_969"
                x1="10.1251"
                y1="6.98997"
                x2="10.1251"
                y2="14.0102"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <clipPath id="clip0_103_969">
                <rect
                  width="20"
                  height="20"
                  fill="white"
                  transform="translate(0.125 0.5)"
                />
              </clipPath>
            </defs>
          </svg>
          <div class="text">Affiliates</div>
        </router-link> -->
      </div>
      <div class="navbar-middle">
        <router-link to="/leaderboard" class="router-link leaderboard-active" v-if="!leaderboardFinished">
          <svg width="24" height="24" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M3.43001 1.68417V2.39917C2.56751 2.5225 1.71418 2.67417 0.870848 2.85167C0.713022 2.88511 0.574241 2.97828 0.483536 3.1117C0.392832 3.24511 0.357231 3.40844 0.384181 3.5675C0.594654 4.80419 1.21231 5.93509 2.13903 6.78059C3.06576 7.62609 4.24843 8.1377 5.49918 8.23417C6.16505 8.77836 6.94715 9.16214 7.78501 9.35583C7.70539 10.3017 7.38619 11.2117 6.85751 12H6.24168C5.37835 12 4.67918 12.7 4.67918 13.5625V15.75H4.05418C3.5569 15.75 3.07999 15.9475 2.72836 16.2992C2.37673 16.6508 2.17918 17.1277 2.17918 17.625C2.17918 17.97 2.45918 18.25 2.80418 18.25H15.3042C15.4699 18.25 15.6289 18.1842 15.7461 18.0669C15.8633 17.9497 15.9292 17.7908 15.9292 17.625C15.9292 17.1277 15.7316 16.6508 15.38 16.2992C15.0284 15.9475 14.5515 15.75 14.0542 15.75H13.4292V13.5625C13.4292 12.6992 12.7292 12 11.8667 12H11.2508C10.7224 11.2116 10.4035 10.3016 10.3242 9.35583C11.1621 9.16189 11.9442 8.77783 12.61 8.23333C13.8609 8.13705 15.0438 7.62552 15.9707 6.78C16.8976 5.93449 17.5153 4.80348 17.7258 3.56667C17.7525 3.40761 17.7167 3.2444 17.6259 3.11115C17.535 2.9779 17.3962 2.88492 17.2383 2.85167C16.3908 2.67263 15.5376 2.52171 14.68 2.39917V1.68333C14.6799 1.5309 14.6242 1.38374 14.5232 1.26956C14.4222 1.15537 14.283 1.08203 14.1317 1.06333C12.4473 0.853652 10.7516 0.748728 9.05418 0.749166C7.33501 0.749166 5.64085 0.855833 3.97668 1.06333C3.82555 1.08222 3.68651 1.15564 3.5857 1.26981C3.48488 1.38397 3.42922 1.53102 3.42918 1.68333L3.43001 1.68417ZM3.43001 3.875C3.43001 4.87167 3.69001 5.80833 4.14418 6.62C3.5809 6.36741 3.07724 5.99882 2.66613 5.5383C2.25501 5.07779 1.94568 4.53571 1.75835 3.9475C2.31337 3.8398 2.87074 3.7445 3.43001 3.66167V3.875ZM14.68 3.875V3.66167C15.2417 3.745 15.7992 3.84 16.3517 3.9475C16.1644 4.53574 15.8551 5.07783 15.444 5.53835C15.0328 5.99888 14.5292 6.36745 13.9658 6.62C14.4355 5.78145 14.6815 4.83612 14.68 3.875Z"
              fill="url(#paint0_linear_103_966)" />
            <defs>
              <linearGradient id="paint0_linear_103_966" x1="9.05493" y1="0.749165" x2="9.05493" y2="18.25"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
            </defs>
          </svg>
          <div class="link-menu-item-inner-text">LEADERBOARD</div>
        </router-link>
        <div v-if="authUser.user !== null" class="info-level">
          <div class="level-info">
            <div class="info-progress">
              <div v-if="authUser.user !== null" class="progress-inner" v-bind:style="{
                width:
                  (100 / profileGetLevelBet) * profileGetLevelProgress + '%',
              }"></div>
            </div>
          </div>
          <div class="level-text">
            Current Level
            <div v-if="authUser.user !== null" class="text-value">
              <span>{{
                parseFloat(profileGetLevelProgress)
                  .toFixed(2)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }}
                /
              </span>
              <span class="text-target">{{
                parseFloat(profileGetLevelBet)
                  .toFixed(2)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }}</span>
              XP
            </div>
            <div v-if="authUser.user !== null" class="info-next">
              <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="5.00008" cy="3.50333" r="2.33333" fill="#FFC701" />
                <ellipse cx="5.00008" cy="9.53333" rx="4.08333" ry="2.33333" fill="#FFC701" />
              </svg>

              {{ profileGetLevel + 1 }}
            </div>
          </div>
        </div>
      </div>

      <div class="navbar-right">
        <!-- <button
          v-if="authUser.user === null"
          v-on:click="modalsSetShow('Login')"
          class="register"
        >
          Register
        </button> -->
        <AuthButton v-if="authUser.user === null" />
        <div v-else class="content-user">
          <div class="navbar-user">
            <div class="user-actions">
              <!-- <router-link to="/withdraw/crypto" class="link-withdraw"
                >WITHDRAW</router-link
              > -->

              <div class="user-balance">
                <!-- <img src="@/assets/img/coins.webp" alt="" /> -->
                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="8" cy="8.5" r="8" fill="url(#paint0_linear_103_993)" />
                  <path d="M8 4.5V12.5" stroke="#9D6B26" stroke-width="0.8" stroke-linecap="round" />
                  <path
                    d="M10 6.83339C10 5.91292 9.10457 5.16673 8 5.16673C6.89543 5.16673 6 5.91292 6 6.83339C6 7.75387 6.89543 8.50006 8 8.50006C9.10457 8.50006 10 9.24625 10 10.1667C10 11.0872 9.10457 11.8334 8 11.8334C6.89543 11.8334 6 11.0872 6 10.1667"
                    stroke="#9D6B26" stroke-width="0.8" stroke-linecap="round" />
                  <defs>
                    <linearGradient id="paint0_linear_103_993" x1="8" y1="0.5" x2="8" y2="16.5"
                      gradientUnits="userSpaceOnUse">
                      <stop stop-color="#9D6B26" />
                      <stop offset="1" stop-color="#3D2A14" />
                    </linearGradient>
                  </defs>
                </svg>

                <AmountNumber v-bind:amount="authUser.user.balance" />
              </div>
              <button v-on:click="modalsSetShow('Cashier')" class="link-deposit">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M14.5673 5.83569C14.5295 5.8333 14.4884 5.83332 14.4457 5.83334L14.4351 5.83334H12.7628C11.3843 5.83334 10.2049 6.91838 10.2049 8.33334C10.2049 9.7483 11.3843 10.8333 12.7628 10.8333H14.4351L14.4457 10.8333C14.4884 10.8334 14.5295 10.8334 14.5673 10.831C15.1272 10.7956 15.6224 10.3575 15.664 9.74548C15.6668 9.70535 15.6667 9.66209 15.6667 9.622L15.6667 9.61112V7.05556L15.6667 7.04468C15.6667 7.00459 15.6668 6.96133 15.664 6.9212C15.6224 6.3092 15.1272 5.87105 14.5673 5.83569ZM12.6145 9C12.9694 9 13.2571 8.70152 13.2571 8.33333C13.2571 7.96514 12.9694 7.66667 12.6145 7.66667C12.2596 7.66667 11.9719 7.96514 11.9719 8.33333C11.9719 8.70152 12.2596 9 12.6145 9Z" />
                  <path fill-rule="evenodd" clip-rule="evenodd"
                    d="M14.4453 11.8333C14.5447 11.8308 14.6199 11.9228 14.593 12.0185C14.4591 12.4935 14.2467 12.8983 13.9059 13.2392C13.407 13.7381 12.7743 13.9595 11.9927 14.0646C11.2332 14.1667 10.2628 14.1667 9.03765 14.1667H7.6291C6.40393 14.1667 5.4335 14.1667 4.67403 14.0646C3.89241 13.9595 3.25978 13.7381 2.76087 13.2392C2.26196 12.7403 2.04055 12.1076 1.93546 11.326C1.83336 10.5665 1.83336 9.59612 1.83337 8.37094V8.29572C1.83336 7.07055 1.83336 6.10013 1.93546 5.34065C2.04055 4.55904 2.26196 3.9264 2.76087 3.4275C3.25978 2.92859 3.89241 2.70718 4.67403 2.60209C5.4335 2.49998 6.40392 2.49999 7.6291 2.5L9.03765 2.5C10.2628 2.49999 11.2332 2.49998 11.9927 2.60209C12.7743 2.70718 13.407 2.92859 13.9059 3.4275C14.2467 3.76835 14.4591 4.17316 14.593 4.64812C14.6199 4.74384 14.5447 4.83591 14.4453 4.83334L12.7627 4.83334C10.8716 4.83334 9.20479 6.32727 9.20479 8.33334C9.20479 10.3394 10.8716 11.8333 12.7627 11.8333L14.4453 11.8333ZM5.16671 10.8333C4.89057 10.8333 4.66671 10.6095 4.66671 10.3333V6.33333C4.66671 6.05719 4.89057 5.83333 5.16671 5.83333C5.44285 5.83333 5.66671 6.05719 5.66671 6.33333V10.3333C5.66671 10.6095 5.44285 10.8333 5.16671 10.8333Z" />
                </svg>
                <div class="text">CASHIER</div>

                <!-- <div class="link-bonus">+35%</div> -->
              </button>
            </div>
            <!-- <NavbarCashier /> -->
            <NavbarUserDropdown />
          </div>
        </div>
      </div>
    </div>
    <div class="navbar-secondary">
      <div class="secondary-links">
        <button v-on:click="sidebarToggle()" class="bottom-nav-button">
          <svg viewBox="0 0 512 512" width="18" height="18">
            <path fill="url(#paint0_linear_103_963)"
              d="M40.421 296.421C18.132 296.421 0 278.289 0 256s18.132-40.421 40.421-40.421h431.158C493.868 215.579 512 233.711 512 256s-18.132 40.421-40.421 40.421zM40.421 107.789C18.132 107.789 0 89.658 0 67.368s18.132-40.421 40.421-40.421h431.158c22.289 0 40.421 18.132 40.421 40.421s-18.132 40.421-40.421 40.421zM40.421 485.053C18.132 485.053 0 466.921 0 444.632s18.132-40.421 40.421-40.421h431.158c22.289 0 40.421 18.132 40.421 40.421s-18.132 40.421-40.421 40.421z">
            </path>
          </svg>
          Menu
        </button>
        <router-link to="/rewards" class="bottom-nav-button">
          <svg width="20" height="18" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M6.5625 1.31654C6.1481 1.31654 5.75067 1.48116 5.45764 1.77419C5.16462 2.06721 5 2.46464 5 2.87904C5 3.29344 5.16462 3.69087 5.45764 3.9839C5.75067 4.27692 6.1481 4.44154 6.5625 4.44154H8.125V8.19154H1.5625C1.1481 8.19154 0.750671 8.02692 0.457646 7.7339C0.16462 7.44087 0 7.04344 0 6.62904V6.00404C0 5.14071 0.7 4.44154 1.5625 4.44154H4.22333C3.81818 3.83967 3.66128 3.10451 3.78544 2.38968C3.9096 1.67485 4.3052 1.03565 4.88958 0.60565C5.47396 0.175649 6.2019 -0.0118845 6.9213 0.0822351C7.64071 0.176355 8.29591 0.544845 8.75 1.11071C9.20409 0.544845 9.85929 0.176355 10.5787 0.0822351C11.2981 -0.0118845 12.026 0.175649 12.6104 0.60565C13.1948 1.03565 13.5904 1.67485 13.7146 2.38968C13.8387 3.10451 13.6818 3.83967 13.2767 4.44154H16.5625C17.425 4.44154 18.125 5.14154 18.125 6.00404V6.62904C18.125 7.49238 17.425 8.19154 16.5625 8.19154H9.375V4.44154H10.9375C11.2465 4.44154 11.5486 4.3499 11.8056 4.17821C12.0625 4.00652 12.2628 3.76249 12.3811 3.47699C12.4993 3.19148 12.5303 2.87731 12.47 2.57421C12.4097 2.27112 12.2609 1.99271 12.0424 1.77419C11.8238 1.55567 11.5454 1.40685 11.2423 1.34657C10.9392 1.28628 10.6251 1.31722 10.3396 1.43548C10.054 1.55374 9.81002 1.75401 9.63833 2.01096C9.46664 2.26792 9.375 2.57001 9.375 2.87904V4.44154H8.125V2.87904C8.125 2.01571 7.425 1.31654 6.5625 1.31654ZM8.125 9.44154H1.25V15.0665C1.25 15.5638 1.44754 16.0407 1.79917 16.3924C2.15081 16.744 2.62772 16.9415 3.125 16.9415H8.125V9.44154ZM9.375 9.44154V16.9415H15C15.4973 16.9415 15.9742 16.744 16.3258 16.3924C16.6775 16.0407 16.875 15.5638 16.875 15.0665V9.44154H9.375Z"
              fill="url(#paint0_linear_103_963)" />
            <defs>
              <linearGradient id="paint0_linear_103_963" x1="9.0625" y1="0.0584602" x2="9.0625" y2="16.9415"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
            </defs>
          </svg>
          Rewards
        </router-link>

        <!-- <router-link to="/rewards" class="bottom-nav-button"><button v-on:click="hideSideChat()">
            <svg viewBox="0 0 16 16" width="18" height="18">
              <path fill="currentColor" fill-rule="evenodd"
                d="M7.35 4.033 5.333 0H.667l2.866 5.733a6.636 6.636 0 0 1 3.817-1.7Zm1.3 0L10.667 0h4.666l-2.866 5.733a6.636 6.636 0 0 0-3.817-1.7Zm-3.613 2.2a5.333 5.333 0 1 1 5.926 8.868 5.333 5.333 0 0 1-5.926-8.869ZM8 12.254l1.567.824-.3-1.746 1.269-1.236-1.752-.254L8 8.255l-.781 1.588-1.752.254 1.266 1.236-.3 1.746L8 12.255Z"
                clip-rule="evenodd"></path>
            </svg>
            Rewards
          </button>
        </router-link> -->
        <router-link to="/" class="bottom-nav-button">
          <button v-on:click="hideSideChat()">
            <svg width="22" height="18" viewBox="0 0 22 17" fill="none" xmlns="http://www.w3.org/2000/svg" alt="icon">
              <path
                d="M21.9659 12.0719C21.9002 11.6121 21.8346 11.1358 21.7689 10.676C21.5882 9.34582 21.4568 7.9992 21.2269 6.669C20.6522 3.25318 17.7618 0.839111 14.3132 0.839111C12.3261 0.839111 10.3226 0.839111 8.33549 0.839111C7.94135 0.839111 7.5308 0.871956 7.15309 0.921222C4.2792 1.36462 1.86513 3.66373 1.38889 6.50478C1.09329 8.24553 0.879798 10.0027 0.633464 11.7599C0.518509 12.5974 0.534931 13.4185 0.945486 14.1904C1.63522 15.4877 2.76835 16.1118 4.19709 16.1446C5.59298 16.161 6.66042 15.5206 7.33373 14.2725C7.77713 13.4514 8.18769 12.5974 8.59824 11.7599C8.66393 11.6285 8.74604 11.5792 8.89384 11.5792C10.5032 11.5792 12.0962 11.5792 13.7056 11.5792C13.8534 11.5792 13.9355 11.6285 14.0012 11.7599C14.4117 12.5974 14.8058 13.4185 15.2492 14.2396C15.9061 15.4877 16.9572 16.1118 18.3366 16.161C18.468 16.161 18.5665 16.1446 18.6651 16.1446C20.7835 15.9804 22.2451 14.1904 21.9659 12.0719ZM18.8457 14.5845C17.8768 14.798 17.0557 14.4039 16.5959 13.5171C16.1032 12.5482 15.6105 11.5628 15.1343 10.5939C14.9536 10.2162 14.658 10.052 14.2475 10.052C12.2768 10.052 10.3226 10.0684 8.35191 10.052C7.95778 10.052 7.69502 10.2162 7.51438 10.5611C7.03813 11.5464 6.54546 12.5153 6.0528 13.4842C5.6094 14.3874 4.85398 14.7816 3.90149 14.6338C2.96542 14.486 2.24284 13.7798 2.12789 12.8438C2.09504 12.5317 2.16073 12.1869 2.19358 11.8748C2.42349 10.1669 2.62055 8.4426 2.91615 6.73469C3.32671 4.28778 5.59298 2.39922 8.07273 2.3828C9.14018 2.36638 10.2076 2.3828 11.2751 2.3828C12.2768 2.3828 13.2622 2.3828 14.2639 2.3828C16.9736 2.3828 19.1742 4.22209 19.6176 6.89891C19.9296 8.7382 20.1923 10.5775 20.4715 12.4332C20.6193 13.3693 19.8639 14.3546 18.8457 14.5845Z"
                fill="url(#paint0_linear_103_963)"></path>
              <path
                d="M8.91046 5.43749C8.69697 5.43749 8.48348 5.43749 8.23715 5.43749C8.23715 5.20758 8.23715 5.02693 8.23715 4.82987C8.23715 4.20582 7.9744 3.8938 7.46531 3.8938C6.95622 3.8938 6.70988 4.20582 6.70988 4.81344C6.70988 5.01051 6.70988 5.20758 6.70988 5.42107C6.47997 5.42107 6.26648 5.42107 6.053 5.42107C5.49464 5.42107 5.18262 5.68382 5.18262 6.17649C5.18262 6.66915 5.49464 6.94833 6.06942 6.94833C6.28291 6.94833 6.4964 6.94833 6.72631 6.94833C6.72631 7.17824 6.72631 7.39173 6.72631 7.60522C6.72631 8.18 7.00548 8.49202 7.49815 8.49202C7.99082 8.49202 8.25357 8.18 8.25357 7.60522C8.25357 7.39173 8.25357 7.19467 8.25357 6.96475C8.48348 6.96475 8.69697 6.96475 8.91046 6.96475C9.46882 6.96475 9.78084 6.702 9.78084 6.20933C9.76442 5.71667 9.4524 5.43749 8.91046 5.43749Z"
                fill="url(#paint0_linear_103_963)"></path>
              <path
                d="M15.1344 3.91016C14.6746 3.91016 14.3625 4.20576 14.3625 4.66558C14.3625 5.1254 14.6581 5.43742 15.118 5.43742C15.5778 5.43742 15.8898 5.1254 15.8898 4.682C15.8898 4.22218 15.5778 3.91016 15.1344 3.91016Z"
                fill="url(#paint0_linear_103_963)"></path>
              <path
                d="M13.5906 5.43726C13.1308 5.43726 12.8352 5.74928 12.8352 6.2091C12.8352 6.66892 13.1472 6.96452 13.6071 6.96452C14.0669 6.96452 14.3625 6.6525 14.3625 6.19268C14.3461 5.74928 14.034 5.43726 13.5906 5.43726Z"
                fill="url(#paint0_linear_103_963)"></path>
              <path
                d="M16.6615 5.43726C16.2017 5.43726 15.8896 5.73286 15.8896 6.19268C15.8896 6.6525 16.1852 6.96452 16.6451 6.96452C17.1049 6.96452 17.4169 6.66892 17.4169 6.2091C17.4169 5.7657 17.1213 5.43726 16.6615 5.43726Z"
                fill="url(#paint0_linear_103_963)"></path>
              <path
                d="M15.118 6.9646C14.6581 6.9646 14.3625 7.27662 14.3625 7.73644C14.3625 8.19627 14.6746 8.50829 15.1344 8.49187C15.5942 8.49187 15.8898 8.17984 15.8898 7.72002C15.8898 7.27662 15.5778 6.9646 15.118 6.9646Z"
                fill="url(#paint0_linear_103_963)"></path>
            </svg>
            <div>Games</div>
          </button>
        </router-link>
        <button v-on:click="chatToggle()" class="bottom-nav-button">
          <svg viewBox="0 0 16 16" width="18" height="18">
            <path fill="url(#paint0_linear_103_963)"
              d="M14 0H2C0.895 0 0 0.895 0 2V10C0 11.105 0.895 12 2 12H4V15.5C4 15.692 4.11 15.867 4.283 15.951C4.352 15.984 4.426 16 4.5 16C4.611 16 4.722 15.963 4.812 15.891L9.675 12H13.999C15.104 12 15.999 11.105 15.999 10V2C15.999 0.895 15.104 0 13.999 0H14Z">
            </path>
          </svg>
          Chat
        </button>
        <router-link to="/terms" class="bottom-nav-button">
          <button v-on:click="hideSideChat()">
            <svg viewBox="0 0 361.014 361.014" width="18" height="18">
              <path fill="url(#paint0_linear_103_963)"
                d="M331.035 126.94H318.01c-3.563 0-3.682-2.333-3.805-3.494C307.375 59.094 252.77 8.791 186.637 8.791h-12.26c-65.644 0-119.929 49.56-127.409 113.229-.191 1.631-.291 4.92-3.291 4.92H29.978C20.987 126.94 0 136.401 0 184.18v25.075c0 35.436 20.987 43.609 29.978 43.609h43.584c8.991 0 16.347-7.356 16.347-16.347v-93.23c0-8.991-7.356-16.347-16.347-16.347 0 0-2.052-.18-1.529-3.835 7.192-50.319 50.129-89.313 102.344-89.313h12.26c51.86 0 94.912 38.418 102.2 88.288.235 1.608 1.111 4.86-1.385 4.86-8.991 0-16.347 7.356-16.347 16.347v93.23c0 8.991 7.356 16.347 16.347 16.347h8.184c2.25 0 1.868 1.798 1.667 2.704-6.667 30.104-21.637 64.256-55.238 64.256h-24.889c-2.54 0-3.167-1.861-3.65-2.743-4.032-7.367-11.851-12.364-20.841-12.364h-22.933c-13.118 0-23.753 10.634-23.753 23.753s10.635 23.752 23.753 23.752h22.933c9.112 0 17.023-5.132 21.005-12.662.348-.658.633-2.026 3.321-2.026h25.054c22.823 0 53.365-11.341 69.259-65.373 1.694-5.758 3.068-11.496 4.187-17.026.154-.761.25-2.27 2.625-2.27h12.9c8.991 0 29.978-8.174 29.978-43.609v-25.075c-.001-47.099-20.988-57.241-29.979-57.241z">
              </path>
            </svg>
            TOS
          </button>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconChatGradient from "@/components/icons/IconChatGradient";
import IconNavbarGradient from "@/components/icons/IconNavbarGradient";
import IconHome from "@/components/icons/IconHome";
import IconUser from "@/components/icons/IconUser";
import IconVault from "@/components/icons/IconVault";
import IconRakeback from "@/components/icons/IconRakeback";
import IconAffiliates from "@/components/icons/IconAffiliates";
import IconLeaderboard from "@/components/icons/IconLeaderboard";
import IconSignOut from "@/components/icons/IconSignOut";
import IconCrash from "@/components/icons/IconCrash";
import IconBlackjack from "@/components/icons/IconBlackjack";
import IconRoll from "@/components/icons/IconRoll";
import IconDuels from "@/components/icons/IconDuels";
import AuthButton from "@/components/AuthButton";
import NavbarHomeDropdown from "@/components/navbar/NavbarHomeDropdown";
import NavbarCashier from "@/components/navbar/NavbarCashier";
import NavbarUserDropdown from "@/components/navbar/NavbarUserDropdown";
import AmountNumber from "@/components/AmountNumber";
import AvatarImage from "@/components/AvatarImage";
import { RouterLink } from "vue-router";

export default {
  name: "Navbar",
  components: {
    AvatarImage,
    IconChatGradient,
    IconNavbarGradient,
    IconHome,
    IconUser,
    IconVault,
    IconRakeback,
    IconAffiliates,
    IconLeaderboard,
    IconSignOut,
    IconCrash,
    IconBlackjack,
    IconRoll,
    IconDuels,
    AuthButton,
    NavbarHomeDropdown,
    NavbarCashier,
    NavbarUserDropdown,
    AmountNumber,
  },
  data() {
    return {
      navbarDropdown: false,
      leaderboardFinished: true,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "modalsSetShow",
      "generalSetSidebarMobile",
      "authLogoutUser",
      "generalSetSidebarDesktopShow",
      "generalSetSidebarMobileShow",
      "leaderboardGetDataSocket",
      "generalSetChatMobileShow",
      "adminCheckNewUsersSocket",
      "adminCheckNewDepositsSocket",
      "adminCheckNewWithdrawsSocket"
    ]),
    navbarVaultButton() {
      this.modalsSetShow("Vault");
      this.generalSetSidebarMobile(null);
    },
    navbarLogoutButton() {
      this.authLogoutUser();
    },
    navbarSetDropdown(value) {
      this.navbarDropdown = value;
    },
    sidebarToggle() {
      this.generalSetSidebarMobileShow(
        this.generalSidebarMobileShow === true ? false : true
      );
      this.generalSetChatMobileShow(false);
    },
    chatToggle() {
      this.generalSetSidebarMobileShow(false);
      this.generalSetChatMobileShow(this.generalChatMobileShow ? false : true);
    },
    hideSideChat() {
      this.generalSetChatMobileShow(false);
      this.generalSetSidebarMobileShow(false);
    },
    promoButton() {
      this.generalSetChatMobileShow(false);
      this.generalSetSidebarMobileShow(false);
      this.modalsSetShow('Claim');
    },
    adminCheckNewUsers() {
      this.adminCheckNewUsersSocket();
      if (this.authUser.user.fullrank === "fulladmin" && this.adminUnreadStats.unreadUsers > 0) {
        this.adminUnreadStats.unreadUsers = 0;
      }
      const targetPath = "/admin/users";
      if (this.$route.path !== targetPath) {
        this.$router.push({ path: targetPath });
      }
    },
    adminCheckNewDeposits() {
      this.adminCheckNewDepositsSocket();
      if (this.authUser.user.fullrank === "fulladmin" && this.adminUnreadStats.unreadDeposits > 0) {
        this.adminUnreadStats.unreadDeposits = 0;
      }
      const targetPath = "/admin/cryptotransactions";
      if (this.$route.path !== targetPath) {
        this.$router.push({ path: targetPath });
      }
    },
    adminCheckNewWithdraws() {
      this.adminCheckNewWithdrawsSocket();
      if (this.authUser.user.fullrank === "fulladmin" && this.adminUnreadStats.unreadWithdraws > 0) {
        this.adminUnreadStats.unreadWithdraws = 0;
      }
      const targetPath = "/admin/cashier";
      if (this.$route.path !== targetPath) {
        this.$router.push({ path: targetPath });
      }
    }
  },
  computed: {
    ...mapGetters([
      "generalSidebarMobile",
      "generalSidebarDesktopShow",
      "generalSidebarMobileShow",
      "generalChatMobileShow",
      "authUser",
      "leaderboardData",
      "adminUnreadStats"
    ]),
    profileGetLevel() {
      let level = Math.floor(
        Math.pow(this.authUser.user.xp / 1000 / 100, 1 / 3)
      );
      return level >= 100 ? 100 : level;
    },
    profileGetLevelColor() {
      let color = "";

      if (this.profileGetLevel >= 2 && this.profileGetLevel < 26) {
        color = "blue";
      } else if (this.profileGetLevel >= 26 && this.profileGetLevel < 51) {
        color = "green";
      } else if (this.profileGetLevel >= 51 && this.profileGetLevel < 76) {
        color = "orange";
      } else if (this.profileGetLevel >= 76 && this.profileGetLevel < 100) {
        color = "red";
      } else if (this.profileGetLevel >= 100) {
        color = "purple";
      }

      return color;
    },
    profileGetLevelBet() {
      return this.profileGetLevel >= 100
        ? 2970100
        : (Math.pow(this.profileGetLevel + 1, 3) -
          Math.pow(this.profileGetLevel, 3)) *
        100;
    },
    profileGetLevelProgress() {
      return (
        Math.floor(
          (this.profileGetLevel >= 100
            ? 2970100 * 1000
            : this.authUser.user.xp -
            Math.pow(this.profileGetLevel, 3) * 100 * 1000) / 10
        ) / 100
      );
    },
  },

  mounted() {
    // Get the query parameter 'a' using Vue Router
    if (this.$route && this.$route.query) {
      this.queryValue = this.$route.query.ref || 'No value provided';
      if (this.queryValue != 'No value provided') {
        localStorage.setItem('affiliatecode', this.queryValue);
      }
    }
  },
  watch: {
    "leaderboardData.data": {
      handler() {
        if (this.leaderboardData.data !== null) {
          if (this.leaderboardData.data.state === 'running') {
            this.leaderboardFinished = false;
          }
          else if (this.leaderboardData.data.state === 'completed') {
            this.leaderboardFinished = true;
          }
        }
      },
      deep: true,
    },
  },
  created() {
    if (this.leaderboardData.loading === false) {
      const data = {};
      this.leaderboardGetDataSocket(data);
    }
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Doppio+One&display=swap');

nav#navbar {
  width: calc(100% - 220px);
  position: fixed;
  top: 0;
  left: 220px;
  z-index: 50;
  transition: all 0.3s ease;
}

nav#navbar.minimized {
  width: calc(100% - 64px);
  left: 64px;
}

nav#navbar .navbar-primary {
  width: 100%;
  height: 79.5px;
  display: grid;
  grid-template-columns: 220px 1fr 310px;
  align-items: center;
  /* background: #212732; */
  box-shadow: 04px 0z 2px 2px #181111a4;
  padding: 8px 12px 8px 20px;
}

nav#navbar .navbar-primary .navbar-left {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0px;
  gap: 15px;

  margin: 0 auto;
  width: 317.12px;
  height: 20px;
  margin-left: 0;
}

nav#navbar .navbar-primary .navbar-left .router-link {
  display: flex;
  align-items: center;
  height: 20;
  gap: 5px;

}

nav#navbar .navbar-primary .navbar-left .router-link .text {
  position: relative;

  height: 15;
  font-family: ADLaM Display;
  font-weight: 400;
  font-size: 11.81px;
  line-height: 15.41px;
  letter-spacing: 0%;
  color: #ffffff;
}

nav#navbar .navbar-primary .navbar-middle {
  grid-column: 2/2;
  display: flex;
  justify-content: space-evenly;
  align-items: center;
}

nav#navbar .navbar-primary .router-link.leaderboard-active {
  position: relative;
  display: flex;
  align-items: center;
  border-radius: 8px;
  background: #151A23;
  width: 170px;
  gap: 10px;
  justify-content: center;
  color: white;
  margin: 2px 0;
  height: 30px;
}

nav#navbar .navbar-primary .router-link.leaderboard-active:hover,
nav#navbar .navbar-primary .router-link.router-link-active.leaderboard-active {
  background: #285961;
  border-left: none;
  color: rgb(255, 255, 255) !important;
  transition: background 0.3s ease;
}

nav#navbar .navbar-primary .router-link.leaderboard-active::before {
  content: '';
  background: linear-gradient(45deg, #fb0094, #00f, #0f0, #ff0, red, #fb0094, #00f, #0f0, #ff0, red);
  background-size: 400%;
  border-radius: 10px;

  width: calc(100% + 4px);
  height: calc(100% + 4px);
  left: -2px;
  top: -2px;
  position: absolute;
  animation: steam 20s linear infinite;
  z-index: -1;
}

@keyframes steam {
  0% {
    background-position: 0 0;
  }

  50% {
    background-position: 400% 0;
  }

  100% {
    background-position: 0 0;
  }
}

nav#navbar .navbar-primary .navbar-right {
  grid-column: 3/3;
  width: 100%;
  display: flex;
  align-items: center;
  z-index: 1;
}

nav#navbar .navbar-primary .navbar-right {
  justify-content: flex-end;
}

nav#navbar .navbar-primary .navbar-right button.register {
  width: 78;
  height: 42;
  gap: 8px;
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 10px;
  padding-left: 20px;
  border-radius: 20px;
  font-family: ADLaM Display;
  font-size: 14px;
  color: #ffffff;
}

nav#navbar .content-user {
  height: 100%;
  display: flex;
  align-items: center;
}

.navbar-user {
  display: flex;
  align-items: center;
}

.navbar-user .user-actions {
  display: flex;
  position: relative;
  margin-right: 10px;
  padding-right: 10px;
  gap: 5px;

  width: 189px;
  height: 33px;
}

.navbar-user a.link-withdraw {
  color: #d4d1d0;
  background-image: radial-gradient(100% 100% at 70% 80%,
      #9D6B26 30%,
      #9D6B26 100%);

  transition: all 0.3s ease;
}

.navbar-user a.link-withdraw:hover {
  color: #fff;
  scale: 1.1;
}

.navbar-user button.link-deposit {
  position: absolute;
  display: flex;
  padding-left: 7px;
  align-items: center;
  width: 98px;
  height: 30px;
  gap: 6px;
  left: 83px;

  border-radius: 8px;
  background: #151A23;
}

.navbar-user button.link-deposit svg {
  fill: #9D6B26;
}

.navbar-user button.link-deposit .text {
  font-family: 'Doppio One', sans-serif;
  font-weight: 550;
  font-size: 15px;
  line-height: 13px;
  letter-spacing: 0%;
  background: #9D6B26;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  width: 60px;
  height: 13px;
}

.navbar-user a.link-withdraw {
  height: 39px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  padding: 0 16px;
  border-radius: 15px;
  font-size: 14px;

}

.navbar-user a.link-deposit:hover {
  scale: 1.1;
  background: #151A23;
}

.navbar-user a.link-deposit .link-bonus {
  height: 21px;
  display: flex;
  align-items: center;
  margin-left: 8px;
  padding: 0 4px;
  border-radius: 3px;
  font-size: 11px;

  color: #fff;
  background: #fd3b31;
}

.navbar-user .user-actions:after {
  content: "";
  width: 1px;
  height: 23px;
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  background: #262c3a;
}

.navbar-user .user-balance {
  display: flex;
  box-sizing: border-box;
  margin-right: 28px;
  padding: 0 15px;
  justify-content: center;
  height: 40px;
  left: 0px;
  top: 0px;
  align-items: center;
  background: #232B3A;
  border: 2px solid#0D1318;
  border-radius: 8px;

  width: 107px;
  height: 30px;
  border-radius: 8px;
  border-width: 1px;

}

/* .navbar-user .user-balance img {
  height: 22px;
  width: 22px;
  margin-left: 10px;
  margin-right: 10px;
} */

.navbar-user .user-balance svg {
  position: absolute;
  width: 16;
  height: 16;
  border-radius: 100%;
  border: 0.2px solid #9D6B26;

  left: 6px;
}

.navbar-user .amount-number {
  font-family: Poppins;
  font-weight: 700;
  width: fit-content;
  font-size: 12px;

  color: #fff;
}

/* .navbar-user .amount-number span {
  font-size: 15px;

  color: #fff;
} */

.navbar-user a.link-profile {
  /* min-width: 180px; */
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  border-radius: 5px;
  font-size: 13px;
  color: #ddd;
  border-radius: 9.583px;
  border: 0.957px solid #2b2339;
  background: #181420;
  transition: all 0.3s ease;
}

.navbar-user a.link-profile:hover {
  color: #fff;
}

.navbar-user a.link-profile .avatar-image {
  height: 35px;
  width: 35px;
  margin-left: 12px;
  border-radius: 100%;
}

.avatar-image {
  overflow: hidden;
}

.avatar-image img {
  width: 100%;
  height: 100%;
}

nav#navbar .navbar-primary .navbar-left button.button-chat {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #151A23;
  display: flex;
}

nav#navbar .navbar-primary .navbar-left button.button-chat .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

nav#navbar .navbar-primary .navbar-left button.button-chat .button-inner svg {
  width: 14px;
  margin-top: 2px;
}

nav#navbar .navbar-primary .navbar-left a.link-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #e7eaf7;
  font-size: 22px;
  font-weight: 600;
  gap: 7px;
  height: 63px;
  width: 100%;
  max-width: 200px;
}

nav#navbar .navbar-primary .navbar-left a.link-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

nav#navbar .navbar-primary .navbar-left a.link-home {
  width: 39px;
  height: 39px;
  position: relative;
  margin-right: 15px;
  padding-top: 2px;
  z-index: 1;
  transition: all 0.2s;
  box-shadow: 0px 8.609px 33.096px 0px #0000001F;
  background: #382f48;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
}

.link-home:active {
  transition-duration: 0.2s;
  scale: 0.9;
}

nav#navbar .navbar-primary .navbar-left a.link-home .link-inner svg {
  fill: #cabfdd;
  transition: fill 0.3s ease;
}

nav#navbar .navbar-primary .navbar-left a.link-home:hover .link-inner svg {
  fill: #ffffff;
}

nav#navbar .navbar-primary .navbar-mid button.auth-button {
  display: none;
}

nav#navbar .navbar-primary .right-auth {
  display: flex;
  align-items: center;
}

nav#navbar .navbar-primary a.link-rewards {
  width: 155px;
  height: 55px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-end;
  margin-right: 25px;
  padding: 0 15px 0 50px;
  border-radius: 5px;
  background: radial-gradient(220% 220% at 50% 15%,
      #9D6B2666 0%,
      #06233C66 100%);
  transition: all 0.2s;
}

nav#navbar .navbar-primary a.link-rewards:hover {
  transition-duration: 0.2s;
  scale: 1.03;
}

nav#navbar .navbar-primary a.link-rewards:active {
  transition-duration: 0.2s;
  scale: 0.9;
}

nav#navbar .navbar-primary a.link-rewards img {
  width: 71px;
  position: absolute;
  top: 50%;
  left: -15px;
  transform: translate(0, -50%);
  filter: drop-shadow(0px 0px 4px #FFF53B59);
}

nav#navbar .navbar-primary a.link-rewards span {
  font-size: 14px;

  background: linear-gradient(180deg,
      #ffffff 1.75%,
      #9D6B26D9 35%,
      #9D6B268C 70.93%,
      #9D6B26 95%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 10px #FF0A0A40);
}

nav#navbar button.button-toggle {
  display: none;
  height: 100%;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  background: #2d263a;
}

nav#navbar button.button-toggle svg {
  fill: #ffffff;
  transition: all 0.3s ease;
}

nav#navbar .navbar-secondary {
  display: none;
}

nav#navbar .navbar-secondary .show-button {
  position: fixed;
  width: 45px;
  height: 45px;
  bottom: 32px;
  right: 32px;
  color: #6200ee;
  background: grey;
  box-shadow: 0 0 53px 2px, #1414146B;
  backdrop-filter: blur(2px);
  border-radius: 50%;

  /* display: none; */
}

nav#navbar .secondary-links button,
nav#navbar .secondary-links a {
  /* margin-right: 28px; */
  display: flex;
  width: calc(100% / 5);

  font-size: 13px;
  font-weight: 400;
  color: #eee;
  background: transparent;
  transition: all 0.3s ease;

  flex-direction: column;
  justify-content: center;
  align-items: center;
}

nav#navbar .secondary-links button:hover,
nav#navbar .secondary-links a:hover {
  color: #fff;
}

@media only screen and (max-width: 1024px) {
  nav#navbar {
    width: 100%;
    left: 0;
  }

  nav#navbar.minimized {
    width: 100%;
    left: 0;
  }

  nav#navbar .navbar-primary {
    /* padding: 0 20px; */
  }

  nav#navbar button.button-toggle {
    display: block;
  }

  nav#navbar .navbar-primary .navbar-left,
  nav#navbar .navbar-primary .navbar-right {
    width: auto;
  }

  nav#navbar .navbar-primary .navbar-left a.link-logo {
    display: flex;
  }

  nav#navbar .navbar-primary .navbar-left button.button-chat,
  nav#navbar .navbar-primary .navbar-right button.button-toggle {
    display: flex;
    justify-content: center;
    align-items: center;
  }


  nav#navbar .navbar-primary .navbar-mid button.auth-button {
    display: block;
  }

  nav#navbar .navbar-primary .navbar-mobile.mobile-open {
    transform: translate(0, 0);
  }
}

nav#navbar .navbar-secondary::-webkit-scrollbar-thumb {
  width: 0;
}

nav#navbar .navbar-secondary::-webkit-scrollbar {
  width: 0;
  height: 0;
}

nav#navbar .navbar-secondary::-webkit-scrollbar-track {
  background: transparent;
}

nav#navbar .secondary-links {
  display: flex;
  align-items: center;
}

@media only screen and (max-width: 1024px) {
  nav#navbar .content-links a.link-home {
    display: none;
  }

  nav#navbar .navbar-primary .navbar-left .router-link {
    display: none;
  }

  nav#navbar .navbar-secondary {
    width: 100% !important;
    height: 65px;
    position: fixed;
    display: flex;
    bottom: 0;
    align-content: center;
    background: #151b15;
    transition: all 0.3s ease;
    z-index: 1000 !important;
  }

  nav#navbar .secondary-links {
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: center;
  }

}

.navbar-primary .logo-icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.navbar-primary .mobile-logo-icon {
  height: 48px;
  display: none;
}

.navbar-primary .mobile-logo-icon img {
  height: 43px;
}

@media only screen and (max-width: 768px) {
  nav#navbar .navbar-primary {
    grid-template-columns: 50px 1fr 310px;
  }

  .navbar-user a.link-profile {
    display: none;
  }

  .navbar-primary .logo-icon {
    display: none;
  }

  .navbar-primary .mobile-logo-icon {
    display: flex;
  }



}

@media only screen and (max-width: 500px) {
  nav#navbar .navbar-primary {
    grid-template-columns: 50px 1fr 260px;
  }


}

.info-level {
  width: 100%;
  max-width: 388px;
  padding: 8px 10px 10px 10px;
  border-radius: 8px;
}

.level-text {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #ffffff;
  margin-top: 10px;
  font-family: ADLaM Display;
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  letter-spacing: 0px;
}

.text-value span {
  color: #fff;
}

.level-info {
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 5px;
}

.info-current,
.info-next {
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 5px;
  font-size: 14px;
  font-weight: 200;
  color: #ffc701;
}

.info-current svg,
.info-next svg {
  width: 11px;
  margin-right: 5px;
  margin-bottom: 1px;
  fill: #fff;
}

.info-progress {
  width: 100%;
  height: 8px;
  border-radius: 5px;
  background: #151A23;
  box-sizing: border-box;
  height: 7px;
  left: 0px;
  padding: 0 2px 2px;
  background: #9D6B2680;
}

.progress-inner {
  width: calc(100% - 4px);
  height: 3px;
  margin-top: 2px;
  background: #9D6B26;
  border-radius: 20px;
}

@media only screen and (max-width: 1200px) {
  nav#navbar .info-level {
    display: none;
  }
}

@media only screen and (max-width: 600px) {
  nav#navbar .navbar-middle .router-link.leaderboard-active {
    display: none;
  }
}

@media only screen and (max-width: 375px) {
  .navbar-user .user-balance {
    margin-right: 0px;
  }

  .navbar-user a.link-deposit {
    display: none;
  }
}
</style>
