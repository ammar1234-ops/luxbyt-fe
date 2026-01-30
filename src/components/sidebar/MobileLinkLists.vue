<template>
  <div v-if="authUser.user" id="auth-menu">
    <div class="link-menu-item-content">
      <router-link to="/profile" class="router-link">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg width="24" height="22" viewBox="0 0 11 13" fill="url(#paint2_linear_0_1336)"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M5.45469 0C3.64993 0 2.18164 1.46829 2.18164 3.27305C2.18164 5.07781 3.64993 6.5461 5.45469 6.5461C7.25945 6.5461 8.72774 5.07781 8.72774 3.27305C8.72774 1.46829 7.25945 0 5.45469 0Z" />
              <path
                d="M9.52739 8.68436C8.6313 7.77451 7.44338 7.27344 6.18243 7.27344H4.72774C3.46681 7.27344 2.27887 7.77451 1.38278 8.68436C0.491079 9.58976 0 10.7849 0 12.0497C0 12.2505 0.162828 12.4133 0.363672 12.4133H10.5465C10.7473 12.4133 10.9102 12.2505 10.9102 12.0497C10.9102 10.7849 10.4191 9.58976 9.52739 8.68436Z" />
            </svg>
            <div class="link-menu-item-inner-text">Profile</div>
          </div>
        </div>
      </router-link>
      <button v-on:click="buttonCashier()" class="router-link">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg width="24" height="24" viewBox="0 0 17 17" fill="url(#paint2_linear_0_1336)"
              xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M14.5673 5.83569C14.5295 5.8333 14.4884 5.83332 14.4457 5.83334L14.4351 5.83334H12.7628C11.3843 5.83334 10.2049 6.91838 10.2049 8.33334C10.2049 9.7483 11.3843 10.8333 12.7628 10.8333H14.4351L14.4457 10.8333C14.4884 10.8334 14.5295 10.8334 14.5673 10.831C15.1272 10.7956 15.6224 10.3575 15.664 9.74548C15.6668 9.70535 15.6667 9.66209 15.6667 9.622L15.6667 9.61112V7.05556L15.6667 7.04468C15.6667 7.00459 15.6668 6.96133 15.664 6.9212C15.6224 6.3092 15.1272 5.87105 14.5673 5.83569ZM12.6145 9C12.9694 9 13.2571 8.70152 13.2571 8.33333C13.2571 7.96514 12.9694 7.66667 12.6145 7.66667C12.2596 7.66667 11.9719 7.96514 11.9719 8.33333C11.9719 8.70152 12.2596 9 12.6145 9Z" />
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M14.4453 11.8333C14.5447 11.8308 14.6199 11.9228 14.593 12.0185C14.4591 12.4935 14.2467 12.8983 13.9059 13.2392C13.407 13.7381 12.7743 13.9595 11.9927 14.0646C11.2332 14.1667 10.2628 14.1667 9.03765 14.1667H7.6291C6.40393 14.1667 5.4335 14.1667 4.67403 14.0646C3.89241 13.9595 3.25978 13.7381 2.76087 13.2392C2.26196 12.7403 2.04055 12.1076 1.93546 11.326C1.83336 10.5665 1.83336 9.59612 1.83337 8.37094V8.29572C1.83336 7.07055 1.83336 6.10013 1.93546 5.34065C2.04055 4.55904 2.26196 3.9264 2.76087 3.4275C3.25978 2.92859 3.89241 2.70718 4.67403 2.60209C5.4335 2.49998 6.40392 2.49999 7.6291 2.5L9.03765 2.5C10.2628 2.49999 11.2332 2.49998 11.9927 2.60209C12.7743 2.70718 13.407 2.92859 13.9059 3.4275C14.2467 3.76835 14.4591 4.17316 14.593 4.64812C14.6199 4.74384 14.5447 4.83591 14.4453 4.83334L12.7627 4.83334C10.8716 4.83334 9.20479 6.32727 9.20479 8.33334C9.20479 10.3394 10.8716 11.8333 12.7627 11.8333L14.4453 11.8333ZM5.16671 10.8333C4.89057 10.8333 4.66671 10.6095 4.66671 10.3333V6.33333C4.66671 6.05719 4.89057 5.83333 5.16671 5.83333C5.44285 5.83333 5.66671 6.05719 5.66671 6.33333V10.3333C5.66671 10.6095 5.44285 10.8333 5.16671 10.8333Z" />
            </svg>
            <div class="link-menu-item-inner-text">Cashier</div>
          </div>
        </div>
      </button>
      <!-- <router-link to="/withdraw/crypto" class="router-link">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg width="24" height="24" viewBox="0 0 17 17" fill="url(#paint2_linear_0_1336)"
              xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M14.5673 5.83569C14.5295 5.8333 14.4884 5.83332 14.4457 5.83334L14.4351 5.83334H12.7628C11.3843 5.83334 10.2049 6.91838 10.2049 8.33334C10.2049 9.7483 11.3843 10.8333 12.7628 10.8333H14.4351L14.4457 10.8333C14.4884 10.8334 14.5295 10.8334 14.5673 10.831C15.1272 10.7956 15.6224 10.3575 15.664 9.74548C15.6668 9.70535 15.6667 9.66209 15.6667 9.622L15.6667 9.61112V7.05556L15.6667 7.04468C15.6667 7.00459 15.6668 6.96133 15.664 6.9212C15.6224 6.3092 15.1272 5.87105 14.5673 5.83569ZM12.6145 9C12.9694 9 13.2571 8.70152 13.2571 8.33333C13.2571 7.96514 12.9694 7.66667 12.6145 7.66667C12.2596 7.66667 11.9719 7.96514 11.9719 8.33333C11.9719 8.70152 12.2596 9 12.6145 9Z" />
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M14.4453 11.8333C14.5447 11.8308 14.6199 11.9228 14.593 12.0185C14.4591 12.4935 14.2467 12.8983 13.9059 13.2392C13.407 13.7381 12.7743 13.9595 11.9927 14.0646C11.2332 14.1667 10.2628 14.1667 9.03765 14.1667H7.6291C6.40393 14.1667 5.4335 14.1667 4.67403 14.0646C3.89241 13.9595 3.25978 13.7381 2.76087 13.2392C2.26196 12.7403 2.04055 12.1076 1.93546 11.326C1.83336 10.5665 1.83336 9.59612 1.83337 8.37094V8.29572C1.83336 7.07055 1.83336 6.10013 1.93546 5.34065C2.04055 4.55904 2.26196 3.9264 2.76087 3.4275C3.25978 2.92859 3.89241 2.70718 4.67403 2.60209C5.4335 2.49998 6.40392 2.49999 7.6291 2.5L9.03765 2.5C10.2628 2.49999 11.2332 2.49998 11.9927 2.60209C12.7743 2.70718 13.407 2.92859 13.9059 3.4275C14.2467 3.76835 14.4591 4.17316 14.593 4.64812C14.6199 4.74384 14.5447 4.83591 14.4453 4.83334L12.7627 4.83334C10.8716 4.83334 9.20479 6.32727 9.20479 8.33334C9.20479 10.3394 10.8716 11.8333 12.7627 11.8333L14.4453 11.8333ZM5.16671 10.8333C4.89057 10.8333 4.66671 10.6095 4.66671 10.3333V6.33333C4.66671 6.05719 4.89057 5.83333 5.16671 5.83333C5.44285 5.83333 5.66671 6.05719 5.66671 6.33333V10.3333C5.66671 10.6095 5.44285 10.8333 5.16671 10.8333Z" />
            </svg>
            <div class="link-menu-item-inner-text">Withdraw</div>
          </div>
        </div>
      </router-link> -->
      <router-link v-if="authUser.user.rank === 'admin'" class="router-link" to="/admin">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 448 512"
              fill=" url(#paint2_linear_0_1336)">
              <path
                d="M144 144v48H304V144c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192V144C80 64.5 144.5 0 224 0s144 64.5 144 144v48h16c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V256c0-35.3 28.7-64 64-64H80z" />
            </svg>
            <div class="link-menu-item-inner-text">Admin</div>
          </div>
        </div>
      </router-link>
      <button class="router-link" v-on:click="authLogoutUser()">
        <div class="link-menu-item">
          <div class="link-menu-item-inner">
            <svg width="24" height="20" viewBox="0 0 13 13" fill="url(#paint2_linear_0_1336)"
              xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12.9588 5.75162C12.9311 5.68553 12.8916 5.6254 12.8412 5.57502L11.2167 3.95047C11.0049 3.73921 10.6625 3.73921 10.4507 3.95047C10.2389 4.16226 10.2389 4.50516 10.4507 4.71642L11.1511 5.41683H8.12518C7.82563 5.41683 7.5835 5.6595 7.5835 5.95852C7.5835 6.25753 7.82563 6.50021 8.12518 6.50021H11.1511L10.4507 7.20062C10.2389 7.41241 10.2389 7.75531 10.4507 7.96657C10.5563 8.07273 10.695 8.12529 10.8337 8.12529C10.9724 8.12529 11.111 8.07276 11.2167 7.96657L12.8412 6.34201C12.8916 6.29217 12.9311 6.23204 12.9588 6.16541C13.0134 6.0333 13.0134 5.88379 12.9588 5.75162Z" />
              <path
                d="M9.20881 7.58375C8.90926 7.58375 8.66712 7.82642 8.66712 8.12544V10.8339H6.50035V2.16677C6.50035 1.92789 6.34325 1.71663 6.11411 1.64784L4.23279 1.0834H8.66712V3.79189C8.66712 4.0909 8.90926 4.33357 9.20881 4.33357C9.50836 4.33357 9.7505 4.0909 9.7505 3.79189V0.541713C9.7505 0.242671 9.50836 0 9.20881 0H0.541687C0.522186 0 0.504844 0.00812544 0.485901 0.0102838C0.460433 0.0130007 0.437149 0.0173173 0.412772 0.0232845C0.355894 0.0379102 0.304425 0.0601282 0.256231 0.0904463C0.244322 0.0980385 0.229696 0.0985717 0.21832 0.10723C0.213953 0.110506 0.212328 0.116473 0.207986 0.119723C0.148949 0.166292 0.0996636 0.22317 0.0639116 0.290891C0.0563194 0.305516 0.0546943 0.321234 0.0487526 0.336393C0.0314099 0.377553 0.0124675 0.417647 0.00596712 0.46315C0.00325017 0.479401 0.00812544 0.49456 0.0075922 0.510277C0.00705897 0.52112 0 0.53087 0 0.541687V11.3756C0 11.634 0.182543 11.8561 0.435523 11.9065L5.85247 12.9899C5.88769 12.9975 5.92344 13.0007 5.95864 13.0007C6.08268 13.0007 6.20456 12.9579 6.30206 12.8777C6.4272 12.7748 6.50032 12.6215 6.50032 12.459V11.9173H9.20881C9.50836 11.9173 9.7505 11.6747 9.7505 11.3756V8.12544C9.7505 7.82642 9.50836 7.58375 9.20881 7.58375Z" />
              <defs>
                <linearGradient id="paint0_linear_0_1336" x1="13.8188" y1="2" x2="13.8188" y2="18.3133"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint1_linear_0_1336" x1="10.479" y1="5.03278" x2="10.479" y2="22"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
                <linearGradient id="paint2_linear_0_1336" x1="13.0144" y1="6.22516" x2="13.0144" y2="15.6923"
                  gradientUnits="userSpaceOnUse">
                  <stop stop-color="#9D6B26" />
                  <stop offset="1" stop-color="#9D6B26" />
                </linearGradient>
              </defs>
            </svg>
            <div class="link-menu-item-inner-text">Sign Out</div>
          </div>
        </div>
      </button>
    </div>
  </div>
