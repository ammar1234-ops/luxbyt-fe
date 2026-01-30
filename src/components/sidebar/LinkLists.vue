<template>
  <div id="link-menu-dropdown" v-bind:class="{
    'minimized-desktop': generalSidebarDesktopShow !== true,
    'minimized-mobile': generalSidebarMobileShow !== true,
  }">
    <div class="link-menu-item-title">
      <div class="link-menu-item-title-text">QUICK LINKS</div>
    </div>

    <div class="link-menu-item-content">
      <router-link to="/rewards" class="router-link">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg width="24" height="24" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6.5625 1.31654C6.1481 1.31654 5.75067 1.48116 5.45764 1.77419C5.16462 2.06721 5 2.46464 5 2.87904C5 3.29344 5.16462 3.69087 5.45764 3.9839C5.75067 4.27692 6.1481 4.44154 6.5625 4.44154H8.125V8.19154H1.5625C1.1481 8.19154 0.750671 8.02692 0.457646 7.7339C0.16462 7.44087 0 7.04344 0 6.62904V6.00404C0 5.14071 0.7 4.44154 1.5625 4.44154H4.22333C3.81818 3.83967 3.66128 3.10451 3.78544 2.38968C3.9096 1.67485 4.3052 1.03565 4.88958 0.60565C5.47396 0.175649 6.2019 -0.0118845 6.9213 0.0822351C7.64071 0.176355 8.29591 0.544845 8.75 1.11071C9.20409 0.544845 9.85929 0.176355 10.5787 0.0822351C11.2981 -0.0118845 12.026 0.175649 12.6104 0.60565C13.1948 1.03565 13.5904 1.67485 13.7146 2.38968C13.8387 3.10451 13.6818 3.83967 13.2767 4.44154H16.5625C17.425 4.44154 18.125 5.14154 18.125 6.00404V6.62904C18.125 7.49238 17.425 8.19154 16.5625 8.19154H9.375V4.44154H10.9375C11.2465 4.44154 11.5486 4.3499 11.8056 4.17821C12.0625 4.00652 12.2628 3.76249 12.3811 3.47699C12.4993 3.19148 12.5303 2.87731 12.47 2.57421C12.4097 2.27112 12.2609 1.99271 12.0424 1.77419C11.8238 1.55567 11.5454 1.40685 11.2423 1.34657C10.9392 1.28628 10.6251 1.31722 10.3396 1.43548C10.054 1.55374 9.81002 1.75401 9.63833 2.01096C9.46664 2.26792 9.375 2.57001 9.375 2.87904V4.44154H8.125V2.87904C8.125 2.01571 7.425 1.31654 6.5625 1.31654ZM8.125 9.44154H1.25V15.0665C1.25 15.5638 1.44754 16.0407 1.79917 16.3924C2.15081 16.744 2.62772 16.9415 3.125 16.9415H8.125V9.44154ZM9.375 9.44154V16.9415H15C15.4973 16.9415 15.9742 16.744 16.3258 16.3924C16.6775 16.0407 16.875 15.5638 16.875 15.0665V9.44154H9.375Z"
                fill="url(#paint0_linear_103_962)" />
              <defs>
                <linearGradient id="paint0_linear_103_962" x1="9.0625" y1="0.0584602" x2="9.0625" y2="16.9415"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
              </defs>
            </svg>

            <div class="link-menu-item-inner-text">REWARDS</div>
          </div>
        </div>
      </router-link>
      <router-link to="/leaderboard" class="router-link" v-bind:class="{ 'leaderboard-active': !leaderboardFinished }">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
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
          </div>
        </div>
      </router-link>
      <router-link to="/affiliate" class="router-link">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg width="24" height="24" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_103_969)">
                <path
                  d="M4.71004 10.5001C4.71004 9.49265 4.76482 8.50423 4.86839 7.55266C1.85118 8.26358 0.126613 9.51184 0.125061 10.4989C0.125061 10.4993 0.125061 10.4998 0.125061 10.5001C0.125061 10.5005 0.125061 10.5011 0.125061 10.5014C0.126613 11.4876 1.85118 12.7367 4.86839 13.4471C4.76487 12.4952 4.71004 11.5076 4.71004 10.5001Z"
                  fill="url(#paint0_linear_103_969)" />
                <path
                  d="M5.1722 15.4526C4.02119 15.2258 2.9565 14.9183 2.02125 14.5371C1.54684 14.3441 1.11468 14.1344 0.724304 13.9102C1.7341 16.6854 3.93957 18.891 6.71463 19.9008C6.49059 19.5106 6.28115 19.078 6.08785 18.6034C5.70627 17.668 5.39952 16.6035 5.1722 15.4526Z"
                  fill="url(#paint1_linear_103_969)" />
                <path
                  d="M15.0775 5.54691C16.2288 5.7744 17.2933 6.08115 18.2287 6.46239C18.7031 6.65603 19.1353 6.86564 19.5256 7.08928C18.5159 4.31463 16.3104 2.10921 13.535 1.0993C13.7594 1.48933 13.969 1.9219 14.1622 2.39613C14.5434 3.33144 14.8507 4.3963 15.0775 5.54691Z"
                  fill="url(#paint2_linear_103_969)" />
                <path
                  d="M13.072 5.2435C12.3613 2.2248 11.1116 0.5 10.125 0.5C9.13803 0.5 7.8889 2.2248 7.17798 5.2435C8.12932 5.13941 9.11757 5.08521 10.125 5.08521C11.1324 5.08521 12.1206 5.13941 13.072 5.2435Z"
                  fill="url(#paint3_linear_103_969)" />
                <path
                  d="M5.1722 5.54691C5.39946 4.3963 5.70627 3.33144 6.0878 2.39613C6.28109 1.9219 6.49053 1.48939 6.71457 1.0993C3.93957 2.10921 1.7341 4.31457 0.724304 7.08928C1.11468 6.86559 1.5469 6.65603 2.02125 6.46239C2.95656 6.08115 4.02119 5.7744 5.1722 5.54691Z"
                  fill="url(#paint4_linear_103_969)" />
                <path
                  d="M15.3817 7.55266C15.485 8.50429 15.54 9.49265 15.54 10.5001C15.54 11.5076 15.485 12.4952 15.3817 13.4471C18.3987 12.7366 20.1233 11.4876 20.1249 10.5014C20.1249 10.501 20.1249 10.5004 20.1249 10.5001C20.1249 10.4997 20.1249 10.4992 20.1249 10.4989C20.1233 9.51184 18.3987 8.26358 15.3817 7.55266Z"
                  fill="url(#paint5_linear_103_969)" />
                <path
                  d="M15.0775 15.4526C14.8507 16.6034 14.5434 17.668 14.1622 18.6033C13.969 19.078 13.7594 19.5105 13.535 19.9007C16.3104 18.891 18.5159 16.6854 19.5256 13.9101C19.1353 14.1343 18.7031 14.3441 18.2287 14.537C17.2933 14.9183 16.2289 15.2258 15.0775 15.4526Z"
                  fill="url(#paint6_linear_103_969)" />
                <path
                  d="M7.17798 15.7566C7.8889 18.7748 9.13808 20.4999 10.125 20.4999C11.1116 20.4999 12.3612 18.7747 13.072 15.7566C12.1205 15.8599 11.1324 15.915 10.125 15.915C9.11757 15.915 8.12932 15.8599 7.17798 15.7566Z"
                  fill="url(#paint7_linear_103_969)" />
                <path
                  d="M13.4268 7.19843C12.4213 7.06578 11.3179 6.98997 10.1251 6.98997C8.93231 6.98997 7.82894 7.06578 6.8234 7.19843C6.69103 8.20397 6.61499 9.30734 6.61499 10.5001C6.61499 11.6927 6.69103 12.7961 6.8234 13.8014C7.82894 13.9343 8.93231 14.0102 10.1251 14.0102C11.3179 14.0102 12.4213 13.9343 13.4268 13.8014C13.5592 12.7961 13.6352 11.6927 13.6352 10.5001C13.6352 9.30734 13.5591 8.20397 13.4268 7.19843Z"
                  fill="url(#paint8_linear_103_969)" />
              </g>
              <defs>
                <linearGradient id="paint0_linear_103_969" x1="2.49672" y1="7.55266" x2="2.49672" y2="13.4471"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint1_linear_103_969" x1="3.71947" y1="13.9102" x2="3.71947" y2="19.9008"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint2_linear_103_969" x1="16.5303" y1="1.0993" x2="16.5303" y2="7.08928"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint3_linear_103_969" x1="10.125" y1="0.5" x2="10.125" y2="5.2435"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint4_linear_103_969" x1="3.71944" y1="1.0993" x2="3.71944" y2="7.08928"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint5_linear_103_969" x1="17.7533" y1="7.55266" x2="17.7533" y2="13.4471"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint6_linear_103_969" x1="16.5303" y1="13.9101" x2="16.5303" y2="19.9007"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint7_linear_103_969" x1="10.125" y1="15.7566" x2="10.125" y2="20.4999"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint8_linear_103_969" x1="10.1251" y1="6.98997" x2="10.1251" y2="14.0102"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <clipPath id="clip0_103_969">
                  <rect width="20" height="20" fill="white" transform="translate(0.125 0.5)" />
                </clipPath>
              </defs>
            </svg>
            <div class="link-menu-item-inner-text">AFFILIATES</div>
          </div>
        </div>
      </router-link>
      <router-link to="/fair" class="router-link">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg width="25" height="25" viewBox="0 0 16 13" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clip-path="url(#clip0_271_6391)">
                <path
                  d="M9.79985 1.05457H12.7998C13.2147 1.05457 13.5498 1.38972 13.5498 1.80457C13.5498 2.21941 13.2147 2.55457 12.7998 2.55457H10.1373C10.0155 3.15925 9.60063 3.65847 9.04985 3.89753V10.8046H12.7998C13.2147 10.8046 13.5498 11.1397 13.5498 11.5546C13.5498 11.9694 13.2147 12.3046 12.7998 12.3046H8.29985H3.79985C3.385 12.3046 3.04985 11.9694 3.04985 11.5546C3.04985 11.1397 3.385 10.8046 3.79985 10.8046H7.54985V3.89753C6.99907 3.65613 6.58422 3.15691 6.46235 2.55457H3.79985C3.385 2.55457 3.04985 2.21941 3.04985 1.80457C3.04985 1.38972 3.385 1.05457 3.79985 1.05457H6.79985C7.14203 0.599878 7.68578 0.304565 8.29985 0.304565C8.91391 0.304565 9.45766 0.599878 9.79985 1.05457ZM11.103 7.80457H14.4967L12.7998 4.89363L11.103 7.80457ZM12.7998 10.0546C11.3256 10.0546 10.0998 9.25769 9.84672 8.20535C9.78578 7.94753 9.87016 7.68269 10.0038 7.453L12.235 3.628C12.3522 3.42644 12.5678 3.30457 12.7998 3.30457C13.0319 3.30457 13.2475 3.42878 13.3647 3.628L15.5959 7.453C15.7295 7.68269 15.8139 7.94753 15.753 8.20535C15.4998 9.25769 14.2741 10.0546 12.7998 10.0546ZM3.77172 4.89363L2.07485 7.80457H5.47094L3.77172 4.89363ZM0.82094 8.20535C0.760003 7.94753 0.844378 7.68269 0.977972 7.453L3.20922 3.628C3.32641 3.42644 3.54203 3.30457 3.77407 3.30457C4.0061 3.30457 4.22172 3.42878 4.33891 3.628L6.57016 7.453C6.70375 7.68269 6.78813 7.94753 6.72719 8.20535C6.47172 9.25769 5.24594 10.0546 3.77172 10.0546C2.2975 10.0546 1.07407 9.25769 0.82094 8.20535Z"
                  fill="url(#paint0_linear_271_6391)" fill-opacity="0.7" />
              </g>
              <defs>
                <linearGradient id="paint0_linear_271_6391" x1="8.28696" y1="0.304565" x2="8.28696" y2="12.3046"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <clipPath id="clip0_271_6391">
                  <rect width="15" height="12" fill="white" transform="translate(0.799316 0.304565)" />
                </clipPath>
              </defs>
            </svg>
            <div class="link-menu-item-inner-text">PROVABLY FAIR</div>
          </div>
        </div>
      </router-link>
    </div>


  </div>

