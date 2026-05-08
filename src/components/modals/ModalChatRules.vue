<template>
  <div class="modal-chat-rules">
    <div class="modal-header">
      <h2><i class="fas fa-scroll"></i> Chat Rules</h2>
      <button class="icon-btn" v-on:click="modalsSetShow(null)" aria-label="Close">
        <i class="fas fa-times"></i>
      </button>
    </div>

    <div class="modal-body">
      <ul class="rules-list">
        <li v-for="(rule, i) in rules" v-bind:key="i">
          <i class="fas fa-check-circle"></i>
          <span>{{ rule }}</span>
        </li>
      </ul>
    </div>

    <div class="modal-footer">
      <button class="understand-btn" v-on:click="modalsSetShow(null)">I UNDERSTAND</button>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "ModalChatRules",
  data() {
    return {
      rules: [
        "Be respectful to all players and staff.",
        "No spamming or flooding the chat.",
        "No begging for coins or items.",
        "No promotion of other sites or services.",
        "No racism, sexism, or hate speech.",
        "English only in the English room.",
      ],
    };
  },
  methods: {
    ...mapActions(["modalsSetShow"]),
  },
};
</script>

<style scoped>
.modal-chat-rules {
  width: 100%;
  max-width: 460px;
  background: var(--bg-card);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  padding: 28px;
  box-shadow: 0 40px 100px rgba(0, 0, 0, 0.8);
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
  animation: modal-appear 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

@keyframes modal-appear {
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 22px;
}

.modal-header h2 {
  font-family: 'Montserrat', sans-serif;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: 0.3px;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  color: var(--text-main);
}

.modal-header h2 i { color: var(--primary); font-size: 18px; }

.icon-btn {
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 16px;
  cursor: pointer;
  width: 30px;
  height: 30px;
  border-radius: 6px;
  transition: all 0.2s ease;
}

.icon-btn:hover {
  color: var(--primary);
  background: rgba(255, 255, 255, 0.05);
}

.modal-body { margin-bottom: 26px; }

.rules-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 0;
  margin: 0;
}

.rules-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 14px;
  color: var(--text-dim);
  line-height: 1.4;
}

.rules-list li i {
  color: var(--primary);
  font-size: 16px;
  flex-shrink: 0;
  margin-top: 1px;
}

.understand-btn {
  width: 100%;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #000;
  border: none;
  padding: 14px 22px;
  border-radius: 12px;
  font-family: 'Archivo Black', sans-serif;
  font-weight: 800;
  letter-spacing: 1.2px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
}

.understand-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.4);
}

.understand-btn:active {
  transform: translateY(0);
}

@media (max-width: 500px) {
  .modal-chat-rules { padding: 22px; border-radius: 18px; }
  .modal-header h2 { font-size: 18px; }
}
</style>
