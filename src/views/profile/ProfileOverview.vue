<template>
  <div class="profile-overview">
    <div class="overview-user">
      <div v-on:click="triggerImagePicker" style="cursor: pointer; position: relative;">
        <AvatarImage v-bind:image="previewImage ? previewImage : authUser.user.avatar" />
        <img v-if="previewImage === null" id="pimage" src="@/assets/img/edit.png" alt="edit" class="edit-image" />
      </div>
      <input ref="fileInput" v-on:change="itemImageChange" id="image" type="file" accept="image/*"
        style="display: none;" />
      <button v-if="previewImage !== null" v-on:click="saveProfileImage" v-bind:disabled="authSendLoginLoading === true"
        class="save-profile-image">
        Save profile Image
      </button>
      <div class="user-info">
        <div class="info-username">
          <span v-html="authUser.user.username"></span>
          <span v-bind:class="{
            'rank-admin': authUser.user.rank === 'admin',
            'rank-mod': authUser.user.rank === 'mod',
          }" class="user-rank">{{ authUser.user.rank }}</span>
        </div>
        <div class="info-level">
          <div class="level-info">
            <div class="info-current" v-bind:class="rewardsGetRakebackInfo + '-color'">
              <svg xmlns="http://www.w3.org/2000/svg" height="16" width="18" viewBox="0 0 576 512">
                <path
                  d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z">
                </path>
              </svg>
              {{ profileGetLevel }}
            </div>
            <div class="info-progress">
              <div class="progress-inner" v-bind:style="{
                width:
                  (100 / profileGetLevelBet) * profileGetLevelProgress + '%',
              }"></div>
            </div>
            <div class="info-next" v-bind:class="rewardsGetRakebackNextInfo + '-color'">
              <svg xmlns="http://www.w3.org/2000/svg" height="16" width="18" viewBox="0 0 576 512">
                <path
                  d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z">
                </path>
              </svg>
              {{ profileGetLevel + 1 }}
            </div>
          </div>
          <div class="level-text">
            To the next level
            <div class="text-value">
              <span>{{
                parseFloat(profileGetLevelProgress)
                  .toFixed(2)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }}
                /
              </span>
              <span class="text-target">{{
                parseFloat(profileGetLevelBet)
                  .toFixed(2)
                  .toString()
                  .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
              }}</span>
              XP
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="overview-stats">
      <div class="stats-element">
        <div class="element-title">Wager</div>
        <div class="element-value">
          <img src="@/assets/img/coins.webp" alt="coins-icon" />
          <div class="value-amount">
            <span>{{
              profileFormatValue(authUser.user.stats.bet).split(".")[0]
            }}</span>.{{ profileFormatValue(authUser.user.stats.bet).split(".")[1] }}
          </div>
        </div>
      </div>
      <div class="stats-element">
        <div class="element-title">Deposit</div>
        <div class="element-value">
          <img src="@/assets/img/coins.webp" alt="coins-icon" />
          <div class="value-amount">
            <span>{{
              profileFormatValue(authUser.user.stats.deposit).split(".")[0]
            }}</span>.{{
                profileFormatValue(authUser.user.stats.deposit).split(".")[1]
              }}
          </div>
        </div>
      </div>
      <div class="stats-element">
        <div class="element-title">Withdraw</div>
        <div class="element-value">
          <img src="@/assets/img/coins.webp" alt="coins-icon" />
          <div class="value-amount">
            <span>{{
              profileFormatValue(authUser.user.stats.withdraw).split(".")[0]
            }}</span>.{{
                profileFormatValue(authUser.user.stats.withdraw).split(".")[1]
              }}
          </div>
        </div>
      </div>
      <div class="stats-element ">
        <div class="element-title">Profit</div>
        <div class="element-value">
          <img src="@/assets/img/coins.webp" alt="coins-icon" />
          <div class="value-amount">
            <span>{{
              profileFormatValue(
                authUser.user.stats.withdraw - authUser.user.stats.deposit
              ).split(".")[0]
            }}</span>.{{
                profileFormatValue(
                  authUser.user.stats.withdraw - authUser.user.stats.deposit
                ).split(".")[1]
              }}
          </div>
        </div>
      </div>
    </div>

    <div class="profile-nav">
      <button class="nav-link" @click="currentSection = 'settings'">Settings</button>
      <button class="nav-link" @click="currentSection = 'bets'">Bets</button>
      <button class="nav-link" @click="currentSection = 'transactions'">Transactions</button>
    </div>
    <div v-if="currentSection === 'settings'" key="settings">
      <ProfileSettings />
    </div>
    <div v-if="currentSection === 'bets'" key="bets">
      <ProfileBets />
    </div>
    <div v-if="currentSection === 'transactions'" key="transactions">
      <ProfileTransactions />
    </div>
  </div>


