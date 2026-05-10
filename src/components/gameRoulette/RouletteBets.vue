<template>
  <div class="roulette-bets">
    <div v-bind:class="[
      'bets-section',
      'section-red',
      'section-' +
      (rouletteIsCompleted === true
        ? rouletteGetOutcomeColor(rouletteData.game) === 'red'
          ? 'won'
          : 'lose'
        : ''),
    ]">
      <div class="section-info">
        <div class="info-left">
          <span class="roulette-dot roulette-dot--red"></span>
          {{ rouletteGetStats.red.bets }}&nbsp;Bets&nbsp;Total
        </div>
        <div class="info-amount">
          <span class="roulette-amount-dot"></span>
          <AmountNumber v-bind:amount="rouletteGetStats.red.amount" />
        </div>
      </div>
      <transition-group name="bets" tag="div" class="section-content">
        <RouletteBetElement v-for="bet of rouletteGetBets.red" v-bind:key="bet._id" v-bind:bet="bet" />
      </transition-group>
    </div>
    <div v-bind:class="[
      'bets-section',
      'section-black',
      'section-' +
      (rouletteIsCompleted === true
        ? rouletteGetOutcomeColor(rouletteData.game) === 'black'
          ? 'won'
          : 'lose'
        : ''),
    ]">
      <div class="section-info">
        <div class="info-left">
          <span class="roulette-dot roulette-dot--blue"></span>
          {{ rouletteGetStats.black.bets }}&nbsp;Bets&nbsp;Total
        </div>
        <div class="info-amount">
          <span class="roulette-amount-dot"></span>
          <AmountNumber v-bind:amount="rouletteGetStats.black.amount" />
        </div>
      </div>
      <transition-group name="bets" tag="div" class="section-content">
        <RouletteBetElement v-for="bet of rouletteGetBets.black" v-bind:key="bet._id" v-bind:bet="bet" />
      </transition-group>
    </div>
    <div v-bind:class="[
      'bets-section',
      'section-green',
      'section-' +
      (rouletteIsCompleted === true
        ? rouletteGetOutcomeColor(rouletteData.game) === 'green'
          ? 'won'
          : 'lose'
        : ''),
    ]">
      <div class="section-info">
        <div class="info-left">
          <span class="roulette-dot roulette-dot--green"></span>
          {{ rouletteGetStats.green.bets }}&nbsp;Bets&nbsp;Total
        </div>
        <div class="info-amount">
          <span class="roulette-amount-dot"></span>
          <AmountNumber v-bind:amount="rouletteGetStats.green.amount" />
        </div>
      </div>
      <transition-group name="bets" tag="div" class="section-content">
        <RouletteBetElement v-for="bet of rouletteGetBets.green" v-bind:key="bet._id" v-bind:bet="bet" />
      </transition-group>
    </div>
    <div v-bind:class="[
      'bets-section',
      'section-bait',
      'section-' +
      (rouletteIsCompleted === true
        ? rouletteGetOutcomeColor(rouletteData.game) === 'bait'
          ? 'won'
          : 'lose'
        : ''),
    ]">
      <div class="section-info">
        <div class="info-left">
          <span class="roulette-dot roulette-dot--bait"></span>
          {{ rouletteGetStats.bait.bets }}&nbsp;Bets&nbsp;Total
        </div>
        <div class="info-amount">
          <span class="roulette-amount-dot"></span>
          <AmountNumber v-bind:amount="rouletteGetStats.bait.amount" />
        </div>
      </div>
      <transition-group name="bets" tag="div" class="section-content">
        <RouletteBetElement v-for="bet of rouletteGetBets.bait" v-bind:key="bet._id" v-bind:bet="bet" />
      </transition-group>
    </div>
  </div>
</template>

<script>
// import mixins from '@/mixins';
import { mapGetters } from "vuex";
import AmountNumber from "@/components/AmountNumber";
import RouletteBetElement from "@/components/gameRoulette/RouletteBetElement";

