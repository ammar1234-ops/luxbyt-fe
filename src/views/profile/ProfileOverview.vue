<template>
  <div class="profile-overview">
    <div class="overview-sidebar">
      <div class="sidebar-avatar-wrap">
        <div class="avatar-frame" v-on:click="triggerImagePicker">
          <AvatarImage v-bind:image="previewImage ? previewImage : authUser.user.avatar" />
          <div v-if="previewImage === null" class="avatar-edit-overlay">
            <img src="@/assets/img/edit.png" alt="edit" />
          </div>
        </div>
        <input ref="fileInput" v-on:change="itemImageChange" id="image" type="file" accept="image/*"
          style="display: none;" />
        <button v-if="previewImage !== null" v-on:click="saveProfileImage"
          v-bind:disabled="authSendLoginLoading === true" class="save-profile-image">
          Save Profile Image
        </button>
      </div>

      <div class="sidebar-identity">
        <div class="identity-username" v-html="authUser.user.username"></div>
        <span v-if="authUser.user.rank" v-bind:class="{
          'rank-admin': authUser.user.rank === 'admin',
          'rank-mod': authUser.user.rank === 'mod',
        }" class="identity-rank">{{ authUser.user.rank }}</span>
      </div>

      <div class="sidebar-level">
        <div class="level-row">
          <div class="level-badge" v-bind:class="rewardsGetRakebackInfo + '-color'">
            <svg xmlns="http://www.w3.org/2000/svg" height="12" width="14" viewBox="0 0 576 512">
              <path
                d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z">
              </path>
            </svg>
            <span>{{ profileGetLevel }}</span>
          </div>
          <div class="level-progress">
            <div class="level-progress-fill" v-bind:style="{
              width: (100 / profileGetLevelBet) * profileGetLevelProgress + '%',
            }"></div>
          </div>
          <div class="level-badge" v-bind:class="rewardsGetRakebackNextInfo + '-color'">
            <svg xmlns="http://www.w3.org/2000/svg" height="12" width="14" viewBox="0 0 576 512">
              <path
                d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z">
              </path>
            </svg>
            <span>{{ profileGetLevel + 1 }}</span>
          </div>
        </div>
        <div class="level-xp">
          <span class="xp-current">{{
            parseFloat(profileGetLevelProgress).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
          }}</span>
          <span class="xp-divider">/</span>
          <span class="xp-target">{{
            parseFloat(profileGetLevelBet).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
          }}</span>
          <span class="xp-label">XP to next level</span>
        </div>
      </div>

      <div class="sidebar-stats">
        <div class="stat-row">
          <div class="stat-label">Wager</div>
          <div class="stat-value">
            <img src="@/assets/img/coins.webp" alt="coins" />
            <span class="stat-whole">{{ profileFormatValue(authUser.user.stats.bet).split(".")[0] }}</span><span
              class="stat-decimal">.{{ profileFormatValue(authUser.user.stats.bet).split(".")[1] }}</span>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat-label">Deposit</div>
          <div class="stat-value">
            <img src="@/assets/img/coins.webp" alt="coins" />
            <span class="stat-whole">{{ profileFormatValue(authUser.user.stats.deposit).split(".")[0] }}</span><span
              class="stat-decimal">.{{ profileFormatValue(authUser.user.stats.deposit).split(".")[1] }}</span>
          </div>
        </div>
        <div class="stat-row">
          <div class="stat-label">Withdraw</div>
          <div class="stat-value">
            <img src="@/assets/img/coins.webp" alt="coins" />
            <span class="stat-whole">{{ profileFormatValue(authUser.user.stats.withdraw).split(".")[0] }}</span><span
              class="stat-decimal">.{{ profileFormatValue(authUser.user.stats.withdraw).split(".")[1] }}</span>
          </div>
        </div>
        <div class="stat-row stat-profit" v-bind:class="{ 'stat-negative': profitValue < 0 }">
          <div class="stat-label">Profit</div>
          <div class="stat-value">
            <img src="@/assets/img/coins.webp" alt="coins" />
            <span class="stat-whole">{{ profileFormatValue(profitValue).split(".")[0] }}</span><span
              class="stat-decimal">.{{ profileFormatValue(profitValue).split(".")[1] }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="overview-main">
      <div class="main-tabs">
        <button class="main-tab" v-bind:class="{ active: currentSection === 'settings' }"
          v-on:click="currentSection = 'settings'">
          <svg xmlns="http://www.w3.org/2000/svg" height="16" width="16" viewBox="0 0 512 512">
            <path
              d="M495.9 166.6c3.2 8.7 .5 18.4-6.4 24.6l-43.3 39.4c1.1 8.3 1.7 16.8 1.7 25.4s-.6 17.1-1.7 25.4l43.3 39.4c6.9 6.2 9.6 15.9 6.4 24.6c-4.4 11.9-9.7 23.3-15.8 34.3l-4.7 8.1c-6.6 11-14 21.4-22.1 31.2c-5.9 7.2-15.7 9.6-24.5 6.8l-55.7-17.7c-13.4 10.3-28.2 18.9-44 25.4l-12.5 57.1c-2 9.1-9 16.3-18.2 17.8c-13.8 2.3-28 3.5-42.5 3.5s-28.7-1.2-42.5-3.5c-9.2-1.5-16.2-8.7-18.2-17.8l-12.5-57.1c-15.8-6.5-30.6-15.1-44-25.4L83.1 425.9c-8.8 2.8-18.6 .3-24.5-6.8c-8.1-9.8-15.5-20.2-22.1-31.2l-4.7-8.1c-6.1-11-11.4-22.4-15.8-34.3c-3.2-8.7-.5-18.4 6.4-24.6l43.3-39.4C64.6 273.1 64 264.6 64 256s.6-17.1 1.7-25.4L22.4 191.2c-6.9-6.2-9.6-15.9-6.4-24.6c4.4-11.9 9.7-23.3 15.8-34.3l4.7-8.1c6.6-11 14-21.4 22.1-31.2c5.9-7.2 15.7-9.6 24.5-6.8l55.7 17.7c13.4-10.3 28.2-18.9 44-25.4l12.5-57.1c2-9.1 9-16.3 18.2-17.8C227.3 1.2 241.5 0 256 0s28.7 1.2 42.5 3.5c9.2 1.5 16.2 8.7 18.2 17.8l12.5 57.1c15.8 6.5 30.6 15.1 44 25.4l55.7-17.7c8.8-2.8 18.6-.3 24.5 6.8c8.1 9.8 15.5 20.2 22.1 31.2l4.7 8.1c6.1 11 11.4 22.4 15.8 34.3zM256 336a80 80 0 1 0 0-160 80 80 0 1 0 0 160z" />
          </svg>
          Settings
        </button>
        <button class="main-tab" v-bind:class="{ active: currentSection === 'bets' }"
          v-on:click="currentSection = 'bets'">
          <svg xmlns="http://www.w3.org/2000/svg" height="16" width="18" viewBox="0 0 576 512">
            <path
              d="M0 112.5L0 422.3c0 18 10.1 35 27 41.3c87 32.5 174 10.3 261-11.9c79.8-20.3 159.6-40.7 239.3-18.9c23 6.3 48.7-9.5 48.7-33.4l0-309.9c0-18-10.1-35-27-41.3C462 15.9 375 38.1 288 60.3C208.2 80.6 128.4 100.9 48.7 79.1C25.6 72.8 0 88.6 0 112.5zM288 352c-44.2 0-80-43-80-96s35.8-96 80-96s80 43 80 96s-35.8 96-80 96zM64 352c35.3 0 64 28.7 64 64L64 416l0-64zm64-208c0 35.3-28.7 64-64 64l0-64 64 0zM512 304l0 64-64 0c0-35.3 28.7-64 64-64zM448 96l64 0 0 64c-35.3 0-64-28.7-64-64z" />
          </svg>
          Bets
        </button>
        <button class="main-tab" v-bind:class="{ active: currentSection === 'transactions' }"
          v-on:click="currentSection = 'transactions'">
          <svg xmlns="http://www.w3.org/2000/svg" height="16" width="18" viewBox="0 0 576 512">
            <path
              d="M0 64C0 28.7 28.7 0 64 0L224 0l0 128c0 17.7 14.3 32 32 32l128 0 0 38.6C310.1 219.5 256 287.4 256 368c0 59.1 29.1 111.3 73.7 143.3c-3.2 .5-6.4 .7-9.7 .7L64 512c-35.3 0-64-28.7-64-64L0 64zm384 64l-128 0L256 0 384 128zm48 96a144 144 0 1 1 0 288 144 144 0 1 1 0-288zm16 80c0-8.8-7.2-16-16-16s-16 7.2-16 16l0 16-8 0c-30.9 0-56 25.1-56 56c0 14.9 5.9 29.2 16.5 39.8s24.9 16.6 39.9 16.6L432 432l0 16c0 8.8 7.2 16 16 16s16-7.2 16-16l0-16 8 0c30.9 0 56-25.1 56-56c0-14.9-5.9-29.2-16.5-39.8s-24.9-16.6-39.9-16.6L464 304l0-16z" />
          </svg>
          Transactions
        </button>
      </div>
      <div class="main-panel">
        <transition name="fade" mode="out-in">
          <div v-if="currentSection === 'settings'" key="settings" class="panel-content">
            <ProfileSettings />
          </div>
          <div v-else-if="currentSection === 'bets'" key="bets" class="panel-content">
            <ProfileBets />
          </div>
          <div v-else key="transactions" class="panel-content">
            <ProfileTransactions />
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import AvatarImage from "@/components/AvatarImage";
import ProfileSettings from "@/views/profile/ProfileSettings.vue";
import ProfileBets from "@/views/profile/ProfileBets.vue";
import ProfileTransactions from "@/views/profile/ProfileTransactions.vue";
import { seoMeta } from "@/utils/seo";
export default {
  name: "ProfileOverview",
  components: {
    AvatarImage,
    ProfileSettings,
    ProfileBets,
    ProfileTransactions,
  },
  metaInfo: seoMeta({
    title: "Profile",
    path: "/profile",
    noindex: true,
  }),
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
    profitValue() {
      return this.authUser.user.stats.withdraw - this.authUser.user.stats.deposit;
    },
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
      currentSection: "settings",
      previewImage: null,
    };
  },
};
</script>

