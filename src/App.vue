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
        'page-nochat':
          generalChatDesktopShow !== true &&
          generalSidebarDesktopShow === true,
        'page-nosidebar':
          generalSidebarDesktopShow !== true &&
          generalChatDesktopShow === true,
        'page-full':
          generalSidebarDesktopShow !== true &&
          generalChatDesktopShow !== true,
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
        <Sidebar />
        <Navbar />
        <Chat />
        <div v-if="generalChatMobileShow || generalSidebarMobileShow" class="mobile-blank"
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
        <!-- <main v-bind:class="{ 'main-background': generalSidebarMobile !== 'Chat' }" ref="mainContainer"> -->
        <Modals />
        <Notifications />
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
import Sidebar from "@/components/sidebar/Sidebar";
import Chat from "@/components/chat/Chat";
import Footer from "@/components/footer/Footer";
import Modals from "@/components/modals/Modals";
import Notifications from "@/components/notifications/Notifications";
import Bets from "@/components/bets/Bets";

export default {
  components: {
    AppLoader,
    AppMaintenance,
    Navbar,
    Chat,
    Footer,
    Modals,
    Notifications,
    Sidebar,
    Bets,
  },
  methods: {
    ...mapActions(["socketConnectGeneral", "generalSetSidebarMobileShow", "generalSetChatMobileShow"]),
    hideMobileChatSidebar() {
      this.generalSetSidebarMobileShow(false);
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
      "generalSidebarDesktopShow",
      "generalChatMobileShow",
      "generalSidebarMobileShow",
    ]),
    appGetRouteName() {
      return this.$route.name;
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
        if (this.generalSidebarMobileShow && window.innerWidth <= 1024) this.generalSetSidebarMobileShow(false);
        if (this.generalChatMobileShow && window.innerWidth <= 1024) this.generalSetChatMobileShow(false);
      },
    },
  },
  created() {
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

body .app-page main {
  position: absolute;
  width: calc(100% - 220px - 329px);

  top: 90px;
  left: 220px;
  transition: all 0.3s ease;
  justify-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  z-index: -1;
  height: calc(100vh - 90px);
  overflow-x: hidden;
  overflow-y: scroll;
}

body .app-page.page-nochat main {
  width: calc(100% - 220px);
  justify-self: center;
}

body .app-page.page-nosidebar main {
  width: calc(100% - 329px - 64px);
  justify-self: center;
  left: 64px;
}

body .app-page.page-full main {
  width: calc(100% - 64px);
  justify-self: center;
  left: 64px;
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
  max-width: 1350px;
  width: 95%;
  padding: 10px 20px;
  justify-self: center;
  /* overflow: hidden; */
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
  body .app-page main {
    width: 100%;
    left: 0;
  }

  .main-child {
    width: 98%;
    padding: 0 0px;
  }

  body .app-page.page-nochat main {
    width: 100%;
    left: 0;
  }

  body .app-page.page-nosidebar main {
    width: 100%;
    left: 0;
  }

  body .app-page.page-full main {
    width: 100%;
    left: 0;
  }

  body .app-page .mobile-blank {
    display: block;
  }
}

@media only screen and (max-width: 768px) {
  body .app-page main {
    width: 100%;
    left: 0;
  }

  .main-child {
    width: 100%;
    padding: 0 0px;
  }
}
</style>