export default {
  name: "RouletteBets",
  components: {
    AmountNumber,
    RouletteBetElement,
  },
  // mixins: [
  //     mixins
  // ],
  methods: {
    rouletteGetOutcomeColor(game) {
      let color = "green";

      if (game.outcome === 4 || game.outcome === 11) {
        color = "bait";
      } else if (game.outcome <= 7 && game.outcome >= 1) {
        color = "red";
      } else if (game.outcome >= 8) {
        color = "black";
      }

      return color;
    },
    rouletteGetOutcomeMultiplier(game) {
      let multiplier = 2;

      if (game.outcome === 4 || game.outcome === 11) {
        multiplier = 7;
      } else if (game.outcome === 0) {
        multiplier = 14;
      }

      return multiplier;
    },
  },
  computed: {
    ...mapGetters(["rouletteData"]),
    rouletteIsCompleted() {
      return (
        this.rouletteData.game !== null &&
        this.rouletteData.game.state === "completed"
      );
    },
    rouletteGetStats() {
      let stats = {
        red: { bets: 0, amount: 0 },
        black: { bets: 0, amount: 0 },
        green: { bets: 0, amount: 0 },
        bait: { bets: 0, amount: 0 },
      };

      for (const bet of [
        ...this.rouletteGetBets.red,
        ...this.rouletteGetBets.black,
        ...this.rouletteGetBets.green,
        ...this.rouletteGetBets.bait,
      ]) {
        stats[bet.color].bets = stats[bet.color].bets + 1;
        stats[bet.color].amount = stats[bet.color].amount + bet.amount;
      }

      return stats;
    },
    rouletteGetBets() {
      let bets = { red: [], black: [], green: [], bait: [] };

      for (const bet of this.rouletteData.bets) {
        if (this.rouletteData.game.state === "completed") {
          bets[bet.color].push({
            ...bet,
            amount:
              this.rouletteGetOutcomeColor(this.rouletteData.game) === bet.color
                ? Math.floor(
                  this.rouletteGetOutcomeMultiplier(this.rouletteData.game) *
                  bet.amount
                )
                : -bet.amount,
          });
        } else {
          bets[bet.color].push(bet);
        }
      }

      bets.red.sort(function (a, b) {
        return +b.amount - +a.amount;
      });
      bets.black.sort(function (a, b) {
        return +b.amount - +a.amount;
      });
      bets.green.sort(function (a, b) {
        return +b.amount - +a.amount;
      });
      bets.bait.sort(function (a, b) {
        return +b.amount - +a.amount;
      });
      return bets;
    },
  },
};
</script>

<style scoped>
.roulette-bets {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: flex-start;
  margin-top: 10px;
}

.roulette-bets .bets-section {
  flex: 1 1 calc(25% - 10px);
  min-width: calc(25% - 10px);
  padding: 12px 10px 10px;
  border-radius: 12px;
  background: rgba(13, 13, 13, 0.6);
  border: 1px solid var(--glass-border);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.roulette-bets .bets-section.section-won {
  border-color: rgba(100, 154, 8, 0.6);
  background: linear-gradient(180deg, rgba(100, 154, 8, 0.12), rgba(13, 13, 13, 0.6));
}

.roulette-bets .bets-section.section-lose {
  border-color: rgba(166, 34, 36, 0.5);
  background: linear-gradient(180deg, rgba(166, 34, 36, 0.1), rgba(13, 13, 13, 0.6));
}

.roulette-bets .section-info {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 5px;
}

.roulette-bets .info-left {
  display: flex;
  align-items: center;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
}

.roulette-bets .info-left img {
  width: 20px;
  height: 20px;
  display: none;
  margin-right: 8px;
}

.roulette-bets .info-amount {
  display: flex;
  align-items: center;
}

.roulette-bets .info-amount img {
  width: 16px;
  margin-right: 5px;
  margin-bottom: 2px;
}

.roulette-bets .amount-number {
  font-size: 11px;

  color: var(--text-dim);
  transition: color 0.3s ease;
}

.roulette-bets .amount-number>>>span {
  font-size: 14px;

  color: var(--text-main);
  transition: color 0.3s ease;
}

.roulette-bets .bets-section.section-lose .amount-number,
.roulette-bets .bets-section.section-lose .amount-number>>>span {
  color: var(--loss);
}

.roulette-bets .bets-section.section-won .amount-number,
.roulette-bets .bets-section.section-won .amount-number>>>span {
  color: var(--win);
}

.roulette-bets .section-content {
  width: 100%;
  margin-top: 5px;
}

.roulette-bets .bets-move,
.roulette-bets .bets-enter-active {
  transition: all 0.3s ease;
}

.roulette-bets .bets-enter {
  opacity: 0;
  transform: translateY(-10px);
}

@container main (max-width: 1024px) {
  .roulette-bets {
    gap: 10px;
  }
  .roulette-bets .bets-section {
    flex: 1 1 calc(50% - 5px);
    min-width: calc(50% - 5px);
    padding: 10px;
  }
}

@container main (max-width: 768px) {
  .roulette-bets .info-left img {
    display: block;
  }
}

@container main (max-width: 600px) {
  .roulette-bets {
    gap: 8px;
  }
  .roulette-bets .bets-section {
    flex: 1 1 100%;
    min-width: 100%;
  }
}
</style>
