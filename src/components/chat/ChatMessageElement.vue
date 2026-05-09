<template>
  <div class="chat-message-element" v-bind:class="{
    'element-rain': message.type === 'rainTip' || message.type === 'rainCompleted',
    'element-system': message.type === 'system',
  }">
    <div v-if="message.type === 'rainTip' || message.type === 'rainCompleted'" class="element-rain">
      <div v-if="rainEnabled" class="rain-top">
        <button class="button-user">
          <AvatarImage v-bind:image="'system'" />
          <div class="user-username">System</div>
          <BoxRank v-bind:rank="chatGetRank" />
        </button>
      </div>
      <div v-if="rainEnabled" class="element-text">
        <div class="rain-header">
          <IconRainGradient />
          <span class="text-default-theme">{{
            message.type === "rainTip" ? "Rain Tip" : "Rain Completed!"
          }}</span>
        </div>
        <div class="rain-content">
          <div v-if="message.type === 'rainTip'" class="content-tip">
            <span v-html="message.transaction.user.username" class="content-username"></span>
            tipped
            <div class="tip-amount">
              <img src="@/assets/img/coins.webp" alt="icon" />
              <span>{{
                chatFormatValue(Math.abs(message.transaction.amount)).split(
                  "."
                )[0]
              }}</span>.{{
                  chatFormatValue(Math.abs(message.transaction.amount)).split(
                    "."
                  )[1]
                }}
            </div>
          </div>
          <div v-else class="content-completed">
            {{ message.rain.totalUsers }} participants have been
            awarded
            <div class="completed-amount">
              <img src="@/assets/img/coins.webp" alt="icon" />
              <span>{{
                chatFormatValue(Math.abs(message.rain.amount)).split(".")[0]
              }}</span>.{{
                  chatFormatValue(Math.abs(message.rain.amount)).split(".")[1]
                }}
            </div>
            in total from the rain.
          </div>
        </div>
      </div>
    </div>
    <div v-else-if="message.type === 'system'" class="element-system">
      <div class="system-header">
        <IconSystem />
        <span class="text-orange-gradient">SYSTEM MESSAGE</span>
      </div>
      <div v-html="message.message" class="system-content"></div>
    </div>
    <div v-else class="element-message chat-msg">
      <button v-on:click="chatUserButton()" class="msg-avatar-btn" type="button">
        <AvatarImage v-bind:image="message.user.avatar" />
      </button>

      <div class="msg-content">
        <div class="msg-header">
          <span
            class="msg-level"
            v-bind:class="{ 'msg-level-staff': isStaff }"
          >{{ isStaff ? staffLabel : message.user.level }}</span>
          <button v-on:click="chatUserButton()" class="msg-user" type="button">
            <span class="user-name">{{ message.user.username }}</span>
            <span class="msg-colon">:</span>
          </button>
        </div>

        <div v-if="chatGetGameLink === null" v-html="message.message" class="msg-text"></div>
        <div v-else class="msg-text">
          <button v-on:click="chatLinkButton()" class="button-game">
            <i v-if="chatGetGameLink.includes('duels')" class="fas fa-khanda"></i>
            <i v-else class="fas fa-fist-raised"></i>
            {{ chatGetGameLink.includes("duels") ? "DICE DUEL" : "CASE BATTLE" }}
          </button>
        </div>
      </div>

      <div
        v-if="authUser.user !== null && (authUser.user.rank === 'admin' || authUser.user.rank === 'mod')"
        class="msg-admin"
      >
        <button v-on:click="chatMuteButton()" class="button-mute" title="Mute user">
          <i class="fas fa-volume-mute"></i>
        </button>
        <button v-on:click="chatRemoveButton()" class="button-remove" title="Delete message">
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconRainGradient from "@/components/icons/IconRainGradient";
import IconSystem from "@/components/icons/IconSystem";
import AvatarImage from "@/components/AvatarImage";
import BoxLevel from "@/components/BoxLevel";
import BoxRank from "@/components/BoxRank";
import BoxUserRank from "@/components/BoxUserRank";


