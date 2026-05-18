<template>
  <div class="rewards">
    <h1 class="sr-only">Rewards & Promo Codes on Luxbyt — Rakeback and Ranks</h1>
    <div class="rewards-banner">
      <HomeBannerAffiliate />
      <HomeBannerRewards />
      <HomeBannerPromo />
    </div>

    <!-- <div class="rewards-boxes">
      <div class="top-container">
        <div class="boxes-title">Ranking System</div>
        <div class="button-container">
          <button class="nav-button prev" @click="slidePrev" :disabled="scrollIndex === 0">‹</button>
          <button class="nav-button next" @click="slideNext" :disabled="scrollIndex >= maxScroll">›</button>
        </div>
      </div>
      <div class="slider-container">
        <div class="boxes-content">
          <div class="content-list" @touchstart="handleTouchStart" @touchmove="handleTouchMove"
            @touchend="handleTouchEnd" :style="{ transform: sliderTransform }">
            <RankingSystemElement v-for="rankingInfo in rankings" :key="rankingInfo.ranking"
              :rankingInfo="rankingInfo" />
          </div>
        </div>
      </div>

      <div class="rewards-boxes">
        <div class="top-container">
          <div class="boxes-title">Free Cases</div>
          <div class="button-container">
            <button class="nav-button prev" @click="slidePrev" :disabled="scrollIndex === 0">‹</button>
            <button class="nav-button next" @click="slideNext" :disabled="scrollIndex >= maxScroll">›</button>
          </div>
        </div>
        <div class="slider-container">
          <div class="boxes-content">
            <div class="content-list" @touchstart="handleTouchStart" @touchmove="handleTouchMove"
              @touchend="handleTouchEnd" :style="{ transform: sliderTransform }">
              <div v-if="rakebackData.loading === true" class="content-loading" key="loading">
                <div class="loading-placeholder"></div>
              </div>
              <div v-else-if="rakebackData.boxes.length > 0" class="content-list" key="data">
                <RewardsBoxElement v-for="box of rakebackData.boxes[0]" v-bind:key="box._id" v-bind:box="box"
                  v-bind:ranking="rewardsGetRakebackInfo" v-bind:expireAt="'dailyCaseExpireAt'" />
              </div>
              <div v-else class="content-empty" key="empty">There are no cases.</div>
            </div>
          </div>
        </div>
      </div>
    </div> -->
    <div class="rewards-boxes">
      <div class="top-container">
        <div class="boxes-title">Ranking System</div>
        <div class="button-container">
          <button class="nav-button prev" @click="slidePrevRanking" :disabled="scrollIndexRanking === 0">‹</button>
          <button class="nav-button next" @click="slideNextRanking"
            :disabled="scrollIndexRanking >= maxScrollRanking">›</button>
        </div>
      </div>
      <div class="slider-container" ref="rankingSliderContainer">
        <div class="boxes-content">
          <div class="content-list" @touchstart="handleTouchStartRanking" @touchmove="handleTouchMoveRanking"
            @touchend="handleTouchEndRanking" :style="{ transform: sliderTransformRanking }">
            <RankingSystemElement v-for="rankingInfo in rankings" :key="rankingInfo.ranking"
              :rankingInfo="rankingInfo" />
          </div>
        </div>
      </div>
    </div>

    <div class="rewards-boxes">
      <div class="top-container">
        <div class="boxes-title">Daily Cases</div>
        <div class="button-container">
          <button class="nav-button prev" @click="slidePrevDailyCases"
            :disabled="scrollIndexDailyCases === 0">‹</button>
          <button class="nav-button next" @click="slideNextDailyCases"
            :disabled="scrollIndexDailyCases >= maxScrollDailyCases">›</button>
        </div>
      </div>
      <div class="slider-container" ref="dailyCasesSliderContainer">
        <div class="boxes-content">
          <div class="content-list" @touchstart="handleTouchStartDailyCases" @touchmove="handleTouchMoveDailyCases"
            @touchend="handleTouchEndDailyCases" :style="{ transform: sliderTransformDailyCases }">
            <div v-if="rakebackData.loading === true" class="content-loading" key="loading">
              <div class="loading-placeholder"></div>
            </div>
            <div v-else-if="rakebackData.boxes.length > 0" class="content-list" key="data">
              <RewardsBoxElement v-for="box of rakebackData.boxes[0]" v-bind:key="box._id" v-bind:box="box"
                v-bind:ranking="rewardsGetRakebackInfo" v-bind:expireAt="'dailyCaseExpireAt'" />
              <div class="coming-soon">Coming Soon</div>
            </div>
            <div v-else class="content-empty" key="empty">There are no cases.</div>
          </div>
        </div>
      </div>
    </div>

    <div class="rewards-boxes">
      <div class="top-container">
        <div class="boxes-title">Weekly Cases</div>
        <div class="button-container">
          <button class="nav-button prev" @click="slidePrevWeeklyCases"
            :disabled="scrollIndexWeeklyCases === 0">‹</button>
          <button class="nav-button next" @click="slideNextWeeklyCases"
            :disabled="scrollIndexWeeklyCases >= maxScrollWeeklyCases">›</button>
        </div>
      </div>
      <div class="slider-container" ref="weeklyCasesSliderContainer">
        <div class="boxes-content">
          <div class="content-list" @touchstart="handleTouchStartWeeklyCases" @touchmove="handleTouchMoveWeeklyCases"
            @touchend="handleTouchEndWeeklyCases" :style="{ transform: sliderTransformWeeklyCases }">
            <div v-if="rakebackData.loading === true" class="content-loading" key="loading">
              <div class="loading-placeholder"></div>
            </div>
            <div v-else-if="rakebackData.boxes.length > 1" class="content-list" key="data">
              <RewardsBoxElement v-for="box of rakebackData.boxes[1]" v-bind:key="box._id" v-bind:box="box"
                v-bind:ranking="rewardsGetRakebackInfo" v-bind:expireAt="'weeklyCaseExpireAt'" />
              <div class="coming-soon">Coming Soon</div>
            </div>
            <div v-else class="content-empty" key="empty">There are no cases.</div>
          </div>
        </div>
      </div>
    </div>

    <div class="rewards-boxes">
      <div class="top-container">
        <div class="boxes-title">Monthly Cases</div>
        <div class="button-container">
          <button class="nav-button prev" @click="slidePrevMonthlyCases"
            :disabled="scrollIndexMonthlyCases === 0">‹</button>
          <button class="nav-button next" @click="slideNextMonthlyCases"
            :disabled="scrollIndexMonthlyCases >= maxScrollMonthlyCases">›</button>
        </div>
      </div>
      <div class="slider-container" ref="monthlyCasesSliderContainer">
        <div class="boxes-content">
          <div class="content-list" @touchstart="handleTouchStartMonthlyCases" @touchmove="handleTouchMoveMonthlyCases"
            @touchend="handleTouchEndMonthlyCases" :style="{ transform: sliderTransformMonthlyCases }">
            <div v-if="rakebackData.loading === true" class="content-loading" key="loading">
              <div class="loading-placeholder"></div>
            </div>
            <div v-else-if="rakebackData.boxes.length > 2" class="content-list" key="data">
              <RewardsBoxElement v-for="box of rakebackData.boxes[2]" v-bind:key="box._id" v-bind:box="box"
                v-bind:ranking="rewardsGetRakebackInfo" v-bind:expireAt="'monthlyCaseExpireAt'" />
              <div class="coming-soon">Coming Soon</div>
            </div>
            <div v-else class="content-empty" key="empty">There are no cases.</div>
          </div>
        </div>
      </div>
    </div>
  </div>

