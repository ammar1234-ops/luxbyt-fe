<template>
  <tr class="bets-element">
    <td class="cell-game">
      <div class="game-wrap">
        <i v-if="gameIcon" :class="['game-icon', gameIcon]"></i>
        <span class="game-name">{{ betsGetMethod }}</span>
      </div>
    </td>
    <td class="cell-user">
      <div class="user-wrap">
        <AvatarImage v-bind:image="getAvatarImage" />
        <div v-html="getUsername" class="user-name"></div>
      </div>
    </td>
    <td class="cell-time">{{ betsGetDate[1] }}</td>
    <td class="cell-bet">
      <div class="bet-wrap">
        <img :src="gemIcon" alt="gem" class="gem-icon" />
        <span>{{ betsFormatValue(betsGetAmount) }}</span>
      </div>
    </td>
    <td class="cell-win" v-bind:class="{ 'win-positive': bet.payout > 0 }">
      <span v-if="bet.payout > 0">+{{ betsFormatValue(bet.payout) }}</span>
      <span v-else>{{ betsFormatValue(bet.payout) }}</span>
    </td>
    <td class="cell-multi" v-bind:class="{ 'multi-positive': bet.payout > 0 }">x{{ betsGetMultiplier.toFixed(2) }}</td>
  </tr>
</template>
<script>
import AvatarImage from "@/components/AvatarImage";
import { mapGetters } from "vuex";

export default {
  name: "BetsElement",
  components: {
    AvatarImage,
  },
  props: ["bet"],
  data() {
    return {
      hiddenImage: require(`@/assets/img/avatar/default.webp`),
      gemIcon: require(`@/assets/img/coins.webp`),
      // Mapping mirrors the Games dropdown in the new design's index.html
      // (lines 33-41). All entries are FA Free 6.4 — no substitutions needed.
      gameIconMap: {
        battles:   "fas fa-fist-raised",   // Case Battles
        unbox:     "fas fa-box-open",      // Cases
        roulette:  "fas fa-circle-notch",
        crash:     "fas fa-chart-line",
        mines:     "fas fa-bomb",
        blackjack: "fas fa-clone",
        towers:    "fas fa-chess-rook",
        plinko:    "fas fa-bowling-ball",
        roll:      "fas fa-sliders-h",     // Slide
        duels:     "fas fa-dice",          // not in new design — sensible default
        upgrader:  "fas fa-arrow-up",      // not in new design — sensible default
      },
    };
  },
  methods: {
    betsFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
  computed: {
    ...mapGetters(['authUser']),
    gameIcon() {
      return this.gameIconMap[this.bet.method] || null;
    },
    getAvatarImage() {
      return this.bet.user.anonymous && this.authUser && this.authUser?.user?.fullrank === 'fulladmin'
        ? this.bet.user.avatar
        : (this.bet.user.anonymous ? this.hiddenImage : this.bet.user.avatar);
    },
    getUsername() {
      if (!this.bet.user.anonymous) {
        return this.bet.user.username;
      } else if (this.authUser && this.authUser?.user?.fullrank === 'fulladmin') {
        return this.bet.user.username;
      }
      return 'HIDDEN';
    },
    betsGetMethod() {
      let method =
        this.bet.method.charAt(0).toUpperCase() + this.bet.method.slice(1);

      if (this.bet.method === "duels") {
        method = "Dice Duels";
      } else if (this.bet.method === "roll") {
        method = "Slide";
      } else if (this.bet.method === "battles") {
        method = "Case Battles";
      } else if (this.bet.method === "unbox") {
        method = "Case Opening";
      }

      return method;
    },
    betsGetDate() {
      let date = new Date(this.bet.updatedAt).toLocaleString("en-US", {
        hour12: true,
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });

      return date.split(",");
    },
    betsGetAmount() {
      let amount = this.bet.amount;

      if (this.bet.method === "blackjack") {
        amount = Math.floor(
          this.bet.amount.main +
          this.bet.amount.sideLeft +
          this.bet.amount.sideRight
        );
        if (this.bet.actions.includes("split") === true) {
          amount = Math.floor(amount + this.bet.amount.main);
        }
      }

      return amount;
    },
    betsGetMultiplier() {
      let multiplier = this.bet.multiplier / 100;

      if (
        ["crash", "roll", "upgrader", "plinko", "roulette"].includes(
          this.bet.method
        ) === true
      ) {
        multiplier = this.bet.payout / this.betsGetAmount;
      }
      return multiplier;
    },
  },
};
</script>

<style scoped>
.bets-element {
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.02);
  transition: background 0.2s ease;
}

.bets-element:hover { background: rgba(255, 255, 255, 0.02); }
.bets-element:last-child { border-bottom: none; }

.bets-element td {
  padding: 12px 20px;
  vertical-align: middle;
  color: var(--text-main);
}

.cell-game .game-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-main);
  font-weight: 700;
  text-transform: capitalize;
}

.cell-game .game-icon {
  width: 22px;
  font-size: 16px;
  color: var(--primary);
  text-align: center;
  flex-shrink: 0;
}

.cell-game .game-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cell-user .user-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cell-user .avatar-image {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
}

.cell-user .avatar-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cell-user .user-name {
  font-weight: 600;
  font-size: 13px;
  color: var(--text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cell-time {
  color: var(--text-dim);
  font-size: 12px;
  white-space: nowrap;
}

.cell-bet,
.cell-win,
.cell-multi {
  text-align: right;
  white-space: nowrap;
  font-weight: 700;
}

.cell-bet { color: var(--text-main); }

.cell-bet .bet-wrap {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.cell-bet .gem-icon {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
}

.cell-win { color: var(--text-dim); }
.cell-win.win-positive { color: var(--win); }

.cell-multi { color: var(--text-dim); font-weight: 800; }
.cell-multi.multi-positive { color: var(--primary); }

@container main (max-width: 768px) {
  .bets-element td { padding: 10px 12px; font-size: 12px; }
  .cell-time { display: none; }
  .cell-multi { display: none; }
  .cell-game .game-name { display: none; }
}

@container main (max-width: 500px) {
  .cell-user .user-name { font-size: 12px; }
  .cell-user .avatar-image { width: 26px; height: 26px; }
}
</style>