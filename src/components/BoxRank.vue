<template>
  <div v-if="isValidRank" class="box-rank" v-bind:class="'rank-' + rank">
    {{ rank }}
  </div>
</template>

<script>
export default {
  name: 'BoxRank',
  props: {
    rank: {
      type: String,
      default: null
    }
  },
  computed: {
    isValidRank() {
      return this.rank && this.rank.trim() !== '';
    }
  }
}
</script>

<style scoped>
.box-rank {
  height: 19px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-left: 5px;
  padding: 0 5px;
  border-radius: 5px;
  font-size: 9px;
  color: #fff;
  background: linear-gradient(180deg, #cacaca 0%, #a1aeb5 100%);
  border: 0.527426px solid #f0f0f0;
  box-shadow: 0px 2.1097px 0px #005B05;

}

.box-rank.rank-partner {

  background: linear-gradient(180deg, #238fe7 0%, #07427a 100%);
  border: 0.527426px solid #2f8abe;
}

.box-rank.rank-mod {

  background: linear-gradient(180deg, #55db89 0%, #00c74d 100%);
  border: 0.527426px solid #80dda4;
}

.box-rank.rank-admin {

  background: linear-gradient(180deg, #fc7e77 0%, #fd3b31 100%);
  border: 0.527426px solid #df7c76;
}

.box-rank.rank-system {
  background: linear-gradient(180deg, #ca4e4e 0%, #492424 100%);

  color: #ffed4f;
  border: 0.527426px solid #d65858;
}
</style>