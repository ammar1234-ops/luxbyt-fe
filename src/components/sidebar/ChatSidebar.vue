<template>
  <div class="chat-shell">
    <aside
      id="chat"
      class="chat-sidebar"
      v-bind:class="{
        'chat-hidden-mobile': !generalChatMobileShow,
        'chat-hidden-desktop': !generalChatDesktopShow,
      }"
    >
      <!-- Header -->
      <div class="chat-header">
        <h3>
          <i class="fas fa-comments"></i>
          <span>Global Chat</span>
        </h3>
        <button class="icon-btn" v-on:click="chatHide" aria-label="Close chat">
          <i class="fas fa-times"></i>
        </button>
      </div>

    <!-- Rain element:
         - active rain (2 min): show the LIVE RAIN card with countdown + JOIN button
         - cooldown (28 min):    show the rain pool + progress + tip button -->
    <template v-if="isRainEnabled">
      <RainJoin v-if="generalRain.active !== null" />
      <RainTipDropdown v-else />
    </template>

    <!-- Messages -->
    <div class="chat-messages" v-on:scroll="chatHandleScroll" ref="chatMessages">
      <transition name="fade" mode="out-in">
        <div
          v-if="chatMessages.data === null || chatMessages.loading === true"
          class="messages-loading"
          key="loading"
        >
          <div v-for="index in 4" v-bind:key="index" class="loading-placeholder">
            <div class="placeholder-row">
              <div class="placeholder-avatar"></div>
              <div class="placeholder-username"></div>
            </div>
            <div class="placeholder-text"></div>
          </div>
        </div>
        <div v-else class="messages-list" key="list">
          <ChatMessageElement
            v-for="message in chatVisibleMessages"
            v-bind:key="message._id"
            v-bind:rainEnabled="isRainEnabled"
            v-bind:message="message"
          />
        </div>
      </transition>
    </div>

    <!-- Input area -->
    <div class="chat-input-area">
      <div class="input-row">
        <input
          class="chat-input"
          v-model="chatMessage"
          v-on:keyup.enter="chatMessageButton"
          type="text"
          placeholder="Type a message..."
          maxlength="200"
        />
        <button class="send-btn" v-on:click="chatMessageButton" aria-label="Send">
          <i class="fas fa-paper-plane"></i>
        </button>
      </div>
      <div class="chat-footer">
        <ChatRoomDropdown />
        <button class="rules-btn" v-on:click="modalsSetShow('ChatRules')" title="Chat rules">
          <i class="fas fa-scroll"></i>
        </button>
      </div>
    </div>

    </aside>

    <!-- Floating reopen button (desktop): visible when desktop chat is hidden -->
    <button
      v-show="!generalChatDesktopShow"
      class="open-chat-btn open-chat-btn-desktop"
      v-on:click="generalSetChatDesktopShow(true)"
      aria-label="Open chat"
    >
      <img src="@/assets/img/chat.png" alt="Chat" class="open-chat-icon" />
    </button>

    <!-- Floating reopen button (mobile): bound to mobile show state -->
    <button
      v-show="!generalChatMobileShow"
      class="open-chat-btn open-chat-btn-mobile"
      v-on:click="generalSetChatMobileShow(true)"
      aria-label="Open chat"
    >
      <img src="@/assets/img/chat.png" alt="Chat" class="open-chat-icon" />
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ChatRoomDropdown from "@/components/chat/ChatRoomDropdown";
import ChatMessageElement from "@/components/chat/ChatMessageElement";
import RainJoin from "@/components/rain/RainJoin";
import RainTipDropdown from "@/components/rain/RainTipDropdown";