</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import ProfileSettings from "@/views/profile/ProfileSettings.vue";
import ProfileBets from "@/views/profile/ProfileBets.vue";
import ProfileTransactions from "@/views/profile/ProfileTransactions.vue";
export default {
  name: "ProfileOverview",
  components: {
    AvatarImage,
    ProfileSettings,
    ProfileBets,
    ProfileTransactions,
  },
  metaInfo: {
    title: "Profile - luxbyt.com",
  },
  methods: {
    ...mapActions(["notificationShow", "authSendCredentialsProfileImage"]),
    profileFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    profileCopyButton(value) {
      const el = document.createElement("textarea");
      el.value = value;
      el.setAttribute("readonly", "");
      el.style.position = "absolute";
      el.style.left = "-9999px";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);

      this.notificationShow({
        type: "success",
        message: "Copied to your clipboard.",
      });
    },
    triggerImagePicker() {
      this.$refs.fileInput.click();
    },
    itemImageChange(e) {
      const file = e.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        this.notificationShow({ type: 'error', message: 'Please choose an image file.' });
        e.target.value = '';
        return;
      }

      const rawCap = 10 * 1024 * 1024;
      if (file.size > rawCap) {
        this.notificationShow({ type: 'error', message: 'Image must be under 10MB.' });
        e.target.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 256;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);

          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);

          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          this.pimage = dataUrl;
          this.previewImage = dataUrl;
        };
        img.onerror = () => {
          this.notificationShow({ type: 'error', message: 'Could not read image.' });
          e.target.value = '';
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    },
    saveProfileImage() {
      const image = this.pimage;
      const data = { image: image };
      this.authSendCredentialsProfileImage(data);
    }
  },
  computed: {
    ...mapGetters(["authUser", "authSendLoginLoading"]),
    profileGetLevel() {
      let level = Math.floor(
        Math.pow(this.authUser.user.xp / 1000 / 100, 1 / 3)
      );
      return level >= 100 ? 100 : level;
    },
    rewardsGetRakebackInfo() {
      let level = Math.floor(
        Math.pow(this.authUser.user.xp / 1000 / 100, 1 / 3)
      );
      level = level >= 100 ? 100 : level;
      const ranges = [
        [1, 5, 'Bronze', 0.25], [5, 11, 'Silver', 0.3], [11, 21, 'Gold', 0.35],
        [21, 31, 'Platinum', 0.4], [31, 41, 'Sapphire', 0.45], [41, 51, 'Ruby', 0.5],
        [51, 61, 'Emerald', 0.55], [61, 71, 'Diamond', 0.6], [71, 81, 'Obsidian', 0.65],
        [81, 91, 'Mythic', 0.7], [91, 101, 'Divine', 0.75]
      ];
      return ranges.find(([min, max]) => level >= min && level < max)?.slice(2, 3).toString() || null;
    },
    rewardsGetRakebackNextInfo() {
      let level = Math.floor(
        Math.pow(this.authUser.user.xp / 1000 / 100, 1 / 3) + 1
      );
      level = level >= 100 ? 100 : level
      const ranges = [
        [1, 5, 'Bronze', 0.25], [5, 11, 'Silver', 0.3], [11, 21, 'Gold', 0.35],
        [21, 31, 'Platinum', 0.4], [31, 41, 'Sapphire', 0.45], [41, 51, 'Ruby', 0.5],
        [51, 61, 'Emerald', 0.55], [61, 71, 'Diamond', 0.6], [71, 81, 'Obsidian', 0.65],
        [81, 91, 'Mythic', 0.7], [91, 101, 'Divine', 0.75]
      ];
      return ranges.find(([min, max]) => level >= min && level < max)?.slice(2, 3).toString() || null;
    },
    profileGetLevelBet() {
      return this.profileGetLevel >= 100
        ? 2970100
        : (Math.pow(this.profileGetLevel + 1, 3) -
          Math.pow(this.profileGetLevel, 3)) *
        100;
    },
    profileGetLevelProgress() {
      return (
        Math.floor(
          (this.profileGetLevel >= 100
            ? 2970100 * 1000
            : this.authUser.user.xp -
            Math.pow(this.profileGetLevel, 3) * 100 * 1000) / 10
        ) / 100
      );
    },
  },
  data() {
    return {
      currentSection: "settings", // Default section to show
      previewImage: null,
    };
  },
};
</script>

<style scoped>
.profile-overview {
  width: 100%;
  border-radius: 8px;

  background:#141414;
  box-shadow: 0 4px 10px #0000004D;
  /* Adds a subtle shadow */
  color: #fff;
  /* Ensures text is readable on the gradient */
  overflow: hidden;
  /* Ensures content stays within the rounded corners */
  position: relative;
}

