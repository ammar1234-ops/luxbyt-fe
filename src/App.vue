<template>
  <div id="app">
    <transition name="fade" mode="out-in">
      <AppLoader v-if="
        generalSettings === null ||
        (authToken !== null && authUser.user === null)
      " key="loading" />
      <div v-else-if="
        generalSettings.general.maintenance.enabled === false ||
        (authUser.user !== null && authUser.user.rank === 'admin')
      " class="app-page" v-bind:class="{
        'page-nochat': generalChatDesktopShow !== true,
        'page-full': generalChatDesktopShow !== true,
        'page-notrades': !tradesShow || !isAuthenticated,
        'mobile-chat-open': generalChatMobileShow,
        'mobile-trades-open': tradesShow && isAuthenticated,
      }" key="page">
        <!-- <div
        v-else-if="
          generalSettings.general.maintenance.enabled === false ||
          (authUser.user !== null && authUser.user.rank === 'admin')
        "
        class="app-page"
        v-bind:class="{ 'page-nochat': generalSidebarMobile !== 'Chat' }"
        key="page"
      > -->
        <Navbar />
        <ChatSidebar />
        <TradeSidebar :show="tradesShow" @toggle="tradesShow = !tradesShow" />
        <div v-if="generalChatMobileShow" class="mobile-blank"
          v-on:click="hideMobileChatSidebar()"></div>
        <main ref="mainContainer">
          <div class="main-child">
            <transition name="slide-fade" mode="out-in">
              <router-view />
            </transition>
            <Bets />
            <Footer />
          </div>
        </main>
        <Modals />
        <Notifications />
        <MobileTabBar
          :tradesShow="tradesShow"
          @toggle-trades="tradesShow = !tradesShow"
        />
      </div>
      <AppMaintenance v-else key="maintenance" />
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AppLoader from "@/components/AppLoader";
import AppMaintenance from "@/components/AppMaintenance";
import Navbar from "@/components/navbar/Navbar";
import ChatSidebar from "@/components/sidebar/ChatSidebar";
import TradeSidebar from "@/components/sidebar/TradeSidebar";
import MobileTabBar from "@/components/MobileTabBar";
import Footer from "@/components/footer/Footer";
import Modals from "@/components/modals/Modals";
import Notifications from "@/components/notifications/Notifications";
import Bets from "@/components/bets/Bets";

const PRERENDER_SETTINGS = {
  general: {
    maintenance: { enabled: false },
    rain: { enabled: false },
  },
  chat: {
    enabled: false,
    mode: "normal",
  },
};

export default {
  components: {
    AppLoader,
    AppMaintenance,
    Navbar,
    ChatSidebar,
    TradeSidebar,
    MobileTabBar,
    Footer,
    Modals,
    Notifications,
    Bets,
  },
  data() {
    return {
      // Default closed on mobile so it doesn't cover the home page on first
      // load; user opens via the floating trade.png button. Open on desktop.
      tradesShow: typeof window !== "undefined" ? window.innerWidth > 1024 : true,
    };
  },
  methods: {
    ...mapActions(["socketConnectGeneral", "generalSetChatMobileShow"]),
    hideMobileChatSidebar() {
      this.generalSetChatMobileShow(false);
    }
  },
  computed: {
    ...mapGetters([
      "socketGeneral",
      "generalSettings",
      "authToken",
      "authUser",
      "generalChatDesktopShow",
      "generalChatMobileShow",
    ]),
    appGetRouteName() {
      return this.$route.name;
    },
    isAuthenticated() {
      return !!(this.authUser && this.authUser.user);
    },
    appHasBackground() {
      let background = true;

      if (
        [
          "ProfileTransactions",
          "ProfileGames",
          "ProfileSettings",
          "UnboxOverview",
          "UnboxBox",
          "BattlesOverview",
          "BattlesCreate",
          "BattlesGame",
          "CashierLimiteds",
        ].includes(this.appGetRouteName) === true
      ) {
        background = false;
      }

      return background;
    },
  },
  watch: {
    $route: {
      handler(to, from) {
        if (this.$refs.mainContainer !== undefined) {
          this.$nextTick(() => {
            const mainContainer = this.$refs.mainContainer;
            mainContainer.scrollTo({ top: 0, behavior: "smooth" });
          });
        }
        if (this.generalChatMobileShow && window.innerWidth <= 1024) this.generalSetChatMobileShow(false);
      },
    },
  },
  created() {
    if (typeof window !== "undefined" && window.__PRERENDER_INJECTED) {
      this.$store.commit("general_set_settings", PRERENDER_SETTINGS);
      this.$store.commit("general_set_time_diff", Date.now());
      this.$store.commit("general_set_rain_site", null);
      this.$store.commit("general_set_rain_active", null);
      return;
    }

    this.socketConnectGeneral();

  },
};
</script>

<style>
body .app-loader.fade-leave-active {
  transition: opacity 0.5s ease;
}

body .app-loader.fade-leave-active {
  opacity: 0;
}

body .app-page {
  width: 100%;
  height: 100%;
  display: flex;
}

body .app-page.fade-enter-active,
body .app-maintenance.fade-enter-active {
  transition: opacity 0.5s ease;
}

body .app-page.fade-enter-from,
body .app-maintenance.fade-enter-from {
  opacity: 0;
}

/* Default layout: chat on left (320px) + trades on right (320px) */
body .app-page main {
  position: absolute;
  top: 90px;
  left: 320px;
  right: 320px;
  height: calc(100vh - 90px);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  z-index: -1;
  overflow-x: hidden;
  overflow-y: scroll;
}

/* Chat closed → main expands to the left edge */
body .app-page.page-nochat main,
body .app-page.page-full main {
  left: 0;
}

/* Trades closed → main expands to the right edge */
body .app-page.page-notrades main {
  right: 0;
}

body .app-page .mobile-blank {
  display: none;
  position: fixed;
  top: 80px;
  left: 0px;
  width: 100%;
  height: 100%;
  background: #0000008C;
  backdrop-filter: blur(3px);
  z-index: 1;
  transition: 0.3s;
}

.main-child {
  container-type: inline-size;
  container-name: main;
  max-width: 1400px;
  width: 100%;
  padding: 10px 20px;
  justify-self: center;
  box-sizing: border-box;
}

body .app-page main::-webkit-scrollbar-track {
  background-color: transparent;
}

body .app-page main::-webkit-scrollbar-thumb {
  background-color: transparent;
}

body .app-page main::-webkit-scrollbar {
  width: 0;
  height: 0;
}

body .app-page main .slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

body .app-page main .slide-fade-enter {
  opacity: 0;
}

@media only screen and (max-width: 1024px) {
  /* Mobile: main spans full width; both sidebars are off-screen anyway.
     Reserve 64px at the bottom for the MobileTabBar so the last bit of the
     scrolling content isn't hidden behind it. */
  body .app-page main {
    left: 0;
    right: 0;
    padding-bottom: 64px;
  }

  .main-child {
    width: 98%;
    padding: 0 0px;
  }

  body .app-page .mobile-blank {
    display: block;
  }
}

@media only screen and (max-width: 768px) {
  /* Navbar is 64px tall on mobile (see Navbar.vue), so main starts at 64
     instead of the desktop 90 — eliminates the dead-zone gap between the
     navbar and page content. */
  body .app-page main {
    top: 64px;
    height: calc(100vh - 64px);
    left: 0;
    right: 0;
  }

  .main-child {
    width: 100%;
    padding: 0 0px;
  }
}
</style>