</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import RewardsCode from '@/components/rewards/RewardsCode';
import RewardsRakeback from '@/components/rewards/RewardsRakeback';
import RankingSystemElement from '@/components/rewards/RankingSystemElement';
import RewardsBoxElement from '@/components/rewards/RewardsBoxElement';
import HomeBannerAffiliate from '@/components/home/HomeBannerAffiliate';
import HomeBannerPromo from '@/components/home/HomeBannerPromo';
import HomeBannerRewards from '@/components/home/HomeBannerRewards';
import { seoMeta } from '@/utils/seo';

export default {
  name: 'Rewards',
  metaInfo: seoMeta({
    title: 'Rewards & Promo Codes — Rakeback and Ranks',
    description: 'Earn rakeback, redeem promo codes, and climb the ranks on Luxbyt. Free rewards for active players.',
    path: '/rewards',
  }),
  data() {
    return {
      scrollIndex: 0,
      rankings: [
        { ranking: 1, name: 'bronze', percentage: 0.25, minLevel: 1, maxLevel: 5 },
        { ranking: 2, name: 'silver', percentage: 0.3, minLevel: 6, maxLevel: 10 },
        { ranking: 3, name: 'gold', percentage: 0.35, minLevel: 11, maxLevel: 20 },
        { ranking: 4, name: 'platinum', percentage: 0.4, minLevel: 21, maxLevel: 30 },
        { ranking: 5, name: 'sapphire', percentage: 0.45, minLevel: 31, maxLevel: 40 },
        { ranking: 6, name: 'ruby', percentage: 0.5, minLevel: 41, maxLevel: 50 },
        { ranking: 7, name: 'emerald', percentage: 0.55, minLevel: 51, maxLevel: 60 },
        { ranking: 8, name: 'diamond', percentage: 0.6, minLevel: 61, maxLevel: 70 },
        { ranking: 9, name: 'obsidian', percentage: 0.65, minLevel: 71, maxLevel: 80 },
        { ranking: 10, name: 'mythic', percentage: 0.7, minLevel: 81, maxLevel: 90 },
        { ranking: 11, name: 'divine', percentage: 0.75, minLevel: 91, maxLevel: 100 }
      ],
      scrollIndexRanking: 0, // For the Ranking System slider
      maxScrollRanking: 0,
      touchStartXRanking: 0,
      touchEndXRanking: 0,

      // Daily Cases Slider
      scrollIndexDailyCases: 0,
      maxScrollDailyCases: 0,
      touchStartXDailyCases: 0,
      touchEndXDailyCases: 0,

      // Weekly Cases Slider
      scrollIndexWeeklyCases: 0,
      maxScrollWeeklyCases: 0,
      touchStartXWeeklyCases: 0,
      touchEndXWeeklyCases: 0,

      // Monthly Cases Slider
      scrollIndexMonthlyCases: 0,
      maxScrollMonthlyCases: 0,
      touchStartXMonthlyCases: 0,
      touchEndXMonthlyCases: 0,
    };
  },
  components: {
    RewardsCode,
    RewardsRakeback,
    RankingSystemElement,
    RewardsBoxElement,
    HomeBannerAffiliate,
    HomeBannerPromo,
    HomeBannerRewards
  },
  // computed: {
  //   ...mapGetters(['rakebackData', 'authUser']),
  //   sliderTransform() {
  //     return `translateX(-${this.scrollIndex}px)`; // Use pixel value directly
  //   },
  //   totalWidth() {
  //     const itemWidth = 250; // Width of each item
  //     const gap = 15; // Gap between items
  //     const totalItems = this.rankings.length;
  //     return totalItems * itemWidth + (totalItems - 1) * gap; // Total width calculation
  //   },
  //   rewardsGetRakebackInfo() {
  //     let level = Math.floor(Math.pow(this.authUser.user.xp / 1000 / 100, 1 / 3));
  //     level = level >= 100 ? 100 : level;
  //     const ranges = [
  //       [1, 5, 'bronze', 0.25], [5, 11, 'silver', 0.3], [11, 21, 'gold', 0.35],
  //       [21, 31, 'platinum', 0.4], [31, 41, 'sapphire', 0.45], [41, 51, 'ruby', 0.5],
  //       [51, 61, 'emerald', 0.55], [61, 71, 'diamond', 0.6], [71, 81, 'obsidian', 0.65],
  //       [81, 91, 'mythic', 0.7], [91, 101, 'divine', 0.75]
  //     ];
  //     return ranges.find(([min, max]) => level >= min && level < max)?.slice(2) || null;
  //   }
  // },
  computed: {
    ...mapGetters(['rakebackData', 'authUser']),

    // Ranking System Slider
    sliderTransformRanking() {
      return `translateX(-${this.scrollIndexRanking}px)`;
    },
    totalWidthRanking() {
      const itemWidth = 250;
      const gap = 15;
      const totalItems = this.rankings.length;
      return totalItems * itemWidth + (totalItems > 0 ? (totalItems - 1) * gap : 0);
    },

    sliderTransformDailyCases() {
      return `translateX(-${this.scrollIndexDailyCases}px)`;
    },
    totalWidthDailyCases() {
      const itemWidth = 250;
      const gap = 15;
      if (this.rakebackData && Array.isArray(this.rakebackData.boxes)) {
        const totalItems = this.rakebackData.boxes[0].length;
        return totalItems * itemWidth + (totalItems > 0 ? (totalItems - 1) * gap : 0);
      }
      return 0;
    },

    sliderTransformWeeklyCases() {
      return `translateX(-${this.scrollIndexWeeklyCases}px)`;
    },
    totalWidthWeeklyCases() {
      const itemWidth = 250;
      const gap = 15;
      if (this.rakebackData && Array.isArray(this.rakebackData.boxes)) {
        const totalItems = this.rakebackData.boxes[1].length;
        return totalItems * itemWidth + (totalItems > 0 ? (totalItems - 1) * gap : 0);
      }
      return 0;
    },

    sliderTransformMonthlyCases() {
      return `translateX(-${this.scrollIndexMonthlyCases}px)`;
    },
    totalWidthMonthlyCases() {
      const itemWidth = 250;
      const gap = 15;
      if (this.rakebackData && Array.isArray(this.rakebackData.boxes)) {
        const totalItems = this.rakebackData.boxes[2].length;
        return totalItems * itemWidth + (totalItems > 0 ? (totalItems - 1) * gap : 0);
      }
      return 0;
    },

    rewardsGetRakebackInfo() {
      if (this.authUser.user !== null) {
        let level = Math.floor(Math.pow(this.authUser.user.xp / 1000 / 100, 1 / 3));
        level = level >= 100 ? 100 : level;
        const ranges = [
          [1, 5, 'bronze', 0.25], [5, 11, 'silver', 0.3], [11, 21, 'gold', 0.35],
          [21, 31, 'platinum', 0.4], [31, 41, 'sapphire', 0.45], [41, 51, 'ruby', 0.5],
          [51, 61, 'emerald', 0.55], [61, 71, 'diamond', 0.6], [71, 81, 'obsidian', 0.65],
          [81, 91, 'mythic', 0.7], [91, 101, 'divine', 0.75]
        ];
        return ranges.find(([min, max]) => level >= min && level < max)?.slice(2) || null;
      }
      return null;
    }
  },
  // methods: {
  //   ...mapActions(['rakebackGetDataSocket']),
  //   updateMaxScroll() {
  //     // Safely check for this.$el before accessing clientWidth
  //     if (this.$el) {
  //       this.maxScroll = Math.max(0, this.totalWidth - this.$el.clientWidth);
  //     }
  //   },
  //   handleResize() {
  //     this.updateMaxScroll(); // Update max scroll on resize
  //   },
  //   slideNext() {
  //     const itemWidth = 250; // Fixed width of each item
  //     const gap = 20; // Space between items
  //     const newScrollIndex = this.scrollIndex + itemWidth + gap; // Move by item width plus gap
  //     if (newScrollIndex <= this.maxScroll + 750) {
  //       this.scrollIndex = newScrollIndex;
  //     }
  //   },
  //   slidePrev() {
  //     const itemWidth = 250; // Fixed width of each item
  //     const gap = 20; // Space between items
  //     const newScrollIndex = this.scrollIndex - (itemWidth + gap); // Move back by item width plus gap
  //     if (newScrollIndex >= 0) {
  //       this.scrollIndex = newScrollIndex;
  //     }
  //   },
  //   handleTouchStart(event) {
  //     this.touchStartX = event.touches[0].clientX; // Get touch start position
  //   },
  //   handleTouchMove(event) {
  //     this.touchEndX = event.touches[0].clientX; // Update touch end position
  //   },
  //   handleTouchEnd() {
  //     const swipeThreshold = 50; // Minimum swipe distance
  //     if (this.touchStartX - this.touchEndX > swipeThreshold) {
  //       this.slideNext(); // Swipe left
  //     } else if (this.touchEndX - this.touchStartX > swipeThreshold) {
  //       this.slidePrev(); // Swipe right
  //     }
  //   },
  // },
  methods: {
    ...mapActions(['rakebackGetDataSocket']),

    // Methods for Ranking System Slider (already done)
    updateMaxScrollRanking() {
      const sliderContainer = this.$refs.rankingSliderContainer;
      if (sliderContainer) {
        this.maxScrollRanking = Math.max(0, this.totalWidthRanking - sliderContainer.clientWidth);
      }
    },
    slideNextRanking() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexRanking + itemWidth + gap;
      if (newScrollIndex <= this.maxScrollRanking + 750) {
        this.scrollIndexRanking = newScrollIndex;
      }
    },
    slidePrevRanking() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexRanking - (itemWidth + gap);
      if (newScrollIndex >= 0) {
        this.scrollIndexRanking = newScrollIndex;
      }
    },
    handleTouchStartRanking(event) {
      this.touchStartXRanking = event.touches[0].clientX;
    },
    handleTouchMoveRanking(event) {
      this.touchEndXRanking = event.touches[0].clientX;
    },
    handleTouchEndRanking() {
      const swipeThreshold = 50;
      if (this.touchStartXRanking - this.touchEndXRanking > swipeThreshold) {
        this.slideNextRanking();
      } else if (this.touchEndXRanking - this.touchStartXRanking > swipeThreshold) {
        this.slidePrevRanking();
      }
    },

    // Methods for Daily Cases Slider
    updateMaxScrollDailyCases() {
      const sliderContainer = this.$refs.dailyCasesSliderContainer; // NEW REF
      if (sliderContainer) {
        this.maxScrollDailyCases = Math.max(0, this.totalWidthDailyCases - sliderContainer.clientWidth);
      }
    },
    slideNextDailyCases() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexDailyCases + itemWidth + gap;
      if (newScrollIndex <= this.maxScrollDailyCases + 750) {
        this.scrollIndexDailyCases = newScrollIndex;
      }
    },
    slidePrevDailyCases() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexDailyCases - (itemWidth + gap);
      if (newScrollIndex >= 0) {
        this.scrollIndexDailyCases = newScrollIndex;
      }
    },
    handleTouchStartDailyCases(event) {
      this.touchStartXDailyCases = event.touches[0].clientX;
    },
    handleTouchMoveDailyCases(event) {
      this.touchEndXDailyCases = event.touches[0].clientX;
    },
    handleTouchEndDailyCases() {
      const swipeThreshold = 50;
      if (this.touchStartXDailyCases - this.touchEndXDailyCases > swipeThreshold) {
        this.slideNextDailyCases();
      } else if (this.touchEndXDailyCases - this.touchStartXDailyCases > swipeThreshold) {
        this.slidePrevDailyCases();
      }
    },

    // Methods for Weekly Cases Slider
    updateMaxScrollWeeklyCases() {
      const sliderContainer = this.$refs.weeklyCasesSliderContainer; // NEW REF
      if (sliderContainer) {
        this.maxScrollWeeklyCases = Math.max(0, this.totalWidthWeeklyCases - sliderContainer.clientWidth);
      }
    },
    slideNextWeeklyCases() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexWeeklyCases + itemWidth + gap;
      if (newScrollIndex <= this.maxScrollWeeklyCases + 750) {
        this.scrollIndexWeeklyCases = newScrollIndex;
      }
    },
    slidePrevWeeklyCases() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexWeeklyCases - (itemWidth + gap);
      if (newScrollIndex >= 0) {
        this.scrollIndexWeeklyCases = newScrollIndex;
      }
    },
    handleTouchStartWeeklyCases(event) {
      this.touchStartXWeeklyCases = event.touches[0].clientX;
    },
    handleTouchMoveWeeklyCases(event) {
      this.touchEndXWeeklyCases = event.touches[0].clientX;
    },
    handleTouchEndWeeklyCases() {
      const swipeThreshold = 50;
      if (this.touchStartXWeeklyCases - this.touchEndXWeeklyCases > swipeThreshold) {
        this.slideNextWeeklyCases();
      } else if (this.touchEndXWeeklyCases - this.touchStartXWeeklyCases > swipeThreshold) {
        this.slidePrevWeeklyCases();
      }
    },

    // Methods for Monthly Cases Slider
    updateMaxScrollMonthlyCases() {
      const sliderContainer = this.$refs.monthlyCasesSliderContainer; // NEW REF
      if (sliderContainer) {
        this.maxScrollMonthlyCases = Math.max(0, this.totalWidthMonthlyCases - sliderContainer.clientWidth);
      }
    },
    slideNextMonthlyCases() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexMonthlyCases + itemWidth + gap;
      if (newScrollIndex <= this.maxScrollMonthlyCases + 750) {
        this.scrollIndexMonthlyCases = newScrollIndex;
      }
    },
    slidePrevMonthlyCases() {
      const itemWidth = 250;
      const gap = 20;
      const newScrollIndex = this.scrollIndexMonthlyCases - (itemWidth + gap);
      if (newScrollIndex >= 0) {
        this.scrollIndexMonthlyCases = newScrollIndex;
      }
    },
    handleTouchStartMonthlyCases(event) {
      this.touchStartXMonthlyCases = event.touches[0].clientX;
    },
    handleTouchMoveMonthlyCases(event) {
      this.touchEndXMonthlyCases = event.touches[0].clientX;
    },
    handleTouchEndMonthlyCases() {
      const swipeThreshold = 50;
      if (this.touchStartXMonthlyCases - this.touchEndXMonthlyCases > swipeThreshold) {
        this.slideNextMonthlyCases();
      } else if (this.touchEndXMonthlyCases - this.touchStartXMonthlyCases > swipeThreshold) {
        this.slidePrevMonthlyCases();
      }
    },

    // Global resize handler
    handleResize() {
      this.updateMaxScrollRanking();
      this.updateMaxScrollDailyCases();
      this.updateMaxScrollWeeklyCases();
      this.updateMaxScrollMonthlyCases();
    },
  },
  created() {
    if (this.rakebackData.loading === false) {
      const data = {};
      this.rakebackGetDataSocket(data);
    }
  },
  // mounted() {
  //   this.updateMaxScroll();
  //   window.addEventListener('resize', this.handleResize); // Listen for window resize
  // },
  mounted() {
    this.updateMaxScrollRanking();
    this.updateMaxScrollDailyCases();
    this.updateMaxScrollWeeklyCases();
    this.updateMaxScrollMonthlyCases();
    window.addEventListener('resize', this.handleResize);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.handleResize); // Clean up
    this.rakebackData.loading = false;
  }
};
</script>