.profile-overview::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, #FFFFFF1A, transparent);
  opacity: 0.5;
  pointer-events: none;
  /* Ensures it doesn't interfere with user interactions */
}

.profile-overview .overview-user {
  width: 100%;
  display: flex;
  align-items: center;
  padding: 30px 30px 0 30px;

  flex-direction: column;
}

.profile-overview .overview-user .avatar-image {
  width: 200px;
  height: 200px;
  border-radius: 30%;

  background: #141414;

  padding: 5px;
  /* Space for the gradient border */
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 10px #0000004D;
  /* Adds a subtle shadow */
  position: relative;
  overflow: hidden;
  /* Ensures content stays within the circular shape */
}

.avatar-image img {
  width: 100%;
  height: 100%;
  border-radius: 30%;
  background-color: #0d0d0d;
  transition: transform 0.3s ease;
}

.avatar-image:hover img {
  transform: scale(1.1);
  /* Slight zoom effect on hover */
}

.avatar-image::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 30%;
  background: radial-gradient(#FFFFFF33, transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.avatar-image:hover::after {
  opacity: 1;
  /* Adds a glowing effect on hover */
}

.profile-overview .user-info {
  width: calc(100% - 100px);
  height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  padding-top: 5px;
  /* padding-left: 15px; */
}

.profile-overview .info-username {
  margin-top: 10px;
  font-size: 25px;
  color: #ffbc00;
}

.profile-overview .info-username span.user-rank {
  margin-left: 10px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  padding: 4px 10px;
  border-radius: 6px;
  color: #1a1300;
}

.profile-overview .info-username span.user-rank.rank-mod {
  color: #00c74d;
}

.profile-overview .info-username span.user-rank.rank-admin {
  color: #fd3b31;
}

.profile-overview .info-level {
  width: 100%;
  /* padding: 8px 10px 10px 10px; */
  border-radius: 18px;
  /* background: #0a0f1171; */
}

.profile-overview .level-text {
  margin-top: 10px;
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 600;
  color: #eee;
}

.profile-overview .text-value span {
  color: #fff;
}

.profile-overview .level-info {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 15px;
}

.profile-overview .info-current,
.profile-overview .info-next {
  height: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 5px;
  border-radius: 8px;
  font-size: 11px;
  color: #fff;
  /* background: #a1aeb5; */
}

/* .profile-overview .info-next {
  background: #1fb1ff;
} */

.profile-overview .info-current svg,
.profile-overview .info-next svg {
  width: 11px;
  margin-right: 5px;
  margin-bottom: 1px;
  fill: #fff;
}

.profile-overview .info-progress {
  width: calc(100% - 98px);
  height: 6px;
  border-radius: 3px;
  background: #ffbc0080;
}

.profile-overview .progress-inner {
  height: 100%;
  border-radius: 3px;
  background: #ffbc00;
  border-radius: 20px;
}

.profile-overview .overview-stats {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  margin-top: 32px;
  padding: 25px 30px 25px 30px;
  border-top: 1px solid rgba(255, 188, 0, 0.12);
}

.profile-overview .stats-element {
  width: calc(25% - 16px);
  display: flex;
  flex-direction: column;
  align-items: center;
}


.profile-overview .element-title {
  /*    */
  font-size: 16px;
  color: #ffbc00;
}

.profile-overview .stats-element.element-profit .element-title {
  color: #eccc6d;
}

.profile-overview .stats-element.element-profit.element-negative .element-title {
  color: #fd3b31;
}

.profile-overview .element-value {
  width: 100%;
  height: 55px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 8px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 600;
  color: #fff;
  background: #0d0d0d;
}

.profile-overview .stats-element.element-profit .element-value {
  color: #ffbc00;
  background: rgba(255, 188, 0, 0.12);
  border: 1px solid rgba(255, 188, 0, 0.18);
}

.profile-overview .stats-element.element-profit.element-negative .element-value {
  color: #fd3b31;
  background: #FD3B3114;
}

.profile-overview .element-value img {
  width: 17px;
  margin-right: 10px;
}

.profile-overview .value-amount {
  font-size: 12px;

  color: #bbb;
}

.profile-overview .stats-element.element-profit .value-amount {
  color: #d1af47;
}

.profile-overview .stats-element.element-profit.element-negative .value-amount {
  color: #fd3b31;
}

.profile-overview .value-amount span {
  font-size: 15px;

  color: #fff;
}

.profile-overview .stats-element.element-profit .value-amount span {
  color: #d4af3c;
}

.profile-overview .stats-element.element-profit.element-negative .value-amount span {
  color: #fd3b31;
}

