<template>
  <div class="blackjack-table">
    <div v-if="blackjackTable !== null" class="table-header">
      <div class="header-left">
        <router-link to="/blackjack" class="link-back">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M9.70711 5.29289C10.0976 5.68342 10.0976 6.31658 9.70711 6.70711L5.41421 11H21C21.5523 11 22 11.4477 22 12C22 12.5523 21.5523 13 21 13H5.41421L9.70711 17.2929C10.0976 17.6834 10.0976 18.3166 9.70711 18.7071C9.31658 19.0976 8.68342 19.0976 8.29289 18.7071L2.29289 12.7071C1.90237 12.3166 1.90237 11.6834 2.29289 11.2929L8.29289 5.29289C8.68342 4.90237 9.31658 4.90237 9.70711 5.29289Z"
              fill="#ffbc00" />
          </svg>
        </router-link>
        <div class="left-info">
          LOBBY {{ blackjackTable.table + 1 }}, GAME ID =
          {{ blackjackTable.game._id }}
        </div>
      </div>
      <!-- <button v-on:click="modalsSetShow('BlackjackRules')" class="button-rules">
                <IconInfo />
                <span class="gradient-yellow">GAME RULES</span>
            </button> -->
    </div>

    <BlackjackGame v-if="blackjackTable !== null" v-bind:table="blackjackTable" />
    <!-- <Bets /> -->
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconInfo from "@/components/icons/IconInfo";
import Bets from "@/components/bets/Bets";
import BlackjackGame from "@/components/blackjack/BlackjackGame";

export default {
  name: "Blackjack",
  components: {
    IconInfo,
    Bets,
    BlackjackGame,
  },
  data() {
    return {
      blackjackTable: null,
    };
  },
  methods: {
    ...mapActions(["modalsSetShow"]),
  },
  computed: {
    ...mapGetters(["socketBlackjack", "blackjackTables"]),
  },
  watch: {
    blackjackTables: {
      handler(data, oldData) {
        if (this.blackjackTables.length >= 1) {
          this.blackjackTable =
            this.blackjackTables[this.$route.params.tableId - 1];
        }
      },
      deep: true,
    },
  },
  created() {
    if (this.blackjackTables.length >= 1) {
      this.blackjackTable =
        this.blackjackTables[this.$route.params.tableId - 1];
    }
  },
};
</script>

<style scoped>
.blackjack-table {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 25px 10px;
}

.blackjack-table .table-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.blackjack-table .header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.blackjack-table a.link-back {
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
}

.blackjack-table a.link-back svg {
  fill: #ffbc00;
  width: 23px;
  height: 23px;
}

@container main (min-width: 769px) {
  /* Desktop — neon top bar matching the sketch */
  .blackjack-table {
    padding: 16px 16px 0;
  }

  .blackjack-table .table-header {
    max-width: 1280px;
    padding: 0 20px 0 16px;
    height: 56px;
    gap: 14px;
  }

  .blackjack-table a.link-back svg {
    fill: #22e06a;
    width: 22px;
    height: 22px;
  }
}

.blackjack-table .title-limits {
  display: flex;
  align-items: center;
  margin-left: 15px;
  font-weight: 400;
  font-size: 28px;
  color: #c1c1c1;
}

.blackjack-table .limits-value {
  /* font-family: 'Open Sans'; */
  font-size: 12px;
  font-weight: 600;
  color: #c1c1c1;
}

.blackjack-table .title-limits img {
  width: 24px;
  height: 24px;
  margin-right: 8px;
}

.blackjack-table .limits-value span {
  font-size: 16px;

  color: #ffffff;
}

.blackjack-table .left-info {
  /* font-family: 'Rubik'; */
  font-size: 14px;
  font-weight: 600;
  color: #eee;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

@container main (min-width: 769px) {
  .blackjack-table .left-info {
    font-family: "JetBrains Mono", ui-monospace, Menlo, monospace;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1.5px;
    color: rgba(255, 255, 255, 0.55);
    text-transform: uppercase;
  }
}

.blackjack-table .table-header button.button-rules {
  display: flex;
  align-items: center;
  font-size: 16px;

}

.blackjack-table .table-header button.button-rules svg {
  margin-right: 8px;
  fill: #ffb703;
}

@container main (max-width: 768px) {
  .blackjack-table {
    padding: 0;
    height: calc(100svh - 128px);
    min-height: 0;
    max-height: calc(100svh - 128px);
    background: #06080a;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .blackjack-table .table-header {
    align-items: center;
    gap: 14px;
    padding: 10px 18px 8px;
    flex-shrink: 0;
  }

  .blackjack-table .header-left {
    width: 100%;
    gap: 14px;
  }

  .blackjack-table a.link-back svg {
    width: 22px;
    height: 22px;
  }

  .blackjack-table .left-info {
    font-family: "JetBrains Mono", ui-monospace, Menlo, monospace;
    font-size: 11.5px;
    font-weight: 600;
    letter-spacing: 1.5px;
    color: #fff;
    text-transform: uppercase;
  }
}
</style>