<style scoped>
.rewards {
  width: 100%;
  padding: 45px 10px;
  display: flex;
  flex-wrap: wrap;
  flex-direction: column;
  align-items: center;
}

.rewards-banner {
  width: 100%;
  display: grid;
  grid-template-columns: 30% 30% 30%;
  justify-content: space-between;
  margin-bottom: 80px;
}

.rewards-boxes {
  width: 100%;
  margin-bottom: 40px;
}

.boxes-title {
  font-size: 24px;
  font-weight: 600;
  text-align: center;
  color: #CFCACA;
}

.top-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.slider-container {
  padding: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.boxes-content {
  padding: 20px 0;
  overflow-x: hidden;
  flex-grow: 1;
}

.button-container {
  display: flex;
  gap: 10px;
}

.content-list {
  width: 100%;
  display: flex;
  gap: 20px;
  transition: transform 0.4s ease-in-out;
}

.nav-button {
  background-color: #060606;
  border: 1px solid #CFCACA;
  color: #CFCACA;
  border-radius: 8px;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 2px 6px #0000001A;
  transition: all 0.2s ease;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 32px;
  height: 32px;
}

.nav-button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.nav-button:hover:not(:disabled) {
  background-color: #285158;
  transform: scale(1.05);
}

.coming-soon {
  display: flex;
  min-width: 250px;
  max-width: 250px;
  width: 250px;
  height: auto;
  color: #CFCACA;
  background: #1a1a1a;
  align-items: center;
  justify-content: center;
  padding: 10px;
  padding: 20px;
  /* Spacing around the text */
  border-radius: 5px;
  /* Rounded corners */
  text-align: center;
  /* Centered text */
  font-size: 24px;
  /* Larger font size */
  font-weight: bold;
  /* Bold text */
  box-shadow: 0 4px 10px #00000080;
  /* Subtle shadow for depth */
  transition: transform 0.3s;
  /* Smooth scaling effect on hover */
}

.coming-soon:hover {
  transform: scale(1.03);
  /* Slightly enlarge on hover */
}

.rewards .loading-placeholder {
  width: calc(14.28% - 7.7px);
  height: 220px;
  position: relative;
  margin-bottom: 10px;
  margin-right: 9px;
  background: linear-gradient(223deg, #051D3059 0%, #1F639917 50%, #051D3059 100%);
  border: 1px solid #0a273f;
  overflow: hidden;
}

.rewards .loading-placeholder:after {
  width: 100%;
  height: 100%;
  position: absolute;
  content: '';
  top: 0;
  left: 0;
  animation-name: loading_animation;
  animation-duration: 1s;
  animation-timing-function: ease;
  animation-iteration-count: infinite;
  background: linear-gradient(to right, #ffffff00 0%, #FFFFFF1A 50%, #ffffff00 100%);
}


@container (max-width: 768px) {
  .rewards-banner {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 30px;
  }

}
</style>