<template>
  <aside id="chat" v-bind:class="{
    'chat-hidden-mobile': !generalChatMobileShow,
    'chat-hidden-desktop': !generalChatDesktopShow,
    'chat-rain': generalRain.active !== null,
  }">

    <div class="chat-toggle">
      <button v-on:click="generalChatDesktopShow ? chatHide() : generalSetChatDesktopShow(true)" v-bind:class="{ 'chat-visible': generalChatDesktopShow }">
        <!-- Arrow icon - points right when hidden, left when visible -->
        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" class="chat-toggle-arrow">
          <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"></path>
        </svg>
      </button>
    </div>
    <div class="chat-room">
      <RainTipDropdown v-if="isRainEnabled" />
    </div>
    <div class="chat-overlay"></div>

    <div class="chat-content"
      v-bind:class="{ 'rain-enabled': isRainEnabled, 'rain-join-layout': generalRain.active !== null }">
      <!-- <div v-if="generalRain.active !== null" class="content-rain">
        <transition name="fade-slide" mode="out-in">
          <RainJoin v-if="generalRain.active !== null && isRainEnabled" />
        </transition>
      </div> -->
      <div v-on:scroll="chatHandleScroll()" class="content-messages" ref="chatMessages">
        <transition name="fade" mode="out-in">
          <div v-if="chatMessages.data === null || chatMessages.loading === true" class="messages-loading"
            key="loading">
            <div v-for="index in 4" v-bind:key="index" class="loading-placeholder">
              <div class="placeholder-user">
                <div class="user-avatar"></div>
                <div class="user-username"></div>
              </div>
              <div class="placeholder-text"></div>
            </div>
          </div>
          <div v-else class="messages-list" key="list">
            <ChatMessageElement v-for="message in chatMessages.data" v-bind:key="message._id"
              v-bind:rainEnabled="isRainEnabled" v-bind:message="message" />
          </div>
        </transition>
      </div>
    </div>
    <div class="chat-footer">
      <div class="footer-input">
        <input v-model="chatMessage" v-on:keyup.enter="chatMessageButton" type="text"
          placeholder="Enter your message here..." />
        <button v-on:click="chatMessageButton()">
          <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M4.13283 17.7089L18.0651 11.4958C19.1822 10.9976 19.1822 9.50866 18.0651 9.01049L4.13283 2.79741C2.87053 2.23449 1.56119 3.48448 2.18644 4.65558L4.84639 9.63762C5.05326 10.0251 5.05327 10.4812 4.84639 10.8687L2.18644 15.8507C1.56119 17.0218 2.87053 18.2718 4.13283 17.7089Z"
              fill="url(#paint0_linear_103_1212)" />
            <defs>
              <linearGradient id="paint0_linear_103_1212" x1="10.4641" y1="2.6582" x2="10.4641" y2="17.8481"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
            </defs>
          </svg>
        </button>
      </div>
    </div>
  </aside>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconChatGradient from "@/components/icons/IconChatGradient";
import IconClose from "@/components/icons/IconClose";
import IconUsers from "@/components/icons/IconUsers";
import IconMessage from "@/components/icons/IconMessage";
import IconRules from "@/components/icons/IconRules";
import ChatRoomDropdown from "@/components/chat/ChatRoomDropdown";
import ChatMessageElement from "@/components/chat/ChatMessageElement";
import ChatEmojisDropdown from "@/components/chat/ChatEmojisDropdown";
import RainTipDropdown from "@/components/rain/RainTipDropdown";
import RainJoin from "@/components/rain/RainJoin";

