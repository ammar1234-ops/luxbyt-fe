<template>
  <div class="login-credientials">
    <div class="content-title">Register</div>
    <div class="content-oauth">
      <button class="button-oauth button-google" v-on:click="loginGoogleAction()">
        <svg width="20" height="20" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
          <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.2 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.5 29.1 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.4-3.5z"/>
          <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.9 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.5 29.1 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z"/>
          <path fill="#4CAF50" d="M24 43.5c5 0 9.6-1.9 13.1-5.1l-6.1-5c-2 1.5-4.4 2.4-7 2.4-5.2 0-9.6-3.1-11.3-7.5l-6.6 5.1C9.5 39 16.2 43.5 24 43.5z"/>
          <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.7l6.1 5c4.3-3.9 6.9-9.7 6.9-16.2 0-1.2-.1-2.4-.4-3z"/>
        </svg>
      </button>
      <button class="button-oauth button-steam" v-on:click="loginSteamAction()">
        <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor">
          <path d="M12 0C5.6 0 .3 4.9 0 11.1l6.4 2.6c.5-.4 1.2-.6 1.9-.6h.2L11.4 9V8.9c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5-2 4.5-4.5 4.5h-.1l-4.1 3v.2c0 1.8-1.4 3.2-3.2 3.2-1.5 0-2.9-1.1-3.1-2.6L1.4 15.3C2.7 20.4 7 24 12 24c6.6 0 12-5.4 12-12S18.6 0 12 0zM7.5 18.2l-1.4-.6c.3.5.7 1 1.4 1.3 1.3.6 2.9 0 3.5-1.4.3-.7.3-1.4 0-2.1s-.8-1.2-1.5-1.5c-.7-.3-1.4-.3-2.1 0l1.5.6c1 .4 1.5 1.6 1.1 2.6-.4 1-1.5 1.5-2.5 1.1zm10.7-9.3c0-1.7-1.3-3-3-3s-3 1.3-3 3 1.3 3 3 3 3-1.3 3-3zm-5.2 0c0-1.2 1-2.2 2.2-2.2s2.2 1 2.2 2.2-1 2.2-2.2 2.2-2.2-1-2.2-2.2z"/>
        </svg>
      </button>
    </div>
    <div class="content-divider"><span>OR</span></div>
    <div class="email-content">
      <div class="email-title">Name</div>
      <div class="email-input">
        <input v-model="loginName" type="text" placeholder="Enter Name..." maxlength="20" @input="sanitizeUsername"
          pattern="^[a-zA-Z0-9_.-]*$" required />
      </div>
    </div>
    <div class="email-content">
      <div class="email-title">Email</div>
      <div class="email-input">
        <input v-model="loginEmail" type="email" placeholder="Enter Email..." />
      </div>
    </div>
    <div class="password-content">
      <div class="password-title">Password</div>
      <div class="password-input">
        <input v-model="loginPassword" type="password" placeholder="Enter Password..." />
      </div>
    </div>
    <div class="password-content">
      <div class="password-title">Confirm Password</div>
      <div class="password-input">
        <input v-model="loginPasswordConfirm" type="password" placeholder="Enter Password..." />
      </div>
    </div>
    <div class="content-info">
      By signing in you confirm that you are 18 years of age or over, of sound
      mind capable of taking responsibility for your own actions & agree with
      our tos.
    </div>
    <div class="content-buttons">
      <button class="button-login" v-on:click="$parent.modalSetTab('login')">
        LOG IN
      </button>
      <button v-on:click="loginActionButton()" class="button-register">
        REGISTER
      </button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import axios from 'axios';

