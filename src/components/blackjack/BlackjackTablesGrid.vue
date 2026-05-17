<template>
  <div class="blackjack-tables-grid">
    <transition name="fade" mode="out-in">
      <div v-if="socketBlackjack.connected === false" class="grid-loading" key="loading">
        <div class="loading-placeholder"></div>
        <div class="loading-placeholder"></div>
        <div class="loading-placeholder"></div>
        <div class="loading-placeholder"></div>
      </div>

      <div v-else-if="blackjackVisibleTables.length === 0" class="grid-empty" key="empty">
        <span>No tables available right now.</span>
      </div>

      <div v-else class="grid-cards" key="data">
        <BlackjackTablesElement
          v-for="entry of blackjackVisibleTables"
          v-bind:key="entry.table.table"
          v-bind:table="entry.table"
          v-bind:suit="entry.suit"
        />
      </div>
    </transition>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import BlackjackTablesElement from "@/components/blackjack/BlackjackTablesElement";

const SUITS = ["spade", "diamond", "heart", "club"];

export default {
  name: "BlackjackTablesGrid",
  components: { BlackjackTablesElement },
  computed: {
    ...mapGetters(["socketBlackjack", "blackjackTables"]),
    blackjackVisibleTables() {
      return [...this.blackjackTables]
        .sort((a, b) => a.table - b.table)
        .slice(0, 4)
        .map((table, idx) => ({ table, suit: SUITS[idx] }));
    },
  },
};
</script>

<style scoped>
.blackjack-tables-grid {
  width: 100%;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ===== Desktop: 3×3 grid, 4 cards in a plus shape ===== */
.grid-cards,
.grid-loading {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  grid-template-rows: repeat(3, auto);
  gap: 16px;
}

/* Plus shape — cells 2, 4, 6, 8 of a 3×3 grid */
.grid-cards > :nth-child(1) { grid-column: 2; grid-row: 1; }
.grid-cards > :nth-child(2) { grid-column: 1; grid-row: 2; }
.grid-cards > :nth-child(3) { grid-column: 3; grid-row: 2; }
.grid-cards > :nth-child(4) { grid-column: 2; grid-row: 3; }

.grid-loading > :nth-child(1) { grid-column: 2; grid-row: 1; }
.grid-loading > :nth-child(2) { grid-column: 1; grid-row: 2; }
.grid-loading > :nth-child(3) { grid-column: 3; grid-row: 2; }
.grid-loading > :nth-child(4) { grid-column: 2; grid-row: 3; }

/* Reset element's own width/margin so grid controls layout */
:deep(.grid-cards > .blackjack-tables-element) {
  width: auto;
  margin: 0;
}

.loading-placeholder {
  height: 240px;
  position: relative;
  overflow: hidden;
  border-radius: 16px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
}

.loading-placeholder::after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: "";
  top: 0;
  left: 0;
  animation-name: loading_animation;
  animation-duration: 1.4s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(to right, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.06) 50%, rgba(255, 255, 255, 0) 100%);
}

@keyframes loading_animation {
  0% { transform: translateX(-100%); }
  50% { transform: translateX(100%); }
  100% { transform: translateX(100%); }
}

.grid-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: var(--text-dim);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 13px;
  text-align: center;
  border: 1px dashed var(--hairline);
  border-radius: 16px;
  background: rgba(13, 13, 13, 0.4);
}

/* ===== Mobile: flatten to flex (2 col, then 1 col) ===== */
@container main (max-width: 900px) {
  .grid-cards,
  .grid-loading {
    display: flex;
    flex-wrap: wrap;
    gap: 0;
  }

  .grid-cards > :nth-child(n),
  .grid-loading > :nth-child(n) {
    grid-column: auto;
    grid-row: auto;
  }

  :deep(.grid-cards > .blackjack-tables-element) {
    width: calc(50% - 8px);
    margin-right: 16px;
    margin-top: 16px;
  }
  :deep(.grid-cards > .blackjack-tables-element:nth-child(1)),
  :deep(.grid-cards > .blackjack-tables-element:nth-child(2)) {
    margin-top: 0;
  }
  :deep(.grid-cards > .blackjack-tables-element:nth-child(2n)) {
    margin-right: 0;
  }

  .loading-placeholder {
    width: calc(50% - 8px);
    height: 220px;
    margin-right: 16px;
    margin-top: 16px;
  }
  .loading-placeholder:nth-child(1),
  .loading-placeholder:nth-child(2) {
    margin-top: 0;
  }
  .loading-placeholder:nth-child(2n) {
    margin-right: 0;
  }
}

@container main (max-width: 480px) {
  :deep(.grid-cards > .blackjack-tables-element) {
    width: 100%;
    margin-right: 0;
  }
  :deep(.grid-cards > .blackjack-tables-element:nth-child(n + 2)) {
    margin-top: 12px;
  }

  .loading-placeholder {
    width: 100%;
    margin-right: 0;
  }
  .loading-placeholder:nth-child(n + 2) {
    margin-top: 12px;
  }
}
</style>
