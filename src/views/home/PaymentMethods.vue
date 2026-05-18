<template>
  <section class="payment-strip">
    <div class="payment-icons">
      <img v-for="(p, i) in paymentIconsLoop" :key="`p-${i}`" :src="p.src" :alt="p.alt" loading="lazy" />
    </div>
    <!-- Mobile-only second row, scrolling right→left -->
    <div class="payment-icons payment-icons-reverse">
      <img v-for="(p, i) in paymentIconsLoop" :key="`pr-${i}`" :src="p.src" :alt="p.alt" loading="lazy" />
    </div>
  </section>
</template>

<script>
const cashier  = (name) => require(`@/assets/img/cashier/${name}`);
const platform = (name) => require(`@/assets/img/platforms/${name}`);

export default {
  name: "PaymentMethods",
  data() {
    return {
      paymentIcons: [
        { src: platform("cs2.png"),      alt: "CS2" },
        { src: platform("rust.png"),     alt: "Rust" },
        { src: platform("tf2.png"),      alt: "TF2" },
        { src: platform("dota2.png"),    alt: "Dota 2" },
        { src: cashier("bitcoin.png"),   alt: "Bitcoin" },
        { src: cashier("ethereum.webp"), alt: "Ethereum" },
        { src: cashier("litecoin.png"),  alt: "Litecoin" },
        { src: cashier("solana.png"),    alt: "Solana" },
        { src: cashier("dogecoin.png"),  alt: "Dogecoin" },
        { src: cashier("usdt.png"),      alt: "USDT" },
        { src: cashier("tron.png"),      alt: "Tron" },
      ],
    };
  },
  computed: {
    paymentIconsLoop() {
      return [...this.paymentIcons, ...this.paymentIcons];
    },
  },
};
</script>

<style scoped>
.payment-strip {
  background: rgba(0, 0, 0, 0.4);
  border-top: 1px solid var(--glass-border);
  border-bottom: 1px solid var(--glass-border);
  padding: 14px 0;
  margin-top: 50px;
  overflow: hidden;
  position: relative;
}

.payment-strip::before,
.payment-strip::after {
  content: '';
  position: absolute;
  top: 0;
  width: 150px;
  height: 100%;
  z-index: 2;
  pointer-events: none;
}

.payment-strip::before { left: 0;  background: linear-gradient(to right, var(--bg-dark), transparent); }
.payment-strip::after  { right: 0; background: linear-gradient(to left,  var(--bg-dark), transparent); }

.payment-icons {
  display: flex;
  align-items: center;
  gap: 60px;
  width: max-content;
  animation: payment-scroll 30s linear infinite;
  padding: 0 30px;
}

.payment-icons img {
  height: 22px;
  width: auto;
  filter: opacity(0.8);
  transition: all 0.3s ease;
}

.payment-icons:hover { animation-play-state: paused; }
.payment-icons img:hover { filter: opacity(1); transform: scale(1.1); }

/* Hidden by default; shown only on mobile as a second row going right→left */
.payment-icons-reverse {
  display: none;
}

@keyframes payment-scroll {
  0%   { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

@keyframes payment-scroll-reverse {
  0%   { transform: translateX(-50%); }
  100% { transform: translateX(0); }
}

@media (max-width: 768px) {
  /* Two-row payment strip: top row left→right, bottom row right→left */
  .payment-strip { padding: 10px 0; margin-top: 40px; display: flex; flex-direction: column; gap: 10px; }
  .payment-icons { gap: 40px; padding: 0 20px; }
  .payment-icons img { height: 18px; }
  .payment-icons-reverse {
    display: flex;
    animation: payment-scroll-reverse 30s linear infinite;
  }
}
</style>