</template>
<script>
import { mapGetters, mapActions } from "vuex";
export default {
  name: "LinkLists",
  data() {
    return {
      leaderboardFinished: true,
    };
  },
  methods: {
    ...mapActions(["modalsSetShow", "generalSetSidebarMobileShow", "leaderboardGetDataSocket"]),
    sidebarClaimButton() {
      this.modalsSetShow('Claim');
      if (this.generalSidebarMobileShow && window.innerWidth <= 1024) this.generalSetSidebarMobileShow(false);
    },
    sidebarAffiliateButton() {
      this.modalsSetShow('Affiliate');
      if (this.generalSidebarMobileShow && window.innerWidth <= 1024) this.generalSetSidebarMobileShow(false);
    }
  },
  computed: {
    ...mapGetters(["generalSidebarDesktopShow", "generalSidebarMobileShow", "leaderboardData"]),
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
#link-menu-dropdown .link-menu-item-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: all 0.3s ease;
  overflow-x: hidden;
  overflow-y: scroll;

}

#link-menu-dropdown .link-menu-item {
  width: 256px;
  height: 56px;
  align-content: center;
  /* padding-left: 20px; */
}

#link-menu-dropdown .router-link.leaderboard-active .link-menu-item {
  height: 52px;
}

.link-menu-item-title {
  display: flex;
  width: 100%;
  height: 32px;
  justify-content: space-between;
  margin-top: 10px;
  margin-left: 20px;
}

