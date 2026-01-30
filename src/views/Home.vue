<template>
  <div class="home">
    <div class="home-main">
      <div class="new-banner" ref="bannerContainer">
        <img class="summer-banner summer-banner-desktop" ref="bannerDesktop" src="@/assets/img/banner/banner1.webp" alt="home-page-banner" @load="calculateButtonPosition" />
        <img class="summer-banner summer-banner-mobile" ref="bannerMobile" src="@/assets/img/banner/mobile-banner.png" alt="home-page-banner-mobile" @load="calculateButtonPosition" />
        <div class="banner-promo-text">Get 30% Extra on Your First Deposit</div>
        <div class="banner-register-button" ref="registerButton" @click="openRegisterModal" :style="buttonStyle"></div>
      </div>

      <!-- <div class="slideshow-container">
        <div class="mySlides fade">
          <div class="home-banner-back">
            <img class="img-casino" src="@/assets/img/banner/onlinecasino.svg" />
            <div class="race-casino">casino</div>
            <img class="img-play" src="@/assets/img/banner/play.svg" />
            <img class="img-group" src="@/assets/img/banner/group.webp" />
            <img class="img-gold" src="@/assets/img/banner/gold.webp" />
            <button class="btn-play">Play Now</button>
            <img class="img-desktop" src="@/assets/img/banner/banner.webp" />
            <img class="img-mobile" src="@/assets/img/banner/banner-mobile.webp" />
          </div>
        </div>
        <div class="mySlides fade">
          <div class="home-banner-back-2">
            <img class="img-casino" src="@/assets/img/banner/onlinecasino.svg" />
            <div class="race-casino">casino</div>
            <router-link to="/leaderboard" class="race-text">Leaderboard is Live!</router-link>
            <img class="img-play" src="@/assets/img/banner/play.svg" />
            <img class="img-group" src="@/assets/img/banner/group.webp" />
            <img class="img-gold" src="@/assets/img/banner/gold.webp" />
            <button class="btn-play">Play Now</button>
            <img class="img-desktop" src="@/assets/img/banner/banner.webp" />
            <img class="img-mobile" src="@/assets/img/banner/banner-mobile.webp" />
          </div>
        </div>

        <a class="prev" v-on:click="plusSlides(-1)">❮</a>
        <a class="next" v-on:click="plusSlides(1)">❯</a>
        <div class="dots">
          <span class="dot" v-on:click="currentSlide(1)"></span>
          <span class="dot" v-on:click="currentSlide(2)"></span>

        </div>
      </div> -->

      <div class="home-games">
        <div class="games-title">
          <div class="title-element"><svg xmlns="http://www.w3.org/2000/svg" width="29" height="24" viewBox="0 0 29 24"
              fill="none">
              <g filter="url(#filter0_d_2077_194)">
                <path fill-rule="evenodd" clip-rule="evenodd"
                  d="M11.5606 13.2033C11.8904 12.5437 12.5645 12.1271 13.302 12.1271H15.3426C16.0801 12.1271 16.7542 12.5437 17.084 13.2033C17.4425 13.9214 18.0423 14.4904 18.7783 14.8105C19.5143 15.1307 20.3395 15.1815 21.1092 14.9541C21.879 14.7267 22.5441 14.2356 22.9879 13.5669C23.4318 12.8982 23.6261 12.0946 23.5368 11.297L22.9142 5.70687C22.7935 4.61948 22.2762 3.61474 21.4612 2.88481C20.6462 2.15488 19.5908 1.75099 18.4967 1.75038H10.1509C9.05629 1.75026 8.00011 2.15383 7.1845 2.88382C6.36908 3.61366 5.85057 4.61925 5.72965 5.70687L5.10779 11.297C5.01848 12.0946 5.21279 12.8982 5.65667 13.5669C6.10055 14.2356 6.76566 14.7267 7.53538 14.9541C8.3051 15.1815 9.13031 15.1307 9.86631 14.8105C10.6023 14.4904 11.2021 13.9214 11.5606 13.2033ZM8.7011 6.2598C8.45537 6.2598 8.21972 6.35741 8.04597 6.53116C7.87222 6.70491 7.7746 6.94057 7.7746 7.18629C7.7746 7.43201 7.87222 7.66767 8.04597 7.84142C8.21972 8.01517 8.45537 8.11278 8.7011 8.11278C9.14401 8.11278 9.50455 8.47184 9.50455 8.91475C9.50455 9.16048 9.60216 9.39613 9.77591 9.56988C9.94966 9.74364 10.1853 9.84125 10.431 9.84125C10.6768 9.84125 10.9124 9.74364 11.0862 9.56988C11.2599 9.39613 11.3575 9.16048 11.3575 8.91475C11.3575 8.47184 11.7181 8.11278 12.161 8.11278C12.4067 8.11278 12.6424 8.01517 12.8161 7.84142C12.9899 7.66767 13.0875 7.43201 13.0875 7.18629C13.0875 6.94057 12.9899 6.70491 12.8161 6.53116C12.6424 6.35741 12.4067 6.2598 12.161 6.2598C11.7173 6.2598 11.3575 5.90008 11.3575 5.45635C11.3575 4.94492 10.9425 4.52985 10.431 4.52985C9.91962 4.52985 9.50455 4.94492 9.50455 5.45635C9.50455 5.90008 9.14483 6.2598 8.7011 6.2598ZM18.335 8.76791C18.1613 8.94166 17.9256 9.03928 17.6799 9.03928C17.4342 9.03928 17.1985 8.94166 17.0248 8.76791C16.851 8.59416 16.7534 8.3585 16.7534 8.11278C16.7534 7.86706 16.851 7.63141 17.0248 7.45765C17.1985 7.2839 17.4342 7.18629 17.6799 7.18629C17.9256 7.18629 18.1613 7.2839 18.335 7.45765C18.5088 7.63141 18.6064 7.86706 18.6064 8.11278C18.6064 8.3585 18.5088 8.59416 18.335 8.76791ZM20.1895 6.47021C20.3633 6.29646 20.4609 6.0608 20.4609 5.81508C20.4609 5.56936 20.3633 5.33371 20.1895 5.15995C20.0158 4.9862 19.7801 4.88859 19.5344 4.88859C19.2887 4.88859 19.053 4.9862 18.8793 5.15995C18.7055 5.33371 18.6079 5.56936 18.6079 5.81508C18.6079 6.0608 18.7055 6.29646 18.8793 6.47021C19.053 6.64396 19.2887 6.74158 19.5344 6.74158C19.7801 6.74158 20.0158 6.64396 20.1895 6.47021Z"
                  fill="#9D6B26
