<template>
  <div class="profile">

    <div class="profile-content">
      <transition name="slide-fade" mode="out-in">
        <router-view />
      </transition>

    </div>

  </div>
</template>

<script>
import ProfileOverview from "@/views/profile/ProfileOverview.vue";
import { seoMeta } from "@/utils/seo";

export default {
  name: "Profile",
  components: {
    ProfileOverview,

  },
  metaInfo: seoMeta({
    title: "Profile",
    path: "/profile",
    noindex: true,
  }),

};

</script>

<style scoped>
.profile {
  width: 80%;
  display: flex;

  position: relative;
  /* Position relative to the screen */
  left: 50%;
  /* Move to the horizontal center */
  top: 0px;
  transform: translate(-50%, 0%);
  /* Adjust for the element's size */
  flex-direction: column;
  padding: 40px;
}

.profile .profile-nav {
  /* width: 180px; */
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 0px;
}

.profile .profile-nav button.nav-link {
  width: calc(25% - 0px);
  height: 55px;
  display: flex;
  align-items: center;
  margin-left: 30px;
  margin-right: 30px;

  padding: 0 16px;
  border-radius: 15px;

  font-size: 14px;

  color: #ffbc00;
  background: #0d0d0d;
  justify-content: center;
  transition: all 0.3s ease;
}

.profile .profile-nav button.nav-link:first-of-type {
  margin-top: 0;
}

.profile .profile-nav button.nav-link:hover {
  color: #fff;
}

.profile .profile-nav button.nav-link.router-link-exact-active {
  color: #fff;
  background:#141414;
}

.profile .profile-content {
  width: calc(100%);
  margin-top: 18px;
  /* padding-left: 20px; */
}

.profile .profile-content .slide-fade-enter-active {
  transition: all 0.3s ease-out;
}

.profile .profile-content .slide-fade-enter {
  opacity: 0;
}

@container main (max-width: 1650px) {
  .profile {
    padding: 40px 15px;
  }
}

@container main (min-width: 850px) {
  .profile {
    min-height: calc(100vh - 112px);
  }
}

@container main (max-width: 650px) {
  .profile {
    width: 90%;
    flex-direction: column;
    padding-top: 10px !important;
  }

  .profile .profile-nav {
    flex-direction: column;
    width: 100%;
  }

  .profile .profile-content {
    width: 100%;
    margin-top: 20px;
    padding-left: 0;
  }
}
</style>
