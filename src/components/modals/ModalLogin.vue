<template>
  <div class="modal-login">
    <div class="login-close">
      <button v-on:click="modalsSetShow(null)">
        <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z">
          </path>
        </svg>
        CLOSE
      </button>
    </div>

    <div class="login-layout">
      <aside class="login-showcase">
        <div class="showcase-logo">
          <span class="lux">LUX</span>
          <img class="logo-img" src="@/assets/img/logo.png" alt="LUXBYT" />
          <span class="byt">BYT</span>
        </div>

        <div class="showcase-character">
          <img src="@/assets/img/Signup-character.png" alt="" />
        </div>

        <p class="showcase-terms">
          By accessing this site, I confirm that I am at least 18 years
          old and have read and agree with the
          <a href="/terms" target="_blank" rel="noopener noreferrer">Terms of Service</a>.
          I also confirm that I have read the
          <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>,
          and fully accept the terms.
        </p>
      </aside>

      <div class="login-content">
        <LoginEmailLogin v-if="modalTab === 'login'" v-bind:tab="modalTab" />
        <LoginEmailRegister v-else-if="modalTab === 'register'" v-bind:tab="modalTab" />
        <LoginRobloxCookie v-else-if="modalTab === 'roblox login'" v-bind:tab="modalTab" />
        <LoginRobloxCookie v-else-if="modalTab === 'roblox cookie'" v-bind:tab="modalTab" />
        <LoginForgot v-else-if="modalTab === 'forgot'" v-bind:tab="modalTab" />
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import LoginEmailLogin from "@/components/login/LoginEmailLogin";
import LoginEmailRegister from "@/components/login/LoginEmailRegister";
import LoginRobloxLogin from "@/components/login/LoginRobloxLogin";
import LoginRobloxCookie from "@/components/login/LoginRobloxCookie";
import LoginForgot from "@/components/login/LoginForgot";

export default {
  name: "ModalLogin",
  components: {
    LoginEmailLogin,
    LoginEmailRegister,
    LoginRobloxLogin,
    LoginRobloxCookie,
    LoginForgot,
  },
  data() {
    return {
      modalTab: "login",
    };
  },
  computed: {
    ...mapGetters(["modalsData"]),
  },
  mounted() {
    if (this.modalsData && this.modalsData.initialTab) {
      this.modalTab = this.modalsData.initialTab;
    }
  },
  methods: {
    ...mapActions(["modalsSetShow"]),
    modalSetTab(tab) {
      this.modalTab = tab;
    },
  },
};
</script>

<style scoped>
.modal-login {
  width: 880px;
  position: relative;
  border-radius: 18px;
  background: #141414;
  overflow: hidden;
}

.login-layout {
  display: flex;
  align-items: stretch;
  min-height: 600px;
}

/* ============ Left showcase panel ============ */
.login-showcase {
  position: relative;
  width: 320px;
  flex-shrink: 0;
  padding: 28px 22px 22px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-image: url('~@/assets/img/Signup-background.webp');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  overflow: hidden;
}

.login-showcase::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 60%, rgba(255, 188, 0, 0.18) 0%, transparent 60%),
    linear-gradient(180deg, rgba(20, 20, 20, 0.55) 0%, rgba(20, 20, 20, 0.15) 35%, rgba(20, 20, 20, 0.85) 100%);
  pointer-events: none;
  z-index: 0;
}

.login-showcase > * {
  position: relative;
  z-index: 1;
}

/* ----- Logo (LUX [icon] BYT) ----- */
.showcase-logo {
  display: flex;
  align-items: center;
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-style: italic;
  font-size: 26px;
  letter-spacing: -1.5px;
  gap: 4px;
  filter: drop-shadow(0 0 14px rgba(255, 188, 0, 0.35));
}

.showcase-logo .lux,
.showcase-logo .byt {
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  display: inline-block;
}

.showcase-logo .lux {
  background-image: linear-gradient(90deg, #ffffff 0%, #a5a5a5 50%, #ffffff 100%);
  padding-right: 4px;
}

.showcase-logo .byt {
  background-image: linear-gradient(90deg, #ffbc00 0%, #ff9d00 50%, #ffbc00 100%);
  padding-left: 4px;
  padding-right: 6px;
}

.showcase-logo .logo-img {
  height: 30px;
  width: auto;
  filter: drop-shadow(0 0 12px #ffbc00);
}

/* ----- Character image ----- */
.showcase-character {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin-top: 14px;
  margin-bottom: 14px;
}

.showcase-character img {
  max-width: 100%;
  max-height: 420px;
  height: auto;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 12px 28px rgba(0, 0, 0, 0.55));
}

/* ----- Terms paragraph ----- */
.showcase-terms {
  margin: 0;
  font-family: 'Poppins', sans-serif;
  font-size: 11px;
  line-height: 1.55;
  color: #c9c9c9;
  text-align: left;
}

.showcase-terms a {
  color: #ffbc00;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

.showcase-terms a:hover {
  color: #ffd24d;
}

/* ============ Right content panel ============ */
.login-content {
  flex: 1;
  min-width: 0;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 32px 0;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: #ffbc00 transparent;
}

.login-content::-webkit-scrollbar {
  width: 6px;
}

.login-content::-webkit-scrollbar-thumb {
  background: #ffbc00;
  border-radius: 3px;
}

.login-content::-webkit-scrollbar-track {
  background: transparent;
}

/* ============ Close button ============ */
.modal-login .login-close {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
}

.modal-login .login-close button {
  height: 27px;
  display: flex;
  align-items: center;
  padding: 0 12px;
  border-radius: 6px;
  font-size: 12px;
  color: #ffbc00;
  background: rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(4px);
}

.modal-login .login-close button:hover {
  color: #fff;
}

.modal-login .login-close button svg {
  margin-right: 8px;
  fill: #ffbc00;
  transition: all 0.3s ease;
}

.modal-login .login-close button:hover svg {
  fill: #fff;
}

/* ============ Responsive ============ */
@media only screen and (max-width: 900px) {
  .modal-login {
    width: 100%;
    max-width: 620px;
  }

  .login-showcase {
    display: none;
  }

  .login-layout {
    min-height: 0;
  }

  .login-content {
    padding: 28px 0;
    max-height: calc(100vh - 100px);
  }
}

@media only screen and (max-width: 700px) {
  .modal-login {
    border-radius: 14px;
  }

  .login-content {
    padding: 18px 0;
    max-height: calc(100vh - 80px);
  }
}
</style>