" />
                <path fill-rule="evenodd" clip-rule="evenodd"
                  d="M6.45986 2.0742C4.94588 3.42926 4.71974 5.63356 4.4681 7.64974L4.02792 11.1765C3.91034 12.2276 4.16647 13.2866 4.75141 14.1678C5.33644 15.0491 6.21305 15.6964 7.22754 15.9961C8.24203 16.2958 9.32964 16.2288 10.2997 15.8069C11.2697 15.385 12.0603 14.6351 12.5328 13.6886C12.6783 13.3975 12.9758 13.2136 13.3013 13.2136H15.3433C15.6688 13.2136 15.9663 13.3975 16.1118 13.6886C16.5843 14.6351 17.3749 15.385 18.3449 15.8069C19.315 16.2288 20.4026 16.2958 21.4171 15.9961C22.4316 15.6964 23.3082 15.0491 23.8932 14.1678C24.4782 13.2865 24.7343 12.2273 24.6166 11.176L23.9941 5.5866C23.8438 4.23368 23.2001 2.98361 22.1861 2.07543C21.172 1.16716 19.8581 0.664583 18.4967 0.663818H10.1509C8.78889 0.663703 7.47471 1.16587 6.45986 2.0742ZM13.302 12.1271C12.5645 12.1271 11.8904 12.5437 11.5606 13.2033C11.2021 13.9214 10.6023 14.4904 9.86631 14.8105C9.13031 15.1307 8.3051 15.1815 7.53538 14.9541C6.76566 14.7267 6.10055 14.2356 5.65667 13.5669C5.21279 12.8982 5.01848 12.0946 5.10779 11.297L5.72965 5.70687C5.85057 4.61925 6.36908 3.61366 7.1845 2.88382C8.00011 2.15383 9.05629 1.75026 10.1509 1.75038H18.4967C19.5908 1.75099 20.6462 2.15488 21.4612 2.88481C22.2762 3.61474 22.7935 4.61948 22.9142 5.70687L23.5368 11.297C23.6261 12.0946 23.4318 12.8982 22.9879 13.5669C22.5441 14.2356 21.879 14.7267 21.1092 14.9541C20.3395 15.1815 19.5143 15.1307 18.7783 14.8105C18.0423 14.4904 17.4425 13.9214 17.084 13.2033C16.7542 12.5437 16.0801 12.1271 15.3426 12.1271H13.302Z"
                  fill="#9D6B26" />
              </g>
              <defs>
                <filter id="filter0_d_2077_194" x="0.166884" y="0.663818" width="28.3108" height="23.1831"
                  filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                  <feFlood flood-opacity="0" result="BackgroundImageFix" />
                  <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha" />
                  <feOffset dy="3.83312" />
                  <feGaussianBlur stdDeviation="1.91656" />
                  <feComposite in2="hardAlpha" operator="out" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.23 0" />
                  <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2077_194" />
                  <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2077_194" result="shape" />
                </filter>
              </defs>
            </svg>
            <div><span>OUR </span><span style="color: #9D6B26">GAMES</span></div>
          </div>

          <!-- <div class="games-title-line"></div> -->
          <div class="button-group">
            <button v-on:click="buttonPrev()" class="scroll-button button-prev"><svg fill="#1A6738" height="64px"
                width="64px" version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-51.2 -51.2 614.40 614.40" xml:space="preserve"
                stroke="#151B21" stroke-width="0.00512" transform="matrix(-1, 0, 0, 1, 0, 0)">
                <g id="SVGRepo_bgCarrier" stroke-width="0" transform="translate(0,0), scale(1)"></g>
                <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC"
                  stroke-width="3.072"></g>
                <g id="SVGRepo_iconCarrier">
                  <g>
                    <g>
                      <path
                        d="M256,0C114.837,0,0,114.837,0,256s114.837,256,256,256s256-114.837,256-256S397.163,0,256,0z M335.083,271.083 L228.416,377.749c-4.16,4.16-9.621,6.251-15.083,6.251c-5.461,0-10.923-2.091-15.083-6.251c-8.341-8.341-8.341-21.824,0-30.165 L289.835,256l-91.584-91.584c-8.341-8.341-8.341-21.824,0-30.165s21.824-8.341,30.165,0l106.667,106.667 C343.424,249.259,343.424,262.741,335.083,271.083z">
                      </path>
                    </g>
                  </g>
                </g>
              </svg>

            </button>
            <button v-on:click="buttonNext()" class="scroll-button button-next">
              <svg fill="#1A6738" height="64px" width="64px" version="1.1" id="Layer_1"
                xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="-51.2 -51.2 614.40 614.40" xml:space="preserve" stroke="#151B21" stroke-width="0.00512">
                <g id="SVGRepo_bgCarrier" stroke-width="0" transform="translate(0,0), scale(1)"></g>
                <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round" stroke="#CCCCCC"
                  stroke-width="3.072"></g>
                <g id="SVGRepo_iconCarrier">
                  <g>
                    <g>
                      <path
                        d="M256,0C114.837,0,0,114.837,0,256s114.837,256,256,256s256-114.837,256-256S397.163,0,256,0z M335.083,271.083 L228.416,377.749c-4.16,4.16-9.621,6.251-15.083,6.251c-5.461,0-10.923-2.091-15.083-6.251c-8.341-8.341-8.341-21.824,0-30.165 L289.835,256l-91.584-91.584c-8.341-8.341-8.341-21.824,0-30.165s21.824-8.341,30.165,0l106.667,106.667 C343.424,249.259,343.424,262.741,335.083,271.083z">
                      </path>
                    </g>
                  </g>
                </g>
              </svg>
            </button>
          </div>
        </div>

        <div class="games-list">
          <div class="games-stack">
            <HomeGameElement game="Case Battles" imgSrc="casebattles.webp" />
            <!-- <HomeGameElement game="Upgrader" imgSrc="upgrader.webp" /> -->
            <HomeGameElement game="Cases" imgSrc="cases.webp" />
            <HomeGameElement game="Crash" imgSrc="crash.webp" />
            <HomeGameElement game="Roulette" imgSrc="roulette.webp" />
            <HomeGameElement game="Blackjack" imgSrc="blackjack.webp" />
            <HomeGameElement game="Slide" imgSrc="slide.webp" />
            <HomeGameElement game="Mines" imgSrc="mines.webp" />
            <HomeGameElement game="Towers" imgSrc="towers.webp" />
            <HomeGameElement game="Plinko" imgSrc="plinko.webp" />
          </div>

        </div>
      </div>
      <!-- <div class="home-banner">
        <HomeBannerAffiliate />
        <HomeBannerRewards />
      </div> -->
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";
import Bets from "@/components/bets/Bets";
import HomeBannerAffiliate from "@/components/home/HomeBannerAffiliate";
import HomeBannerRewards from "@/components/home/HomeBannerRewards";
import HomeGameElement from "@/components/home/HomeGameElement";

