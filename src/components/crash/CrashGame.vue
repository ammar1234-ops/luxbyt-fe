<template>
  <div class="crash-game">
    <div class="game-graph" ref="crashGraph">
      <canvas id="canvas-graph"></canvas>
      <svg width="111" height="112" viewBox="0 0 111 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_213_8242)">
          <path
            d="M110.962 55.6889C110.962 86.2635 86.1721 111.052 55.5986 111.052C25.0251 111.052 0.234375 86.2635 0.234375 55.6889C0.234375 25.1143 25.0213 0.323792 55.5979 0.323792C86.1746 0.323792 110.962 25.1112 110.962 55.6889H110.962Z"
            fill="#9D6B26" />
          <g opacity="0.33">
            <path
              d="M2.94531 72.8057C4.41303 77.3199 6.44198 81.5732 8.95351 85.4931C15.5354 88.1701 23.2548 90.7609 31.885 92.5232C45.7487 95.9437 67.4173 96.1404 84.9987 92.0806C90.7734 90.9469 96.1086 89.3631 100.693 87.7842C103.525 83.8131 105.857 79.46 107.569 74.804C95.8963 79.2159 82.9647 82.4472 69.0555 83.6221C44.2286 85.691 21.3195 80.3964 2.94531 72.8057ZM73.7576 90.4044C73.8706 91.058 61.7113 93.8093 46.5903 92.4914C31.4699 91.2734 19.6845 86.4926 19.8624 85.8658C20.021 85.136 31.8694 88.73 46.7226 89.9112C61.5714 91.2054 73.6727 89.639 73.757 90.405L73.7576 90.4044Z"
              fill="#9D6B26" />
            <path
              d="M86.8689 96.0648C69.6216 101.105 47.7607 101.77 33.435 98.4958C26.8338 97.2759 20.6352 95.4455 15.0146 93.3286C18.4227 97.005 22.3226 100.217 26.614 102.859C47.9717 108.02 63.3025 107.318 78.6276 104.307C80.5392 103.912 82.4783 103.449 84.436 102.949C88.9079 100.218 92.9601 96.8683 96.478 93.0195C93.4939 94.1389 90.2719 95.1852 86.8695 96.0648H86.8689Z"
              fill="#9D6B26" />
            <path
              d="M30.192 46.5081C19.604 43.5646 10.6366 38.6252 4.4499 34.4768C4.26074 34.9281 4.08656 35.387 3.91113 35.8458C11.0056 40.503 18.4078 44.1164 25.0029 46.392C40.2256 51.5386 51.132 52.0474 62.2145 51.2346C73.0891 50.2526 85.2228 47.384 98.7232 40.5374C101.529 39.1034 104.382 37.4565 107.207 35.6592C107.151 35.5087 107.091 35.3589 107.033 35.2091C103.654 37.2349 101.356 38.2188 101.285 38.0165C101.201 37.7855 103.35 36.4177 106.617 34.1534C106.31 33.4311 105.985 32.7169 105.648 32.0115C92.9041 39.5011 76.1406 45.7614 56.6564 45.8457C37.136 46.0361 19.3624 39.6059 5.82397 31.4271C5.48997 32.1151 5.17096 32.8124 4.86443 33.5172C10.6572 37.1594 18.8605 41.5987 28.8523 44.6277C38.879 48.1269 54.7823 49.7151 67.7682 47.8422C80.8278 46.3982 90.9688 41.4932 90.9957 41.9907C91.1224 41.9876 81.4327 47.0718 68.7109 48.8367C56.059 50.9967 40.3705 49.838 30.1914 46.5081H30.192ZM39.5445 46.6535C28.4259 44.6976 19.8225 40.5717 19.888 40.4419C19.9355 40.2315 28.577 44.0571 39.6282 45.9962C50.6676 48.0133 59.7361 47.4127 59.7317 47.6393C59.7623 47.7841 50.6545 48.6856 39.5445 46.6535Z"
              fill="#9D6B26" />
            <path
              d="M27.1242 34.8233C38.7479 38.6658 48.8415 40.43 57.9818 40.7234C67.2788 40.9394 76.4159 39.6553 88.8943 34.224C93.21 32.2749 97.9322 29.6211 102.544 26.351C101.604 24.8502 100.594 23.3981 99.5185 21.9985C95.2103 25.133 89.7315 28.287 83.5179 30.5606C66.9985 36.7011 53.0081 34.0154 53.2097 32.235C53.2771 30.261 66.4997 29.7509 81.8398 23.9463C87.0208 22.0278 91.7729 19.791 95.8377 17.6859C93.8574 15.5889 91.7199 13.6499 89.4343 11.8844C89.3276 11.8438 89.2189 11.8013 89.1109 11.7626C80.8559 15.4285 71.4821 18.3801 61.3567 19.9152C43.8672 22.3762 28.2567 19.826 16.5212 16.4729C13.5352 19.4508 10.8932 22.7701 8.64453 26.3641C14.4299 29.8127 21.0018 32.7544 27.1249 34.8226L27.1242 34.8233Z"
              fill="#9D6B26" />
            <path
              d="M71.5259 77.8543C83.3525 75.633 96.1911 71.3673 110.372 63.7341C110.756 61.1077 110.962 58.4207 110.962 55.6889C110.962 52.0761 110.602 48.5482 109.944 45.1321C96.7348 51.2058 81.0495 55.8999 63.5874 56.7926C39.6669 58.0299 18.0321 51.3401 1.64811 43.2823C0.968882 46.2465 0.518767 49.2993 0.337722 52.4251C7.22617 56.1515 18.2306 61.8144 32.1124 65.0844C43.7785 68.3095 62.0653 68.9893 76.966 66.0321C91.9552 63.5755 103.562 57.4799 103.872 58.6867C104.266 59.3116 93.368 66.6258 78.5667 70.1031C63.8883 74.043 45.3093 74.1485 33.1818 71.0145C19.0746 68.0323 7.45841 61.7463 0.257812 56.6222C0.299016 59.0519 0.486928 61.4461 0.829665 63.7903C9.40059 68.9962 18.3698 72.8949 26.3564 75.1786C44.931 80.3876 58.2222 80.1779 71.5259 77.8543Z"
              fill="#9D6B26" />
          </g>
          <g style="mix-blend-mode: multiply">
            <path
              d="M78.3391 67.8419C65.9644 76.6363 60.4831 89.5578 46.4789 94.7663C39.7828 97.2597 32.7176 100.496 27.1646 103.193C30.321 105.086 33.6853 106.67 37.2126 107.91C44.7996 102.747 48.8194 100.659 54.3925 100.211C67.5482 99.1563 67.5863 104.67 90.707 96.5287C95.8942 94.7007 102.873 79.9588 106.453 77.5871C108.354 73.179 109.695 68.4737 110.392 63.5605C99.1037 67.4873 86.0092 62.3919 78.3385 67.8426L78.3391 67.8419ZM40.4957 102.558C38.1465 104.046 35.673 104.628 35.3159 104.066C34.9589 103.499 36.8505 101.997 39.2034 100.512C41.5495 99.0264 43.4617 98.1212 43.8213 98.6862C44.1784 99.2499 42.8462 101.071 40.4951 102.558H40.4957ZM80.9405 79.5361C81.9369 78.9056 82.8259 78.6478 83.1818 79.2121C83.542 79.7771 83.2323 80.9526 82.2372 81.5813C81.2408 82.2118 79.9398 82.0558 79.5796 81.4895C79.2244 80.9233 79.946 80.1623 80.9405 79.5361ZM84.6114 95.9343C80.4049 98.5932 74.8961 97.9396 73.386 95.5498C71.8708 93.1581 74.9298 89.9387 79.1357 87.2773C83.3403 84.616 87.1029 83.5247 88.6144 85.9164C90.1264 88.3068 88.816 93.2736 84.6114 95.9343ZM95.7775 79.2477C93.2859 80.8247 90.0215 80.437 89.1244 79.0211C88.2304 77.6052 90.0415 75.6936 92.5299 74.116C95.0258 72.541 97.2533 71.8917 98.1517 73.312C99.0488 74.7278 98.2691 77.6701 95.7781 79.2471L95.7775 79.2477Z"
              fill="#9AC01E" />
          </g>
          <g style="mix-blend-mode: multiply">
            <path
              d="M3.59473 36.6493C7.30053 34.9276 11.0763 32.1794 14.6541 27.8394C27.0257 12.8377 34.1289 13.3658 35.9718 9.68128C36.6404 8.34218 36.9938 5.96114 37.1773 3.47522C21.6299 8.9596 9.25956 21.1838 3.59473 36.6493ZM13.029 26.6039C11.5414 28.1659 10.2953 28.945 9.66223 28.3369C9.02171 27.7295 9.23022 25.9715 10.721 24.4077C12.2118 22.8432 14.4162 22.0641 15.0505 22.6734C15.6879 23.2796 14.518 25.0388 13.029 26.6039Z"
              fill="#89C283" />
          </g>
          <g style="mix-blend-mode: multiply">
            <path
              d="M90.1706 12.4612C78.884 16.928 68.6575 8.59811 57.8135 10.7351C36.3204 14.9684 37.6876 33.8687 22.7058 44.9418C14.1511 51.2633 6.45418 55.7744 0.328613 58.849C1.05467 71.7225 6.18074 83.4148 14.2241 92.4589C22.9155 83.1445 32.7606 73.1428 39.0129 68.5081C52.3422 58.6193 68.479 60.6189 95.1856 55.7338C106.831 53.6038 100.91 41.8103 108.921 40.8077C105.767 29.4762 99.1018 19.6162 90.1706 12.4606V12.4612ZM19.2409 72.011C14.771 74.4582 13.4906 73.4755 12.6547 71.951C11.8219 70.4246 11.7482 68.9357 16.2187 66.4891C20.6906 64.0431 28.0091 61.5685 28.8463 63.0917C29.6791 64.6175 23.7109 69.5675 19.2409 72.011ZM25.9184 60.0446C24.048 61.1233 22.9374 59.9871 22.2107 58.7279C21.4815 57.4663 21.4147 56.566 23.2845 55.4841C25.1568 54.4047 28.2551 53.5576 28.9812 54.8143C29.7091 56.0735 27.7881 58.9627 25.9178 60.0439L25.9184 60.0446ZM74.3042 24.1392C76.3425 23.267 78.3228 23.3195 78.7242 24.2553C79.1225 25.1917 77.7953 26.6619 75.7538 27.5341C73.7155 28.4062 71.7384 28.3531 71.3338 27.4167C70.9355 26.4784 72.2628 25.0101 74.3042 24.1398V24.1392ZM68.7312 50.2619C63.0376 50.2619 58.421 47.6362 58.421 44.3986C58.421 41.1611 63.0376 38.5365 68.7312 38.5365C74.4247 38.5365 79.0457 41.1617 79.0457 44.3986C79.0457 47.6356 74.4291 50.2619 68.7312 50.2619ZM87.0816 25.8822C85.5222 25.7804 84.3416 24.5631 84.4315 23.1684C84.5277 21.7731 85.8624 20.7256 87.4188 20.8298C88.9751 20.9334 90.1619 22.1502 90.0658 23.5455C89.974 24.9414 88.6361 25.9883 87.0816 25.8828V25.8822ZM99.4389 39.8432C97.6372 41.0836 95.5683 39.488 93.3595 36.2785C91.152 33.0684 89.6338 29.4606 91.4373 28.2183C93.2378 26.9772 97.6784 28.576 99.889 31.7855C102.097 34.9937 101.244 38.6027 99.4389 39.8432Z"
              fill="#89C283" />
          </g>
          <g style="mix-blend-mode: screen" opacity="0.8">
            <path
              d="M43.678 15.0414C47.1535 18.4819 39.9647 29.1878 32.8828 36.3391C25.8039 43.4897 21.5125 44.3762 18.0371 40.9332C14.5604 37.4927 13.2156 31.0238 20.2964 23.8726C27.3771 16.7245 40.2026 11.5966 43.678 15.0408V15.0414Z"
              fill="#B0CA41" />
          </g>
          <g style="mix-blend-mode: screen" opacity="0.8">
            <path
              d="M22.6175 54.4759C20.7396 57.9426 15.4456 64.6755 11.2054 62.3788C6.97018 60.0826 5.39447 49.6283 7.27359 46.161C9.15334 42.6943 14.1084 41.7441 18.3479 44.0403C22.5831 46.337 24.4947 51.0092 22.6168 54.4753L22.6175 54.4759Z"
              fill="#B0CA41" />
          </g>
          <g style="mix-blend-mode: multiply">
            <path
              d="M106.914 34.9044C98.9624 68.1179 69.0993 92.8135 33.4516 92.8135C25.9669 92.8135 18.7426 91.7073 11.9141 89.6815C22.0457 102.68 37.8378 111.052 55.5977 111.052C86.1712 111.052 110.961 86.2629 110.961 55.6889C110.961 48.3354 109.517 41.3252 106.914 34.9044Z"
              fill="#9D6B26" />
          </g>
          <g style="mix-blend-mode: screen" opacity="0.8">
            <path
              d="M32.4086 33.2782C33.5835 30.9852 38.006 21.3742 35.2023 19.9377C32.3999 18.505 23.4338 25.7911 22.262 28.0835C21.0889 30.3765 22.4068 33.3987 25.2093 34.8333C28.0148 36.2673 31.2368 35.5699 32.4086 33.2782Z"
              fill="#B0CA41" />
          </g>
          <g style="mix-blend-mode: screen" opacity="0.8">
            <path
              d="M48.5759 108.772C44.4387 108.772 40.3939 108.377 36.4746 107.632C42.4354 109.832 48.8718 111.052 55.5986 111.052C83.9421 111.052 107.299 89.7433 110.558 62.2776C102.738 89.1352 77.9583 108.772 48.5759 108.772Z"
              fill="#B0CA41" />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_213_8242">
            <rect width="110.728" height="110.728" fill="white" transform="translate(0.234375 0.323792)" />
          </clipPath>
        </defs>
      </svg>
    </div>
    <div class="game-info">
      <div class="info-network">
        <div class="network-point"></div>
        <span>NETWORK STATUS</span>
      </div>
      <!-- <div class="info-profit">
        <transition name="fade">
          <div v-if="crashProfitInfo === true" class="profit-amount">
            <img src="@/assets/img/coins.webp" alt="icon" />
            250,000
          </div>
        </transition>
        <button v-on:click="crashSetProfitInfo(!crashProfitInfo)">
          <IconInfo />
          MAX PROFIT
        </button>
      </div> -->
    </div>
    <div v-if="crashGame !== null" class="game-inner">
      <div v-if="crashGame.state === 'completed'" class="inner-completed">
        <div class="completed-multiplier">
          {{ parseFloat(crashGame.outcome / 100).toFixed(2) }}
        </div>
        <div class="completed-over">Round Over</div>
      </div>
      <div v-else-if="crashGame.state === 'rolling'" class="inner-rolling">
        <div class="rolling-multiplier">
          <span class="gradient-green">{{
            parseFloat(Math.floor(crashMultiplier / 1000) / 100).toFixed(2)
          }}</span>
        </div>
        <div class="rolling-payout">Current Payout</div>
        <transition name="fade">
          <div v-if="
            authUser.user !== null &&
            crashBets.some(
              (element) =>
                element.user._id === authUser.user._id &&
                element.multiplier === undefined
            ) === true
          " class="rolling-amount">
            <img src="@/assets/img/coins.webp" alt="icon" />
            <div class="amount-value">
              <span>+{{
                crashFormatValue(crashGetPayoutAmount).split(".")[0]
              }}</span>.{{ crashFormatValue(crashGetPayoutAmount).split(".")[1] }}
            </div>
          </div>
        </transition>
      </div>
      <div v-else class="inner-waiting">
        <div class="waiting-status">Preparing Round</div>
        <div class="waiting-timer">{{ crashText }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";
import CrashGraph from "@/components/crash/CrashGraph";
import IconInfo from "@/components/icons/IconInfo";

export default {
  name: "CrashGame",
  components: {
    IconInfo,
  },
  data() {
    return {
      crashTimerRepeater: null,
      crashRunRepeater: null,
      crashGraphInstance: null,
      crashWidth: 0,
      crashProfitInfo: false,
      crashText: "STARTING IN 20.00s",
      crashMultiplier: 1.0001,
    };
  },
  methods: {
    crashFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString();
    },
    crashSetProfitInfo(value) {
      this.crashProfitInfo = value;
    },
    crashStartTimer() {
      const timeEnding =
        new Date(this.crashGame.createdAt).getTime() + 1000 * 6;
      const timeLeft =
        (timeEnding - (new Date().getTime() + this.generalTimeDiff)) / 1000;

      this.crashText = "STARTING IN " + timeLeft.toFixed(2) + "s";

      if (timeLeft <= 0) {
        this.crashText = "PENDING...";
      } else {
        this.crashTimerRepeater = requestAnimationFrame(this.crashStartTimer);
      }
    },
    crashStartMutiplier() {
      const elapsed =
        new Date().getTime() +
        this.generalTimeDiff -
        new Date(this.crashGame.updatedAt).getTime();
      const multiplier = Math.floor(
        100000 * Math.pow(Math.E, 0.00006 * elapsed)
      );

      this.crashMultiplier = multiplier === 100000 ? 100001 : multiplier;

      CrashGraph.Engine.multi = this.crashMultiplier / 100000;

      this.crashRunRepeater = requestAnimationFrame(this.crashStartMutiplier);
    },
    handleResize() {
      const parent = this.$refs.crashGraph;
      const newWidth = parent.clientWidth - 10;
      const newHeight = parent.clientHeight - 10;

      if (this.crashGraphInstance) {
        this.crashGraphInstance.configPlotSettings({
          width: newWidth,
          height: newHeight,
        });
      }
    },
  },
  computed: {
    ...mapGetters(["authUser", "generalTimeDiff", "crashGame", "crashBets"]),
    crashGetPayoutAmount() {
      return Math.floor(
        this.crashBets[
          this.crashBets.findIndex(
            (element) => element.user._id === this.authUser.user._id
          )
        ].amount *
        (this.crashMultiplier / 100000)
      );
    },
  },
  watch: {
    crashGame: {
      handler(data, oldData) {
        if (data.state === "created") {
          CrashGraph.Engine.multi = 1.0001;
          CrashGraph.Engine.gameState = "STARTING";

          this.crashStartTimer();
        } else if (data.state === "rolling") {
          CrashGraph.Engine.multi = 1.0001;
          CrashGraph.Engine.gameState = "IN_PROGRESS";

          this.crashMultiplier = 1.0001;
          this.crashStartMutiplier();
        } else if (data.state === "completed") {
          CrashGraph.Engine.multi = 1.0001;
          CrashGraph.Engine.gameState = "ENDED";

          cancelAnimationFrame(this.crashRunRepeater);
        }
      },
      deep: true,
    },
  },
  mounted() {
    let canvas = document.querySelector("#canvas-graph");

    this.crashWidth = this.$refs.crashGraph.clientWidth - 10;
    this.crashHeight = this.$refs.crashGraph.clientHeight - 10;
    this.crashGraphInstance = new CrashGraph.Graph();
    this.crashGraphInstance.startRendering(canvas, {
      width: this.crashWidth,
      height: this.crashHeight,
      height: canvas.innerWidth > 640 ? 535 : 340,
    });
    this.resizeObserver = new ResizeObserver(this.handleResize);
    this.resizeObserver.observe(this.$refs.crashGraph);

    CrashGraph.Engine.multi = 1;

    if (this.crashGame.state === "created") {
      CrashGraph.Engine.gameState = "STARTING";
      this.crashStartTimer();
    } else if (this.crashGame.state === "rolling") {
      CrashGraph.Engine.gameState = "IN_PROGRESS";
      this.crashStartMutiplier();
    } else {
      this.crashText = "PENDING...";
    }
  },
  beforeDestroy() {
    // ... existing cleanup
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
    }
  },
  destroyed() {
    cancelAnimationFrame(this.crashTimerRepeater);
    cancelAnimationFrame(this.crashRunRepeater);
    this.crashGraphInstance.stopRendering();
  },
};
</script>

