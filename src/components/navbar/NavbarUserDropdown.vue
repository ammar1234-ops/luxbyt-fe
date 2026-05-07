<template>
  <div class="navbar-user-dropdown"
    v-bind:class="[{ 'dropdown-open': navbarDropdown === true }, 'dropdown-' + navbarGetLevelColor, 'dropdown-' + authUser.user.rank]">
    <button v-on:click="navbarSetDropdown(!navbarDropdown)" class="button-toggle">
      <div class="button-avatar">
        <AvatarImage v-bind:image="authUser.user.avatar" v-bind:level="navbarGetLevel" />
      </div>
      <div class="button-info">
        <div class="info-username">
          <span v-html="authUser.user.username"></span>
          <IconDropdown />
        </div>
        <div class="info-level">Level {{ navbarGetLevel }}</div>
      </div>
    </button>
    <div class="dropdown-menu" v-bind:class="{ 'menu-admin': authUser.user.rank === 'admin' }">
      <div class="menu-inner">
        <router-link v-on:click.native="navbarSetDropdown(false)" to="/profile">
          <IconUser />
          PROFILE
        </router-link>
        <button v-on:click="navbarCashierButton()" class="link-deposit">
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M14.5673 5.83569C14.5295 5.8333 14.4884 5.83332 14.4457 5.83334L14.4351 5.83334H12.7628C11.3843 5.83334 10.2049 6.91838 10.2049 8.33334C10.2049 9.7483 11.3843 10.8333 12.7628 10.8333H14.4351L14.4457 10.8333C14.4884 10.8334 14.5295 10.8334 14.5673 10.831C15.1272 10.7956 15.6224 10.3575 15.664 9.74548C15.6668 9.70535 15.6667 9.66209 15.6667 9.622L15.6667 9.61112V7.05556L15.6667 7.04468C15.6667 7.00459 15.6668 6.96133 15.664 6.9212C15.6224 6.3092 15.1272 5.87105 14.5673 5.83569ZM12.6145 9C12.9694 9 13.2571 8.70152 13.2571 8.33333C13.2571 7.96514 12.9694 7.66667 12.6145 7.66667C12.2596 7.66667 11.9719 7.96514 11.9719 8.33333C11.9719 8.70152 12.2596 9 12.6145 9Z" />
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M14.4453 11.8333C14.5447 11.8308 14.6199 11.9228 14.593 12.0185C14.4591 12.4935 14.2467 12.8983 13.9059 13.2392C13.407 13.7381 12.7743 13.9595 11.9927 14.0646C11.2332 14.1667 10.2628 14.1667 9.03765 14.1667H7.6291C6.40393 14.1667 5.4335 14.1667 4.67403 14.0646C3.89241 13.9595 3.25978 13.7381 2.76087 13.2392C2.26196 12.7403 2.04055 12.1076 1.93546 11.326C1.83336 10.5665 1.83336 9.59612 1.83337 8.37094V8.29572C1.83336 7.07055 1.83336 6.10013 1.93546 5.34065C2.04055 4.55904 2.26196 3.9264 2.76087 3.4275C3.25978 2.92859 3.89241 2.70718 4.67403 2.60209C5.4335 2.49998 6.40392 2.49999 7.6291 2.5L9.03765 2.5C10.2628 2.49999 11.2332 2.49998 11.9927 2.60209C12.7743 2.70718 13.407 2.92859 13.9059 3.4275C14.2467 3.76835 14.4591 4.17316 14.593 4.64812C14.6199 4.74384 14.5447 4.83591 14.4453 4.83334L12.7627 4.83334C10.8716 4.83334 9.20479 6.32727 9.20479 8.33334C9.20479 10.3394 10.8716 11.8333 12.7627 11.8333L14.4453 11.8333ZM5.16671 10.8333C4.89057 10.8333 4.66671 10.6095 4.66671 10.3333V6.33333C4.66671 6.05719 4.89057 5.83333 5.16671 5.83333C5.44285 5.83333 5.66671 6.05719 5.66671 6.33333V10.3333C5.66671 10.6095 5.44285 10.8333 5.16671 10.8333Z" />
          </svg>
          <div class="text">CASHIER</div>

          <!-- <div class="link-bonus">+35%</div> -->
        </button>
        <!-- <router-link v-on:click.native="navbarSetDropdown(false)" to="/withdraw/crypto" class="link-withdraw">
          <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M14.5673 5.83569C14.5295 5.8333 14.4884 5.83332 14.4457 5.83334L14.4351 5.83334H12.7628C11.3843 5.83334 10.2049 6.91838 10.2049 8.33334C10.2049 9.7483 11.3843 10.8333 12.7628 10.8333H14.4351L14.4457 10.8333C14.4884 10.8334 14.5295 10.8334 14.5673 10.831C15.1272 10.7956 15.6224 10.3575 15.664 9.74548C15.6668 9.70535 15.6667 9.66209 15.6667 9.622L15.6667 9.61112V7.05556L15.6667 7.04468C15.6667 7.00459 15.6668 6.96133 15.664 6.9212C15.6224 6.3092 15.1272 5.87105 14.5673 5.83569ZM12.6145 9C12.9694 9 13.2571 8.70152 13.2571 8.33333C13.2571 7.96514 12.9694 7.66667 12.6145 7.66667C12.2596 7.66667 11.9719 7.96514 11.9719 8.33333C11.9719 8.70152 12.2596 9 12.6145 9Z" />
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M14.4453 11.8333C14.5447 11.8308 14.6199 11.9228 14.593 12.0185C14.4591 12.4935 14.2467 12.8983 13.9059 13.2392C13.407 13.7381 12.7743 13.9595 11.9927 14.0646C11.2332 14.1667 10.2628 14.1667 9.03765 14.1667H7.6291C6.40393 14.1667 5.4335 14.1667 4.67403 14.0646C3.89241 13.9595 3.25978 13.7381 2.76087 13.2392C2.26196 12.7403 2.04055 12.1076 1.93546 11.326C1.83336 10.5665 1.83336 9.59612 1.83337 8.37094V8.29572C1.83336 7.07055 1.83336 6.10013 1.93546 5.34065C2.04055 4.55904 2.26196 3.9264 2.76087 3.4275C3.25978 2.92859 3.89241 2.70718 4.67403 2.60209C5.4335 2.49998 6.40392 2.49999 7.6291 2.5L9.03765 2.5C10.2628 2.49999 11.2332 2.49998 11.9927 2.60209C12.7743 2.70718 13.407 2.92859 13.9059 3.4275C14.2467 3.76835 14.4591 4.17316 14.593 4.64812C14.6199 4.74384 14.5447 4.83591 14.4453 4.83334L12.7627 4.83334C10.8716 4.83334 9.20479 6.32727 9.20479 8.33334C9.20479 10.3394 10.8716 11.8333 12.7627 11.8333L14.4453 11.8333ZM5.16671 10.8333C4.89057 10.8333 4.66671 10.6095 4.66671 10.3333V6.33333C4.66671 6.05719 4.89057 5.83333 5.16671 5.83333C5.44285 5.83333 5.66671 6.05719 5.66671 6.33333V10.3333C5.66671 10.6095 5.44285 10.8333 5.16671 10.8333Z" />
          </svg>
          <div class="text">WITHDRAW</div> -->

        <!-- <div class="link-bonus">+35%</div> -->

        <!-- <button v-on:click="navbarVaultButton()">
          <IconVault />
          VAULT
        </button> -->
        <router-link v-on:click.native="navbarSetDropdown(false)" to="/marketplace">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 9V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9M2 9h20l-2-5H4L2 9zM10 14h4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          MARKETPLACE
        </router-link>
        <button v-on:click="navbarClaimButton()">
          <svg width="13" height="13" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M6.5625 1.31654C6.1481 1.31654 5.75067 1.48116 5.45764 1.77419C5.16462 2.06721 5 2.46464 5 2.87904C5 3.29344 5.16462 3.69087 5.45764 3.9839C5.75067 4.27692 6.1481 4.44154 6.5625 4.44154H8.125V8.19154H1.5625C1.1481 8.19154 0.750671 8.02692 0.457646 7.7339C0.16462 7.44087 0 7.04344 0 6.62904V6.00404C0 5.14071 0.7 4.44154 1.5625 4.44154H4.22333C3.81818 3.83967 3.66128 3.10451 3.78544 2.38968C3.9096 1.67485 4.3052 1.03565 4.88958 0.60565C5.47396 0.175649 6.2019 -0.0118845 6.9213 0.0822351C7.64071 0.176355 8.29591 0.544845 8.75 1.11071C9.20409 0.544845 9.85929 0.176355 10.5787 0.0822351C11.2981 -0.0118845 12.026 0.175649 12.6104 0.60565C13.1948 1.03565 13.5904 1.67485 13.7146 2.38968C13.8387 3.10451 13.6818 3.83967 13.2767 4.44154H16.5625C17.425 4.44154 18.125 5.14154 18.125 6.00404V6.62904C18.125 7.49238 17.425 8.19154 16.5625 8.19154H9.375V4.44154H10.9375C11.2465 4.44154 11.5486 4.3499 11.8056 4.17821C12.0625 4.00652 12.2628 3.76249 12.3811 3.47699C12.4993 3.19148 12.5303 2.87731 12.47 2.57421C12.4097 2.27112 12.2609 1.99271 12.0424 1.77419C11.8238 1.55567 11.5454 1.40685 11.2423 1.34657C10.9392 1.28628 10.6251 1.31722 10.3396 1.43548C10.054 1.55374 9.81002 1.75401 9.63833 2.01096C9.46664 2.26792 9.375 2.57001 9.375 2.87904V4.44154H8.125V2.87904C8.125 2.01571 7.425 1.31654 6.5625 1.31654ZM8.125 9.44154H1.25V15.0665C1.25 15.5638 1.44754 16.0407 1.79917 16.3924C2.15081 16.744 2.62772 16.9415 3.125 16.9415H8.125V9.44154ZM9.375 9.44154V16.9415H15C15.4973 16.9415 15.9742 16.744 16.3258 16.3924C16.6775 16.0407 16.875 15.5638 16.875 15.0665V9.44154H9.375Z" />
          </svg>
          PROMO
        </button>
        <!-- <router-link v-on:click.native="navbarSetDropdown(false)" to="/rewards">
          <IconRakeback />
          REWARDS
        </router-link> -->
        <router-link v-on:click.native="navbarSetDropdown(false)" to="/affiliate">
          <IconAffiliates />
          AFFILIATES
        </router-link>
        <router-link v-on:click.native="navbarSetDropdown(false)" to="/leaderboard">
          <IconLeaderboard />
          LEADERBOARD
        </router-link>
        <router-link v-if="authUser.user !== null && authUser.user.fullrank === 'fulladmin'"
          v-on:click.native="navbarSetDropdown(false)" to="/admin">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path
              d="M144 144v48H304V144c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192V144C80 64.5 144.5 0 224 0s144 64.5 144 144v48h16c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V256c0-35.3 28.7-64 64-64H80z" />
          </svg>
          ADMIN
        </router-link>
        <router-link
          v-if="authUser.user !== null && authUser.user.rank === 'admin' && authUser.user.fullrank !== 'fulladmin'"
          v-on:click.native="navbarSetDropdown(false)" to="/admin/users">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path
              d="M144 144v48H304V144c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192V144C80 64.5 144.5 0 224 0s144 64.5 144 144v48h16c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V256c0-35.3 28.7-64 64-64H80z" />
          </svg>
          ADMIN
        </router-link>
        <!-- <router-link v-if="authUser.user !== null && (authUser.user.rank === 'partner' || authUser.user.rank === 'mod')"
          v-on:click.native="navbarSetDropdown(false)" to="/manage">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path
              d="M144 144v48H304V144c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192V144C80 64.5 144.5 0 224 0s144 64.5 144 144v48h16c35.3 0 64 28.7 64 64V448c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V256c0-35.3 28.7-64 64-64H80z" />
          </svg>
          Manage
        </router-link> -->
        <button v-on:click="navbarLogoutButton()">
          <IconSignOut />
          SIGN OUT
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import IconDropdown from "@/components/icons/IconDropdown";
import IconSword from "@/components/icons/IconSword";
import IconUser from "@/components/icons/IconUser";
import IconVault from "@/components/icons/IconVault";
import IconRakeback from "@/components/icons/IconRakeback";
import IconAffiliates from "@/components/icons/IconAffiliates";
import IconLeaderboard from "@/components/icons/IconLeaderboard";
import IconSignOut from "@/components/icons/IconSignOut";