</template>
<script>
import { mapGetters, mapActions } from "vuex";

export default {
  name: "MobileLinkLists",
  components: {},
  data() {
    return {};
  },
  methods: {
    ...mapActions(["modalsSetShow", "authLogoutUser", "generalSetSidebarMobileShow"]),
    buttonCashier() {
      this.modalsSetShow('Cashier');
      if (this.generalSidebarMobileShow && window.innerWidth <= 1024) this.generalSetSidebarMobileShow(false);
    },
  },
  computed: {
    ...mapGetters(["authUser", "generalSidebarMobileShow"]),
  },
};
</script>
<style scoped>
#auth-menu {
  display: none;
}

@media only screen and (max-width: 1024px) {
  #auth-menu {
    display: flex;
  }

  #auth-menu .link-menu-item-content {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    transition: all 0.3s ease;
    overflow-x: hidden;
    overflow-y: scroll;
  }

  #auth-menu .link-menu-item {
    width: 256px;
    height: 56px;
    align-content: center;
    /* padding-left: 20px; */
  }

  .link-menu-item-title {
    display: flex;
    width: 100%;
    height: 32px;
    justify-content: space-between;
    margin-top: 20px;
    margin-left: 20px;
  }

  #auth-menu .link-menu-item-title .link-menu-item-title-text {
    margin-top: 3px;

    font-style: normal;
    font-weight: 400;
    font-size: 18px;
    line-height: 16px;

    background: #9D6B26;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    /* text-fill-color: transparent; */
  }

  #auth-menu .link-menu-item .link-menu-item-inner {
    margin-left: 20px;
    display: flex;
    width: 100%;
    height: 24px;
  }

  #auth-menu .link-menu-item .link-menu-item-inner .link-menu-item-inner-text {
    font-family: Inter;
    font-weight: 600;
    font-size: 14px;
    margin-left: 20px;
    align-self: center;
    background: #9D6B26;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  #auth-menu .link-menu-item-content .router-link {
    width: 100%;
    color: rgb(221, 221, 221);
  }

  #auth-menu .link-menu-item-content .router-link:hover,
  #auth-menu .router-link-active {
    background-image: linear-gradient(90deg,
        #2CD30B63 0%,
        #18F13C15 70%,
        #18F13C0A 90%);
    border-left: #9D6B26 5px solid;
    color: rgb(255, 255, 255) !important;
  }

  #auth-menu {
    width: 100%;
  }

  #auth-menu .link-menu-item {
    height: 46px;
  }

  #auth-menu .link-menu-item-title {
    /* display: none; */
  }
}
</style>
