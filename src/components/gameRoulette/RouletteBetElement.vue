<template>
  <div class="roulette-bet-element">
    <div class="element-user">
      <AvatarImage v-bind:image="bet.user.avatar" />
      <div v-html="bet.user.username" class="user-username"></div>
    </div>
    <div class="element-amount">
      <img src="@/assets/img/coins.webp" alt="icons-image" />
      <div class="amount-value">
        <span>{{ rouletteValidateInput(bet.amount).split(".")[0] }}</span>.{{
          rouletteValidateInput(bet.amount).split(".")[1] }}
      </div>
    </div>
  </div>
</template>

<script>
// import mixins from '@/mixins';
import AvatarImage from "@/components/AvatarImage";

export default {
  name: "RouletteBetElement",
  components: {
    AvatarImage,
  },
  // mixins: [
  //     mixins
  // ],
  props: ["bet"],
  methods: {
    rouletteValidateInput(value) {
      return parseFloat(Math.floor(value / 10) / 100).toFixed(2);
    },
  },
};
</script>

<style scoped>
.roulette-bet-element {
  width: 100%;
  height: 42px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--bg-dark);
  margin-bottom: 4px;
}

.roulette-bet-element:first-child {
  margin-top: 0;
}

.roulette-bet-element .element-user {
  width: calc(100% - 60px);
  display: flex;
  align-items: center;
}

.roulette-bet-element .element-user .avatar-image {
  width: 25px;
  height: 25px;
  margin-right: 6px;
  border-radius: 50%;
}

.roulette-bet-element .user-username {
  /* width: 100px;
  width: calc(100% - 25px); */
  width: 100%;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.roulette-bet-element .element-amount {
  display: flex;
  align-items: center;
}

.roulette-bet-element .element-amount img {
  width: 16px;
  margin-right: 7px;
}

.roulette-bet-element .amount-value {
  font-size: 12px;

  color: var(--text-dim);
  transition: color 0.3s ease;
}

.roulette-bet-element .amount-value span {
  font-size: 15px;

  color: var(--text-main);
  transition: color 0.3s ease;
}

.bets-section.section-lose .roulette-bet-element .amount-value,
.bets-section.section-lose .roulette-bet-element .amount-value span {
  color: var(--loss);
}

.bets-section.section-won .roulette-bet-element .amount-value,
.bets-section.section-won .roulette-bet-element .amount-value span {
  color: var(--win);
}
</style>