export default {
  name: "NavbarUserDropdown",
  components: {
    AvatarImage,
    IconDropdown,
    IconSword,
    IconUser,
    IconVault,
    IconRakeback,
    IconAffiliates,
    IconLeaderboard,
    IconSignOut,
  },
  data() {
    return {
      navbarDropdown: false,
    };
  },
  methods: {
    ...mapActions(["modalsSetShow", "authLogoutUser", "generalSetChatMobileShow"]),
    navbarSetDropdown(value) {
      this.navbarDropdown = value;
    },
    navbarCashierButton() {
      this.modalsSetShow("Cashier");
      if (this.generalChatMobileShow && window.innerWidth <= 1024) this.generalSetChatMobileShow(false);
      this.navbarSetDropdown(false);
    },
    navbarClaimButton() {
      this.modalsSetShow("Claim");
      if (this.generalChatMobileShow && window.innerWidth <= 1024) this.generalSetChatMobileShow(false);
      this.navbarSetDropdown(false);
    },
    navbarAffiliateButton() {
      this.modalsSetShow("Affiliate");
      if (this.generalChatMobileShow && window.innerWidth <= 1024) this.generalSetChatMobileShow(false);
      this.navbarSetDropdown(false);
    },
    navbarLogoutButton() {
      this.navbarSetDropdown(false);
      this.authLogoutUser();
    },
  },
  computed: {
    ...mapGetters(["authUser", "generalChatMobileShow"]),
    navbarGetLevel() {
      let level = Math.floor(Math.pow(this.authUser.user.xp / 1000 / 100, 1 / 3));
      return level >= 100 ? 100 : level;
    },
    navbarGetLevelColor() {
      let color = "";

      if (this.navbarGetLevel >= 10 && this.navbarGetLevel < 26) {
        color = "blue";
      } else if (this.navbarGetLevel >= 26 && this.navbarGetLevel < 51) {
        color = "green";
      } else if (this.navbarGetLevel >= 51 && this.navbarGetLevel < 76) {
        color = "orange";
      } else if (this.navbarGetLevel >= 76 && this.navbarGetLevel < 100) {
        color = "red";
      } else if (this.navbarGetLevel >= 100) {
        color = "purple";
      }

      return color;
    },
  },
  created() {
    let self = this;
    document.addEventListener("click", function (event) {
      if (!self.$el.contains(event.target) && self.navbarDropdown == true) {
        self.navbarSetDropdown(false);
      }
    });
  },
};
</script>