<style scoped>
.profile-overview {
  width: 100%;
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 20px;
  color: #fff;
  align-items: start;
}

/* ===== SIDEBAR ===== */
.overview-sidebar {
  position: sticky;
  top: 20px;
  background: #141414;
  border: 1px solid #1f1f1f;
  border-radius: 14px;
  padding: 24px 22px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  display: flex;
  flex-direction: column;
  gap: 22px;
  overflow: hidden;
}

.overview-sidebar::before {
  content: '';
  position: absolute;
  top: -1px;
  left: -1px;
  right: -1px;
  height: 70px;
  background: linear-gradient(180deg, rgba(255, 188, 0, 0.08), transparent);
  pointer-events: none;
  border-radius: 14px 14px 0 0;
}

.sidebar-avatar-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.avatar-frame {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: #0d0d0d;
  padding: 4px;
  position: relative;
  cursor: pointer;
  box-shadow: 0 0 0 1px rgba(255, 188, 0, 0.25), 0 6px 16px rgba(0, 0, 0, 0.45);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  overflow: hidden;
}

.avatar-frame:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 0 1px rgba(255, 188, 0, 0.55), 0 10px 22px rgba(0, 0, 0, 0.55);
}

.avatar-frame >>> .avatar-image,
.avatar-frame >>> .avatar-image img {
  width: 100% !important;
  height: 100% !important;
  border-radius: 50%;
  background: #0d0d0d;
  display: block;
}

