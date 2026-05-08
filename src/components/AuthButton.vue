<template>
  <div class="auth-buttons">
    <button class="auth-btn auth-btn-ghost" v-on:click="openLogin" type="button">
      <i class="fas fa-right-to-bracket"></i>
      <span>Log In</span>
    </button>
    <button class="auth-btn auth-btn-primary" v-on:click="openRegister" type="button">
      <span>Sign Up</span>
    </button>
  </div>
</template>

<script>
import { mapActions } from "vuex";

export default {
  name: "AuthButton",
  methods: {
    ...mapActions(["modalsSetShow", "modalsSetData"]),
    openLogin() {
      this.modalsSetData({ initialTab: "login" });
      this.modalsSetShow("Login");
    },
    openRegister() {
      this.modalsSetData({ initialTab: "register" });
      this.modalsSetShow("Login");
    },
  },
};
</script>

<style scoped>
.auth-buttons {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: 'Outfit', sans-serif;
}

.auth-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  height: 40px;
  padding: 0 18px;
  border-radius: 10px;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 13px;
  letter-spacing: 0.4px;
  cursor: pointer;
  border: 1px solid transparent;
  transition: all 0.25s ease;
  white-space: nowrap;
}

.auth-btn i { font-size: 12px; }

/* Ghost: transparent, hairline border. Used for "Log In" — secondary action. */
.auth-btn-ghost {
  background: rgba(255, 255, 255, 0.04);
  border-color: var(--glass-border);
  color: var(--text-main);
}

.auth-btn-ghost:hover {
  background: rgba(255, 188, 0, 0.08);
  border-color: rgba(255, 188, 0, 0.4);
  color: var(--primary);
}

.auth-btn-ghost:active { transform: translateY(1px); }

/* Primary: amber gradient, glow. Used for "Sign Up" — high-intent action. */
.auth-btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #000;
  font-weight: 800;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
}

.auth-btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.45);
  filter: brightness(1.05);
}

.auth-btn-primary:active {
  transform: translateY(0);
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
}

/* ============ Tablet (≤ 1024px) — condense Log In to icon-only ============ */
@media (max-width: 1024px) {
  .auth-btn { height: 38px; padding: 0 14px; font-size: 12px; }
  .auth-btn-ghost {
    width: 38px;
    padding: 0;
  }
  .auth-btn-ghost span { display: none; }
}

/* ============ Mobile (≤ 768px) — keep both, compact sizing ============ */
@media (max-width: 768px) {
  .auth-buttons { gap: 6px; }
  .auth-btn {
    height: 34px;
    padding: 0 12px;
    font-size: 11px;
    border-radius: 8px;
  }
  /* Undo the tablet rule that collapsed Log In to an icon-only square */
  .auth-btn-ghost {
    width: auto;
    padding: 0 12px;
  }
  .auth-btn-ghost span { display: inline; }
  .auth-btn-ghost i { display: none; }
}

@media (max-width: 380px) {
  .auth-buttons { gap: 4px; }
  .auth-btn {
    height: 32px;
    padding: 0 10px;
    font-size: 10.5px;
  }
  .auth-btn-ghost { padding: 0 10px; }
}
</style>
