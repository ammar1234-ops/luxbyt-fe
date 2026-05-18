<template>
  <div class="blackjack-card" v-bind:class="[
    { 'card-hidden': card.rank === 'hidden' },
    'card-' + card.suit,
  ]">
    <div class="card-inner">
      <div class="inner-front" v-if="card.rank !== 'hidden'">
        <img v-bind:src="require('@/assets/img/blackjack/cards/' +
          card.rank.toLowerCase() +
          '_' +
          card.suit +
          '.jpg')
          " alt="blackjack-logo" class="card-image" />
        <div class="card-face">
          <div class="face-rank">{{ card.rank }}</div>
          <div class="face-suit-small">{{ suitSymbol }}</div>
          <div class="face-suit-large">{{ suitSymbol }}</div>
        </div>
      </div>
      <div class="inner-back">
        <img src="@/assets/img/blackjack/cards/back.webp" alt="blackjack-logo" class="back-image" />
        <div class="back-pattern"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  name: "BlackjackCard",
  props: ["card"],
  computed: {
    ...mapGetters(["soundBlackjack", "soundVolume", "soundCard"]),
    suitSymbol() {
      const map = {
        heart: "♥",
        diamond: "♦",
        club: "♣",
        spade: "♠",
      };
      return map[this.card.suit] || "";
    },
  },
  mounted() {
    if (this.soundBlackjack !== 1 || this.soundVolume <= 0) return;
    try {
      const audio = this.soundCard.cloneNode();
      audio.volume = this.soundVolume;
      audio.play().catch(() => { /* autoplay blocked, ignore */ });
    } catch (err) { /* ignore */ }
  },
};
</script>

<style scoped>
/* Base — flip-animation perspective applies to both mobile and desktop */
.blackjack-card {
  perspective: 1000px;
}

@container main (min-width: 769px) {
  /* Desktop — flat fan inside seat/dealer NeonCards.
     Width/height driven by --bjc-w/h so the parent (seat or dealer) sizes them. */
  .blackjack-card {
    width: var(--bjc-w, 30px);
    height: var(--bjc-h, 42px);
    position: relative;
    flex-shrink: 0;
  }

  .single-cards .blackjack-card + .blackjack-card,
  .left-cards .blackjack-card + .blackjack-card,
  .right-cards .blackjack-card + .blackjack-card,
  .dealer-cards .blackjack-card + .blackjack-card {
    margin-left: calc(var(--bjc-w, 30px) * -0.55);
  }

  .single-cards .blackjack-card:nth-child(1),
  .left-cards .blackjack-card:nth-child(1),
  .right-cards .blackjack-card:nth-child(1),
  .dealer-cards .blackjack-card:nth-child(1) {
    transform: rotate(-2deg);
  }
  .single-cards .blackjack-card:nth-child(2),
  .left-cards .blackjack-card:nth-child(2),
  .right-cards .blackjack-card:nth-child(2),
  .dealer-cards .blackjack-card:nth-child(2) {
    transform: rotate(2deg);
  }
  .single-cards .blackjack-card:nth-child(3),
  .left-cards .blackjack-card:nth-child(3),
  .right-cards .blackjack-card:nth-child(3),
  .dealer-cards .blackjack-card:nth-child(3) {
    transform: rotate(6deg);
  }
  .single-cards .blackjack-card:nth-child(4),
  .left-cards .blackjack-card:nth-child(4),
  .right-cards .blackjack-card:nth-child(4),
  .dealer-cards .blackjack-card:nth-child(4) {
    transform: rotate(10deg);
  }
  .single-cards .blackjack-card:nth-child(5),
  .left-cards .blackjack-card:nth-child(5),
  .right-cards .blackjack-card:nth-child(5),
  .dealer-cards .blackjack-card:nth-child(5) {
    transform: rotate(14deg);
  }
  .single-cards .blackjack-card:nth-child(6),
  .left-cards .blackjack-card:nth-child(6),
  .right-cards .blackjack-card:nth-child(6),
  .dealer-cards .blackjack-card:nth-child(6) {
    transform: rotate(18deg);
  }

  /* Dealer cards a touch larger than seat cards on desktop */
  .game-dealer .blackjack-card {
    width: 44px;
    height: 62px;
  }
  .game-dealer .dealer-cards .blackjack-card + .blackjack-card {
    margin-left: -22px;
  }
}

.blackjack-card.card-club,
.blackjack-card.card-spade {
  color: #000000;
}

.blackjack-card.card-heart,
.blackjack-card.card-diamond {
  color: #db3d2e;
}

.blackjack-card .card-inner {
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  animation: dealcard-dealer 0.6s linear forwards;
}

.blackjack-card.card-hidden .card-inner {
  transform: rotateY(-180deg);
  animation: none;
}

.blackjack-card .inner-front,
.blackjack-card .inner-back {
  width: 100%;
  height: 100%;
  position: absolute;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
}