.avatar-edit-overlay {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.avatar-edit-overlay img {
  width: 38px;
  height: 38px;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
}

.avatar-frame:hover .avatar-edit-overlay {
  opacity: 1;
}

.save-profile-image {
  height: 34px;
  padding: 0 16px;
  border-radius: 8px;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  color: #1a1300;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.3px;
  border: none;
  cursor: pointer;
  transition: filter 0.2s ease, transform 0.2s ease;
}

.save-profile-image:hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
}

.save-profile-image:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* identity */
.sidebar-identity {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  position: relative;
  z-index: 1;
}

.identity-username {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
  word-break: break-word;
  line-height: 1.2;
}

.identity-rank {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  padding: 4px 10px;
  border-radius: 6px;
  color: #1a1300;
}

.identity-rank.rank-mod {
  background: linear-gradient(135deg, #00c74d, #00a03d);
  color: #061a0c;
}

.identity-rank.rank-admin {
  background: linear-gradient(135deg, #fd3b31, #c92520);
  color: #fff;
}

/* level */
.sidebar-level {
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  border-radius: 10px;
  padding: 14px 14px 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  position: relative;
  z-index: 1;
}

.level-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.level-badge {
  height: 24px;
  min-width: 40px;
  padding: 0 8px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}

.level-badge svg {
  fill: #fff;
}

.level-progress {
  flex: 1;
  height: 6px;
  border-radius: 4px;
  background: rgba(255, 188, 0, 0.18);
  overflow: hidden;
}

.level-progress-fill {
  height: 100%;
  border-radius: 4px;
  background: linear-gradient(90deg, #ffbc00, #ff9d00);
  transition: width 0.4s ease;
}

.level-xp {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px;
  font-size: 12px;
  color: #888;
}

.xp-current {
  color: #fff;
  font-weight: 600;
}

.xp-divider {
  color: #555;
}

.xp-target {
  color: #ffbc00;
  font-weight: 600;
}

.xp-label {
  margin-left: auto;
  font-size: 11px;
  color: #666;
}

/* stats */
.sidebar-stats {
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
  z-index: 1;
}

.stat-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  border-radius: 8px;
  background: #0d0d0d;
  border: 1px solid #1f1f1f;
  transition: border-color 0.2s ease;
}

.stat-row:hover {
  border-color: rgba(255, 188, 0, 0.3);
}

.stat-label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #888;
}

.stat-value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}