<style scoped>
.navbar-user-dropdown {
  position: relative;
}

.navbar-user-dropdown button.button-toggle {
  display: flex;
  align-items: center;
}

.navbar-user-dropdown .button-avatar {
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  /* margin-right: 20px; */
  border-radius: 30%;
  /* border: 2px solid #eee; */
  overflow: hidden;
}

.navbar-user-dropdown .button-avatar .avatar-image {
  border-radius: 30%;
}

.navbar-user-dropdown.dropdown-blue .button-avatar {
  border: 2px solid #559ee4;
}

.navbar-user-dropdown.dropdown-green .button-avatar {
  border: 2px solid #ffbc00;
}

.navbar-user-dropdown.dropdown-orange .button-avatar {
  border: 2px solid #fca311;
}

.navbar-user-dropdown.dropdown-red .button-avatar {
  border: 2px solid #ff4e4e;
}

.navbar-user-dropdown.dropdown-purple .button-avatar {
  border: 2px solid #6953f1;
}

.navbar-user-dropdown.dropdown-partner .button-avatar {
  border: 2px solid #2f8abe;
}

.navbar-user-dropdown.dropdown-mod .button-avatar {
  border: 2px solid #ffbc00;
}

.navbar-user-dropdown.dropdown-admin .button-avatar {
  border: 2px solid #ffbc00;

  border: 2px solid #ff4e4e;
}

