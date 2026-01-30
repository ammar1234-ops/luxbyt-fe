<template>
  <div class="element-cases">

    <transition-group class="cases-list" name="list" tag="div" v-bind:class="{
      'created': state === 'created',
      'rolling': state === 'rolling',
      'completed': state === 'completed',
    }">
      <div v-for="(box, index) in boxes" v-bind:key="index" v-bind:class="{ active: index + 1 === currentRound }">
        <div class="element-indicator"><svg class="up" xmlns="http://www.w3.org/2000/svg" width="20" height="20"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
            stroke-linejoin="round">
            <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
          </svg><svg class="down" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path>
          </svg></div><img v-bind:src="unboxImagePath + '/public/img/' + box.slug + '.webp'" />

      </div>

    </transition-group>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import IconCheckGradient from "@/components/icons/IconCheckGradient";

export default {
  name: "BattlesGameOverViewBoxes",
  components: {
    IconCheckGradient,
  },
  props: ["boxes", "currentRound", 'state'],
  data() {
    return {
      unboxImagePath: process.env.VUE_APP_BACKEND_URL,
    };
  },
  mounted() {
    this.updateScrollPosition();
  },
  watch: {
    state: {
      handler(newState, oldState) {
        this.updateScrollPosition();
      },
      deep: true,
    },
    currentRound(newRound, oldRound) {
      this.updateScrollPosition();
    }
  },
  methods: {
    updateScrollPosition() {
      const parentElement = this.$el;
      const casesList = this.$el.querySelector('.cases-list');
      // console.log('Parent Element:', parentElement);
      // console.log('Cases List:', casesList);
      if (parentElement && casesList) {
        let displayLimit = Math.round((parentElement.offsetWidth - 30) / 100) - 1;
        let moveList = 0;

        if (this.state !== 'created') {
          moveList = this.currentRound < displayLimit ? 0 : (this.currentRound - displayLimit) * 100;
          casesList.scrollLeft = moveList;
        }


        // console.log('Display Limit:', displayLimit);
        // console.log('Move List:', moveList);
      } else {
        console.log('Elements not found.');
      }
    }
  }
};

</script>

<style scoped>
.battles-game-element .element-cases {
  width: 100%;
  height: 110px;
  border-radius: 8px;
  padding: 0 15px;
  align-content: center;

}

.battles-game-element .cases-list {
  height: 80%;
  border-radius: 8px;
  background: #12161d69;
  display: flex;
  align-items: center;
  padding: 0 15px;
  overflow-x: auto;
  scroll-behavior: smooth;
  position: relative;

}

.battles-game-element .cases-list img {
  width: 90px;
  margin-right: 10px;
  transition: 0.3s;
}

.battles-game-element .element-cases .cases-list.rolling .active img {
  scale: 1.2;
  opacity: 1;
}

.battles-game-element .element-cases .cases-list.rolling img {
  opacity: 0.7;
}

.battles-game-element .element-cases .cases-list.created,
.battles-game-element .element-cases .cases-list.completed {
  opacity: 1;
}


.battles-game-element .element-cases .cases-list .element-indicator {
  margin-left: 38px;
  color: #13bee9;
  height: 100%;
  transition: cubic-bezier(0.23, 1, 0.320, 1);
  display: none;
}

.battles-game-element .element-cases .cases-list.rolling .active .element-indicator {

  display: block;
}

.battles-game-element.element-completed .cases-list .element-indicator {
  display: none;
  transition: 0.3s;
}

.battles-game-element .element-cases .cases-list .element-indicator svg {

  width: 12px;
  height: 12px;
  fill: #25da5b;
  position: absolute;
  /* left: 0; */
}

.battles-game-element .element-cases .cases-list .element-indicator svg.up {
  transform: rotate(180deg);
  top: 0;
}

.battles-game-element .element-cases .cases-list .element-indicator svg.down {
  transform: none;
  bottom: 0px;
}


@media only screen and (max-width: 700px) {
  .battles-game-element {
    grid-template-columns: 56px auto 223px;
    grid-template-rows: auto auto;
    grid-gap: 10px 30px;
  }

  .battles-game-element .element-cases {
    grid-column: 1/4;
  }
}
</style>
