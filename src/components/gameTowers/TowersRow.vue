<template>
  <div class="towers-row" v-bind:class="{
    'row-active':
      towersGame !== null &&
      towersGame.state !== 'completed' &&
      towersGame.revealed.length === row,
    'row-revealed':
      towersGame !== null && towersGame.revealed[row] !== undefined,
    'row-medium': towersRisk === 'medium',
  }">
    <transition v-for="tile in towersGetTilesCount" v-bind:key="tile" name="fade" mode="out-in">
      <button v-if="
        towersGame !== null &&
        towersGame.revealed[row] !== undefined &&
        towersGame.revealed[row].tile === tile - 1 &&
        towersGame.revealed[row].row[tile - 1] === 'coin'
      " class="row-button button-won">
        <div class="button-won">
          <img src="@/assets/img/coins.webp" alt="icon" />
          <div class="won-amount">
            <span>{{
              towersFormatValue(towersGetRowCashout).split(".")[0]
            }}</span>.{{ towersFormatValue(towersGetRowCashout).split(".")[1] }}
          </div>
        </div>
      </button>
      <button v-else-if="
        towersGame !== null &&
        towersGame.revealed[row] !== undefined &&
        towersGame.revealed[row].tile === tile - 1 &&
        towersGame.revealed[row].row[tile - 1] === 'lose'
      " class="row-button button-lose">
        <div class="button-lose-explode">
          <img src="@/assets/img/towers/bomb-explode.webp" alt="bomb-explode" />
        </div>
      </button>
      <button v-else-if="
        towersGame !== null &&
        towersGame.state === 'completed' &&
        (towersGame.revealed.length <= row ||
          towersGame.revealed[row].tile !== tile - 1) &&
        towersGame.deck[row][tile - 1] === 'lose'
      " class="row-button" disabled>
        <div class="button-lose">
          <img src="@/assets/img/towers/bomb.webp" alt="bomb" />
        </div>
      </button>
      <button v-else v-on:click="towersRevealButton(tile - 1)" class="row-button" v-bind:disabled="socketSendLoading !== null ||
        towersGame === null ||
        towersGame.state === 'completed' ||
        towersGame.revealed.length !== row
        ">
        <div class="button-won">
          <img src="@/assets/img/coins.webp" alt="icon" />
          <div class="won-amount">
            <span>{{
              towersFormatValue(towersGetRowCashout).split(".")[0]
            }}</span>.{{ towersFormatValue(towersGetRowCashout).split(".")[1] }}
          </div>
        </div>
      </button>
    </transition>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconSkull from "@/components/icons/IconSkull";

export default {
  name: "TowersRow",
  components: {
    IconSkull,
  },
  props: ["row"],
  methods: {
    ...mapActions(["towersSendRevealSocket"]),
    towersFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    towersRevealButton(tile) {
      const data = { tile: tile };
      this.towersSendRevealSocket(data);
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "towersRisk",
      "towersGame",
      "towersBetAmount",
    ]),
    towersGetTilesCount() {
      let count = 3;

      if (
        (this.towersGame !== null && this.towersGame.state !== "completed"
          ? this.towersGame.risk
          : this.towersRisk) === "medium"
      ) {
        return 2;
      }

      return count;
    },
    towersGetRowCashout() {
      const multiplierPerRow =
        this.towersRisk === "easy"
          ? 1.425
          : this.towersRisk === "medium"
            ? 1.9
            : 2.85;
      const amount = this.towersBetAmount; //this.towersGame !== null ? this.towersGame.amount : 0;
      return Math.floor(amount * Math.pow(multiplierPerRow, this.row + 1));
    },
  },
};
</script>

<style scoped>
.towers-row {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.towers-row button.row-button {
  /* Width is percentage-based so tiles always leave room for the row's
     `justify-content: space-between` to draw a visible gap. The previous
     `width: 141.12px` override (Figma copy-paste) was fixed in pixels —
     on viewports narrower than 540px the three tiles overflowed and the
     default flex-shrink: 1 squished them flat against each other with no
     remaining space for space-between to distribute. */
  width: calc(33.33% - 12px);
  height: 43.2px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: var(--bg-elevated);
  border-radius: 12px;
  box-shadow: 0px 3.84px 3.84px 0px #00000040;
  transition: background 0.2s ease;
}

.towers-row.row-medium button.row-button {
  width: calc(50% - 8px);
}

.towers-row button.row-button:disabled {
  opacity: 1;
  cursor: not-allowed;
}

.towers-row.row-active button.row-button {
  opacity: 1;
}

.towers-row.row-active button.row-button:not(:disabled):hover {
  background: var(--bg-elevated-hover);
}

.towers-row.row-revealed button.row-button {
  background: rgba(255, 188, 0, 0.3);
  border: 1px solid var(--primary);
  opacity: 1;
}

.towers-row.row-revealed button.row-button:disabled {
  opacity: 0.7;
}

.towers-row button.row-button.button-won {
  opacity: 1;
  background: #ffbc00;

  /* border: 0.96px solid #ffbc00; */
  border: none;
  box-shadow: none;
}

.towers-row button.row-button.button-lose {
  background: rgba(255, 71, 87, 0.16);
  border: 1px solid #ff4757;
  opacity: 1;
}

.towers-row button.row-button .button-lose,
.towers-row button.row-button .button-won {
  display: flex;
  align-items: center;
}

.towers-row .button-won img {
  width: 18px;
  margin-right: 12px;
}

.towers-row .won-amount {
  font-size: 12px;

  color: #9499b3;
}

.towers-row .won-amount span {
  font-size: 15px;

  color: #fff;
}

.towers-row button.row-button .button-lose img {
  width: 38px;
  margin-bottom: 18px;
}

.towers-row button.row-button .button-lose-explode img {
  margin-top: 5px;
  width: 78px;
}

@container main (max-width: 1100px) {
  .towers-row button.row-button {
    height: 41px;
  }
}

@container main (max-width: 530px) {
  .towers-row button.row-button {
    width: calc(33.33% - 8px);
    border-radius: 10px;
    height: 37px;
  }

  .towers-row .button-won img {
    width: 16px;
    height: 16px;
    margin-right: 7px;
  }

  /* Desktop sets `width: 38px; margin-bottom: 18px` on the bomb and
     `width: 78px; margin-top: 5px` on the explosion, both of which were
     tuned for the 43px desktop row. At 37px tall on mobile those margins
     push the icon above the row and the explosion overflows the button. */
  .towers-row button.row-button .button-lose img {
    width: 22px;
    margin-bottom: 0;
  }

  .towers-row button.row-button .button-lose-explode img {
    width: 44px;
    margin-top: 0;
  }

  .towers-row .won-amount {
    font-size: 10px;
  }

  .towers-row .won-amount span {
    font-size: 12px;
  }

  .towers-row.row-revealed button.row-button {
    height: 37px;
  }
}
</style>
