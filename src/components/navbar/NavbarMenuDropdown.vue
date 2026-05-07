<template>
  <div>
    <div v-if="menuDropdownOpen" class="menu-dropdown-overlay" v-on:click="closeDropdown"></div>
    <div v-if="menuDropdownOpen" class="menu-dropdown" v-bind:class="{ 'menu-dropdown-upward': openUpward }" v-on:click.stop>
      <div class="menu-dropdown-content">
        <GameLists :inSidebar="false" />
      </div>
    </div>
  </div>
</template>

<script>
import GameLists from "@/components/sidebar/GameLists";

export default {
  name: "NavbarMenuDropdown",
  components: {
    GameLists,
  },
  props: {
    menuDropdownOpen: {
      type: Boolean,
      default: false,
    },
    openUpward: {
      type: Boolean,
      default: false,
    },
  },
  methods: {
    closeDropdown() {
      this.$emit("close");
    },
  },
  watch: {
    $route() {
      this.closeDropdown();
    },
  },
};
</script>

<style scoped>
.menu-dropdown-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  z-index: 199;
}

.menu-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 200px;
  max-height: calc(100vh - 100px);
  background: #0d0d0d;
  border: 1px solid #435758;
  border-radius: 8px;
  overflow-y: auto;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  z-index: 200;
}

.menu-dropdown.menu-dropdown-upward {
  top: auto;
  bottom: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%);
}

.menu-dropdown-content {
  padding: 20px 0;
}

.menu-dropdown .divider {
  height: 1px;
  background: #e4e4e4;
  opacity: 0.1;
  margin: 20px 0;
}

@media only screen and (max-width: 1024px) {
  .menu-dropdown-overlay {
    padding-top: 79.5px;
  }

  .menu-dropdown {
    width: 240px;
  }

  .menu-dropdown.menu-dropdown-upward {
    width: 200px;
  }
}

@media only screen and (max-width: 768px) {
  .menu-dropdown.menu-dropdown-upward {
    width: 180px;
  }
}

@media only screen and (max-width: 500px) {
  .menu-dropdown.menu-dropdown-upward {
    width: 160px;
  }
}
</style>