export default {
  name: "ChatMessageElement",
  components: {
    IconRainGradient,
    IconSystem,
    AvatarImage,
    BoxLevel,
    BoxRank,
    BoxUserRank
  },
  props: ["message", "rainEnabled"],
  methods: {
    ...mapActions([
      "modalsSetShow",
      "modalsSetData",
      "generalSetSidebarMobile",
      "generalSetUserInfoData",
    ]),
    chatFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    chatUserButton() {
      // if (this.authUser.user === null || this.message.user.rank === 'system') { return; }

      this.generalSetUserInfoData(this.message.user);
      this.modalsSetShow("ChatUser");
    },
    chatMuteButton() {
      this.generalSetUserInfoData(this.message.user);
      this.modalsSetShow("Mute");
    },
    chatRemoveButton() {
      this.modalsSetData({ user: this.message.user, message: this.message });
      this.modalsSetShow("Remove");
    },
    async chatLinkButton() {
      this.generalSetSidebarMobile(null);
      if (this.chatGetGameLink !== this.$route.fullPath) {
        this.$router.replace(this.chatGetGameLink);
      }
    },
  },
  computed: {
    ...mapGetters(["authUser", "generalSettings"]),
    isStaff() {
      const r = this.message.user && this.message.user.rank;
      return r === "admin" || r === "mod";
    },
    staffLabel() {
      const r = this.message.user && this.message.user.rank;
      if (r === "admin") return "ADMIN";
      if (r === "mod") return "MOD";
      return "";
    },
    chatGetLevelColor() {
      let color = "";

      if (this.message.user === null) return "";
      if (this.message.user.level >= 10 && this.message.user.level < 26) {
        color = "blue";
      } else if (this.message.user.level >= 26 && this.message.user.level < 51) {
        color = "green";
      } else if (this.message.user.level >= 51 && this.message.user.level < 76) {
        color = "orange";
      } else if (this.message.user.level >= 76 && this.message.user.level < 100) {
        color = "red";
      } else if (this.message.user.level >= 100) {
        color = "purple";
      }

      return color;
    },
    showRank() {
      let isShow;
      if (this.message.user.rank === 'mod' || this.message.user.rank === 'admin') {
        isShow = true;
      } else if ((this.authUser && this.authUser?.user?.rank === 'admin') || (this.authUser && this.authUser?.user?.rank === 'mod')) {
        isShow = true;
      } else {
        isShow = false;
      }

      return isShow;
    },
    chatGetRank() {
      // let rank = this.message.user.rakeback;
      let rank = null;

      if (
        this.message.type === "rainTip" ||
        this.message.type === "rainCompleted"
      ) {
        return "system";
      } else if (
        ["admin", "mod", "partner"].includes(this.message.user.rank) === true
      ) {
        rank = this.message.user.rank;
      }

      return rank;
    },
    chatGetGameLink() {
      let link = null;

      if (
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(/(casino\.com\/battles\/[0-9a-fA-F]{24})/) !== null ||
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(/(casino\.com\/battles\/[0-9a-fA-F]{24})/) !== null ||
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(/(casino\.onrender\.com\/battles\/[0-9a-fA-F]{24})/) !==
        null ||
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(
            /(casino-stage\.onrender\.com\/battles\/[0-9a-fA-F]{24})/
          ) !== null ||
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(/(casino\.com\/duels\?game=[0-9a-fA-F]{24})$/) !== null
      ) {
        link = this.message.message
          .replace(/&#x2F;/g, "/")
          .replace(/.*casino\.com/, "");
      }
      if (
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(/(casino\.com\/battles\/[0-9a-fA-F]{24})/) !== null
      ) {
        link = this.message.message
          .replace(/&#x2F;/g, "/")
          .replace(/.*casino\.com/, "");
      }
      if (
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(/(casino\.onrender\.com\/battles\/[0-9a-fA-F]{24})/) !==
        null
      ) {
        link = this.message.message
          .replace(/&#x2F;/g, "/")
          .replace(/.*casino\.onrender\.com/, "");
      }
      if (
        this.message.message
          .replace(/&#x2F;/g, "/")
          .match(
            /(casino-stage\.onrender\.com\/battles\/[0-9a-fA-F]{24})/
          ) !== null
      ) {
        link = this.message.message
          .replace(/&#x2F;/g, "/")
          .replace(/.*casino-stage\.onrender\.com/, "");
      }

      return link;
    },
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Bowldy+One+SC&display=swap');

.chat-message-element {
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin-top: 7px;
  /* padding: 5px 8px; */
  border-radius: 5px;
}

.chat-message-element .element-message {
  width: 100%;
  height: 100%;
}

.chat-message-element .element-top {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-message-element .element-top .top-admin {
  display: flex;
  /* flex-direction: column; */
  justify-content: center;
  align-items: center;
  gap: 2px;
}

.chat-message-element .top-system,
.chat-message-element button.button-user {
  display: flex;
  align-items: center;
}

.chat-message-element .system-avatar,
.chat-message-element button.button-user .avatar-image {
  width: 35px;
  height: 35px;
  margin-right: 4px;
  border-radius: 13px;
}

.chat-message-element .system-avatar {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  background: #0d0d0d;
}

.chat-message-element .system-rank,
.chat-message-element .user-rank {
  height: 19px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-right: 5px;
  padding: 0 5px;
  border-radius: 3px;
  font-size: 10px;

  color: #fff;
  background: #a1aeb5;
}

.chat-message-element .system-rank {
  background: #0d0d0d;
}

.chat-message-element button.button-user.user-blue .user-rank {
  background: #0d0d0d;
}

.chat-message-element button.button-user.user-green .user-rank {
  background: #0d0d0d;
}

.chat-message-element button.button-user.user-orange .user-rank {
  background: #fca311;
}

.chat-message-element button.button-user.user-red .user-rank {
  background: #ff4e4e;
}

.chat-message-element button.button-user.user-pink .user-rank {
  background: #6953f1;
}

.chat-message-element button.button-user.user-mod .user-rank {
  background: #ffbc00;
}

.chat-message-element button.button-user.user-admin .user-rank {
  background: #fd3b31;
}

.chat-message-element .user-rank svg {
  width: 11px;
  margin-right: 5px;
  margin-bottom: 1px;
  fill: #fff;
}

.chat-message-element .system-username,
.chat-message-element .user-username {
  font-family: 'inter';
  font-weight: 600;
  max-width: 150px;
  font-size: 18px;
  margin-left: 5px;

  background: #ffbc00;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-message-element button.button-user.user-mod .user-username {
  max-width: 112px;
}

.chat-message-element button.button-user.user-admin .user-username {
  max-width: 100px;
}

.chat-message-element .top-actions {
  display: flex;
}

.chat-message-element button.button-mute,
.chat-message-element button.button-remove {
  width: 20px;
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 3px;
}

.chat-message-element button.button-mute {
  margin-right: 5px;

  background: #ffbc00;
}

.chat-message-element button.button-remove {
  background: #ffbc00;
}

.chat-message-element button.button-mute svg,
.chat-message-element button.button-remove svg {
  width: 8px;
  fill: #ffffff;
}

.chat-message-element .element-text {
  width: 100%;
  padding: 2px 8px;
  -ms-word-break: break-all;
  word-break: break-all;
  word-break: break-word;
  text-align: left;
  font-size: 15px;
  font-weight: 500;
  color: #a3a5a5;

}

/* Reset on the outer wrapper — the inner .chat-msg owns the visual box now.
   Keeping width:100% so the row spans the chat sidebar. */
.chat-message-element {
  width: 100%;
}


.chat-message-element .button-game .button-inner {
  color: #d4af3c;
  display: flex;
  align-items: center;
}

.chat-message-element .button-game .button-inner svg {
  width: 15px;
  height: 15px;
  margin-right: 10px;
}

.chat-message-element .element-rain {
  width: 100%;
}

.chat-message-element .rain-top {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat-message-element .element-rain .element-text {
  width: 100%;
  margin-top: 5px;
  padding: 8px 15px;
  border-radius: 8px;
  -ms-word-break: break-all;
  word-break: break-all;
  word-break: break-word;
  text-align: left;
  font-size: 13px;
  font-weight: 100;
  color: #e3e6e7;
  background: #0d0d0d;
}

.chat-message-element .element-rain .element-text .rain-header {
  display: flex;
  align-items: center;
  gap: 7px;
}

.chat-message-element .element-rain .element-text .rain-content {
  margin-top: 5px;
  font-family: Poppins;

  font-size: 13px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
}

.chat-message-element .element-rain .element-text .rain-content .content-tip,
.content-completed {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
}

.chat-message-element .element-rain .element-text .rain-content .content-username {
  color: #fff;
  font-style: normal;
  font-weight: 100;
  line-height: normal;
  margin-right: 5px;
}

.chat-message-element .element-rain .element-text .rain-content .tip-amount {
  display: flex;
  align-items: center;
  margin-left: 5px;
}

.chat-message-element .element-rain .element-text .rain-content .tip-amount span {
  margin-left: 3px;
}

.chat-message-element .element-rain .element-text .rain-content .content-completed {
  text-wrap: wrap;
}

.chat-message-element .element-rain .element-text .rain-content .content-completed .content-participants {
  color: white;
  margin-right: 10px;
}

.chat-message-element .element-rain .element-text .rain-content .completed-amount {
  display: flex;
  align-items: center;
  margin-right: 5px;
}

.chat-message-element .element-rain .element-text .rain-content .completed-amount span {
  color: white;
  margin-left: 5px;
}

.chat-message-element .element-rain .element-text .rain-content .tip-amount img,
.completed-amount img {
  width: 14px;
  height: 14px;
  margin-bottom: 2px;
  margin-left: 5px;
}

.text-default-theme {
  font-family: ADLaM Display;
  color: #ffbc00;
  font-size: 14px;
  font-weight: 400;
  line-height: normal;
}

/* ============ New design: chat-msg row ============ */
.chat-message-element .element-message.chat-msg {
  font-family: 'Outfit', sans-serif;
  font-size: 14px;
  background: rgba(255, 255, 255, 0.03);
  padding: 10px;
  border-radius: 8px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  position: relative;
  transition: background 0.2s ease;
}

.chat-message-element .element-message.chat-msg:hover {
  background: rgba(255, 255, 255, 0.05);
}

.chat-message-element .msg-avatar-btn {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  border-radius: 6px;
  overflow: hidden;
}

/* Override the global AvatarImage circle (amber border) so chat thumbnails
   are rounded squares with a hairline glass border, matching the new design.
   `>>>` is required because Vue 2 scoped CSS doesn't otherwise reach into
   the AvatarImage child component. */
.chat-message-element .msg-avatar-btn >>> .avatar-image {
  width: 32px;
  height: 32px;
  border-radius: 6px !important;
  border: 1px solid var(--glass-border) !important;
  background: var(--bg-dark);
}

.chat-message-element .msg-avatar-btn >>> .avatar-image img {
  border-radius: 5px;
}

.chat-message-element .msg-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
}

.chat-message-element .msg-header {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.chat-message-element .msg-level {
  font-size: 9px;
  font-weight: 800;
  color: var(--primary);
  background: rgba(255, 188, 0, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  line-height: 1;
}

/* Staff (ADMIN / MOD) gets a red-accent pill instead of the amber level pill */
.chat-message-element .msg-level-staff {
  color: var(--accent);
  background: rgba(255, 71, 87, 0.12);
}

.chat-message-element .msg-user {
  background: transparent;
  border: none;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
  font-weight: 700;
  font-size: 13px;
  color: #d1d1d1;
  display: inline-flex;
  align-items: baseline;
  gap: 0;
  transition: color 0.2s ease;
  max-width: 180px;
  white-space: nowrap;
  overflow: hidden;
}

.chat-message-element .msg-user .user-name {
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-message-element .msg-user:hover { color: var(--primary); }

/* Colon inherits color/weight from .msg-user so it reads as one continuous label */
.chat-message-element .msg-colon {
  font-weight: inherit;
  color: inherit;
  margin-left: 1px;
}

.chat-message-element .msg-text {
  color: var(--text-dim);
  font-size: 13px;
  line-height: 1.45;
  word-wrap: break-word;
  word-break: break-word;
}

/* Game-link chip (case battles / dice duels deep-link) */
.chat-message-element .msg-text .button-game {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  margin-top: 2px;
  border-radius: 6px;
  background: rgba(255, 188, 0, 0.1);
  border: 1px solid rgba(255, 188, 0, 0.25);
  color: var(--primary);
  font-weight: 800;
  font-size: 11px;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.chat-message-element .msg-text .button-game:hover {
  background: rgba(255, 188, 0, 0.18);
  transform: translateY(-1px);
}

.chat-message-element .msg-text .button-game i { font-size: 10px; }

/* ============ Admin actions (mute / delete), hover-revealed ============ */
.chat-message-element .msg-admin {
  position: absolute;
  top: 6px;
  right: 6px;
  display: flex;
  gap: 4px;
  opacity: 0;
  transform: translateY(-2px);
  transition: opacity 0.2s ease, transform 0.2s ease;
  pointer-events: none;
}

.chat-message-element:hover .msg-admin {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.chat-message-element .msg-admin button {
  width: 22px;
  height: 22px;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid var(--glass-border);
  border-radius: 5px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  font-size: 10px;
  color: var(--text-dim);
  transition: all 0.2s ease;
}

.chat-message-element .msg-admin .button-mute:hover {
  background: var(--primary);
  border-color: var(--primary);
  color: #000;
}

.chat-message-element .msg-admin .button-remove:hover {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
</style>