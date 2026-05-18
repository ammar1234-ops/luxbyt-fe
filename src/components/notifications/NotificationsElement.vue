<template>
  <div
    class="notifications-element"
    v-bind:class="'element-' + notification.type"
  >
    <div class="element-glow"></div>

    <div class="element-icon-wrap">
      <svg class="icon-ring" width="52" height="52" viewBox="0 0 52 52">
        <circle class="icon-ring-track" cx="26" cy="26" r="23"></circle>
        <circle
          class="icon-ring-progress"
          cx="26"
          cy="26"
          r="23"
          v-bind:style="{ strokeDashoffset: ringOffset }"
        ></circle>
      </svg>
      <div class="icon-badge">
        <svg
          v-if="notification.type === 'success'"
          width="16"
          height="13"
          viewBox="0 0 13.745 10.673"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M5.263,10.873a.7.7,0,0,1-.992,0L.308,6.91a1.052,1.052,0,0,1,0-1.488l.5-.5a1.052,1.052,0,0,1,1.489,0L4.767,7.4,11.452.715a1.052,1.052,0,0,1,1.489,0l.5.5a1.052,1.052,0,0,1,0,1.488Zm0,0"
          ></path>
        </svg>
        <svg
          v-else-if="notification.type === 'error'"
          width="14"
          height="14"
          viewBox="0 0 12 12"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.98,6l3.712-3.712a1.05,1.05,0,0,0,0-1.485L11.2.308a1.049,1.049,0,0,0-1.485,0L6,4.021,2.288.308A1.05,1.05,0,0,0,.8.308L.308.8a1.05,1.05,0,0,0,0,1.485L4.021,6,.309,9.713a1.049,1.049,0,0,0,0,1.485l.495.495a1.05,1.05,0,0,0,1.485,0L6,7.98l3.712,3.712a1.05,1.05,0,0,0,1.485,0l.495-.495a1.05,1.05,0,0,0,0-1.485Zm0,0"
          ></path>
        </svg>
        <svg
          v-else
          width="14"
          height="14"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2L2 22h20L12 2zm0 6l6.5 12h-13L12 8zm-1 4v3h2v-3h-2zm0 5v2h2v-2h-2z"></path>
        </svg>
      </div>
    </div>

    <div class="element-body">
      <div class="body-label">{{ typeLabel }}</div>
      <div class="body-message">{{ notification.message }}</div>
    </div>

    <button
      type="button"
      class="element-close"
      v-on:click="sendNotificationRemove()"
      aria-label="Dismiss notification"
    >
      <svg width="9" height="9" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z"
        ></path>
      </svg>
    </button>
  </div>
</template>

<script>
import { mapActions } from "vuex";

const RING_CIRCUMFERENCE = 2 * Math.PI * 23;

export default {
  name: "NotificationsElement",
  props: ["notification"],
  data() {
    return {
      timer: 5000,
      notificationInterval: null,
    };
  },
  methods: {
    ...mapActions(["notificationRemove"]),
    sendNotificationRemove() {
      this.notificationRemove(this.notification);
    },
  },
  computed: {
    typeLabel() {
      const t = this.notification.type;
      if (t === "success") return "Success";
      if (t === "error") return "Error";
      return "Notice";
    },
    ringOffset() {
      const remaining = Math.max(0, this.timer) / 5000;
      return RING_CIRCUMFERENCE * (1 - remaining);
    },
  },
  created() {
    let self = this;
    const target = Date.now() + self.timer;

    this.notificationInterval = setInterval(function () {
      self.timer = target - Date.now();

      if (self.timer <= 0) {
        clearInterval(self.notificationInterval);
        self.notificationRemove(self.notification);
      }
    }, 50);
  },
  beforeDestroy() {
    clearInterval(this.notificationInterval);
  },
};
</script>