<style scoped>
.crash-game {
  width: 100%;
  height: 563px;
  position: relative;
  border-top-left-radius: 5px;
  background: #1e2e1d;
  /* border: 1px solid #271d35; */
  box-shadow: inset 0px 0px 35px #000000A6;
  container-type: inline-size;
  container-name: crash-game-container;
}

.crash-game .game-graph {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 20px;
  bottom: 5px;
  left: 5px;
  right: 5px;
}

.crash-game .game-graph svg {
  position: absolute;
  width: 110.73px;
  height: 110.73px;
  left: 57.49px;
  top: 338.45px;
}

.graph-crash {
  height: 460px;
}

.crash-game .game-info {
  width: 100%;
  position: absolute;
  display: flex;
  justify-content: space-between;
  align-items: center;
  top: 15px;
  left: 0;
  padding: 0 20px;
}

.crash-game .info-network {
  display: flex;
  align-items: center;
}

.crash-game .info-network span {
  font-size: 14px;

  color: #ffffff;
}

.crash-game .network-point {
  width: 10px;
  height: 10px;
  margin-right: 10px;
  border-radius: 50%;
  background: #d9d9d9;
  box-shadow: 0px 0px 8px #01dea0;
}

.crash-game .info-profit {
  display: flex;
  align-items: center;
}

