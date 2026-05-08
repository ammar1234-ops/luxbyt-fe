<template>
  <div class="room-selector" v-bind:class="{ active: dropdownOpen }">
    <button class="active-room" v-on:click.stop="chatToggleDropdown" type="button">
      <img :src="roomFlag(chatRoom)" :alt="chatRoom" class="flag-img" />
      <span>{{ chatGetRoomName(chatRoom) }}</span>
      <i class="fas fa-chevron-down chevron"></i>
    </button>

    <div v-if="dropdownOpen" class="room-dropdown">
      <button
        v-for="room in rooms"
        v-bind:key="room.code"
        class="room-item"
        v-on:click="chatRoomButton(room.code)"
        type="button"
      >
        <img :src="room.flag" :alt="room.code" class="flag-img" />
        <span>{{ room.label }}</span>
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";

const flag = (code) => require(`@/assets/img/rooms/${code}.svg`);

export default {
  name: "ChatRoomDropdown",
  data() {
    return {
      dropdownOpen: false,
      rooms: [
        { code: "en", label: "English",  flag: flag("en") },
        { code: "tr", label: "Turkish",  flag: flag("tr") },
        { code: "de", label: "German",   flag: flag("de") },
        { code: "es", label: "Spanish",  flag: flag("es") },
      ],
    };
  },
  methods: {
    ...mapActions(["chatSetRoom"]),
    chatToggleDropdown() {
      this.dropdownOpen = !this.dropdownOpen;
    },
    chatRoomButton(room) {
      this.chatSetRoom(room);
      this.dropdownOpen = false;
    },
    roomFlag(code) {
      return flag(code in { en: 1, tr: 1, de: 1, es: 1 } ? code : "en");
    },
    chatGetRoomName(code) {
      const map = { en: "English", tr: "Turkish", de: "German", es: "Spanish", beg: "Begging" };
      return map[code] || "English";
    },
  },
  computed: {
    ...mapGetters(["chatRoom", "chatOnline"]),
  },
  created() {
    const self = this;
    document.addEventListener("click", function (event) {
      if (!self.$el.contains(event.target) && self.dropdownOpen) {
        self.dropdownOpen = false;
      }
    });
  },
};
</script>

<style scoped>
.room-selector {
  position: relative;
  font-family: 'Outfit', sans-serif;
}

.active-room {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-dim);
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  transition: color 0.3s ease;
}

.active-room:hover { color: var(--text-main); }

.flag-img {
  width: 20px;
  height: auto;
  border-radius: 2px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.chevron {
  font-size: 10px;
  transition: transform 0.3s ease;
}

.room-selector.active .chevron {
  transform: rotate(180deg);
  color: var(--primary);
}

/* Dropdown opens upward (since chat input is at the bottom of the sidebar) */
.room-dropdown {
  position: absolute;
  bottom: calc(100% + 10px);
  left: 0;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  padding: 6px;
  width: 160px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  z-index: 100;
}

.room-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-dim);
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.room-item:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-main);
}
</style>