#link-menu-dropdown .link-menu-item-title .link-menu-item-title-text {
  font-family: ADLaM Display;
  font-size: 18px;
  font-weight: 400;
  background: #FEFDFE;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

#link-menu-dropdown .link-menu-item .link-menu-item-inner {
  margin-left: 20px;
  display: flex;
  width: 100%;
  height: 24px;
}

#link-menu-dropdown .link-menu-item .link-menu-item-inner .link-menu-item-inner-text {

  margin-left: 20px;
  background: #FEFDFE;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-left: 20px;
  font-family: Inter;
  font-weight: 600;
  font-size: 14px;
  align-self: center;

}

#link-menu-dropdown.minimized-desktop .link-menu-item-title {
  display: none;
}

#link-menu-dropdown.minimized-desktop button {
  width: 100%;
}

#link-menu-dropdown.minimized-desktop .link-menu-item {
  width: 100%;
  padding: 0;
}

#link-menu-dropdown.minimized-desktop .link-menu-item .link-menu-item-inner {
  width: 100%;
  margin-left: 0;
  justify-content: center;
}

#link-menu-dropdown.minimized-desktop .router-link.leaderboard-active .link-menu-item .link-menu-item-inner {
  width: 100%;
  margin-left: 0 !important;
  justify-content: center;
}

