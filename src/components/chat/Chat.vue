<template>
  <aside id="chat" v-bind:class="{
    'chat-hidden-mobile': !generalChatMobileShow,
    'chat-hidden-desktop': !generalChatDesktopShow,
    'chat-rain': generalRain.active !== null,
  }">

    <div v-bind:class="{
      'chat-toggle-show': generalChatDesktopShow !== true,
      'chat-toggle': true,
    }">
      <button v-on:click="generalSetChatDesktopShow(true)">
        <svg data-v-91702dd6="" width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">
          <path data-v-91702dd6=""
            d="M23.214,0H2.786A2.786,2.786,0,0,0,0,2.788V17.645a2.786,2.786,0,0,0,2.786,2.786h3.3l-.505,4.541a.929.929,0,0,0,1.544.792l5.926-5.333H23.214A2.786,2.786,0,0,0,26,17.645V2.788A2.786,2.786,0,0,0,23.214,0Z">
          </path>
        </svg>
      </button>
    </div>
    <div class="chat-header">
      <!-- Online counter hidden -->
      <!-- <div class="header-online">
        <div class="online-dot">
          <div class="dot-wave"></div>
        </div>
        {{ chatGetOnline }} Online
      </div> -->
      <div class="footer-actions">
        <button v-on:click="modalsSetShow('ChatRules')" class="button-rules">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M20.5757 20.6014C16.0828 25.0944 8.79703 25.0944 4.30412 20.6014C-0.188777 16.1085 -0.188777 8.82273 4.30412 4.32983C8.79703 -0.163074 16.0828 -0.163074 20.5757 4.32983C25.0686 8.82273 25.0686 16.1085 20.5757 20.6014Z"
              fill="url(#paint0_linear_0_1209)" />
            <path
              d="M12.4409 0.95954C14.9842 0.95954 17.5286 1.79669 19.622 3.47305C20.1592 3.90345 20.1962 4.70979 19.7093 5.19667L5.17359 19.7323C4.6867 20.2192 3.88036 20.1833 3.44997 19.645C1.7736 17.5516 0.935425 15.0083 0.935425 12.465C0.935425 9.52009 2.05917 6.57618 4.30562 4.32871C6.55207 2.08123 9.497 0.958511 12.4419 0.958511L12.4409 0.95954Z"
              fill="#9D6B26" />
            <path
              d="M16.3534 3.10122L3.0771 16.3776C2.57275 16.8819 1.7089 16.6806 1.49011 16.0016C1.12032 14.8542 0.935425 13.6596 0.935425 12.465C0.935425 9.52009 2.05917 6.57619 4.30562 4.32871C6.55207 2.08123 9.497 0.958511 12.4419 0.958511C13.6366 0.958511 14.8312 1.14341 15.9785 1.51319C16.6565 1.73198 16.8578 2.59584 16.3545 3.10019L16.3534 3.10122Z"
              fill="url(#paint1_linear_0_1209)" />
            <path
              d="M4.30383 20.6013C8.79674 25.0953 16.0825 25.0953 20.5754 20.6013C25.0683 16.1084 25.0683 8.82261 20.5754 4.32971L4.30383 20.6013Z"
              fill="url(#paint2_linear_0_1209)" />
            <path
              d="M23.9466 12.465C23.9466 15.4099 22.8228 18.3538 20.5764 20.6013C16.8292 24.3484 11.1407 24.9709 6.74947 22.4677C6.14959 22.1256 6.03455 21.31 6.52246 20.8221L20.7983 6.54633C21.28 6.06458 22.0946 6.16319 22.4325 6.75485C23.4412 8.51852 23.9456 10.4907 23.9456 12.4639L23.9466 12.465Z"
              fill="url(#paint3_linear_0_1209)" />
            <path
              d="M9.16091 22.0816C8.66067 22.5818 8.89487 23.4375 9.58103 23.6131C13.3888 24.5858 17.5961 23.5823 20.577 20.6024C23.5569 17.6226 24.5605 13.4142 23.5877 9.60642C23.4121 8.92027 22.5574 8.68606 22.0562 9.1863L9.16091 22.0816Z"
              fill="url(#paint4_linear_0_1209)" />
            <path
              d="M6.63065 6.65635C9.83855 3.44845 15.0402 3.44845 18.2481 6.65635C21.456 9.86424 21.456 15.0659 18.2481 18.2738C15.0402 21.4817 9.83855 21.4817 6.63065 18.2738C3.42276 15.0659 3.42276 9.86424 6.63065 6.65635Z"
              fill="#3D2A14" />
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M4.78687 12.7213C4.78687 13.0181 5.02754 13.2588 5.32442 13.2588H6.78276C7.0373 15.9965 9.21653 18.1757 11.9542 18.4303V19.8886C11.9542 20.1855 12.1949 20.4262 12.4918 20.4262C12.7887 20.4262 13.0293 20.1855 13.0293 19.8886V18.4303C15.767 18.1757 17.9463 15.9965 18.2008 13.2588H19.6591C19.956 13.2588 20.1967 13.0181 20.1967 12.7213C20.1967 12.4244 19.956 12.1837 19.6591 12.1837H18.2008C17.9463 9.446 15.767 7.26678 13.0293 7.01223V5.55389C13.0293 5.25701 12.7887 5.01634 12.4918 5.01634C12.1949 5.01634 11.9542 5.25701 11.9542 5.55389V7.01223C9.21653 7.26678 7.0373 9.446 6.78276 12.1837H5.32442C5.02754 12.1837 4.78687 12.4244 4.78687 12.7213ZM9.80402 12.7213C9.80402 11.2369 11.0074 10.0335 12.4918 10.0335C13.9762 10.0335 15.1795 11.2369 15.1795 12.7213C15.1795 14.2057 13.9762 15.409 12.4918 15.409C11.0074 15.409 9.80402 14.2057 9.80402 12.7213Z"
              fill="url(#paint5_linear_0_1209)" />
            <path
              d="M10.8791 12.7213C10.8791 11.8306 11.6011 11.1086 12.4918 11.1086C13.3824 11.1086 14.1044 11.8306 14.1044 12.7213C14.1044 13.6119 13.3824 14.3339 12.4918 14.3339C11.6011 14.3339 10.8791 13.6119 10.8791 12.7213Z"
              fill="url(#paint6_linear_0_1209)" />
            <defs>
              <linearGradient id="paint0_linear_0_1209" x1="12.4399" y1="0.960152" x2="12.4399" y2="23.9711"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint1_linear_0_1209" x1="8.78547" y1="0.958511" x2="8.78547" y2="16.6593"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint2_linear_0_1209" x1="14.1245" y1="4.32971" x2="14.1245" y2="23.9718"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint3_linear_0_1209" x1="15.0823" y1="6.23985" x2="15.0823" y2="23.9713"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint4_linear_0_1209" x1="16.4199" y1="8.91833" x2="16.4199" y2="23.9722"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint5_linear_0_1209" x1="12.4918" y1="5.01634" x2="12.4918" y2="20.4262"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
              <linearGradient id="paint6_linear_0_1209" x1="12.4918" y1="5.01634" x2="12.4918" y2="20.4262"
                gradientUnits="userSpaceOnUse">
                <stop stop-color="#9D6B26" />
                <stop offset="1" stop-color="#9D6B26" />
              </linearGradient>
            </defs>
          </svg>
          Chat Rules
        </button>
        <button v-on:click="chatHide()" class="button-close">
          <svg data-v-91702dd6="" width="15" height="15" viewBox="0 0 15 15" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M1.01041 1.71762C0.619883 2.10814 0.619884 2.74131 1.01041 3.13183L5.6066 7.72803L1.01041 12.3242C0.619883 12.7147 0.619883 13.3479 1.01041 13.7384L1.71751 14.4455C2.10804 14.8361 2.7412 14.8361 3.13173 14.4455L7.72792 9.84935L12.3241 14.4455C12.7146 14.8361 13.3478 14.8361 13.7383 14.4455L14.4454 13.7384C14.836 13.3479 14.836 12.7147 14.4454 12.3242L9.84924 7.72803L14.4454 3.13183C14.836 2.74131 14.836 2.10814 14.4454 1.71762L13.7383 1.01051C13.3478 0.619988 12.7146 0.619988 12.3241 1.01051L7.72792 5.60671L3.13173 1.01051C2.7412 0.619989 2.10804 0.619988 1.71751 1.01051L1.01041 1.71762Z">
            </path>
          </svg>
        </button>
      </div>
      <!-- <div class="header-socials">
        <a
          href="https://discord.gg/casino"
          target="_blank"
          class="socials-discord"
        >
          <svg
            data-v-91702dd6=""
            width="16"
            height="12"
            viewBox="0 0 16 12"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              data-v-91702dd6=""
              d="M13.9049 1.44856C13.9049 1.44856 12.7586 0.183144 10.1557 0V0.399561C10.1557 0.399561 11.5833 0.313087 13.3505 2.12683C12.0166 1.12621 10.1137 0.499383 8 0.499383C5.88633 0.499383 3.98342 1.12611 2.64951 2.12683C4.41668 0.313087 5.84428 0.399561 5.84428 0.399561V0C3.24144 0.183144 2.09509 1.44856 2.09509 1.44856C0.111737 4.11231 0 9.93965 0 9.93965C1.86824 12.2872 4.21561 11.9876 4.21561 11.9876L5.07786 10.689C3.96591 10.3754 3.17184 9.65529 2.69458 9.09455C4.02609 10.0758 5.90989 10.689 8 10.689C10.0901 10.689 11.9739 10.0759 13.3054 9.09455C12.8282 9.6552 12.0341 10.3754 10.9221 10.689L11.7844 11.9876C11.7844 11.9876 14.1318 12.2873 16 9.93965C16.0002 9.93956 15.8884 4.11231 13.9049 1.44856ZM5.50907 8.29135C4.75945 8.29135 4.15178 7.61818 4.15178 6.78764C4.15178 5.95719 4.75945 5.28393 5.50907 5.28393C6.2587 5.28393 6.86636 5.95719 6.86636 6.78764C6.86636 7.61809 6.2587 8.29135 5.50907 8.29135ZM10.4911 8.29135C9.74148 8.29135 9.13381 7.61818 9.13381 6.78764C9.13381 5.95719 9.74148 5.28393 10.4911 5.28393C11.2407 5.28393 11.8484 5.95719 11.8484 6.78764C11.8484 7.61809 11.2408 8.29135 10.4911 8.29135Z"
            ></path>
          </svg>
        </a>
        <a
          href="https://x.com/GoonCoin_SOL"
          target="_blank"
          class="socials-twitter"
        >
          <svg
            data-v-91702dd6=""
            width="16"
            height="14"
            viewBox="0 0 16 14"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              data-v-91702dd6=""
              d="M16 1.69446C15.405 1.97358 14.771 2.1586 14.11 2.24843C14.79 1.81424 15.309 1.13193 15.553 0.309528C14.919 0.713778 14.219 0.99932 13.473 1.15867C12.871 0.473154 12.013 0.048584 11.077 0.048584C9.261 0.048584 7.799 1.62495 7.799 3.55743C7.799 3.83549 7.821 4.10285 7.875 4.35738C5.148 4.21514 2.735 2.81738 1.114 0.688112C0.831 1.21321 0.665 1.81424 0.665 2.46125C0.665 3.67614 1.25 4.75307 2.122 5.37656C1.595 5.36586 1.078 5.20224 0.64 4.9445C0.64 4.95519 0.64 4.9691 0.64 4.983C0.64 6.68769 1.777 8.10364 3.268 8.42982C3.001 8.50789 2.71 8.54532 2.408 8.54532C2.198 8.54532 1.986 8.53249 1.787 8.48543C2.212 9.87464 3.418 10.896 4.852 10.9291C3.736 11.8627 2.319 12.4253 0.785 12.4253C0.516 12.4253 0.258 12.4124 0 12.3771C1.453 13.3792 3.175 13.9514 5.032 13.9514C11.068 13.9514 14.368 8.60414 14.368 3.96917C14.368 3.8141 14.363 3.66438 14.356 3.51572C15.007 3.02164 15.554 2.40457 16 1.69446Z"
            ></path>
          </svg>
        </a>
        <a
          href="https://t.me/GoonCoin_SOL"
          target="_blank"
          class="socials-telegram"
        >
          <img src="@/assets/img/telegram.png" alt="telegram" />
        </a>
        <a
          href="https://www.gooncoinsol.com/"
          target="_blank"
          class="socials-telegram"
        >
          <img src="@/assets/img/site.png" alt="telegram" />
        </a>
      </div> -->
    </div>
    <div class="chat-room">
      <!-- <ChatRoomDropdown /> -->
      <RainTipDropdown v-if="isRainEnabled" />
    </div>

    <div class="chat-content"
      v-bind:class="{ 'rain-enabled': isRainEnabled, 'rain-join-layout': generalRain.active !== null }">
      <div v-if="generalRain.active !== null" class="content-rain">
        <transition name="fade-slide" mode="out-in">
          <RainJoin v-if="generalRain.active !== null && isRainEnabled" />
        </transition>
      </div>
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
  height: calc(100% - 139px);
  position: fixed;
  top: 90px;
  right: 9px;
  background-color: #151A23;
  z-index: 10;
  transition: transform ease 0.3s;
  border-top-left-radius: 13px;
  border-top-right-radius: 13px;
}

