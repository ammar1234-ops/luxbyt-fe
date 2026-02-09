<template>
  <nav id="navbar">
    <div class="navbar-primary">
      <div class="navbar-left">
        <router-link to="/" class="link-logo">
          <img class="logo-icon" src="@/assets/img/logo.webp" />
          <img class="mobile-logo-icon" src="@/assets/img/icon-logo.webp" />
        </router-link>
        <div class="games-dropdown-wrapper">
          <button v-on:click="menuDropdownToggle()" class="games-dropdown-button" v-bind:class="{ 'active': menuDropdownOpen }">
            <span class="games-button-text">Games</span>
            <svg class="games-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 4L6 8L10 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <NavbarMenuDropdown :menuDropdownOpen="menuDropdownOpen" @close="menuDropdownOpen = false" />
        </div>
      </div>

      <div class="navbar-middle">
        <div v-if="authUser.user !== null" class="user-balance-center" v-on:click="modalsSetShow('Cashier')">
          <img src="@/assets/img/coins.webp" alt="coins-image" />
          <AmountNumber v-bind:amount="authUser.user.balance" />
        </div>
      </div>

      <div class="navbar-right">
        <AuthButton v-if="authUser.user === null" />
        <div v-else class="content-user">
          <div class="navbar-user">
            <NavbarUserDropdown />
          </div>
        </div>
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
import NavbarMenuDropdown from "@/components/navbar/NavbarMenuDropdown";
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
    NavbarMenuDropdown,
    AmountNumber,
  },
  data() {
    return {
      navbarDropdown: false,
      leaderboardFinished: true,
      menuDropdownOpen: false,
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
    menuDropdownToggle() {
      this.menuDropdownOpen = !this.menuDropdownOpen;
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
    $route() {
      this.menuDropdownOpen = false;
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
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  transition: all 0.3s ease;
}

nav#navbar .navbar-primary {
  width: 100%;
  height: 79.5px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  background: #13161d;
  padding: 8px 20px;
  gap: 20px;
  box-sizing: border-box;
  position: relative;
  overflow: visible;
}

nav#navbar .navbar-primary .navbar-left {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0px;
  gap: 35px;
  height: 20px;
  flex-shrink: 0;
  order: 1;
}

nav#navbar .navbar-primary .navbar-left .games-dropdown-wrapper {
  position: relative;
}

nav#navbar .navbar-primary .navbar-left .router-link {
  display: flex;
  align-items: center;
  height: 20;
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
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 0;
  order: 2;
}

nav#navbar .navbar-primary .navbar-middle .user-balance-center {
  display: flex;
  align-items: center;
  padding: 0 20px;
  height: 40px;
  background: #232B3A;
  border: 1px solid #0D1318;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  gap: 25px;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  min-width: 130px;
}

nav#navbar .navbar-primary .navbar-middle .user-balance-center:hover {
  background: #2a3445;
  border-color: #9D6B26;
}

nav#navbar .navbar-primary .navbar-middle .user-balance-center img {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

nav#navbar .navbar-primary .navbar-middle .user-balance-center .amount-number {
  font-family: Poppins;
  font-weight: 700;
  font-size: 16px;
  color: #fff;
  white-space: nowrap;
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
  display: flex;
  align-items: center;
  justify-content: flex-end;
  z-index: 1;
  flex-shrink: 0;
  order: 3;
  margin-left: auto;
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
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

nav#navbar .games-dropdown-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: ADLaM Display;
  font-size: 16px;
  font-weight: 400;
  color: #ffffff;
}

nav#navbar .games-dropdown-button.active {
  background: rgba(157, 107, 38, 0.2);
  border-color: #9D6B26;
  color: #9D6B26;
}

nav#navbar .games-dropdown-button .games-button-text {
  line-height: 1;
}

nav#navbar .games-dropdown-button .games-chevron {
  transition: transform 0.3s ease;
  color: currentColor;
}

nav#navbar .games-dropdown-button.active .games-chevron {
  transform: rotate(180deg);
}

nav#navbar .navbar-primary .navbar-left a.link-logo {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 63px;
  padding: 0px 35px;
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

  nav#navbar button.button-toggle {
    display: block;
  }

  nav#navbar .navbar-primary .navbar-left {
    width: auto;
  }

  nav#navbar .navbar-primary .navbar-right {
    width: auto;
    position: relative;
    top: auto;
    left: auto;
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
    padding: 8px 12px;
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
    padding: 8px 10px;
  }

  nav#navbar .games-dropdown-button {
    padding: 0 12px;
    font-size: 14px;
  }

  nav#navbar .games-dropdown-button .games-button-text {
    display: none;
  }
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