export default {
  name: "Home",
  metaInfo: {
    title: "Luxbyt | The official casino",
  },
  components: {
    Bets,
    HomeBannerAffiliate,
    HomeBannerRewards,
    HomeGameElement,
  },
  data() {
    return {
      slideIndex: 1,  // Add your data properties here
      buttonStyle: {},
      // Button coordinates from Windows Paint (in original image pixels)
      // Left-top: 48, 220px | Right-bottom: 377, 288px
      buttonImageCoords: {
        left: 48,
        top: 220,
        width: 377 - 48,  // 329px
        height: 288 - 220 // 68px
      }
    };
  },

  methods: {
    ...mapActions({
      modalsSetShow: "modalsSetShow",
      modalsSetData: "modalsSetData"
    }),
    openRegisterModal() {
      this.modalsSetData({ initialTab: "register" });
      this.modalsSetShow("Login");
    },
    calculateButtonPosition() {
      // Wait for next tick to ensure images are rendered
      this.$nextTick(() => {
        const isMobile = window.innerWidth <= 768;
        const bannerImg = isMobile ? this.$refs.bannerMobile : this.$refs.bannerDesktop;
        
        if (!bannerImg || !bannerImg.complete) {
          // Image not loaded yet, try again after a short delay
          setTimeout(() => this.calculateButtonPosition(), 100);
          return;
        }
        
        // Get the actual rendered image dimensions
        const renderedWidth = bannerImg.offsetWidth;
        const renderedHeight = bannerImg.offsetHeight;
        
        // Get the natural (original) image dimensions
        const naturalWidth = bannerImg.naturalWidth;
        const naturalHeight = bannerImg.naturalHeight;
        
        if (naturalWidth === 0 || naturalHeight === 0) {
          // Image dimensions not available yet
          return;
        }
        
        // Calculate scale factors
        const scaleX = renderedWidth / naturalWidth;
        const scaleY = renderedHeight / naturalHeight;
        
        // Apply coordinates from Windows Paint (48, 220) to (377, 288)
        // and scale them to match the rendered image size
        const left = this.buttonImageCoords.left * scaleX;
        const top = this.buttonImageCoords.top * scaleY;
        const width = this.buttonImageCoords.width * scaleX;
        const height = this.buttonImageCoords.height * scaleY;
        
        this.buttonStyle = {
          left: `${left}px`,
          top: `${top}px`,
          width: `${width}px`,
          height: `${height}px`
        };
      });
    },
    buttonPrev() {
      const gamesList = document.querySelector('.games-list');
      const listItem = gamesList.querySelector('.home-game-element'); // Assuming `.game-item` is your inner list element class
      const itemWidth = listItem.offsetWidth;

      gamesList.scrollBy({
        top: 0,
        left: -3 * itemWidth - 30,   // Scroll to the left by twice the item width
        behavior: 'smooth'      // Enable smooth scrolling
      });
    },
    buttonNext() {
      const gamesList = document.querySelector('.games-list');
      const listItem = gamesList.querySelector('.home-game-element'); // Assuming `.game-item` is your inner list element class
      const itemWidth = listItem.offsetWidth;
      // gamesList.scrollBy(itemWidth + 20, 0);
      gamesList.scrollBy({
        top: 0,
        left: 3 * itemWidth + 30,   // Scroll to the left by twice the item width
        behavior: 'smooth'      // Enable smooth scrolling
      });


    },
    plusSlides(n) {
      this.showSlides(this.slideIndex += n);
    },


    currentSlide(n) {
      this.showSlides(this.slideIndex = n);
    },

    showSlides(n) {
      let i;
      let slides = document.getElementsByClassName("mySlides");
      let dots = document.getElementsByClassName("dot");
      if (n > slides.length) { this.slideIndex = 1 }
      if (n < 1) { this.slideIndex = slides.length }
      for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
      }
      for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
      }
      if (slides[this.slideIndex - 1]) slides[this.slideIndex - 1].style.display = "grid";
      if (dots[this.slideIndex - 1]) dots[this.slideIndex - 1].className += " active";
    }
  },
  mounted() {
    // Calculate button position on mount
    this.calculateButtonPosition();
    
    // Recalculate on window resize
    window.addEventListener('resize', this.calculateButtonPosition);
    
    const gamesList = document.querySelector('.games-list');

    // Clone items for seamless scroll
    const originalItems = gamesList.querySelectorAll('.home-game-element');
    originalItems.forEach(item => {
      const clone = item.cloneNode(true);
      gamesList.firstChild.appendChild(clone);
    });

    const itemWidth = originalItems[0].offsetWidth;
    const itemMargin = 25; // Adjust if you have margin between items
    const scrollStep = itemWidth + itemMargin;

    let scrollPos = 0;
    let resetPoint = scrollStep * (originalItems.length); // Adjust the number of items to scroll before resetting

    function scrollContent() {
      scrollPos += scrollStep;

      if (scrollPos >= resetPoint) {
        // Instantly reset scroll without smooth behavior
        gamesList.scrollLeft = 0;
        scrollPos = 0;
      } else {
        gamesList.scrollBy({
          left: 3 * scrollStep,
          behavior: 'smooth'
        });
      }
    };
    this.showSlides(this.slideIndex);
    setTimeout(() => {
      setInterval(scrollContent, 3000); // Start scrolling after a small delay
      setInterval(() => this.plusSlides(1), 10000);
    }, 2000);  // Adjust this value if needed to give enough time for the items to load

  },
  beforeDestroy() {
    // Clean up event listener
    window.removeEventListener('resize', this.calculateButtonPosition);
  }
};
</script>

