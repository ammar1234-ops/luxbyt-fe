<template>
  <div class="amount-number">
    <span>{{ amountFormatValue(amountCurrent).split(".")[0] }}</span>.{{ amountFormatValue(amountCurrent).split(".")[1]
    }}
  </div>
</template>

<script>
export default {
  name: "AmountNumber",
  props: ["amount"],
  data() {
    return {
      amountInterval: null,
      amountCurrent: 0,
    };
  },
  methods: {
    amountFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },
  },
  watch: {
    amount: {
      handler() {
        clearInterval(this.amountInterval); 
        let step = (this.amount - this.amountCurrent) / 60; 
        if (Math.abs(step) < 0.01) {
          this.amountCurrent = this.amount;
          return;
        }
        this.amountInterval = setInterval(() => {
          this.amountCurrent += step;
          if (step > 0) {
            this.amountCurrent = Math.min(this.amountCurrent, this.amount);
          } else {
            this.amountCurrent = Math.max(this.amountCurrent, this.amount);
          }
          if (this.amountCurrent === this.amount) {
            clearInterval(this.amountInterval);
          }
        }, 1000 / 60);
      },
      immediate: true,
    },
  },
  mounted() {
    this.amountCurrent = this.amount;
  },
};
</script>

<style scoped>
.amount-number {
  position: relative;
  width: 41;
  height: 16;
  align-content: center;
  font-family: Poppins;
  /* */
  /* font-size: 6px; */
  line-height: 12.66px;
  letter-spacing: 0%;
  color: #ffffff;
}

.amount-number span {
  color: #ffffff;
}

/* @media only screen and (max-width: 1175px) {
  .amount-number {
    font-size: 10px;
  }

  .amount-number span {
    font-size: 14px;
  }
} */
</style>
