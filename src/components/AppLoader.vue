<template>
  <div class="app-loader">
    <div class="loader-inner">
      <!-- <div class="inner-spinner"></div> -->
      <span class="loader"></span>
      <img src="@/assets/img/loading.webp" alt="logo" />
    </div>
  </div>
</template>

<script>
export default {
  name: "AppMaintenance",
};
</script>

<style scoped>
.app-loader {
  width: 100%;
  height: 100%;
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  top: 0;
  left: 0;
  background: #0E1318;
  z-index: 100;
  opacity: 1;
}

.app-loader .loader-inner {
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
}

.app-loader .loader-inner img {
  width: 150px;
  height: 150px;
  margin-top: 15px;
}

.loader {
  position: fixed;
  width: 200px;
  height: 200px;
}

.loader:before,
.loader:after {
  content: "";
  border-radius: 50%;
  position: absolute;
  inset: 0;
  box-shadow: 0 0 10px 2px #0000004D inset;
}

.loader:after {
  box-shadow: 0 4px 0 #ffffff inset;
  animation: rotate 2s linear infinite;
}

@keyframes rotate {
  0% {
    transform: rotate(0);
  }

  100% {
    transform: rotate(360deg);
  }
}
</style>
