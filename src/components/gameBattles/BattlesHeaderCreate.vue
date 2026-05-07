<template>
  <div class="create-header">
    <router-link to="/battles" class="link-back router-link-active">Go Back</router-link>
    <button v-on:click="battlesCreateButton()" v-bind:disabled="socketSendLoading !== null" class="button-create">
      Create Battle
      <img src="@/assets/img/coins.webp" alt="icons-image" />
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
  justify-self: center;
  justify-content: space-between;
  align-items: center;
}

.battles-create a.link-back {
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;

  font-size: 14px;
  font-weight: 300;
  color: #ffbc00;
  background: #060606;
}

.battles-create a.link-back:hover {
  color: #fff;
}

.battles-create button.button-create {
  height: 44px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-radius: 5px;

  font-size: 14px;
  font-weight: 300;
  color: #eee;
  background: #060606;
}

.battles-create button.button-create:hover {
  background: #1a1a1a;
  color: #fff;
}

.battles-create button.button-create img {
  width: 21px;
  margin: 0 10px;
}

.battles-create button.button-create .button-value {
  font-size: 12px;
}

.battles-create button.button-create .button-value span {
  font-size: 15px;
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

  .battles-create button.button-create {
    margin-top: 8px;
  }
}
</style>
