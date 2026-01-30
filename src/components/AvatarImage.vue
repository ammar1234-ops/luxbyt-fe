<template>
  <div class="avatar-image" v-bind:class="rewardsGetRakebackInfo + '-color'">
    <img :src="avatarImage" @error="avatarImageError" alt="avatar" />
  </div>
</template>

<script>
export default {
  name: "AvatarImage",
  props: ["image", "level"],
  data() {
    return {
      avatarImage: null,
      serverUrl: process.env.VUE_APP_BACKEND_URL,
    };
  },
  computed: {
    rewardsGetRakebackInfo() {
      const ranges = [
        [1, 5, 'Bronze', 0.25], [5, 11, 'Silver', 0.3], [11, 21, 'Gold', 0.35],
        [21, 31, 'Platinum', 0.4], [31, 41, 'Sapphire', 0.45], [41, 51, 'Ruby', 0.5],
        [51, 61, 'Emerald', 0.55], [61, 71, 'Diamond', 0.6], [71, 81, 'Obsidian', 0.65],
        [81, 91, 'Mythic', 0.7], [91, 101, 'Divine', 0.75]
      ];
      return ranges.find(([min, max]) => this.level >= min && this.level < max)?.slice(2, 3).toString() || null;
    },
  },
  methods: {
    avatarImageError() {
      this.avatarImage = this.serverUrl + this.image;
    },
    resolveAvatarImage(image) {
      const botImage = "hidden.svg";
      if (image === "system") {
        return require(`@/assets/img/avatar/system.webp`);
      }
      return !image
        ? require(`@/assets/img/avatar/${botImage}`)
        : image;
    },
  },
  watch: {
    image: {
      immediate: true,
      handler(newVal) {
        this.avatarImage = this.resolveAvatarImage(newVal);
      },
    },
  },
};
</script>

<style scoped>
.avatar-image {
  overflow: hidden;
  width: 100%;
  height: 100%;
  border-radius: 40.443px;
  /* border: 2px solid #063118; */
  background: rgb(2, 22, 4);
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.avatar-image img {
  width: 100% !important;
  height: 100% !important;
}

.Bronze-color {
  border: 2px solid #7f5a4b;
  /* Darker Bronze */
}

.Silver-color {
  border: 2px solid #a2aab0;
  /* Soft Silver */
}

.Gold-color {
  border: 2px solid #c19a4b;
  /* Rich Gold */
}

.Platinum-color {
  border: 2px solid #8eaaa9;
  /* Soft Platinum */
}

.Sapphire-color {
  border: 2px solid #005f8a;
  /* Deep Sapphire */
}

.Ruby-color {
  border: 2px solid #9b2c3c;
  /* Dark Ruby */
}

.Emerald-color {
  border: 2px solid #058e3a;
  /* Bright Emerald */
}

.Diamond-color {
  border: 2px solid #9bb8c1;
  /* Light Diamond */
}

.Obsidian-color {
  border: 2px solid #3b3c3d;
  /* Dark Obsidian */
}

.Mythic-color {
  border: 2px solid #7c4c7e;
  /* Deep Purple */
}

.Divine-color {
  border: 2px solid #d0b58e;
  /* Warm Gold */
}
</style>
