<template>
  <div class="create-header">
    <router-link to="/battles" class="link-back">
      <i class="fas fa-arrow-left"></i> Go Back
    </router-link>
    <button v-on:click="battlesCreateButton()" v-click-sound v-bind:disabled="socketSendLoading !== null" class="button-create">
      Create Battle
      <img src="@/assets/img/gem.png" alt="gem" class="gem-icon" />
      <div class="button-value">
        <span>{{ battlesFormatValue(battlesGetCost).split(".")[0] }}</span>.{{
          battlesFormatValue(battlesGetCost).split(".")[1] }}
      </div>
    </button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import ButtonLoading from "@/components/ButtonLoading";

export default {
  name: "BattlesHeaderCreate",
  components: {
    ButtonLoading,
  },
  methods: {
    ...mapActions(["battlesSendCreateSocket"]),
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
    battlesCreateButton() {
      let boxes = [];

      for (let selected of this.battlesSelected) {
        let index = boxes.findIndex((element) => element._id === selected._id);

        if (index !== -1) {
          boxes[index].count = boxes[index].count + 1;
        } else {
          boxes.push({ _id: selected._id, count: 1 });
        }
      }

      const mode =
        (this.battlesFilterMode === "2v2" || this.battlesFilterMode === "3v3") ? "team" : this.battlesFilterType;

      const data = {
        boxes: boxes,
        playerCount: this.battlesGetCountPlayer,
        mode: mode,
        levelMin: this.battlesFilterLevel,
        funding: this.battlesFilterFunding,
        private: this.battlesFilterPrivate,
        affiliateOnly: this.battlesFilterAffiliate,
        cursed: this.battlesFilterCursed,
        terminal: this.battlesFilterTerminal,
      };
      this.battlesSendCreateSocket(data);
    },
  },
  computed: {
    ...mapGetters([
      "socketSendLoading",
      "battlesSelected",
      "battlesFilterMode",
      "battlesFilterType",
      "battlesFilterLevel",
      "battlesFilterFunding",
      "battlesFilterPrivate",
      "battlesFilterAffiliate",
      "battlesFilterCursed",
      "battlesFilterTerminal",
    ]),
    battlesGetCount() {
      return this.battlesSelected.length;
    },
    battlesGetCountPlayer() {
      let count = 2;

      if (
        this.battlesFilterMode === "2v2" ||
        this.battlesFilterMode === "1v1v1v1"
      ) {
        count = 4;
      } else if (this.battlesFilterMode === "1v1v1") {
        count = 3;
      } else if (this.battlesFilterMode === "3v3" || this.battlesFilterMode === "1v1v1v1v1v1")
        count = 6;

      return count;
    },
    battlesGetCost() {
      let cost = 0;

      for (let box of this.battlesSelected) {
        cost = Math.floor(cost + box.amount);
      }

      cost = Math.floor(
        cost +
        (cost *
          this.battlesGetCountPlayer *
          Math.floor(this.battlesFilterFunding)) /
        100
      );

      return cost;
    },
  },
};
</script>

<style scoped>
.battles-create .create-header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.battles-create a.link-back {
  height: 40px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  color: var(--text-main);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid var(--glass-border);
  text-decoration: none;
  transition: all 0.2s ease;
}

.battles-create a.link-back:hover {
  color: var(--primary);
  background: rgba(255, 188, 0, 0.08);
  border-color: rgba(255, 188, 0, 0.3);
}

.battles-create a.link-back i { font-size: 11px; }

.battles-create button.button-create {
  height: 40px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0 18px;
  border: none;
  border-radius: 10px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: 0.3px;
  color: #000;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(255, 188, 0, 0.3);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;
}

.battles-create button.button-create:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.45);
  filter: brightness(1.05);
}

.battles-create button.button-create:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.battles-create button.button-create .gem-icon {
  width: 16px;
  height: 16px;
  margin: 0;
}

.battles-create button.button-create .button-value {
  font-size: 12px;
  font-weight: 700;
}

.battles-create button.button-create .button-value span {
  font-size: 14px;
  font-weight: 800;
}

@container main (max-width: 500px) {
  .battles-create .create-header {
    flex-direction: column;
  }

  .battles-create a.link-back,
  .battles-create button.button-create {
    width: 100%;
    justify-content: center;
  }
}
</style>