<style scoped>
.home {
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* padding: 70px 0px; */

  justify-content: center;
}

.home .home-main {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;

  align-items: center;
  /* padding-top: 10px; */
  /* padding-bottom: 20px;
    background: url('~@/assets/img/background.png'); */
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  /* mix-blend-mode; */
}

.home-main .new-banner {
  width: 100%;
  position: relative;

}

.home-main .new-banner img {
  width: 100%;
  position: relative;
  border-radius: 10px;
}

.home-main .new-banner .summer-banner-mobile {
  display: none;
}

.home-main .new-banner .summer-banner-desktop {
  display: block;
}

.banner-register-button {
  position: absolute;
  /* Coordinates are set dynamically via :style binding */
  /* Adjust buttonCoordinates in data() for exact positioning */
  cursor: pointer;
  z-index: 20;
  border-radius: 8px;
  transition: background-color 0.2s ease;
}

.banner-register-button:hover {
  background-color: #9D6B261A;
}

.banner-promo-text {
  display: none;
}

/* Slideshow container */
.home .home-main .slideshow-container {
  width: 100%;
  position: relative;
}

.home .home-main .mySlides {
  display: none;
}

/* Position the "next button" to the right */
.home .home-main .next {
  right: 0;
  border-radius: 3px 0 0 3px;
}