.crash-game .info-profit button {
  display: flex;
  align-items: center;
  font-size: 14px;
  font-weight: 500;
  color: #ffffffc7;
}

.crash-game .info-profit button svg {
  margin-right: 8px;
  width: 18px;
  height: 18px;
  fill: #ffffff99;
  margin-bottom: 2px;
}

.crash-game .profit-amount {
  display: flex;
  align-items: center;
  margin-right: 10px;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.crash-game .profit-amount.fade-enter-active,
.crash-game .profit-amount.fade-leave-active {
  transition: opacity 0.5s;
}

.crash-game .profit-amount.fade-enter-from,
.crash-game .profit-amount.fade-leave-to {
  opacity: 0;
}

.crash-game .profit-amount img {
  width: 20px;
  height: 20px;
  margin-right: 6px;
}

.crash-game .game-inner {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-image: url("~@/assets/img/crash/crash-back.gif");
  border-top-left-radius: 5px;
  background-repeat: no-repeat;
  background-size: cover;
  overflow: hidden;
  z-index: -1;
}

.crash-game .inner-completed,
.crash-game .inner-rolling,
.crash-game .inner-waiting {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.crash-game .inner-rolling {
  position: relative;
}

.crash-game .completed-multiplier,
.crash-game .rolling-multiplier {
  color: #9D6B26;
  text-shadow: 0px 7px 15px #00000026;
  font-size: 75px;
  font-style: normal;
  font-weight: 600;
}

.crash-game .completed-over,
.crash-game .rolling-payout {
  color: #ddd;
  font-size: 20px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
}

.crash-game .rolling-amount {
  position: absolute;
  display: flex;
  align-items: center;
  bottom: -6px;
  left: 50%;
  transform: translate(-50%, 100%);
}

.crash-game .rolling-amount img {
  width: 26px;
  height: 26px;
  margin-right: 10px;
}

.crash-game .amount-value {
  font-size: 16px;
  font-weight: 600;
  color: #bbbfd0;
}

.crash-game .amount-value span {
  font-size: 24px;

  color: #ffffff;
}

.crash-game .inner-waiting img {
  margin-top: 25px;
}

.crash-game .waiting-status {
  color: #9D6B26;
  text-shadow: 0px 7px 15px #00000026;
  font-size: 53px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
}

.crash-game .waiting-timer {
  font-size: 18px;

  color: #ffffff;
}

@container main (max-width: 768px) {
  .crash-game {
    /* height: 250px; */
    border-radius: 10px;
  }

  .crash-game .game-graph {
    top: 13px;
    bottom: 3px;
    left: 3px;
    right: 3px;
  }

  .graph-crash {
    height: 250px;
  }

  .crash-game .game-info {
    top: 10px;
    padding: 0 20px;
  }

  .crash-game .network-point {
    width: 8px;
    height: 8px;
    margin-right: 10px;
  }

  .crash-game .info-profit button {
    font-size: 11px;
  }

  .crash-game .info-profit button svg {
    margin-right: 8px;
    width: 13px;
    height: 13px;
    margin-bottom: 2px;
  }

  .crash-game .profit-amount {
    margin-right: 10px;
    font-size: 12px;
  }

  .crash-game .profit-amount img {
    width: 14px;
    height: 14px;
    margin-right: 6px;
  }

  .crash-game .game-inner {
    border-radius: 10px;
  }

  .crash-game .completed-multiplier,
  .crash-game .rolling-multiplier {
    font-size: 50px;
  }

  .crash-game .completed-over,
  .crash-game .rolling-payout {
    font-size: 16px;
  }

  .crash-game .rolling-amount img {
    width: 20px;
    height: 20px;
    margin-right: 10px;
  }

  .crash-game .amount-value {
    font-size: 14px;
    font-weight: 600;
    color: #bbbfd0;
  }

  .crash-game .amount-value span {
    font-size: 18px;
  
    color: #ffffff;
  }

  .crash-game .inner-waiting img {
    margin-top: 25px;
  }


  .crash-game .waiting-timer {
    font-size: 14px;
  }
}

@container main (max-width: 640px) {
  .crash-game {
    width: 100%;
    height: 363px;
  }

  .crash-game .game-graph svg {
    top: 188.45px;
  }
}

@container main (max-width: 550px) {
  .crash-game .game-graph svg {
    width: 60px;
    height: 60px;
    left: 70px;
    top: 212px;
  }

  .crash-game .info-network span {
    display: none;
  }
}

@container crash-game-container (max-width: 500px) {
  .crash-game .waiting-status {
    font-size: 40px;
  }
}
</style>