.navbar-user-dropdown .button-avatar .avatar-image {
  width: 100%;
  height: 100%;
}

.navbar-user-dropdown .button-info {}

.navbar-user-dropdown .info-username {
  display: flex;
  align-items: center;
  font-size: 16px;
  background: #ffbc00;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.navbar-user-dropdown .info-username span {
  /* min-width: 77px; */
  max-width: 107px;
  padding-left: 10px;
  justify-content: center;
  /* padding: 0px 10px; */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.navbar-user-dropdown .info-username svg {
  width: 10px;
  margin-left: 5px;
  fill: #ffffff;
  transition: all 0.3s ease;
}

.navbar-user-dropdown.dropdown-open .info-username svg {
  transform: rotate(180deg);
}

.navbar-user-dropdown .info-level {
  height: 17px;
  margin-top: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  color: #eee;
}

.navbar-user-dropdown.dropdown-blue .info-level {
  color: #559ee4;
}

.navbar-user-dropdown.dropdown-green .info-level {
  color: #b8e92d;
}

.navbar-user-dropdown.dropdown-orange .info-level {
  color: #fca311;
}

.navbar-user-dropdown.dropdown-red .info-level {
  color: #ff4e4e;
}

.navbar-user-dropdown.dropdown-purple .info-level {
  color: #6953f1;
}

.navbar-user-dropdown.dropdown-partner .info-level {
  color: #eca822;
}

.navbar-user-dropdown.dropdown-mod .info-level {
  color: #ffb703;
}

.navbar-user-dropdown.dropdown-admin .info-level {
  color: #0dd4b1;
}

.navbar-user-dropdown .rank-box {
  width: 22px;
  height: 16px;
  position: relative;
  margin-left: 6px;
  padding: 1px;
}

.navbar-user-dropdown .rank-box svg {
  width: 8px;
}

.navbar-user-dropdown .rank-box::before {
  content: "";
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background: #ffb703;
  clip-path: polygon(3px 0, calc(100% - 3px) 0, 100% 25%, 100% 75%, calc(100% - 3px) 100%, 3px 100%, 0 75%, 0 25%);
  z-index: -1;
}

.navbar-user-dropdown .rank-box .box-inner {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #112531;
  clip-path: polygon(3px 0, calc(100% - 3px) 0, 100% 25%, 100% 75%, calc(100% - 3px) 100%, 3px 100%, 0 75%, 0 25%);
}

.navbar-user-dropdown .dropdown-menu {
  width: 200px;
  height: 0;
  position: absolute;
  top: 62px;
  /* left: -10px; */
  right: -13px;
  padding: 0 10px;
  transition: height 0.2s ease;
  overflow: hidden;
  z-index: 1;
}

.navbar-user-dropdown.dropdown-open .dropdown-menu {
  height: auto;
  padding: 0 10px 10px 10px;
}

.navbar-user-dropdown.dropdown-open .dropdown-menu.menu-admin {
  height: auto;
}

.navbar-user-dropdown .menu-inner {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 6px;
  border-radius: 15px;

  background: #151B21;
  background-blend-mode: soft-light;
}

.navbar-user-dropdown .menu-inner::before {
  content: "";
  width: 0;
  height: 0;
  position: absolute;
  top: -7px;
}

.navbar-user-dropdown .menu-inner button,
.navbar-user-dropdown .menu-inner a {
  width: 100%;
  height: 36px;
  display: flex;
  align-items: center;
  padding: 0 15px;
  font-size: 12px;
  font-weight: 600;
  color: #F4F3F5;
  /* border-bottom: 1px solid #18486D80; */
  transition: color 0.3s ease;
}

.navbar-user-dropdown .menu-inner button:first-child,
.navbar-user-dropdown .menu-inner a:first-child {
  border-radius: 10px 0 0 0;
}

.navbar-user-dropdown .menu-inner button:last-child,
.navbar-user-dropdown .menu-inner a:last-child {
  border-radius: 0 0 10px 10px;
  border-bottom: none;
}

.navbar-user-dropdown .menu-inner button:hover,
.navbar-user-dropdown .menu-inner a:hover {
  color: #ffffff;
}

.navbar-user-dropdown .menu-inner button svg,
.navbar-user-dropdown .menu-inner a svg {
  width: 13px;
  margin-right: 8px;
  fill: #F4F3F5;
}

@media only screen and (max-width: 500px) {
  .navbar-user-dropdown .button-avatar {
    display: none;
  }

  .navbar-user-dropdown .dropdown-menu {
    top: 56px;
  }

  .navbar-user-dropdown .info-username span {
    padding-left: 0;
  }
}
</style>
