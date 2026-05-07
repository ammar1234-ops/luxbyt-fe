<template>
  <div class="modal-chat-rules">
    <div class="rules-close">
      <button v-on:click="modalsSetShow(null)">
        <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z">
          </path>
        </svg>
        CLOSE
      </button>
    </div>
    <div class="rain-rules">
      <h2 class="rules-title">💧 New Rain System</h2>

      <p class="rules-intro">We've revamped our Rain system to better reward active and loyal players.</p>

      <ul class="rain-breakdown">
        <li>💠 <strong>40%</strong> of the Rain is based on your <strong>XP level</strong>.</li>
        <li>💰 <strong>60%</strong> is based on your <strong>deposits from the past 7 days</strong>.</li>
      </ul>

      <h3 class="qualify-title">How to Qualify:</h3>
      <ul class="qualify-list">
        <li>🎯 Reach at least <strong>Level 3</strong></li>
        <li>💸 Make a deposit <strong>within the last 7 days</strong></li>
      </ul>

      <p class="final-note">Keep playing</p>
      <p class="final-note">Keep depositing.</p>
      <p class="final-note">Claim bigger Rain drops.</p>
    </div>

  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "ModalChatRules",
  methods: {
    ...mapActions(["modalsSetShow"]),
  },
};
</script>

<style scoped>
.modal-chat-rules {
  width: 500px;
  position: relative;
  display: flex;
  justify-content: center;
  padding: 25px 0 25px 0;
  border-radius: 18px;
  background: #141414;
  border-top: 32px solid #141414;
  border-bottom: 32px solid #141414;
  box-shadow: 0 8px 20px #00000080;
}

.modal-chat-rules .rules-close {
  position: absolute;
  top: -14px;
  right: 12px;
}

.modal-chat-rules .rules-close button {
  height: 27px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;
  font-size: 12px;
  color: #ffbc00;
}

.modal-chat-rules .rules-close button:hover {
  color: #fff;
}

.modal-chat-rules .rules-close button svg {
  margin-right: 8px;
  fill: #ffbc00;
  transition: all 0.3s ease;
}

.modal-chat-rules .rules-close button:hover svg {
  fill: #fff;
}

.rain-rules {
  background: #141414;
  color: #ffffff;
  padding: 24px;
  border-radius: 16px;
  width: 90%;
  max-width: 460px;
  margin: 0 auto;
  font-family: 'Segoe UI', sans-serif;
  box-shadow: 0 4px 12px #0000004D;
}


.rules-title {
  font-size: 1.8rem;
  margin-bottom: 16px;
  text-align: center;
  color: #aef1ed;
}

.rules-intro {
  font-size: 1rem;
  margin-bottom: 16px;
  text-align: center;
}

.rain-breakdown,
.qualify-list {
  list-style: none;
  padding: 0;
  margin: 0 0 20px 0;
}

.rain-breakdown li,
.qualify-list li {
  margin: 8px 0;
  font-size: 1rem;
  background-color: #FFFFFF0D;
  padding: 8px 12px;
  border-radius: 8px;
}

.qualify-title {
  font-size: 1.2rem;
  margin-bottom: 12px;
  color: #f2c94c;
}

.final-note {
  text-align: center;
  font-size: 1rem;
  margin-top: 16px;
  font-weight: bold;
  color: #8ff0d3;
}
</style>