<style scoped>
.notifications-element {
  width: 360px;
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 14px;
  padding: 14px 16px 14px 14px;
  border-radius: 16px;
  background:
    linear-gradient(135deg, rgba(28, 28, 28, 0.96) 0%, rgba(14, 14, 14, 0.96) 100%);
  border: 1px solid rgba(255, 255, 255, 0.06);
  font-family: Poppins, sans-serif;
  isolation: isolate;
  overflow: hidden;
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  box-shadow:
    0 18px 40px -12px rgba(0, 0, 0, 0.7),
    0 0 0 1px rgba(255, 255, 255, 0.02) inset;
  animation: notif-in 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.notifications-element:first-of-type {
  margin-top: 0;
}

@keyframes notif-in {
  0% {
    opacity: 0;
    transform: translateX(60px) rotateZ(2deg);
  }
  60% {
    opacity: 1;
    transform: translateX(-6px) rotateZ(-0.5deg);
  }
  100% {
    opacity: 1;
    transform: translateX(0) rotateZ(0);
  }
}

.notifications-element .element-glow {
  position: absolute;
  inset: -2px;
  border-radius: 16px;
  pointer-events: none;
  z-index: -1;
  opacity: 0.5;
  filter: blur(14px);
}

.notifications-element.element-success .element-glow {
  background: radial-gradient(circle at 20% 50%, rgba(46, 213, 115, 0.45), transparent 60%);
}

.notifications-element.element-error .element-glow {
  background: radial-gradient(circle at 20% 50%, rgba(255, 71, 87, 0.45), transparent 60%);
}

.notifications-element .element-glow {
  background: radial-gradient(circle at 20% 50%, rgba(255, 188, 0, 0.4), transparent 60%);
}

.notifications-element .element-icon-wrap {
  position: relative;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
}

.notifications-element .icon-ring {
  position: absolute;
  inset: 0;
  transform: rotate(-90deg);
}

.notifications-element .icon-ring-track {
  fill: none;
  stroke: rgba(255, 255, 255, 0.06);
  stroke-width: 2.5;
}

.notifications-element .icon-ring-progress {
  fill: none;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-dasharray: 144.51;
  transition: stroke-dashoffset 0.1s linear;
}

.notifications-element.element-success .icon-ring-progress {
  stroke: #2ed573;
  filter: drop-shadow(0 0 4px rgba(46, 213, 115, 0.6));
}

.notifications-element.element-error .icon-ring-progress {
  stroke: #ff4757;
  filter: drop-shadow(0 0 4px rgba(255, 71, 87, 0.6));
}

.notifications-element .icon-ring-progress {
  stroke: #ffbc00;
  filter: drop-shadow(0 0 4px rgba(255, 188, 0, 0.6));
}

.notifications-element .icon-badge {
  position: absolute;
  inset: 8px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.notifications-element.element-success .icon-badge {
  background: linear-gradient(135deg, #2ed573 0%, #1ea65a 100%);
  box-shadow: 0 4px 14px rgba(46, 213, 115, 0.45);
}

.notifications-element.element-error .icon-badge {
  background: linear-gradient(135deg, #ff4757 0%, #d11d2c 100%);
  box-shadow: 0 4px 14px rgba(255, 71, 87, 0.45);
}

.notifications-element .icon-badge {
  background: linear-gradient(135deg, #ffbc00 0%, #ff9d00 100%);
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.45);
}

.notifications-element .icon-badge svg {
  fill: #0d0d0d;
}

.notifications-element .element-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.notifications-element .body-label {
  font-family: Poppins, sans-serif;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
}

.notifications-element.element-success .body-label {
  color: #2ed573;
}

.notifications-element.element-error .body-label {
  color: #ff4757;
}

.notifications-element .body-label {
  color: #ffbc00;
}

.notifications-element .body-message {
  font-family: Poppins, sans-serif;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.35;
  color: #ffffff;
  word-break: break-word;
}

.notifications-element .element-close {
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.notifications-element .element-close:hover {
  background: rgba(255, 255, 255, 0.12);
  transform: rotate(90deg);
}

.notifications-element .element-close svg {
  fill: #9499b3;
  transition: fill 0.2s ease;
}

.notifications-element .element-close:hover svg {
  fill: #ffffff;
}

@media only screen and (max-width: 640px) {
  .notifications-element {
    width: 100%;
    margin-top: 10px;
  }
}
</style>