export default {
  name: "Chat",
  components: {
    IconChatGradient,
    IconClose,
    IconUsers,
    IconMessage,
    IconRules,
    ChatRoomDropdown,
    ChatMessageElement,
    ChatEmojisDropdown,
    RainTipDropdown,
    RainJoin,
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
      "generalSetSidebarMobile",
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
        let container = this.$refs.chatMessages;
        container.scrollTop = container.scrollHeight;
      });
    },
    chatAddEmoji(emoji) {
      this.chatMessage = this.chatMessage + emoji;
    },
    chatHandleScroll() {
      let container = this.$refs.chatMessages;
      this.chatSetScroll(
        container.scrollHeight -
        (container.scrollTop + container.clientHeight) <
        100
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
          this.notificationShow({
            type: "error",
            message: "You need to provide a valid user id.",
          });
          return;
        }

        const data = { userId: args[1] };
        this.generalGetUserInfoSocket(data);

        if (args[0] === "/tip") {
          this.modalsSetShow("Tip");
        } else if (args[0] === "/mute") {
          this.modalsSetShow("Mute");
        } else if (args[0] === "/ban") {
          this.modalsSetShow("Ban");
        }
      } else if (args[0] === "/rain") {
        const data = { amount: Math.floor(args[1] * 1000) };
        this.generalSendRainCreateSocket(data);
      } else if (args[0] === "/clear") {
        const data = {};
        this.chatSendClearSocket(data);
      } else if (args[0] === "/lock") {
        const data = { value: false };
        this.chatSendLockSocket(data);
      } else if (args[0] === "/unlock") {
        const data = { value: true };
        this.chatSendLockSocket(data);
      }
    },
    chatMessageButton() {
      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      if (
        this.generalSettings.chat.enabled === false &&
        this.authUser.user.rank !== "admin"
      ) {
        this.notificationShow({
          type: "error",
          message: "Chatting is disabled by System.",
        });
        return;
      }

      if (
        this.generalSettings.chat.mode === "normal" &&
        this.authUser.user.rank !== "admin" &&
        new Date().getTime() - this.chatLastMessage < 3000
      ) {
        this.notificationShow({
          type: "error",
          message: "You can only send 1 message every 3 seconds.",
        });
        return;
      }

      if (
        this.generalSettings.chat.mode === "slow" &&
        this.authUser.user.rank !== "admin" &&
        new Date().getTime() - this.chatLastMessage < 6000
      ) {
        this.notificationShow({
          type: "error",
          message:
            "You can only send 1 message every 6 seconds because the chat is in slow mode.",
        });
        return;
      }

      const message = this.chatMessage.trim();

      if (message === "") {
        this.notificationShow({
          type: "error",
          message: "Please enter a message.",
        });
        return;
      }

      if (["/tip", "/rain"].includes(message.split(" ")[0]) === true) {
        this.chatHandleCommand(message);
      } else if (
        ["mod", "admin"].includes(this.authUser.user.rank) === true &&
        ["/clear", "/lock", "/unlock", "/mute", "/ban"].includes(
          message.split(" ")[0]
        ) === true
      ) {
        this.chatHandleCommand(message);
      } else {
        const data = { message: message };
        this.chatSendMessageSocket(data);
      }

      this.chatMessage = "";
    },
    chatHide() {
      if (window.innerWidth > 1024) {
        this.generalSetChatDesktopShow(false);
      } else {
        this.generalSetChatMobileShow(false);
      }
    },
    isChatHidden() {
      if (window.innerWidth > 1024) {
        return !this.generalChatDesktopShow;
      } else {
        return !this.generalChatMobileShow;
      }
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "generalSidebarMobile",
      "generalSettings",
      "authUser",
      "chatScroll",
      "chatRoom",
      "chatOnline",
      "chatMessages",
      "chatLastMessage",
      "generalRain",
      "generalChatDesktopShow",
      "generalChatMobileShow",
    ]),
    chatGetOnline() {
      let online = 0;

      for (const [key, value] of Object.entries(this.chatOnline)) {
        online = online + value;
      }

      return online;
    },
    isRainEnabled() {
      return this.generalSettings?.general?.rain?.enabled ?? false;
    }
  },
  watch: {
    "chatMessages.data": {
      handler(state, oldState) {
        const message =
          this.chatMessages.data[this.chatMessages.data.length - 1];
        if (
          this.chatScroll === true ||
          this.chatMessages.data.length === 0 ||
          (this.authUser.user !== null &&
            message !== undefined &&
            message.type === "user" &&
            message.user._id === this.authUser.user._id)
        ) {
          setTimeout(() => {
            this.chatScrollToBottom();
          }, 200);
        }
      },
      deep: true,
    },
    "generalRain.active": {
      handler(state, oldState) {
        setTimeout(() => {
          this.chatScrollToBottom();
        }, 125);
      },
      deep: true,
    },
    "generalChatMobileShow": {
      handler(state, oldState) {
        if (this.generalChatMobileShow === true) {
          this.chatScrollToBottom();
        }
      },
    },
    "generalChatDesktopShow": {
      handler(state, oldState) {
        if (this.generalChatDesktopShow === true) {
          this.chatScrollToBottom();
        }
      },
    },
  },
  mounted() {
    this.chatScrollToBottom();
    window.addEventListener("resize", this.isChatHidden);
  },


};
</script>

<style scoped>
aside#chat {
  width: 320px;
  height: calc(100% - 90px);
  position: fixed;
  top: 90px;
  left: 9px;
  background-image: url("~@/assets/img/chat_background.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: #151A23;
  z-index: 10;
  transition: transform ease 0.3s;
}

aside#chat .chat-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(21, 26, 35, 0.75);
  z-index: 1;
  pointer-events: none;
}

aside#chat.chat-hidden-mobile {
  transform: translateX(0);
}

aside#chat.chat-hidden-desktop {
  transform: translateX(-329px);
}