export default {
  name: "LoginEmailRegister",
  props: ["tab"],
  data() {
    return {
      loginName: null,
      loginEmail: null,
      loginPassword: null,
      loginPasswordConfirm: null,
      ipAddress: ''
    };
  },
  methods: {
    ...mapActions([
      "modalsSetShow",
      "modalsSetData",
      "notificationShow",
    ]),
    sanitizeUsername() {
      this.loginName = this.loginName.replace(/[^a-zA-Z0-9_.-]/g, '').slice(0, 20);
    },
    loginActionButton() {
      if (this.loginName === null || this.loginName.trim() === "" ) {
        this.notificationShow({
          type: "error",
          message: "Your entered name is invalid.",
        });
        return;
      }
      if (this.loginName.length < 3) {
        this.notificationShow({
          type: "error",
          message: "Your entered name should be at least 3 charaters.",
        });
        return;
      }

      if (this.loginEmail === null || this.loginEmail.trim() === "") {
        this.notificationShow({
          type: "error",
          message: "Your entered email is invalid.",
        });
        return;
      }

      if (this.loginPassword === null || this.loginPassword.trim() === "") {
        this.notificationShow({
          type: "error",
          message: "Your entered password is invalid.",
        });
        return;
      }

      if (this.tab === "register") {
        if (this.loginPassword !== this.loginPasswordConfirm) {
          this.notificationShow({
            type: "error",
            message: "Your entered passwords does not match.",
          });
          return;
        }

        this.modalsSetData({
          typeCaptcha: "credentialsRegister",
          data: {
            username: this.loginName,
            email: this.loginEmail,
            password: this.loginPassword,
          },
        });
      } else {
        this.modalsSetData({
          typeCaptcha: "credentialsLogin",
          data: { email: this.loginEmail, password: this.loginPassword },
        });
      }

      setTimeout(() => {
        this.modalsSetShow("Captcha");
      }, 200);
    },
    loginTermsButton() {
      this.modalsSetShow(null);
      this.$router.push("/terms");
    },
    loginSteamAction() {
      window.location.href = `${process.env.VUE_APP_BACKEND_URL}/auth/steam`;
    },
    loginGoogleAction() {
      window.location.href = `${process.env.VUE_APP_BACKEND_URL}/auth/google`;
    },
    async getIPAddress() {
      try {
        const response = await axios.get('https://api.ipify.org?format=json');
        this.ipAddress = response.data.ip;
      } catch (error) {
        console.error('Error fetching IP address:', error);
      }
    }
  },
  computed: {
    ...mapGetters(["authSendLoginLoading"]),
  },
  mounted() {
    this.getIPAddress();
  },
};
</script>

<style scoped>
.modal-login .login-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.modal-login .login-credientials {
  width: 100%;
  padding: 10px 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.modal-login .content-title {
  /*    */
  font-size: 26px;
  font-weight: 600;
  color: #ffbc00;
}

.modal-login .email-content {
  width: 100%;
  margin-top: 20px;
}

.email-content .email-title {
  color: #ffbc00;
  font-size: 14px;
}

.modal-login .email-input {
  width: 100%;
  position: relative;
  margin-top: 5px;
}

.modal-login .email-input input {
  width: 100%;
  height: 54px;
  padding: 0 17px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 300;
  color: #fff;
  background: #0d0d0d;
}

.modal-login .email-input input::-moz-placeholder {
  font-size: 13px;
  font-weight: 300;
  color: #ddd;
}

.modal-login .email-input input::placeholder {
  font-size: 13px;
  font-weight: 300;
  color: #ddd;
}

.modal-login .password-content {
  width: 100%;
  margin-top: 20px;
}

.password-content .password-title {
  color: #ffbc00;
  font-size: 14px;
}

.modal-login .password-input {
  width: 100%;
  position: relative;
  margin-top: 5px;
  display: flex;
  align-items: center;
}

.modal-login .password-input input {
  width: 100%;
  height: 54px;
  padding: 0 17px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 300;
  color: #fff;
  background: #0d0d0d;
}

.modal-login .password-input input::-moz-placeholder {
  font-size: 13px;
  font-weight: 300;
  color: #ddd;
}

.modal-login .password-input input::placeholder {
  font-size: 13px;
  font-weight: 300;
  color: #ddd;
}

.modal-login .password-input button {
  position: absolute;
  right: 0px;
  top: 0px;
  bottom: 0px;
  margin-top: auto;
  margin-bottom: auto;
  margin-right: 7px;
  height: 40px;
  padding: 0px 20px;
  border-radius: 5px;
  background: #0d0d0d;
  color: #ffbc00;
  text-shadow: 0px 15px 15px #00000026;
  font-family: Poppins;
  font-size: 15px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.45px;
}

.modal-login .content-info {
  margin-top: 10px;
  color: #ffbc00;
  font-family: Poppins;
  font-size: 10.673px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.32px;

}

.modal-login .content-buttons {
  margin-top: 10px;
  display: flex;
  gap: 10px;
}

.modal-login .content-buttons .button-register {
  border-radius: 9.583px;
  background: #ffbc00;
  padding: 10px 18px;
  color: #fff;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  font-family: Poppins;
  font-size: 16.291px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -0.489px;
}

.modal-login .content-buttons .button-register:hover {
  background: #dbba56;
}

.modal-login .content-buttons .button-login {
  border-radius: 9.583px;
  background: #060606;
  padding: 10px 22px;
  color: #eee;
  font-family: Poppins;
  font-size: 16.291px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -0.489px;

}

.modal-login .content-buttons .button-login:hover {
  color: #fff;
  background: #1a1a1a;
}

.modal-login .content-divider {
  width: 100%;
  display: flex;
  align-items: center;
  margin-top: 18px;
  color: #ffbc00;
  font-family: Poppins;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
}

.modal-login .content-divider::before,
.modal-login .content-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #2a3140;
}