export default {
  name: "ChatSidebar",
  components: {
    ChatRoomDropdown,
    ChatMessageElement,
    RainJoin,
    RainTipDropdown,
  },
  data() {
    return {
      chatMessage: "",
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "modalsSetShow",
      "modalsSetData",
      "chatSetScroll",
      "chatGetMessagesSocket",
      "chatSendMessageSocket",
      "chatSendClearSocket",
      "chatSendLockSocket",
      "generalSetUserInfoData",
      "generalGetUserInfoSocket",
      "generalSendRainCreateSocket",
      "generalSetChatDesktopShow",
      "generalSetChatMobileShow",
    ]),
    chatScrollToBottom() {
      this.$nextTick(() => {
        const container = this.$refs.chatMessages;
        if (container) container.scrollTop = container.scrollHeight;
      });
    },
    chatHandleScroll() {
      const container = this.$refs.chatMessages;
      if (!container) return;
      this.chatSetScroll(
        container.scrollHeight - (container.scrollTop + container.clientHeight) < 100
      );
    },
    chatHandleCommand(command) {
      this.generalSetUserInfoData(null);
      const args = command.split(" ");

      if (
        args[0] === "/tip" ||
        (["/mute", "/ban"].includes(args[0]) === true &&
          ["admin", "mod"].includes(this.authUser.user.rank) === true)
      ) {
        if (
          args[1] === undefined ||
          args[1].trim() === "" ||
          args[1].match(/^[0-9a-fA-F]{24}$/) === null
        ) {
          this.notificationShow({ type: "error", message: "You need to provide a valid user id." });
          return;
        }

        const data = { userId: args[1] };
        this.generalGetUserInfoSocket(data);

        if (args[0] === "/tip") this.modalsSetShow("Tip");
        else if (args[0] === "/mute") this.modalsSetShow("Mute");
        else if (args[0] === "/ban") this.modalsSetShow("Ban");
      } else if (args[0] === "/rain") {
        const data = { amount: Math.floor(args[1] * 1000) };
        this.generalSendRainCreateSocket(data);
      } else if (args[0] === "/clear") {
        this.chatSendClearSocket({});
      } else if (args[0] === "/lock") {
        this.chatSendLockSocket({ value: false });
      } else if (args[0] === "/unlock") {
        this.chatSendLockSocket({ value: true });
      }
    },
    chatMessageButton() {
      if (this.authUser.user === null) {
        this.notificationShow({ type: "error", message: "Please sign in to perform this action." });
        return;
      }
      if (this.generalSettings.chat.enabled === false && this.authUser.user.rank !== "admin") {
        this.notificationShow({ type: "error", message: "Chatting is disabled by System." });
        return;
      }
      if (
        this.generalSettings.chat.mode === "normal" &&
        this.authUser.user.rank !== "admin" &&
        new Date().getTime() - this.chatLastMessage < 3000
      ) {
        this.notificationShow({ type: "error", message: "You can only send 1 message every 3 seconds." });
        return;
      }
      if (
        this.generalSettings.chat.mode === "slow" &&
        this.authUser.user.rank !== "admin" &&
        new Date().getTime() - this.chatLastMessage < 6000
      ) {
        this.notificationShow({
          type: "error",
          message: "You can only send 1 message every 6 seconds because the chat is in slow mode.",
        });
        return;
      }

      const message = this.chatMessage.trim();
      if (message === "") {
        this.notificationShow({ type: "error", message: "Please enter a message." });
        return;
      }

      const verb = message.split(" ")[0];
      if (["/tip", "/rain"].includes(verb)) {
        this.chatHandleCommand(message);
      } else if (
        ["mod", "admin"].includes(this.authUser.user.rank) &&
        ["/clear", "/lock", "/unlock", "/mute", "/ban"].includes(verb)
      ) {
        this.chatHandleCommand(message);
      } else {
        this.chatSendMessageSocket({ message });
      }

      this.chatMessage = "";
    },
    chatHide() {
      if (window.innerWidth > 1024) this.generalSetChatDesktopShow(false);
      else this.generalSetChatMobileShow(false);
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "generalSettings",
      "authUser",
      "chatScroll",
      "chatRoom",
      "chatMessages",
      "chatLastMessage",
      "generalRain",
      "generalChatDesktopShow",
      "generalChatMobileShow",
    ]),
    isRainEnabled() {
      return this.generalSettings?.general?.rain?.enabled ?? false;
    },
    chatVisibleMessages() {
      if (this.chatMessages.data === null) return [];
      return this.chatMessages.data.filter(
        (m) => m.type !== "system" && m.type !== "rainTip" && m.type !== "rainCompleted"
      );
    },
  },
  watch: {
    "chatMessages.data": {
      handler() {
        const list = this.chatMessages.data;
        if (!list) return;
        const last = list[list.length - 1];
        if (
          this.chatScroll === true ||
          list.length === 0 ||
          (this.authUser.user !== null &&
            last !== undefined &&
            last.type === "user" &&
            last.user._id === this.authUser.user._id)
        ) {
          setTimeout(() => this.chatScrollToBottom(), 200);
        }
      },
      deep: true,
    },
    "generalRain.active": {
      handler() {
        setTimeout(() => this.chatScrollToBottom(), 125);
      },
      deep: true,
    },
    generalChatMobileShow(state) {
      if (state === true) this.chatScrollToBottom();
    },
    generalChatDesktopShow(state) {
      if (state === true) this.chatScrollToBottom();
    },
  },
  mounted() {
    this.chatScrollToBottom();
  },
};
</script>

