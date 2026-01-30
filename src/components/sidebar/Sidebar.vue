<template>
  <nav id="sidebar" v-bind:class="{
    'minimized-desktop': generalSidebarDesktopShow !== true,
    'minimized-mobile': generalSidebarMobileShow !== true,
  }">
    <div class="sidebar-main">
      <div class="sidebar-top">
        <!-- <router-link to="/" class="link-logo">
          <img class="logo-icon" src="@/assets/img/logo.png" />
        </router-link> -->
        <div v-on:click="sidebarToggle()" class="sidebar-toggle">
          <svg viewBox="0 0 512 512" width="24" height="24">
            <path fill="url(#paint2_linear_0_1336)"
              d="M40.421 296.421C18.132 296.421 0 278.289 0 256s18.132-40.421 40.421-40.421h431.158C493.868 215.579 512 233.711 512 256s-18.132 40.421-40.421 40.421zM40.421 107.789C18.132 107.789 0 89.658 0 67.368s18.132-40.421 40.421-40.421h431.158c22.289 0 40.421 18.132 40.421 40.421s-18.132 40.421-40.421 40.421zM40.421 485.053C18.132 485.053 0 466.921 0 444.632s18.132-40.421 40.421-40.421h431.158c22.289 0 40.421 18.132 40.421 40.421s-18.132 40.421-40.421 40.421z">
            </path>
          </svg>
          <div class="sidebar-toggle-text">MENU</div>
        </div>
      </div>

      <div class="lists-container">
        <div class="divider"></div>
        <GameLists />
        <div class="divider"></div>
        <LinkLists />
        <div class="divider"></div>
        <MobileLinkLists />
      </div>
    </div>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import GameLists from "@/components/sidebar/GameLists";
import LinkLists from "@/components/sidebar/LinkLists";
import MobileLinkLists from "@/components/sidebar/MobileLinkLists";

export default {
  name: "Sidebar",
  components: {
    GameLists,
    LinkLists,
    MobileLinkLists,
  },

  methods: {
    ...mapActions([
      "generalSetSidebarDesktopShow",
      "generalSetSidebarMobileShow",
      "generalSetChatMobileShow",
    ]),
    sidebarToggle() {
      if (window.innerWidth >= 1024) {
        this.generalSetSidebarDesktopShow(
          this.generalSidebarDesktopShow === true ? false : true
        );
      } else {
        this.generalSetSidebarMobileShow(
          this.generalSidebarMobileShow === true ? false : true
        );
        this.generalSetChatMobileShow(false);
      }
    },
  },
  computed: {
    ...mapGetters(["generalSidebarDesktopShow", "generalSidebarMobileShow"]),
  },
};
</script>

<style scoped>
nav#sidebar {
  width: 220px;
  height: 100%;
  position: fixed;
  border-right: 1px solid #435758;
  left: 0;
  /* background: #102123; */
  z-index: 100;
  padding-top: 20px;
  transition: all 0.3s ease;
}

nav#sidebar.minimized-desktop {
  width: 64px;
  padding-top: 20px;
}

nav#sidebar .sidebar-main .sidebar-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
}

.sidebar-main .logo-icon {
  width: 151px;
  display: flex;
}

nav#sidebar .sidebar-main .sidebar-toggle {
  display: flex;
  flex-direction: row;
  justify-self: center;
  gap: 20px;
  cursor: pointer;
  margin-bottom: 5px;
}

nav#sidebar .sidebar-main .sidebar-toggle-text {
  font-family: ADLaM Display;
  font-size: 18px;
  font-weight: 400;
  background: #FAF9FA;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

nav#sidebar.minimized-desktop .sidebar-main .link-logo {
  display: none;
}

nav#sidebar.minimized-desktop .sidebar-main {
  padding: 0;
}

nav#sidebar.minimized-desktop .sidebar-main .sidebar-toggle {
  display: flex;
  flex-direction: row;
  justify-self: center;

}

nav#sidebar.minimized-desktop .sidebar-main .sidebar-toggle-text {
  display: none;
}

nav#sidebar.minimized-desktop .sidebar-main .sidebar-top {
  justify-content: center;
}

nav#sidebar .lists-container {
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
  overflow-x: hidden;
}

nav#sidebar .lists-container .divider {
  position: relative;
  margin-left: 20px;
  display: none;
  margin-top: 10px;
  margin-bottom: 10px;
  width: 176px;
  height: 0.5px;
  background: #e4e4e4;
  opacity: 0.1;
}

nav#sidebar.minimized-desktop .lists-container .divider {
  margin-left: 10px;
  width: 46px;
  display: block;
}

nav#sidebar .sidebar-main {
  height: 100%;
  display: flex;
  flex-direction: column;
  margin-left: 0px;

  box-shadow: 0 4px 4px #00000014;
  transition: all 0.3s ease;
  overflow-y: scroll;
}

nav#sidebar .sidebar-main::-webkit-scrollbar-thumb {
  width: 0;
}

nav#sidebar .sidebar-main::-webkit-scrollbar {
  width: 0;
  height: 0;
}

nav#sidebar .sidebar-main::-webkit-scrollbar-track {
  background: transparent;
}

@media only screen and (max-width: 1024px) {
  nav#sidebar {
    margin-top: 79.5px;
    height: calc(100% - 79.5px - 65px);
    position: fixed;
    border-right: 1px solid #435758;
    background: #151A23;
    left: 0;
    z-index: 10;
    transition: all 0.3s ease;
    padding-top: 10px;
  }

  nav#sidebar.minimized-desktop {
    display: flex;
    width: 220px;
    margin-top: 79.5px;
    height: calc(100% - 79.5px - 65px);
    position: fixed;
    border-right: 1px solid #435758;
    left: 0;
    z-index: 10;
    transition: all 0.3s ease;
    padding-top: 10px;
  }

  nav#sidebar.minimized-mobile {
    transform: translateX(-220px);
  }

  nav#sidebar.minimized-desktop .sidebar-main .sidebar-toggle-text {
    display: flex;
  }

  nav#sidebar.minimized-desktop .sidebar-main {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    margin-left: 0px;

    box-shadow: 0 4px 4px #00000014;
    transition: all 0.3s ease;
    overflow-y: scroll;
  }

  nav#sidebar .sidebar-main .sidebar-top,
  nav#sidebar.minimized-desktop .sidebar-main .sidebar-top {
    padding: 10px 25px;
    justify-content: flex-start;
  }

  nav#sidebar.minimized-desktop .sidebar-main {
    justify-content: flex-start;
    padding: 0;
  }

  nav#sidebar.minimized-desktop .sidebar-main .sidebar-toggle {
    display: flex;
    flex-direction: row;
  }

  nav#sidebar .lists-container .divider,
  nav#sidebar.minimized-desktop .lists-container .divider {
    margin-left: 20px;
    margin-top: 5px;
    margin-bottom: 5px;
    width: 176px;
    display: block;
  }
}
</style>