.blackjack-card .inner-front {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 5px;
  border-radius: 5px;
  background: #ebe9e6;
  filter: drop-shadow(0px 4px 8px #00000026);
  transition: all 0.3s;
}

.blackjack-card.card-hidden .inner-front {
  display: none;
}

.blackjack-card .inner-front .card-image {
  height: 100%;
  border-radius: 5px;
  transition: opacity 0.3s ease;
}

.blackjack-card .card-face {
  display: none;
}

.game-completed .blackjack-card .inner-front .card-image,
.game-completed .blackjack-card .card-face {
  opacity: 0.5;
}

.blackjack-card .inner-back {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  transform: rotateY(-180deg);
  background: linear-gradient(180deg, #212335 0%, #31355a 100%);
  filter: drop-shadow(0px 4px 8px #00000026);
}

.blackjack-game .inner-back .back-image {
  height: 100%;
  border-radius: 5px;
}

.blackjack-card .inner-back .back-pattern {
  display: none;
}

@keyframes dealcard-dealer {
  0% {
    transform: rotateY(-180deg);
  }

  50% {
    transform: rotateY(-180deg);
  }

  100% {
    transform: rotateY(0deg);
  }
}

/* ===== Mobile: neon redesign — CSS-drawn faces, no images ===== */
@container main (max-width: 768px) {
  .blackjack-card {
    width: var(--bjc-w, 28px);
    height: var(--bjc-h, 39px);
    position: relative;
    bottom: auto;
    left: auto;
    margin-left: 0;
    transform: rotate(0deg);
  }

  /* Overlap subsequent cards in a hand */
  .single-cards .blackjack-card + .blackjack-card,
  .left-cards .blackjack-card + .blackjack-card,
  .right-cards .blackjack-card + .blackjack-card,
  .dealer-cards .blackjack-card + .blackjack-card {
    margin-left: calc(var(--bjc-w, 28px) * -0.55);
  }

  /* Slight fan rotation per card */
  .single-cards .blackjack-card:nth-child(1),
  .left-cards .blackjack-card:nth-child(1),
  .right-cards .blackjack-card:nth-child(1),
  .dealer-cards .blackjack-card:nth-child(1) {
    transform: rotate(-2deg);
  }
  .single-cards .blackjack-card:nth-child(2),
  .left-cards .blackjack-card:nth-child(2),
  .right-cards .blackjack-card:nth-child(2),
  .dealer-cards .blackjack-card:nth-child(2) {
    transform: rotate(2deg);
    top: auto;
    bottom: auto;
    left: auto;
  }
  .single-cards .blackjack-card:nth-child(3),
  .left-cards .blackjack-card:nth-child(3),
  .right-cards .blackjack-card:nth-child(3),
  .dealer-cards .blackjack-card:nth-child(3) {
    transform: rotate(6deg);
    top: auto;
    bottom: auto;
    left: auto;
  }
  .single-cards .blackjack-card:nth-child(4),
  .left-cards .blackjack-card:nth-child(4),
  .right-cards .blackjack-card:nth-child(4),
  .dealer-cards .blackjack-card:nth-child(4) {
    transform: rotate(10deg);
    top: auto;
    bottom: auto;
    left: auto;
  }
  .single-cards .blackjack-card:nth-child(5),
  .left-cards .blackjack-card:nth-child(5),
  .right-cards .blackjack-card:nth-child(5),
  .dealer-cards .blackjack-card:nth-child(5) {
    transform: rotate(14deg);
    top: auto;
    bottom: auto;
    left: auto;
  }
  .single-cards .blackjack-card:nth-child(6),
  .left-cards .blackjack-card:nth-child(6),
  .right-cards .blackjack-card:nth-child(6),
  .dealer-cards .blackjack-card:nth-child(6) {
    transform: rotate(18deg);
    top: auto;
    bottom: auto;
    left: auto;
  }

  .left-cards .blackjack-card,
  .right-cards .blackjack-card {
    width: var(--bjc-w, 28px);
    height: var(--bjc-h, 39px);
  }

  /* Hide image; show CSS face */
  .blackjack-card .inner-front .card-image {
    display: none;
  }

  .blackjack-card .inner-front {
    padding: 3px 4px;
    border-radius: 5px;
    background: #f7f3ea;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.3);
    filter: none;
    overflow: hidden;
  }

  .blackjack-card .card-face {
    display: flex;
    flex-direction: column;
    position: relative;
    width: 100%;
    height: 100%;
    font-family: Georgia, "Times New Roman", serif;
    font-weight: 700;
    line-height: 1;
  }

  .blackjack-card.card-club .card-face,
  .blackjack-card.card-spade .card-face {
    color: #1a1a1a;
  }

  .blackjack-card.card-heart .card-face,
  .blackjack-card.card-diamond .card-face {
    color: #c43a3a;
  }

  .blackjack-card .face-rank {
    font-size: calc(var(--bjc-w, 28px) * 0.32);
  }

  .blackjack-card .face-suit-small {
    font-size: calc(var(--bjc-w, 28px) * 0.30);
    margin-top: 1px;
  }

  .blackjack-card .face-suit-large {
    position: absolute;
    right: 4px;
    bottom: 3px;
    font-size: calc(var(--bjc-w, 28px) * 0.40);
    opacity: 0.85;
  }

  /* Card back — neon diagonal stripes */
  .blackjack-card .inner-back {
    background: transparent;
    border: 1px solid color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent);
    border-radius: 5px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5),
      0 0 8px -2px color-mix(in srgb, var(--card-accent, #22e06a) 33%, transparent);
    filter: none;
  }

  .blackjack-card .inner-back .back-image {
    display: none;
  }

  .blackjack-card .inner-back .back-pattern {
    display: block;
    position: absolute;
    inset: 0;
    border-radius: 5px;
    background-image: repeating-linear-gradient(
      45deg,
      color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent) 0,
      color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent) 3px,
      color-mix(in srgb, var(--card-accent, #22e06a) 7%, transparent) 3px,
      color-mix(in srgb, var(--card-accent, #22e06a) 7%, transparent) 6px
    );
  }
}
</style>
