<template>
  <div class="blackjack-game" v-bind:class="`variant-${table.table % 3}`">
    <div class="game-table">
      <div class="table-felt"></div>
    </div>
    <div class="game-inner">
      <div v-if="table.game.state === 'created'" class="inner-created">
        WAITING FOR PLAYERS TO JOIN...
      </div>
      <transition name="slide-up">
        <BlackjackControlsBet v-if="
          authUser.user !== null &&
          table.players.some(
            (element) => element.user._id === authUser.user._id
          ) === true &&
          table.game.state === 'countdown'
        " v-bind:table="table" v-bind:blackjackChip="blackjackChip" />
      </transition>
      <transition name="slide-up">
        <BlackjackControlsAction v-if="
          authUser.user !== null &&
          table.game.state === 'running' &&
          table.playersPos !== null &&
          (table.playersPos === 'all' ||
            authUser.user._id ===
            blackjackGetPlayer(table.playersPos).user._id) &&
          new Date().getTime() + generalTimeDiff <=
          new Date(table.game.updatedAt).getTime() + 1000 * 10
        " v-bind:table="table" />
      </transition>
    </div>
    <div v-if="['running', 'completed'].includes(table.game.state) === true" class="game-dealer">
      <transition-group name="dealer" tag="div" class="dealer-cards">
        <BlackjackCard v-for="(card, index) of table.game.dealerCards" v-bind:key="index + card.suit + card.rank"
          v-bind:card="card" />
      </transition-group>
      <BlackjackValue v-bind:value="blackjackGetCardValue(table.game.dealerCards)" state="" v-bind:class="{
        'value-blackjack':
          table.game.dealerCards.length === 2 &&
          blackjackGetCardValue(table.game.dealerCards) === 21,
      }" v-bind:style="{
        top: 84 + (table.game.dealerCards.length - 1) * 15 + 'px',
        left: 60 + (table.game.dealerCards.length - 1) * 20 + 'px',
      }" />
    </div>
    <div class="game-seats">
      <BlackjackSeatElement v-for="index in 5" v-bind:key="index" v-bind:table="table" v-bind:seat="index - 1"
        v-bind:player="blackjackGetPlayer(index - 1)" />
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import BlackjackCard from "@/components/blackjack/BlackjackCard";
import BlackjackValue from "@/components/blackjack/BlackjackValue";
import BlackjackSeatElement from "@/components/blackjack/BlackjackSeatElement";
import BlackjackControlsBet from "@/components/blackjack/BlackjackControlsBet";
import BlackjackControlsAction from "@/components/blackjack/BlackjackControlsAction";

export default {
  name: "BlackjackGame",
  components: {
    BlackjackCard,
    BlackjackValue,
    BlackjackSeatElement,
    BlackjackControlsBet,
    BlackjackControlsAction,
  },
  props: ["table"],
  data() {
    return {
      blackjackChip: 0,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "blackjackSendJoinSocket",
      "blackjackSendBetSocket",
      "blackjackSendInsuranceSocket",
      "blackjackSendHitSocket",
      "blackjackSendStandSocket",
      "blackjackSendSplitSocket",
      "blackjackSendDoubleSocket",
    ]),
    blackjackGetPlayer(seat) {
      return this.table.players[
        this.table.players.findIndex((element) => element.seat === seat)
      ];
    },
    blackjackGetAmount(chip) {
      const amounts =
        this.table.game.type === "standard"
          ? [0.25, 0.5, 1, 2.5]
          : [2.5, 10, 25, 50];
      return amounts[chip];
    },
    blackjackGetCardValue(cards) {
      let value = 0;
      let aces = false;

      for (const card of cards) {
        if (card.rank === "A") {
          value = value + 1;
          aces = true;
        } else if (card.rank == "K" || card.rank == "Q" || card.rank == "J") {
          value = value + 10;
        } else if (card.rank != "hidden") {
          value = value + Math.floor(card.rank);
        }
      }

      if (aces == true && value <= 11) {
        value = value + 10;
      }

      return value;
    },
    blackjackSetChip(chip) {
      this.blackjackChip = chip;
    },
    blackjackJoinButton(seat) {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }
      const data = { table: this.table.table, seat: seat };
      this.blackjackSendJoinSocket(data);
    },
    blackjackBetButton(seat, type) {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      let amount = { main: 0, sideLeft: 0, sideRight: 0 };
      amount[type] = Math.floor(
        this.blackjackGetAmount(this.blackjackChip) * 1000
      );

      const data = {
        table: this.table.table,
        bets: [{ seat: seat, amount: amount }],
      };
      this.blackjackSendBetSocket(data);
    },
    blackjackInsuranceButton(insurance) {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, insurance: insurance };
      this.blackjackSendInsuranceSocket(data);
    },
    blackjackHitButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendHitSocket(data);
    },
    blackjackStandButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendStandSocket(data);
    },
    blackjackSplitButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendSplitSocket(data);
    },
    blackjackDoubleButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendDoubleSocket(data);
    },
  },
  computed: {
    ...mapGetters(["generalTimeDiff", "socketSendLoading", "authUser"]),
  },
};
</script>

