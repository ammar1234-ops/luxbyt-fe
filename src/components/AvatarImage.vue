<template>
  <div class="avatar-image">
    <img :src="avatarImage" @error="avatarImageError" alt="avatar" />
  </div>
</template>

<script>
export default {
  name: "AvatarImage",
  // `level` prop kept for API compatibility (some callers still pass it)
  // but it no longer drives any tier-color border.
  props: ["image", "level"],
  data() {
    return {
      avatarImage: null,
      serverUrl: process.env.VUE_APP_BACKEND_URL,
    };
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
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid var(--primary);
  background: var(--bg-dark);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
}

.avatar-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