.mobile-blank {
  display: none;
  position: fixed;
  top: 67px;
  left: 0px;
  width: 100%;
  height: 100%;
  background: #0000009A;
  z-index: 0;
}

aside#chat .chat-toggle {
  position: absolute;
  display: block;
  left: 330px;
  bottom: 10px;
  z-index: 100;
}

aside#chat .header-online {
  width: 120px;
  font-family: ADLaM Display;
  display: flex;
  align-items: center;
  font-size: 15px;
  font-weight: 400;
  background: #9D6B26;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

aside#chat .online-dot {
  width: 15px;
  height: 20px;
  position: relative;
  margin-right: 10px;
}

aside#chat .online-dot:before {
  content: "";
  width: 10px;
  height: 10px;
  position: absolute;
  top: 5px;
  left: 5px;
  border-radius: 50%;
  background: #9D6B26;
}

aside#chat .dot-wave {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  animation: online-counter-91702dd6 2s linear infinite forwards;
}


@keyframes online-counter-91702dd6 {
  0% {
    transform: scale(0.2);
    background: #00C74D33;
  }

  50% {
    transform: scale(0.7);
    background: #00C74D33;
  }

  100% {
    transform: scale(1.2);
    background: #00C74D00;
  }
}

aside#chat .footer-actions .button-rules {
  position: relative;
  width: 110px;
  color: #9D6B26 !important;
  -webkit-text-fill-color: #9D6B26 !important;
  background: none !important;
  background-color: transparent !important;
}

aside#chat .header-socials {
  display: flex;
}

aside#chat .header-socials a.socials-twitter svg {
  fill: #53b5ff;
}

aside#chat .header-socials a {
  width: 25px;
  height: 25px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  z-index: 100;
  background: #2f3762;
}

aside#chat .header-socials a.socials-twitter,
aside#chat .header-socials a.socials-telegram {
  margin-left: 10px;
}

aside#chat .header-socials a.socials-telegram img {
  width: 15px;
  height: 15px;
}

aside#chat .header-socials a.socials-discord svg {
  fill: #a4b1ff;
}

aside#chat .chat-room {
  width: 100%;
  position: relative;
  z-index: 2;
}

aside#chat .chat-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: calc(100% - 48px);
  background-color: rgba(21, 26, 35, 0.95);
  z-index: 1;
  pointer-events: none;
}

aside#chat .chat-content {
  width: 100%;
  height: calc(100% - 48px);
  position: relative;
  z-index: 2;
}

aside#chat .chat-content.rain-enabled {
  height: calc(100% - 173px);
}

aside#chat .chat-content::before {
  content: "";
  width: 100%;
  height: 10px;
  position: absolute;
  top: 0;
  left: 0;
  /* background: linear-gradient(180deg, #16121E80); */
  z-index: 10;
}

aside#chat .chat-content .content-messages {
  height: 100%;
  padding: 10px 10px 8px 10px;
  overflow-x: hidden;
  overflow-y: scroll;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-behavior: smooth;
  transition: height 0.2s ease;
}

aside#chat .chat-content.rain-enabled.rain-join-layout .content-messages {
  height: calc(100% - 170px);
}

aside#chat .content-messages::-webkit-scrollbar-track {
  background-color: transparent;
}

aside#chat .content-messages::-webkit-scrollbar {
  width: 0;
  height: 0;
}

aside#chat .messages-loading {
  width: 100%;
  padding: 0 15px;
}

aside#chat .messages-loading.fade-leave-active {
  transition: opacity 0.2s;
}

aside#chat .messages-loading.fade-leave-to {
  opacity: 0;
}

aside#chat .content-lock {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translate(-50%, 0);
}

aside#chat.chat-rain .content-lock {
  bottom: 157px;
  z-index: 100;
}

aside#chat .content-lock button.button-lock {
  height: 30px;
  position: relative;
  padding: 1px;
  filter: drop-shadow(0px 2px 10px #01E6A926) drop-shadow(0px 4px 25px #0F293F59);
  z-index: 1;
}

aside#chat .content-lock button.button-lock::before {
  content: "";
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background-color: #9D6B26;
  clip-path: polygon(7px 0,
      calc(100% - 7px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 7px) 100%,
      7px 100%,
      0 75%,
      0 25%);
  z-index: -1;
}

aside#chat .content-lock button.button-lock .button-inner {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 15px;
  font-size: 10px;

  color: #ffffff;
  background-color: #9D6B26;
  clip-path: polygon(7px 0,
      calc(100% - 7px) 0,
      100% 25%,
      100% 75%,
      calc(100% - 7px) 100%,
      7px 100%,
      0 75%,
      0 25%);
}

aside#chat .content-rain {
  width: 100%;
  display: flex;
  justify-content: center;
  /* padding: 15px 15px 0 15px; */
  padding: 10px 5px 0 5px;
  z-index: 1;
}