/* Next & previous buttons */
.home .home-main .prev,
.home .home-main .next {
  cursor: pointer;
  position: absolute;
  top: 50%;
  width: auto;
  padding: 16px;
  margin-top: -30px;
  color: white;
  font-weight: bold;
  font-size: 18px;
  transition: 0.6s ease;
  border-radius: 0 3px 3px 0;
  user-select: none;
  z-index: 3;
}

/* On hover, add a black background color with a little bit see-through */
.home .home-main .prev:hover,
.home .home-main .next:hover {
  background-color: #0000006E;
}

/* The dots/bullets/indicators */
.home .home-main .dots {
  position: absolute;
  left: calc(50% - 61.5px);
  bottom: 35px;
  text-align: center;
  gap: 3px;
  display: flex;
  justify-content: center;
}

.home .home-main .dot {
  cursor: pointer;
  height: 8px;
  width: 32px;
  margin: 0 2px;
  background-color: #5f5d5d;
  box-shadow: 0px 1px 5px 2px #00000060;
  border-radius: 4px;
  display: inline-block;
  transition: width 1s ease;
  transition: background-color 0.6s ease;

}

.home .home-main .active {
  background-color: #57acbb;
  width: 80px;
}

.home .home-main .dot:hover {
  background-color: #828788;
}

