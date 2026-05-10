<template>
  <div class="roll-bets-element">
    <div class="element-user">
      <div class="user-avatar">
        <AvatarImage v-bind:image="bet.user.avatar" />
      </div>
      <span v-html="bet.user.username"></span>
    </div>
    <div class="element-info">
      {{ parseFloat(bet.multiplier / 100).toFixed(2) }}x
      <img src="@/assets/img/coins.webp" alt="icon" />
      <div class="amount-value">
        <span>{{ rollFormatValue(bet.amount).split(".")[0] }}</span>.{{ rollFormatValue(bet.amount).split(".")[1] }}
      </div>
    </div>
  </div>
</template>

<script>
import AvatarImage from "@/components/AvatarImage";

export default {
  name: "RollBetsElement",
  components: {
    AvatarImage,
  },
  props: ["bet"],
  methods: {
    rollFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString();
    },
  },
};
</script>

<style scoped>
.roll-bets-element {
  width: 100%;
  height: 44px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 12px;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
  transition: border-color 0.2s ease;
}

.roll-bets-element:hover {
  border-color: var(--hairline);
}

.bets-highest .roll-bets-element {
  height: 47px;
  background: var(--bg-active);
  border-color: rgba(255, 188, 0, 0.25);
}

.roll-bets-element .element-user {
  display: flex;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--text-dim);
  min-width: 0;
}

.roll-bets-element .element-user span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.bets-highest .roll-bets-element .element-user {
  font-size: 14px;
  color: var(--text-main);
}

.roll-bets-element .user-avatar {
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: flex-end;
  margin-right: 8px;
  border-radius: 50%;
  border: 1px solid var(--hairline);
  overflow: hidden;
  flex-shrink: 0;
}

.roll-bets-element .user-avatar .avatar-image {
  width: 100%;
  height: 100%;
}

.roll-bets-element .element-info {
  display: flex;
  align-items: center;
  font-size: 12px;
  font-weight: 600;
  color: var(--primary);
  flex-shrink: 0;
}

.roll-bets-element .element-info img {
  width: 15px;
  height: 15px;
  margin: 0 6px;
}

.roll-bets-element .amount-value {
  font-size: 9px;
  font-weight: 600;
  color: var(--text-dim);
}

.roll-bets-element .amount-value span {
  font-size: 12px;
  color: var(--text-main);
}

@media only screen and (max-width: 480px) {
  .roll-bets-element {
    height: 40px;
    padding: 0 10px;
  }

  .roll-bets-element .element-user { font-size: 11px; }
  .roll-bets-element .user-avatar { width: 20px; height: 20px; }
}
</style>