aside#chat .content-rain .fade-slide-enter-active,
aside#chat .content-rain .fade-slide-leave-active {
  transition: all 0.3s ease;
}

aside#chat .content-rain .fade-slide-enter,
aside#chat .content-rain .fade-slide-leave-to {
  transform: translateY(-30px);
  opacity: 0;
}

aside#chat .loading-placeholder {
  width: 100%;
  margin-top: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #9D6B26;
}

aside#chat .loading-placeholder:first-of-type {
  margin-top: 0;
}

aside#chat .placeholder-user {
  display: flex;
  align-items: center;
}

aside#chat .user-avatar {
  width: 37px;
  height: 37px;
  position: relative;
  margin-right: 13px;
  border-radius: 50%;
  overflow: hidden;
  background-color: #9D6B26;

}

aside#chat .user-username {
  font-family: Poppins;
  font-weight: 700;
  width: 75px;
  height: 20px;
  position: relative;
  border-radius: 5px;
  overflow: hidden;
  background-color: #F4F3F5;
}

aside#chat .placeholder-text {
  width: 100%;
  height: 19px;
  position: relative;
  margin-top: 8px;
  border-radius: 5px;
  overflow: hidden;
  background-color: #F4F3F5;
}

aside#chat .user-avatar::after,
aside#chat .user-username::after,
aside#chat .placeholder-text::after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation;
  animation-duration: 1s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(to right,
      #ffffff00 0%,
      #FFFFFF1A 50%,
      #ffffff00 100%);
}

aside#chat .messages-list {
  width: 100%;
}

aside#chat .messages-list.fade-enter-active {
  transition: opacity 0.1s;
}

aside#chat .messages-list.fade-enter-from {
  opacity: 0;
}

aside#chat .chat-footer {
  width: 100%;
  height: 48px;
  position: absolute;
  bottom: 0;
  z-index: 3;
}

aside#chat .footer-input {
  width: 100%;
  background: #222835;
}

aside#chat .footer-input input {
  font-family: Inter;
  width: 100%;
  height: 48px;
  padding: 0 56px 0 18px;
  font-size: 15px;
  font-weight: 500;
  color: #fff;
  background: transparent;
}

aside#chat .footer-input input::placeholder {
  color: #7e7e7e;
}

aside#chat .footer-input button {
  position: absolute;
  top: 50%;
  right: 18px;
  transform: translateY(-50%);
  padding: 7px 9px;
  margin: 0;
  z-index: 100;
  border-radius: 4.35px;

  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.3s ease;
}

aside#chat .footer-input button:hover {
  background: #110f0775;
}

aside#chat .footer-input button svg {
  width: 18px;
  height: 18px;
}

aside#chat .footer-actions {
  width: 70%;
  height: 43px;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding-right: 8px;
  margin-left: auto;
}

aside#chat .footer-actions button {
  display: flex;
  align-items: center;
  font-family: "ADLaM Display";
  font-size: 12px;
  font-weight: 400;
  background: #9D6B26;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  background-color:#0D1318;
  border-radius: 10px;
  height: 35px;
}

aside#chat .footer-actions button svg {
  margin-right: 6px;
  fill: #9D6B26;
  transition: all 0.3s ease;
}

@media only screen and (max-width: 1024px) {
  aside#chat {
    height: calc(100% - 65px);
    top: 0;
    left: 9px;
    transition: transform ease 0.3s;
  }

  aside#chat .chat-toggle {
    display: none;
  }

  aside#chat.chat-hidden-desktop {
    transform: translateX(0);
  }

  aside#chat.chat-hidden-mobile {
    transform: translateX(-100%);
  }
}

@media only screen and (max-width: 640px) {
  aside#chat {
    width: 100%;
    height: calc(100% - 65px);
    top: 0;
    left: 0;
    z-index: 50;
  }

  aside#chat.chat-hidden-mobile {
    transform: translateX(-100%);
  }
}



.button-rules svg {
  margin-left: 8px;
}

aside#chat .chat-toggle button {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff28;
  border: 1px solid #ffffff;
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
  padding: 0;
}

aside#chat .chat-toggle button:hover {
  border: #fff 1px solid;
  background: #ffffff40;
}

aside#chat .chat-toggle button svg {
  width: 21px;
  height: 21px;
  fill: #ffffff;
  transition: all 0.2s ease;
}

aside#chat .chat-toggle button.chat-visible svg {
  transform: scaleX(-1);
}

aside#chat .chat-toggle button:hover svg {
  transform: scale(1.1);
  fill: #fff;
}

aside#chat .chat-toggle button.chat-visible:hover svg {
  transform: scaleX(-1) scale(1.1);
}
</style>
