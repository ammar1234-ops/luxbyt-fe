<template>
  <div class="blackjack-overview">
    <!-- <header class="overview-hero">
      <div class="hero-eyebrow">
        <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path
            d="M18.04 17.19a.5.5 0 0 1-.44.31H2.4a.5.5 0 0 1-.44-.74C3.15 14.5 5 13.03 7.12 12.33A5.5 5.5 0 1 1 12.88 12.33C15 13.03 16.85 14.5 18.04 16.45a.5.5 0 0 1 0 .74Z"
          />
        </svg>
        <span>Live Tables</span>
      </div>
    </header> -->

    <BlackjackTablesGrid />
  </div>
</template>

<script>
import BlackjackTablesGrid from "@/components/blackjack/BlackjackTablesGrid";

export default {
  name: "BlackjackOverview",
  components: { BlackjackTablesGrid },
};
</script>

<style scoped>
.blackjack-overview {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 40px 16px 60px;
  gap: 28px;
}

.overview-hero {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding-bottom: 6px;
}
/* 
.hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 12px;
  border-radius: 999px;
  background: rgba(255, 188, 0, 0.08);
  border: 1px solid rgba(255, 188, 0, 0.25);
  color: var(--primary);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
} */

@container main (max-width: 480px) {
  .blackjack-overview {
    padding: 24px 12px 40px;
    gap: 20px;
  }
}
</style>