aside#chat.chat-hidden-mobile {
  transform: translateX(0);
}

aside#chat.chat-hidden-desktop {
  transform: translateX(329px);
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
  display: none;
  left: -72px;
  bottom: -25px;
}

aside#chat .chat-toggle-show {
  display: block;
}



aside#chat .chat-toggle button {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #ffffff28;
  border: #ffffff;
  backdrop-filter: blur(3px);
}

aside#chat .chat-toggle button svg {
  width: 21px;
  margin-top: 6px;
  fill: #ffffff;
  transform: scaleX(-100%);
  transition: all 0.2s ease;
}

aside#chat .chat-toggle button:hover {
  border: #fff 1px solid;
}

aside#chat .chat-toggle button:hover svg {
  scale: 1.1;

  fill: #fff;
}

aside#chat .chat-header {
  width: 100%;
  height: 67px;
  padding: 0 18px;
  display: flex;
  z-index: 100;
  justify-content: flex-end;
  align-items: center;
  border-bottom: 1px solid rgb(36, 3, 36);
  border-top: 5px;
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
}

aside#chat .chat-content {
  width: 100%;
  height: calc(100% - 67px);

  position: relative;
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
  bottom: -48px;
}

aside#chat .footer-input {
  width: 100%;
  background: #151B21;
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
    height: calc(100% - 139px - 65px);

    transition: transform ease 0.3s;
  }

  aside#chat .chat-toggle button {
    display: none;
  }

  aside#chat.chat-hidden-desktop {
    transform: translateX(0);
  }

  aside#chat.chat-hidden-mobile {
    transform: translateX(329px);
  }
}

@media only screen and (max-width: 640px) {
  aside#chat {
    width: 100%;
    height: calc(100% - 114px);
    top: 0;
    left: 0;
    z-index: 50;
  }

  aside#chat.chat-hidden-mobile {
    transform: translateX(100%);
  }
}



.button-rules svg {
  margin-left: 8px;
}

.button-close {
  position: relative;
  width: 35px;
  left: 10px;
  /* top: 14.35px; */

  background-color: #9D6B26;
  border-radius: 5.06329px;
}

.button-close svg {
  margin-left: 10px;
}
</style>
