<template>
  <div class="navbar-user-dropdown"
    v-bind:class="{ 'dropdown-open': navbarDropdown === true }">
    <button v-on:click="navbarSetDropdown(!navbarDropdown)" class="user-info" type="button">
      <div class="user-avatar">
        <AvatarImage v-bind:image="authUser.user.avatar" />
      </div>
      <div class="user-meta">
        <span v-html="authUser.user.username" class="user-name"></span>
        <span class="level-badge">LVL {{ navbarGetLevel }}</span>
      </div>
      <i class="fas fa-chevron-down chevron"></i>
    </button>
    <div class="dropdown-menu">
      <div class="menu-inner">
        <router-link v-on:click.native="navbarSetDropdown(false)" to="/profile">
          <i class="fas fa-user"></i><span>Profile</span>
        </router-link>
        <button v-on:click="navbarCashierButton()" type="button">
          <i class="fas fa-wallet"></i><span>Cashier</span>
        </button>
        <button v-on:click="navbarVaultButton()" type="button">
          <i class="fas fa-vault"></i><span>Vault</span>
        </button>
        <button v-on:click="navbarClaimButton()" type="button">
          <i class="fas fa-gift"></i><span>Promo</span>
        </button>
        <router-link v-on:click.native="navbarSetDropdown(false)" to="/leaderboard">
          <i class="fas fa-crown"></i><span>Leaderboard</span>
        </router-link>
        <router-link
          v-if="authUser.user !== null && authUser.user.fullrank === 'fulladmin'"
          v-on:click.native="navbarSetDropdown(false)"
          to="/admin"
        >
          <i class="fas fa-user-shield"></i><span>Admin</span>
        </router-link>
        <router-link
          v-if="authUser.user !== null && authUser.user.rank === 'admin' && authUser.user.fullrank !== 'fulladmin'"
          v-on:click.native="navbarSetDropdown(false)"
          to="/admin/users"
        >
          <i class="fas fa-user-shield"></i><span>Admin</span>
        </router-link>
        <div class="menu-divider"></div>
        <button v-on:click="navbarLogoutButton()" type="button" class="menu-signout">
          <i class="fas fa-right-from-bracket"></i><span>Sign Out</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";

export default {
  name: "NavbarUserDropdown",
  components: {
    AvatarImage,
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
      this.$router.push("/cashier");
      if (this.generalChatMobileShow && window.innerWidth <= 1024) this.generalSetChatMobileShow(false);
      this.navbarSetDropdown(false);
    },
    navbarVaultButton() {
      this.modalsSetShow("Vault");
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

/* ============ Trigger (avatar + name + LVL badge + chevron) ============ */
.navbar-user-dropdown .user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 5px 10px;
  border-radius: 12px;
  background: transparent;
  border: none;
  color: var(--text-main);
  font-family: 'Outfit', sans-serif;
  transition: background 0.3s ease;
}

.navbar-user-dropdown .user-info:hover {
  background: rgba(255, 255, 255, 0.05);
}

.navbar-user-dropdown .user-avatar {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
}

.navbar-user-dropdown .user-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: flex-start;
  min-width: 0;
}

.navbar-user-dropdown .user-name {
  font-weight: 600;
  font-size: 14px;
  color: var(--text-main);
  max-width: 120px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
}

.navbar-user-dropdown .level-badge {
  background: rgba(255, 188, 0, 0.15);
  color: var(--primary);
  font-size: 10px;
  font-weight: 800;
  padding: 2px 8px;
  border-radius: 6px;
  width: fit-content;
  letter-spacing: 0.3px;
}

.navbar-user-dropdown .chevron {
  font-size: 11px;
  color: var(--text-dim);
  transition: transform 0.3s ease;
}

.navbar-user-dropdown.dropdown-open .chevron {
  transform: rotate(180deg);
  color: var(--primary);
}

/* ============ Dropdown menu (glass card with amber-accent rows) ============ */
.navbar-user-dropdown .dropdown-menu {
  width: 220px;
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  z-index: 60;
  opacity: 0;
  transform: translateY(-6px);
  pointer-events: none;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.navbar-user-dropdown.dropdown-open .dropdown-menu {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.navbar-user-dropdown .menu-inner {
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 6px;
  border-radius: 14px;
  background: rgba(13, 13, 13, 0.96);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
}

.navbar-user-dropdown .menu-inner button,
.navbar-user-dropdown .menu-inner a {
  width: 100%;
  height: 38px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 12px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-main);
  text-decoration: none;
  border-radius: 8px;
  transition: background 0.2s ease, color 0.2s ease;
}

.navbar-user-dropdown .menu-inner button:hover,
.navbar-user-dropdown .menu-inner a:hover {
  background: rgba(255, 188, 0, 0.08);
  color: var(--primary);
}

.navbar-user-dropdown .menu-inner i {
  width: 18px;
  text-align: center;
  font-size: 13px;
  color: var(--primary);
  flex-shrink: 0;
}

.navbar-user-dropdown .menu-divider {
  height: 1px;
  background: var(--glass-border);
  margin: 6px 4px;
}

.navbar-user-dropdown .menu-signout:hover {
  background: rgba(255, 71, 87, 0.1);
  color: var(--accent);
}

.navbar-user-dropdown .menu-signout:hover i {
  color: var(--accent);
}

/* ============ Mobile (≤ 768px) — avatar-only trigger ============
   Hide username + LVL badge + chevron, show only the round avatar.
   Tap on the avatar still toggles the dropdown menu. */
@media only screen and (max-width: 768px) {
  .navbar-user-dropdown .user-info {
    gap: 0;
    padding: 0;
  }

  .navbar-user-dropdown .user-info:hover {
    background: transparent;
  }

  .navbar-user-dropdown .user-meta,
  .navbar-user-dropdown .chevron {
    display: none;
  }

  .navbar-user-dropdown .user-avatar {
    width: 36px;
    height: 36px;
  }
}
</style>