#link-menu-dropdown.minimized-desktop .link-menu-item .link-menu-item-inner .link-menu-item-inner-text {
  display: none;
}

.link-menu-item-content .router-link {
  width: 100%;
  color: rgb(221, 221, 221);
}

.link-menu-item-content .router-link:hover,
.router-link-active {
  background: #151A23;
  border-left: #FEFDFE 5px solid;
  color: rgb(255, 255, 255) !important;
}

.link-menu-item-content .router-link.leaderboard-active {
  position: relative;
  border-radius: 8px;
  background: #151A23;
  width: calc(100% - 20px);
  margin: 2px 0;
  height: 52px;
}

.link-menu-item-content .router-link.leaderboard-active:hover,
.link-menu-item-content .router-link.router-link-active.leaderboard-active {
  background: #285961;
  border-left: none;
  color: rgb(255, 255, 255) !important;
  transition: background 0.3s ease;
}

.link-menu-item-content .router-link.leaderboard-active::before {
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

.link-menu-item-content .router-link.leaderboard-active .link-menu-item .link-menu-item-inner {
  margin-left: 10px !important;
}

@media only screen and (max-width: 1024px) {
  #link-menu-dropdown {
    width: 100%;
  }

  #link-menu-dropdown .link-menu-item {
    height: 46px;
  }

  .link-menu-item-title {
    display: none;
  }

  #link-menu-dropdown.minimized-desktop .link-menu-item .link-menu-item-inner .link-menu-item-inner-text {
    display: flex;
  }

  #link-menu-dropdown.minimized-desktop .link-menu-item .link-menu-item-inner {
    width: 100%;
    margin-left: 0;
    justify-content: flex-start;
    padding-left: 20px;
  }

  #link-menu-dropdown.minimized-desktop .router-link.leaderboard-active .link-menu-item .link-menu-item-inner {
    width: 100%;
    margin-left: 0;
    justify-content: flex-start;
    padding-left: 10px;
  }
}
</style>