.stat-value img {
  width: 14px;
  height: 14px;
  align-self: center;
}

.stat-whole {
  color: #fff;
}

.stat-decimal {
  font-size: 11px;
  color: #888;
}

.stat-profit .stat-label {
  color: #ffbc00;
}

.stat-profit .stat-whole {
  color: #ffbc00;
}

.stat-profit .stat-decimal {
  color: rgba(255, 188, 0, 0.7);
}

.stat-profit.stat-negative .stat-label,
.stat-profit.stat-negative .stat-whole {
  color: #fd3b31;
}

.stat-profit.stat-negative .stat-decimal {
  color: rgba(253, 59, 49, 0.7);
}

.stat-profit {
  background: rgba(255, 188, 0, 0.08);
  border-color: rgba(255, 188, 0, 0.25);
}

.stat-profit.stat-negative {
  background: rgba(253, 59, 49, 0.08);
  border-color: rgba(253, 59, 49, 0.25);
}

/* ===== MAIN PANEL ===== */
.overview-main {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
}

.main-tabs {
  display: flex;
  gap: 4px;
  background: #141414;
  border: 1px solid #1f1f1f;
  border-radius: 12px;
  padding: 6px;
}

.main-tab {
  flex: 1;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 8px;
  background: transparent;
  border: none;
  color: #888;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 0.3px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.main-tab svg {
  fill: currentColor;
  transition: fill 0.2s ease;
}

.main-tab:hover {
  color: #ffbc00;
  background: rgba(255, 188, 0, 0.06);
}

.main-tab.active {
  color: #1a1300;
  background: linear-gradient(135deg, #ffbc00, #ff9d00);
  box-shadow: 0 4px 12px rgba(255, 188, 0, 0.25);
}

.main-panel {
  background: #141414;
  border: 1px solid #1f1f1f;
  border-radius: 12px;
  padding: 20px;
  min-height: 400px;
  container-type: inline-size;
  container-name: main;
}

.panel-content {
  width: 100%;
}

/* transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

/* rank color backgrounds for level badges */
.Bronze-color {
  background: linear-gradient(135deg, #6B4C3B, #8a6249);
}

.Silver-color {
  background: linear-gradient(135deg, #7E8AA2, #5a6577);
}

.Gold-color {
  background: linear-gradient(135deg, #BFA243, #8c6b1f);
}

.Platinum-color {
  background: linear-gradient(135deg, #8DA0A6, #5b6a6e);
}

.Sapphire-color {
  background: linear-gradient(135deg, #1f6ba6, #00365a);
}

.Ruby-color {
  background: linear-gradient(135deg, #b32a4f, #6c141f);
}

.Emerald-color {
  background: linear-gradient(135deg, #0a8a4a, #034d2e);
}

.Diamond-color {
  background: linear-gradient(135deg, #A1C3D1, #6e8a91);
}

.Obsidian-color {
  background: linear-gradient(135deg, #3a3b3c, #1e1f20);
}

.Mythic-color {
  background: linear-gradient(135deg, #8b50a4, #4f2b55);
}

.Divine-color {
  background: linear-gradient(135deg, #D9CBA3, #be9f7a);
  color: #2a2308 !important;
}

.Divine-color svg {
  fill: #2a2308 !important;
}

/* ===== RESPONSIVE ===== */
@container main (max-width: 1100px) {
  .profile-overview {
    grid-template-columns: 280px 1fr;
    gap: 16px;
  }
}

@container main (max-width: 900px) {
  .profile-overview {
    grid-template-columns: 1fr;
  }

  .overview-sidebar {
    position: static;
  }

  .sidebar-stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
}

@container main (max-width: 550px) {
  .overview-sidebar {
    padding: 18px 16px;
  }

  .avatar-frame {
    width: 120px;
    height: 120px;
  }

  .identity-username {
    font-size: 18px;
  }

  .sidebar-stats {
    grid-template-columns: 1fr;
  }

  .main-tab {
    font-size: 12px;
    gap: 6px;
    padding: 0 6px;
  }

  .main-tab svg {
    width: 14px;
    height: 14px;
  }

  .main-panel {
    padding: 14px;
  }
}
</style>
