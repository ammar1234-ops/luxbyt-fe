<template>
  <div class="blackjack-tables">
    <header class="tables-header">
      <router-link to="/blackjack" class="link-back" aria-label="Back to overview">
        <svg width="14" height="14" viewBox="0 0 18 17" fill="currentColor" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path
            d="M8 16.18V0.82C8 0.09 7.25-0.28 6.8 0.24L0.2 7.92c-.27.32-.27.84 0 1.15l6.6 7.68c.45.52 1.2.15 1.2-.58Z"
          />
          <rect x="6" y="5" width="12" height="7" rx="1" />
        </svg>
        <span>Back</span>
      </router-link>
      <h1 class="header-title">All Tables</h1>
    </header>

    <BlackjackTablesGrid />
  </div>
</template>

<script>
import BlackjackTablesGrid from "@/components/blackjack/BlackjackTablesGrid";

export default {
  name: "BlackjackTables",
  components: { BlackjackTablesGrid },
};
</script>

<style scoped>
.blackjack-tables {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 40px 16px 60px;
  gap: 24px;
}

.tables-header {
  display: flex;
  align-items: center;
  gap: 14px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--hairline);
}

.link-back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px 6px 8px;
  border-radius: 8px;
  border: 1px solid var(--hairline);
  background: rgba(13, 13, 13, 0.6);
  color: var(--text-dim);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.3px;
  text-decoration: none;
  transition: color 0.15s ease, border-color 0.15s ease, background 0.15s ease;
}

.link-back:hover {
  color: var(--primary);
  border-color: var(--primary);
  background: rgba(255, 188, 0, 0.06);
}

.header-title {
  margin: 0;
  font-family: "Poppins", "Inter", sans-serif;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.4px;
  color: var(--text-main);
}

@container main (max-width: 480px) {
  .blackjack-tables {
    padding: 24px 12px 40px;
    gap: 20px;
  }

  .header-title {
    font-size: 17px;
  }
}
</style>