/* Fading animation */
.home .home-main .fade {
  animation-name: fade;
  animation-duration: 2s;
}

@keyframes fade {
  from {
    opacity: .4;
    left: 100%;
  }

  to {
    left: 0;
    opacity: 1
  }
}

.home .home-info {
  width: 100%;
  padding-bottom: 70px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.home .home-main .home-banner-container {
  width: 100%;
  display: flex;
}

.home .home-main .home-banner-back,
.home .home-main .home-banner-back-2 {
  /* display: flex; */
  width: 100%;
  height: 350px !important;
  align-self: center;
  align-items: center;
  background: url("~@/assets/img/banner/banner.webp");
  /* , radial-gradient(ellipse closest-side at 70% 50%, #f5fbff88, #0E1318 110%); */
  background-size: cover;
  /* background-blend-mode: overlay; */
  border-radius: 10px;
  margin-top: 20px;
  margin-bottom: 20px;
  display: grid;
  grid-template-rows: 0.3fr 0.4fr 0.3fr;
  padding: 60px 40px;
  gap: 15px;
  overflow: auto;
  position: relative;
}


.home .home-main .home-banner-back img.img-casino {
  height: 50px;
  grid-column: 1/2;
  grid-row: 1/2;
  z-index: 1;
}

.home .home-main .home-banner-back-2 div.race-title {
  font-family: Carattere;
  font-style: normal;
  font-weight: 700;
  font-size: 50px;
  color: #9D6B26;
  -webkit-text-stroke-width: 0.01px;
  -webkit-text-stroke-color: rgb(40, 46, 8);
  animation: glow 1s ease-in-out infinite alternate;
  width: 450px;
  grid-column: 1/2;
  grid-row: 1/2;
  z-index: 1;
}

.home .home-main .home-banner-back div.race-casino,
.home .home-main .home-banner-back-2 div.race-casino {
  font-style: normal;
  font-weight: 700;

  line-height: 80px;
  font-size: 110px;
  color: #ffffff;
  margin: 0;
  grid-row: 2/2;
  z-index: 1;
  padding: 0px;
}



@keyframes glow {
  from {
    text-shadow: 0 0 10px #fff, 0 0 20px #fff, 0 0 30px #7B7404, 0 0 40px #8d8405, 0 0 50px #978e06, 0 0 60px #7b7304b9, 0 0 70px #7b7304a1;
  }

  to {
    text-shadow: 0 0 20px #fff, 0 0 30px #7B7404, 0 0 40px #8d8405, 0 0 50px #978e06, 0 0 60px #7b7304b9, 0 0 70px #7b7304a1;
  
  }
}


.home .home-main .home-banner-back img.img-play {
  max-width: 500px;
  object-fit: cover;
  grid-column: 1/2;
  grid-row: 3/3;
  z-index: 1;
}

.home .home-main .home-banner-back-2 a.race-text {
  max-width: 600px;
  color: #eee;
  line-height: 50px;
  font-weight: 700px;
  grid-column: 1/2;
  grid-row: 3/3;
  z-index: 1;
  font-size: 50px;
  font-style: italic;
}

.home .home-main .home-banner-back button.btn-play,
.home .home-main .home-banner-back-2 button.btn-play {

  object-fit: cover;
  grid-column: 1/2;
  grid-row: 4/4;

  position: absolute;
  width: 250px;
  height: 60px;
  border: #fff 2px solid;
  border-radius: 10px;
  background: radial-gradient(91.22% 93.4% at 54.83% 50.06%, #9D6B26 0%, #9D6B26 100%);

  z-index: 1;
}

.home .home-main .home-banner-back img.img-gold,
.home .home-main .home-banner-back-2 img.img-gold {
  position: absolute;
  bottom: 0px;
  right: 230px;
  max-width: 400px;
  object-fit: cover;
  grid-column: 2/2;
  grid-row: span 2;
  z-index: 0;
}

.home .home-main .home-banner-back img.img-group,
.home .home-main .home-banner-back-2 img.img-group {
  position: absolute;
  bottom: 0px;
  right: 30px;
  max-width: 400px;
  object-fit: cover;
  grid-column: 2/2;
  grid-row: span 2;
  z-index: 0;
}

.home .home-main .home-banner-back img.img-desktop {
  width: 100%;
  height: 100%;
  background-size: cover;
  border-radius: 5px;
}

.home .home-main .home-banner-back img.img-mobile {
  display: none;
}

.home .home-main .home-banner {
  /* width: 1300px; */
  display: flex;
  width: 100%;
  column-gap: 15px;
  /* flex-wrap: wrap; */
  margin-top: 22px;
}

.home .home-main .home-games {
  width: 100%;
  margin-top: 30px;
  position: relative;
  /* padding-top: 20px; */
  /* border-top: 1px solid #20252d; */
}

.home .home-main .games-title {
  display: flex;

  justify-content: space-between;
  align-items: center;
  font-size: 18px;
  font-weight: 600;
  color: #fff;
}

.home .home-main .games-title .title-element {
  display: flex;
  align-items: center;

}

.home .home-main .games-title svg {
  margin-right: 7px;
  margin-top: 5px;
}

.home .home-main .games-title .games-title-line {
  flex: 1 1;
  height: 3px;
  background-image: #9D6B26;
  margin-left: 40px;
}

.home .home-main .games-title .button-group {
  display: flex;
  gap: 10px;
  margin-left: 20px;
  align-self: center;
  align-items: center;
}

.home .home-main button.scroll-button {

  border: none;
  color: #fff;
  font-size: 20px;
  object-fit: fill;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  z-index: 1;
  /* opacity: 0.7; */
  /* transform: translateY(-50%); */
  transition: all 0.3s ease;
}

.home .home-main button.scroll-button svg {
  width: 40px;
  height: 40px;
  margin-right: 0;
  margin-top: 0;
  fill: #9D6B26a8;
}

.home .home-main button.scroll-button:hover svg {
  opacity: 1;
  fill: #9D6B26;
  transition: 2ms linear;
}

.home .home-main .games-list {
  margin-top: 10px;
  justify-self: center;
  width: 100%;
  padding: 10px 0px;
  display: flex;
  overflow-x: scroll;
  position: relative;
}

.home .home-main .games-stack {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: 12%;
  top: 0px;
  left: 0px;
  /* grid-template-columns: repeat(6, minmax(100px, 250px)); */
  gap: 25px;
  z-index: -0;
  transition: transform 0.3s ease;

}



@container main (max-width: 1350px) {
  .home .home-main {
    padding: 10px 10px;
  }

  .home .home-info {
    width: 100%;
    padding-left: 10px;
    padding-right: 10px;
    padding-bottom: 10px;
  }

  .home .home-main .home-banner-container {
    display: flex;
    flex-wrap: wrap;
  }

  .home .home-main .home-banner-back {
    width: 100%;
    height: auto;
  }

  .home .home-main .home-banner {
    display: flex;
    width: 100%;

    padding: 0%;
    padding-top: 20px;
  }

  .home .home-main .home-games {
    width: 100%;
  }
}

@container main (max-width: 1024px) {

  .home .home-main .home-banner-back,
  .home .home-main .home-banner-back-2 {
    margin-top: 10px;
    margin-bottom: 20px;
  }

  .home .home-main .home-banner-back-2::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;

    backdrop-filter: blur(2px);
  }

  .home .home-main .home-banner-back img.img-gold {

    opacity: 0.5;

  }

  .home .home-main .home-banner-back img.img-group {

    opacity: 0.5;

  }
}

@container main (max-width: 768px) {
  .home .home-main {
    width: 100%;
  }

  .home .home-main .home-banner-back,
  .home .home-main .home-banner-back-2 {
    width: 100%;
    height: min(100%, 30vh);
    height: 300px !important;
    border-radius: 10px;
    /* padding-left: 20px;
    padding-right: 20px; */
    /* padding-top: 50px;
    padding-bottom: 50px; */
  }

  .home .home-main .home-banner-back img.img-casino {
    height: 30px;
    grid-column: 1/1;
    grid-row: 1/2;
    z-index: 1;
  }

  .home .home-main .home-banner-back-2 div.race-title {
    font-family: Carattere;
    font-style: normal;
    font-weight: 700;
    font-size: 40px;
    line-height: 30px;
    color: #9D6B26;
    -webkit-text-stroke-width: 0.01px;
    -webkit-text-stroke-color: rgb(40, 46, 8);
    animation: glow 1s ease-in-out infinite alternate;
    width: 450px;
    grid-column: 1/2;
    grid-row: 1/2;
    z-index: 1;
  }

  .home .home-main .home-banner-back div.race-casino,
  .home .home-main .home-banner-back-2 div.race-casino {

    max-width: min(100%, 350px);
    width: 100%;
    line-height: 80px;
    font-size: 55px;
    color: #ffffff;
    margin: 0;
    z-index: 1;
    padding: 0px;


  }

  .home .home-main .home-banner-back-2 a.race-text {
    max-width: 100%;
    overflow: hidden;
    color: #eee;
    font-weight: 700px;
    grid-column: 1/2;
    grid-row: 3/3;
    z-index: 1;
    line-height: 30px;
    font-size: 30px;
    font-style: italic;
  }

  .home .home-main .home-banner-back img.img-play,
  .home .home-main .home-banner-back-2 img.img-play {

    height: 20px;
    object-fit: cover;
    grid-column: 1/2;
    grid-row: 3/3;
  }

  .home .home-main .home-banner-back img.img-gold {
    position: absolute;
    bottom: 0px;
    right: 100px;
    /* max-width: 250px; */
    object-fit: cover;
    grid-column: 2/2;
    grid-row: span 2;
    opacity: 0.5;
    z-index: 0;
  }

  .home .home-main .home-banner-back img.img-group {
    position: absolute;
    bottom: 0px;
    right: 30px;
    /* max-width: 250px; */
    object-fit: cover;
    grid-column: 2/2;
    grid-row: span 2;
    opacity: 0.5;
    z-index: 0;
  }

  /* .home .home-main .home-banner-back img.img-desktop {
    display: none;
  } */

  .home .home-main .home-banner-back img.img-mobile {
    display: flex;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    border-radius: 5px;
    width: 100%;
  }

  .home .home-main .home-banner {
    flex-direction: column;
  }

  .home .home-main .home-banner {
    padding: 0%;
  }
}

/* @container main (max-width: 1200px) {
  .home .home-main .games-list {
    grid-template-columns: repeat(8, minmax(100px, 250px));
  }
}

@container main (max-width: 1150px) {
  .home .home-main .games-list {
    grid-template-columns: repeat(7, minmax(100px, 250px));
  }
} */

@container main (max-width: 1024px) {
  .home .home-main .games-stack {
    grid-auto-columns: 15%;
    gap: 20px;
  }
}

/* @container main (max-width: 768px) {
  .home .home-main .games-list {
    grid-template-columns: repeat(5, minmax(100px, 250px));
  }
} */

@container main (max-width: 768px) {

  .home .home-main .games-stack {

    /* grid-template-columns: repeat(4, minmax(100px, 250px)); */
    grid-auto-columns: 20%;
    gap: 15px;
  }

}

@container main (max-width: 640px) {
  .home .home-main .games-stack {
    grid-auto-columns: 25%;
    gap: 10px;
    /* grid-template-columns: repeat(3, minmax(100px, 250px)); */
  }

  .home .home-main .home-banner-back-2::before {

    backdrop-filter: blur(5px);
  }
}

@container main (max-width: 550px) {
  .home .home-main .games-stack {
    grid-auto-columns: 30%;
    gap: 10px;
    /* grid-template-columns: repeat(3, minmax(100px, 250px)); */
  }
}

@media (max-width: 768px) {
  .home-main .new-banner {
    width: 100%;
    height: auto;
    overflow: hidden;
    border-radius: 10px;
  }

  .home-main .new-banner .summer-banner-desktop {
    display: none;
  }

  .home-main .new-banner .summer-banner-mobile {
    display: block;
  }

  .home-main .new-banner img {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 10px;
  }

  .banner-promo-text {
    display: block;
    position: absolute;
    bottom: 10px;
    left: 0;
    right: 0;
    text-align: center;
    color: #9D6B26;
    font-size: 20px;
    font-weight: 700;
    text-shadow: 2px 2px 6px #000000E6, 0 0 10px #000000CC;
    padding: 0 15px;
    z-index: 10;
  }

  /* Button coordinates are handled dynamically via calculateButtonPosition() */
}
</style>