<style scoped>
.blackjack-game {
  --card-accent: var(--primary);
  --card-accent-soft: rgba(255, 188, 0, 0.06);
  --card-accent-glow: rgba(255, 188, 0, 0.4);

  width: 1250px;
  position: relative;
  margin-top: 10px;
  padding-bottom: 55px;
}

.blackjack-game.variant-1 {
  --card-accent: var(--win);
  --card-accent-soft: rgba(46, 213, 115, 0.06);
  --card-accent-glow: rgba(46, 213, 115, 0.4);
}

.blackjack-game.variant-2 {
  --card-accent: var(--loss);
  --card-accent-soft: rgba(255, 71, 87, 0.06);
  --card-accent-glow: rgba(255, 71, 87, 0.4);
}

.blackjack-game .game-table {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.blackjack-game .table-felt {
  width: 100%;
  aspect-ratio: 947 / 340;
  border-radius: 50% / 32%;
  background:
    radial-gradient(ellipse at center, var(--card-accent-soft) 0%, transparent 70%),
    var(--bg-card);
  border: 1px solid var(--hairline);
  box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.45);
}

.blackjack-game .game-inner {
  width: 100%;
  position: absolute;
  display: flex;
  justify-content: center;
  top: 0;
  left: 0;
}

.blackjack-game .inner-created {
  margin-top: 210px;
  color: var(--text-main);
  font-family: "Poppins", "Inter", sans-serif;
  font-weight: 600;
  font-size: 24px;
  letter-spacing: -0.4px;
  text-align: center;
  text-shadow: 0 0 24px var(--card-accent-glow);
}

.blackjack-game .game-dealer {
  position: absolute;
  top: 120px;
  left: 50%;
  transform: translate(-50%, 0);
}

.blackjack-game .dealer-cards {
  width: 80px;
}

.blackjack-game .dealer-cards .dealer-enter-active {
  transition: all 0.6s;
}

.blackjack-game .dealer-cards .dealer-enter {
  transform: translate(5px, 25px);
  opacity: 0;
}

.blackjack-game .game-seats {
  display: flex;
  width: 72%;
  position: absolute;
  top: 0;
  left: 14%;
  bottom: calc((100% * 340) / 947);
}

@container main (max-width: 1280px) {
  .blackjack-game {
    width: 100%;
  }
}

@container main (max-width: 768px) {
  .blackjack-game {
    width: 100%;
    margin-top: 0;
    padding-bottom: 24px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .blackjack-game .game-table {
    display: none;
  }

  .blackjack-game .game-dealer {
    position: relative;
    transform: none;
    top: auto;
    left: auto;
    display: flex;
    align-items: flex-end;
    gap: 12px;
    min-height: 110px;
    padding: 14px 60px 14px 14px;
    border-radius: 12px;
    background: var(--bg-card);
    border: 1px solid var(--hairline);
  }

  .blackjack-game .game-dealer .blackjack-value {
    position: absolute !important;
    top: 14px !important;
    right: 14px !important;
    left: auto !important;
    bottom: auto !important;
    transform: none !important;
  }

  .blackjack-game .game-dealer::before {
    content: "DEALER";
    font-family: "Inter", "Poppins", sans-serif;
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.6px;
    color: var(--text-dim);
    text-transform: uppercase;
    align-self: flex-start;
  }

  .blackjack-game .dealer-cards {
    position: relative;
    width: 160px;
    height: 90px;
    flex-shrink: 0;
  }

  .blackjack-game .game-inner {
    position: static;
    width: 100%;
  }

  .blackjack-game .inner-created {
    margin-top: 0;
    width: 100%;
    padding: 18px;
    font-size: 14px;
    border-radius: 12px;
    background: var(--bg-card);
    border: 1px solid var(--hairline);
  }

  .blackjack-game .game-seats {
    position: static;
    width: 100%;
    flex-direction: column;
    gap: 10px;
    left: auto;
    top: auto;
    bottom: auto;
  }
}
</style>