.profile .profile-nav {
  display: flex;
  flex-direction: row;
  justify-content: stretch;
  gap: 12px;
  margin-top: 18px;
  margin-bottom: 18px;
  padding: 0 30px;
}

.profile .profile-nav button.nav-link {
  width: calc(33.333% - 8px);
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.4px;
  color: #ffbc00;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  transition: all 0.25s ease;
}

.edit-image,
.save-image {
  position: absolute;
  right: 10px;
  bottom: 30px;
  width: 48px;
}

.save-profile-image {
  border-radius: 5px;
  background: #0d0d0d;
  color: white;
  transition: all 0.3s ease;
  /* width: 90px; */
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
  margin-top: 20px;
  padding-left: 10px;
  padding-right: 10px;
}

.profile-nav button.nav-link:hover {
  color: #fff;
  background: #1a1a1a;
  border-color: rgba(255, 188, 0, 0.35);
  transform: translateY(-1px);
}

.profile-nav button.nav-link.router-link-exact-active {
  color: #1a1300;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  border-color: transparent;
}

.Bronze-color {
  background: linear-gradient(180deg, #6B4C3B 0%, #0d49b8 100%);
}

.Silver-color {
  background: linear-gradient(180deg, #7E8AA2 0%, #4a5a6a 100%);

}

.Gold-color {
  background: linear-gradient(180deg, #BFA243 0%, #8c6b1f 100%);

}

.Platinum-color {
  background: linear-gradient(180deg, #8DA0A6 0%, #5b6a6e 100%);

}

.Sapphire-color {
  background: linear-gradient(180deg, #004E7C 0%, #00365a 100%);

}

.Ruby-color {
  background: linear-gradient(180deg, #8B1E3F 0%, #6c141f 100%);

}

.Emerald-color {
  background: linear-gradient(180deg, #046A38 0%, #034d2e 100%);

}

.Diamond-color {
  background: linear-gradient(180deg, #A1C3D1 0%, #8aa3a9 100%);

}

.Obsidian-color {
  background: linear-gradient(180deg, #2E2F30 0%, #1e1f20 100%);

}

.Mythic-color {
  background: linear-gradient(180deg, #6A3E7E 0%, #4f2b55 100%);

}

.Divine-color {
  background: linear-gradient(180deg, #D9CBA3 0%, #be9f7a 100%);
}

@container main (max-width: 900px) {
  .profile-overview .stats-element {
    width: calc(50% - 16px);
    margin-top: 1px;
  }

  .profile .profile-nav button.nav-link {
    font-size: 14px;
    padding: 0 8px;
  }

}

@container main (max-width: 550px) {
  .profile-overview .overview-user {
    width: 100%;
    flex-direction: column;
    padding: 30px 15px 0 15px;
  }

  .profile-overview .user-info {
    width: 100%;
    align-items: center;
    padding-left: 0;
  }

  .profile-overview .info-username {
    margin-top: 20px;
  }

  .profile-overview .level-text {
    display: none;
  }

  .profile-overview .overview-stats {
    padding: 25px 15px 25px 15px;
    margin-top: 8px;
    border-top: none;
  }

  .profile .profile-nav {
    padding: 0 12px;
    gap: 8px;
  }

  .profile .profile-nav button.nav-link {
    height: 44px;
    font-size: 12px;
    padding: 0 6px;
  }

  .Bronze-color {
    background: linear-gradient(180deg, #6B4C3B 0%, #0d49b8 100%);

  }

  .Silver-color {
    background: linear-gradient(180deg, #7E8AA2 0%, #4a5a6a 100%);

  }

  .Gold-color {
    background: linear-gradient(180deg, #BFA243 0%, #8c6b1f 100%);

  }

  .Platinum-color {
    background: linear-gradient(180deg, #8DA0A6 0%, #5b6a6e 100%);

  }

  .Sapphire-color {
    background: linear-gradient(180deg, #004E7C 0%, #00365a 100%);

  }

  .Ruby-color {
    background: linear-gradient(180deg, #8B1E3F 0%, #6c141f 100%);

  }

  .Emerald-color {
    background: linear-gradient(180deg, #046A38 0%, #034d2e 100%);

  }

  .Diamond-color {
    background: linear-gradient(180deg, #A1C3D1 0%, #8aa3a9 100%);

  }

  .Obsidian-color {
    background: linear-gradient(180deg, #2E2F30 0%, #1e1f20 100%);

  }

  .Mythic-color {
    background: linear-gradient(180deg, #6A3E7E 0%, #4f2b55 100%);

  }

  .Divine-color {
    background: linear-gradient(180deg, #D9CBA3 0%, #be9f7a 100%);

  }
}
</style>