<style scoped>
/* ============ Sidebar shell ============ */
aside#chat.chat-sidebar {
  width: 320px;
  height: calc(100% - 80px);
  position: fixed;
  top: 80px;
  left: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: rgba(10, 10, 10, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-right: 1px solid var(--glass-border);
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
  transition: transform 0.3s ease;
}

/* Desktop: only chat-hidden-desktop drives the transform.
   chat-hidden-mobile is ignored at this breakpoint so the two
   classes can't cascade-fight each other on initial render. */
aside#chat.chat-hidden-desktop { transform: translateX(-100%); }

/* ============ Header ============ */
.chat-header {
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--glass-border);
  flex-shrink: 0;
}

.chat-header h3 {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: var(--text-dim);
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}

.chat-header h3 i { color: var(--primary); font-size: 14px; }

.icon-btn {
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 14px;
  cursor: pointer;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.icon-btn:hover {
  color: var(--primary);
  background: rgba(255, 255, 255, 0.05);
}

/* ============ Messages list ============ */
.chat-messages {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-x: hidden;
  overflow-y: auto;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 188, 0, 0.25) transparent;
}

.chat-messages::-webkit-scrollbar { width: 4px; }
.chat-messages::-webkit-scrollbar-track { background: transparent; }
.chat-messages::-webkit-scrollbar-thumb {
  background: rgba(255, 188, 0, 0.25);
  border-radius: 4px;
}
.chat-messages::-webkit-scrollbar-thumb:hover { background: var(--primary); }

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* loading skeleton */
.messages-loading {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.loading-placeholder {
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  padding: 10px;
}

.placeholder-row {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.placeholder-avatar {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  background: linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 100%);
  background-size: 200% 100%;
  animation: chat-shimmer 1.4s linear infinite;
}

.placeholder-username {
  width: 80px;
  height: 12px;
  border-radius: 4px;
  background: linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 100%);
  background-size: 200% 100%;
  animation: chat-shimmer 1.4s linear infinite;
}

.placeholder-text {
  height: 14px;
  border-radius: 4px;
  background: linear-gradient(90deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 100%);
  background-size: 200% 100%;
  animation: chat-shimmer 1.4s linear infinite;
}

@keyframes chat-shimmer {
  0%   { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter, .fade-leave-to { opacity: 0; }

/* ============ Input area ============ */
.chat-input-area {
  padding: 14px 20px;
  background: var(--bg-chat);
  border-top: 1px solid var(--glass-border);
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
}

.input-row {
  display: flex;
  gap: 10px;
}

.chat-input {
  flex: 1;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  padding: 11px 14px;
  border-radius: 10px;
  color: var(--text-main);
  font-family: inherit;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s ease;
  min-width: 0;
}

.chat-input:focus { border-color: rgba(255, 188, 0, 0.4); }
.chat-input::placeholder { color: var(--text-dim); opacity: 0.7; }

.send-btn {
  background: var(--primary);
  color: #000;
  border: none;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.send-btn:hover {
  background: var(--secondary);
  transform: scale(1.05);
}

.send-btn:active { transform: scale(0.97); }

.chat-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.rules-btn {
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 14px;
  cursor: pointer;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.rules-btn:hover {
  color: var(--primary);
  background: rgba(255, 255, 255, 0.05);
}

/* ============ Floating reopen button — uses chat.png as-is (no button chrome) ============ */
.open-chat-btn {
  position: fixed;
  left: 16px;
  bottom: 16px;
  width: 38px;
  height: 38px;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  transition: transform 0.2s ease;
}

.open-chat-icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.open-chat-btn:hover { transform: scale(1.05); }
.open-chat-btn:active { transform: scale(0.95); }

/* Two variants of the button: desktop one always desktop-only,
   mobile one mobile-only (positioned above the bottom tab bar). */
.open-chat-btn-mobile { display: none; }

/* ============ Responsive ============ */
@media only screen and (max-width: 1024px) {
  aside#chat.chat-sidebar {
    /* 70px navbar at top + 64px MobileTabBar at bottom */
    height: calc(100% - 60px - 64px);
    top: 60px;
    left: 0;
  }

  /* On mobile both floating chat buttons are hidden — the MobileTabBar
     provides the "open chat" action via its leftmost tab. */
  .open-chat-btn-desktop,
  .open-chat-btn-mobile { display: none !important; }

  aside#chat.chat-hidden-desktop { transform: translateX(0); }
  aside#chat.chat-hidden-mobile  { transform: translateX(-100%); }
}

@media only screen and (max-width: 640px) {
  aside#chat.chat-sidebar {
    width: 100%;
    z-index: 50;
  }
}
</style>
