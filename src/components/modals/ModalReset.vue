<template>
    <div class="modal-login">
        <div class="login-content">
        <div class="login-credientials">
            <div class="content-title">
                <span class="gradient-green">RESET PASSWORD</span>
            </div>
            <div class="email-content">
                <div class="email-title">NEW PASSWORD</div>
                <div class="email-input">
                    <input v-model="modalPassword" type="password" placeholder="ENTER PASSWORD..." />
                </div>
            </div>
            <div class="password-content">
                <div class="password-title">REPEAT PASSWORD</div>
                <div class="password-input">
                    <input v-model="modalPasswordConfirm" type="password" placeholder="ENTER PASSWORD..." />
                </div>
            </div>
            <div class="content-buttons">
                <button v-on:click="modalResetButton()" class="button-login">
                    SET NEW PASSWORD
                </button>
            </div>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'ModalReset',
    data() {
        return {
            modalPassword: null,
            modalPasswordConfirm: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'modalsSetData'
        ]),
        modalResetButton() {
            if (this.modalPassword === null || this.modalPassword.trim() === '') {
                this.notificationShow({ type: 'error', message: 'Your entered password is invalid.' });
                return;
            }

            if (this.modalPassword !== this.modalPasswordConfirm) {
                this.notificationShow({ type: 'error', message: 'Your entered passwords does not match.' });
                return;
            }

            this.modalsSetData({ typeCaptcha: 'credentialsReset', data: { ...this.modalsData, password: this.modalPassword } });
            this.modalsSetShow(null);

            setTimeout(() => { this.modalsSetShow('Captcha'); }, 200);
        }
    },
    computed: {
        ...mapGetters([
            'modalsData'
        ])

    }
}
</script>

<style scoped>
.modal-login {
  width: 620px;
  position: relative;
  display: flex;
  justify-content: center;
  padding: 25px 0 25px 0;
  border-radius: 18px;
  background:#0D1318;
  border-top: 32px solid#0D1318;
  border-bottom: 32px solid#0D1318;
}

.login-content {
  width: 100%;
  position: relative;
  display: flex;
  justify-content: center;
}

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
  background: #141414;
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
  padding-right: 200px;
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

  background: linear-gradient(180deg, #328291 0%, #1d4d55 100%);

  color: #eee;
  text-shadow: 0px 3px 3px #00000026;
  font-family: Poppins;
  font-size: 15px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  letter-spacing: -0.45px;
}

.modal-login .password-input button:hover {
  color: #fff;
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
  margin-top: 20px;
  display: flex;
}

.modal-login .content-buttons .button-register {
  border-radius: 9.583px;

  background: linear-gradient(180deg, #2d7683 0%, #1e5058 100%);
  border-bottom: 2px solid #0b1c1f;
  padding: 10px 18px;
  color: #eee;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  font-family: Poppins;
  font-size: 16.291px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -0.489px;

}

.modal-login .content-buttons .button-register:hover {
  color: #fff;
  background: #358c9b;
}

.modal-login .content-buttons .button-login {
  border-radius: 9.583px;

  background: linear-gradient(180deg, #f8fb3b 0%, #956723 100%);

  border-bottom: 2px solid #c9a22e;
  padding: 10px 22px;
  color: #fff;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  font-family: Poppins;
  font-size: 16.291px;
  font-style: normal;
  font-weight: 300;
  line-height: normal;
  letter-spacing: -0.489px;

}

.modal-login .content-buttons .button-login:hover {
  background: #e4be4c;
}

.modal-login .button-roblox {
  margin-top: 15px;
  padding: 4px 0px;
  width: 80%;
  border-radius: 9.583px;
  background: #222833;
  color: #767c8b;
  text-shadow: 0px 3.833px 3.833px #0000003B;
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

.modal-login .button-roblox:hover {
  color: #fff;
}

.modal-login .button-roblox svg {
  margin-top: 8px;
  width: 30px;
  transition: all 0.2s ease;
}

.modal-login .button-roblox:hover svg {
  fill: #fff;
}

.modal-login .content-button button.button-login {
  width: 100%;
  height: 55px;
  border-radius: 5px;

  font-size: 14px;
  font-weight: 300;
  color: #fff;
  background: #00c74d;
  border-bottom: 2px solid #00732c;
}

.modal-login .content-button button.button-login:hover {
  background: #00de56;
}

@media only screen and (max-width: 650px) {
  .modal-login {
    width: 100%;
  }

  .modal-login .login-credientials {
    padding: 10px;
  }

  .modal-login .email-input input {
    height: 45px;
    padding: 0 17px;
  }

  .modal-login .password-input input {
    height: 45px;
    padding: 0 17px;
  }

  .modal-login .password-input button {
    height: 36px;
    padding: 0px 20px;
  }

  .modal-login .content-buttons .button-register {
    padding: 10px 38px;
    font-size: 14px;
  }

  .modal-login .content-buttons .button-login {
    padding: 10px 38px;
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

  .modal-login .content-title {
    font-size: 24px;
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