.modal-login .content-divider span {
  padding: 0 12px;
}

.modal-login .content-oauth {
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 10px;
  margin-top: 14px;
}

.modal-login .button-oauth {
  flex: 1;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: #0d0d0d;
  transition: background 0.2s ease, transform 0.15s ease;
}

.modal-login .button-oauth svg {
  width: 16px;
  height: 16px;
}

.modal-login .button-oauth:hover {
  transform: translateY(-1px);
}

.modal-login .button-oauth:hover {
  background: #1f2632;
}

.modal-login .button-oauth.button-google,
.modal-login .button-oauth.button-steam {
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  color: #fff;
}

.modal-login .button-oauth.button-google:hover,
.modal-login .button-oauth.button-steam:hover {
  background: #1a1a1a;
  border-color: #2a2a2a;
}

.modal-login .button-roblox {
  margin-top: 15px;
  padding: 4px 0px;
  width: 80%;
  border-radius: 9.583px;
  background: #222833;
  color: #ffbc00;
  font-family: Poppins;
  font-size: 16.291px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -0.489px;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.modal-login .button-roblox svg {
  margin-top: 8px;
  width: 30px;
}

.modal-login .content-button button.button-login {
  width: 100%;
  height: 55px;
  border-radius: 5px;

  font-size: 14px;
  font-weight: 300;
  color: #fff;
  background: #ffbc00;
}

@media only screen and (max-width: 650px) {
  .modal-login {
    width: 100%;
  }

  .modal-login .login-credientials {
    padding: 6px 14px;
  }

  .modal-login .content-title {
    font-size: 22px;
  }

  .modal-login .content-oauth {
    margin-top: 10px;
  }

  .modal-login .button-oauth {
    height: 34px;
  }

  .modal-login .content-divider {
    margin-top: 12px;
  }

  .modal-login .email-content {
    margin-top: 10px;
  }

  .modal-login .password-content {
    margin-top: 10px;
  }

  .modal-login .email-input input {
    height: 42px;
    padding: 0 14px;
  }

  .modal-login .password-input input {
    height: 42px;
    padding: 0 14px;
  }

  .modal-login .password-input button {
    height: 32px;
    padding: 0px 14px;
    font-size: 13px;
  }

  .modal-login .content-info {
    margin-top: 8px;
  }

  .modal-login .content-buttons {
    margin-top: 12px;
  }

  .modal-login .content-buttons .button-register {
    padding: 9px 28px;
    font-size: 14px;
  }

  .modal-login .content-buttons .button-login {
    padding: 9px 28px;
    font-size: 14px;
  }

  .modal-login .button-roblox {
    padding: 10px 0px;
    width: 100%;
    font-size: 14px;
    gap: 10px;
  }

  .modal-login .button-roblox svg {
    width: 20px;
    height: 20px;
  }
}

@media only screen and (max-width: 450px) {
  .modal-login .login-content {
    padding: 0 20px;
  }

  .modal-login .content-button,
  .modal-login .content-input {
    width: 100%;
  }
}
</style>
