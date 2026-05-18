<template>
  <div class="blackjack-game" v-bind:class="`variant-${table.table % 4}`">
    <div class="game-table">
      <div class="table-felt"></div>
    </div>
    <div class="game-inner">
      <div v-if="table.game.state === 'created'" class="inner-created">
        <div class="pulse-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div class="created-msg">Waiting..</div>
        <div class="created-sub">FOR PLAYERS</div>
      </div>
      <transition name="slide-down">
        <BlackjackControlsBet v-if="
          authUser.user !== null &&
          table.players.some(
            (element) => element.user._id === authUser.user._id
          ) === true &&
          table.game.state === 'countdown'
        " v-bind:table="table" v-bind:blackjackChip="blackjackChip" />
      </transition>
      <transition name="slide-down">
        <BlackjackControlsAction v-if="
          authUser.user !== null &&
          table.game.state === 'running' &&
          table.playersPos !== null &&
          (table.playersPos === 'all' ||
            authUser.user._id ===
            blackjackGetPlayer(table.playersPos).user._id) &&
          new Date().getTime() + generalTimeDiff <=
          new Date(table.game.updatedAt).getTime() + 1000 * 10
        " v-bind:table="table" />
      </transition>
    </div>
    <div class="game-dealer">
      <div class="dealer-label">DEALER</div>
      <div v-if="(table.game.dealerCards || []).length === 0 && table.game.state === 'created'" class="dealer-waiting">
        <div class="waiting-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div class="waiting-text">
          <div class="waiting-msg">Waiting..</div>
          <div class="waiting-sub">FOR PLAYERS</div>
        </div>
      </div>
      <div v-else-if="(table.game.dealerCards || []).length === 0" class="dealer-facedown"></div>
      <transition-group name="dealer" tag="div" class="dealer-cards">
        <BlackjackCard v-for="(card, index) of (table.game.dealerCards || [])" v-bind:key="index + card.suit + card.rank"
          v-bind:card="card" />
      </transition-group>
      <BlackjackValue
        v-if="['running', 'completed'].includes(table.game.state) === true && (table.game.dealerCards || []).length > 0"
        v-bind:value="blackjackGetCardValue(table.game.dealerCards)" state="" v-bind:class="{
        'value-blackjack':
          table.game.dealerCards.length === 2 &&
          blackjackGetCardValue(table.game.dealerCards) === 21,
      }" v-bind:style="{
        top: 84 + (table.game.dealerCards.length - 1) * 15 + 'px',
        left: 60 + (table.game.dealerCards.length - 1) * 20 + 'px',
      }" />
    </div>
    <div class="game-seats">
      <BlackjackSeatElement v-for="index in 5" v-bind:key="index" v-bind:table="table" v-bind:seat="index - 1"
        v-bind:player="blackjackGetPlayer(index - 1)" />
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import BlackjackCard from "@/components/blackjack/BlackjackCard";
import BlackjackValue from "@/components/blackjack/BlackjackValue";
import BlackjackSeatElement from "@/components/blackjack/BlackjackSeatElement";
import BlackjackControlsBet from "@/components/blackjack/BlackjackControlsBet";
import BlackjackControlsAction from "@/components/blackjack/BlackjackControlsAction";

export default {
  name: "BlackjackGame",
  components: {
    BlackjackCard,
    BlackjackValue,
    BlackjackSeatElement,
    BlackjackControlsBet,
    BlackjackControlsAction,
  },
  props: ["table"],
  data() {
    return {
      blackjackChip: 0,
    };
  },
  methods: {
    ...mapActions([
      "notificationShow",
      "blackjackSendJoinSocket",
      "blackjackSendBetSocket",
      "blackjackSendInsuranceSocket",
      "blackjackSendHitSocket",
      "blackjackSendStandSocket",
      "blackjackSendSplitSocket",
      "blackjackSendDoubleSocket",
    ]),
    blackjackGetPlayer(seat) {
      return this.table.players[
        this.table.players.findIndex((element) => element.seat === seat)
      ];
    },
    blackjackGetAmount(chip) {
      const amounts =
        this.table.game.type === "standard"
          ? [0.25, 0.5, 1, 2.5]
          : [2.5, 10, 25, 50];
      return amounts[chip];
    },
    blackjackGetCardValue(cards) {
      let value = 0;
      let aces = false;

      for (const card of cards) {
        if (card.rank === "A") {
          value = value + 1;
          aces = true;
        } else if (card.rank == "K" || card.rank == "Q" || card.rank == "J") {
          value = value + 10;
        } else if (card.rank != "hidden") {
          value = value + Math.floor(card.rank);
        }
      }

      if (aces == true && value <= 11) {
        value = value + 10;
      }

      return value;
    },
    blackjackSetChip(chip) {
      this.blackjackChip = chip;
    },
    blackjackJoinButton(seat) {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }
      const data = { table: this.table.table, seat: seat };
      this.blackjackSendJoinSocket(data);
    },
    blackjackBetButton(seat, type) {
      if (this.socketSendLoading !== null) {
        return;
      }

      if (this.authUser.user === null) {
        this.notificationShow({
          type: "error",
          message: "Please sign in to perform this action.",
        });
        return;
      }

      let amount = { main: 0, sideLeft: 0, sideRight: 0 };
      amount[type] = Math.floor(
        this.blackjackGetAmount(this.blackjackChip) * 1000
      );

      const data = {
        table: this.table.table,
        bets: [{ seat: seat, amount: amount }],
      };
      this.blackjackSendBetSocket(data);
    },
    blackjackInsuranceButton(insurance) {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, insurance: insurance };
      this.blackjackSendInsuranceSocket(data);
    },
    blackjackHitButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendHitSocket(data);
    },
    blackjackStandButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendStandSocket(data);
    },
    blackjackSplitButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendSplitSocket(data);
    },
    blackjackDoubleButton() {
      if (this.socketSendLoading !== null) {
        return;
      }

      const data = { table: this.table.table, seat: this.table.playersPos };
      this.blackjackSendDoubleSocket(data);
    },
  },
  computed: {
    ...mapGetters(["generalTimeDiff", "socketSendLoading", "authUser"]),
  },
};
</script>

<style scoped>
/* =====================================================================
 * Base — variant accent colors (apply on both desktop and mobile).
 * Desktop layout is wrapped in @container main (min-width: 769px) below.
 * Mobile redesign lives in @container main (max-width: 768px) further down.
 * ===================================================================== */
.blackjack-game {
  /* variant-0 = spade (grey) — matches lobby suit order */
  --card-accent: #c8ccd6;
  --card-accent-soft: rgba(200, 204, 214, 0.06);
  --card-accent-glow: rgba(200, 204, 214, 0.4);
}

.blackjack-game.variant-1 {
  /* diamond — yellow */
  --card-accent: #ff9d00;
  --card-accent-soft: rgba(255, 157, 0, 0.06);
  --card-accent-glow: rgba(255, 157, 0, 0.4);
}

.blackjack-game.variant-2 {
  /* heart — blue (was red) */
  --card-accent: #3ab1ff;
  --card-accent-soft: rgba(58, 177, 255, 0.06);
  --card-accent-glow: rgba(58, 177, 255, 0.4);
}

.blackjack-game.variant-3 {
  /* club — green */
  --card-accent: #22e06a;
  --card-accent-soft: rgba(34, 224, 106, 0.06);
  --card-accent-glow: rgba(34, 224, 106, 0.4);
}

@container main (min-width: 769px) {
  /* =====================================================================
   * DESKTOP — NEON REDESIGN
   * Oval green-bordered table at top, dealer NeonCard centered above it,
   * 5 seat NeonCards arranged in an arc around the bottom (your seat = s3).
   * ===================================================================== */
  .blackjack-game {
    width: 100%;
    max-width: 1280px;
    position: relative;
    margin: 14px auto 0;
    padding: 0 16px 24px;
    min-height: 820px;
  }

  /* Character art centered behind the lobby table (desktop only) */
  .blackjack-game::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: url("~@/assets/img/background-character.png");
    background-repeat: no-repeat;
    background-position: center 25%;
    background-size: min(600px, 50%) auto;
    pointer-events: none;
    z-index: 0;
  }

  /* Oval felt — the table */
  .blackjack-game .game-table {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding-top: 30px;
  }

  .blackjack-game .table-felt {
    width: 76%;
    aspect-ratio: 947 / 620;
    position: relative;
    border-radius: 50% / 45%;
    background: transparent;
    border: 2px solid var(--card-accent);
    box-shadow: 0 0 40px -10px color-mix(in srgb, var(--card-accent) 40%, transparent);
  }

  .blackjack-game .table-felt::before {
    content: "";
    position: absolute;
    inset: 20px;
    border-radius: 50% / 45%;
    border: 1px dashed color-mix(in srgb, var(--card-accent) 27%, transparent);
    pointer-events: none;
  }

  /* Action panel — centered on the felt (swaps between bet / decision / insurance) */
  .blackjack-game .game-inner {
    width: auto;
    max-width: 720px;
    position: absolute;
    top: 35%;
    bottom: auto;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    justify-content: center;
    pointer-events: none;
    z-index: 3;
  }

  .blackjack-game .game-inner > * {
    pointer-events: auto;
  }

  .blackjack-game .inner-created {
    display: none;
  }

  /* Dealer NeonCard — top center, sits above the felt */
  .blackjack-game .game-dealer {
    position: absolute;
    top: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 300px;
    min-height: 130px;
    padding: 28px 18px 16px;
    background: #000;
    border: 1.5px solid var(--card-accent);
    border-radius: 14px;
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.04),
      0 0 18px -2px color-mix(in srgb, var(--card-accent) 33%, transparent),
      inset 0 0 24px -8px color-mix(in srgb, var(--card-accent) 20%, transparent);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }

  .blackjack-game .game-dealer::before,
  .blackjack-game .game-dealer::after {
    content: "";
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--card-accent) 67%, transparent));
  }
  .blackjack-game .game-dealer::before {
    top: -1px;
    left: -1px;
    border-top: 2px solid var(--card-accent);
    border-left: 2px solid var(--card-accent);
    border-top-left-radius: 14px;
  }
  .blackjack-game .game-dealer::after {
    bottom: -1px;
    right: -1px;
    border-bottom: 2px solid var(--card-accent);
    border-right: 2px solid var(--card-accent);
    border-bottom-right-radius: 14px;
  }

  .blackjack-game .game-dealer .dealer-label {
    display: block;
    position: absolute;
    top: 10px;
    left: 12px;
    font-family: "JetBrains Mono", monospace;
    font-size: 10px;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, 0.45);
  }

  .blackjack-game .game-dealer .dealer-facedown {
    display: block;
    width: 56px;
    height: 78px;
    border-radius: 6px;
    background: repeating-linear-gradient(
      45deg,
      color-mix(in srgb, var(--card-accent) 13%, transparent),
      color-mix(in srgb, var(--card-accent) 13%, transparent) 4px,
      color-mix(in srgb, var(--card-accent) 7%, transparent) 4px,
      color-mix(in srgb, var(--card-accent) 7%, transparent) 8px
    );
    border: 1.5px solid color-mix(in srgb, var(--card-accent) 53%, transparent);
    box-shadow: 0 0 10px -2px color-mix(in srgb, var(--card-accent) 40%, transparent);
  }

  .blackjack-game .game-dealer .dealer-waiting {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots {
    display: flex;
    gap: 6px;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots span {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--card-accent);
    box-shadow: 0 0 8px var(--card-accent);
    opacity: 0.4;
    animation: blackjack-dealer-pulse-dot 1.4s ease-in-out infinite;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots span:nth-child(2) { animation-delay: 0.18s; }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots span:nth-child(3) { animation-delay: 0.36s; }
  .blackjack-game .game-dealer .dealer-waiting .waiting-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-msg {
    font-size: 16px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.78);
    letter-spacing: 0.2px;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-sub {
    font-family: "JetBrains Mono", monospace;
    font-size: 10px;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, 0.32);
  }
  @keyframes blackjack-dealer-pulse-dot {
    0%, 100% { opacity: 0.25; transform: scale(0.85); }
    50% { opacity: 1; transform: scale(1.1); }
  }

  .blackjack-game .dealer-cards {
    width: auto;
    display: flex;
    align-items: center;
    position: relative;
  }

  .blackjack-game .game-dealer .blackjack-value {
    position: absolute !important;
    top: 12px !important;
    right: 14px !important;
    left: auto !important;
    bottom: auto !important;
    transform: none !important;
  }

  .blackjack-game .dealer-cards .dealer-enter-active {
    transition: all 0.6s;
  }

  .blackjack-game .dealer-cards .dealer-enter {
    transform: translate(5px, 25px);
    opacity: 0;
  }

  /* Seats container — fills the stage so seats can position absolutely */
  .blackjack-game .game-seats {
    display: block;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    pointer-events: none;
  }

  .blackjack-game .game-seats > * {
    pointer-events: auto;
  }

  /* Fade between bet / decision / insurance panels */
  .blackjack-game .slide-down-enter-active,
  .blackjack-game .slide-down-leave-active {
    transition: transform 0.22s ease, opacity 0.18s ease;
  }
  .blackjack-game .slide-down-enter-from,
  .blackjack-game .slide-down-leave-to {
    transform: translateY(10px);
    opacity: 0;
  }
}

@container main (max-width: 768px) {
  /* =====================================================================
   * Mobile blackjack — NEON REDESIGN
   *
   * Layout: dealer top, 2 cols of seats (s1/s2 left, s5/s4 right) with a
   * center "felt" gap (status overlay), and a wide bottom seat (s3 = you).
   * ===================================================================== */
  .blackjack-game {
    flex: 1 1 0;
    width: 100%;
    margin: 0;
    padding: 8px 10px 40px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    /* Side rows use minmax(0, 1fr) so they grow to fill whatever vertical
       space the flex parent gives us — and shrink instead of overflowing
       when the parent is short. The parent .blackjack-table is locked to
       100svh - 128px and shrinks the table-header out first. */
    grid-template-rows: 92px minmax(0, 1fr) minmax(0, 1fr) 100px;
    grid-template-areas:
      "dealer dealer"
      "s1     s5"
      "s2     s4"
      "s3     s3";
    gap: 10px;
    position: relative;
    isolation: isolate;
    background: #06080a;
    border: none;
    border-radius: 0;
    box-shadow: none;
    min-height: 0;
    overflow: hidden;
    color: #fff;
    font-family: Inter, -apple-system, system-ui, sans-serif;
  }

  /* Variant colors mirror lobby suit order (spade/diamond/heart/club).
     variant-0 = grey, variant-1 = yellow, variant-2 = blue, variant-3 = green. */
  .blackjack-game {
    --card-accent: #c8ccd6;
    --card-accent-soft: rgba(200, 204, 214, 0.06);
    --card-accent-glow: rgba(200, 204, 214, 0.4);
  }
  .blackjack-game.variant-1 {
    --card-accent: #ff9d00;
    --card-accent-soft: rgba(255, 157, 0, 0.06);
    --card-accent-glow: rgba(255, 157, 0, 0.4);
  }
  .blackjack-game.variant-2 {
    --card-accent: #3ab1ff;
    --card-accent-soft: rgba(58, 177, 255, 0.06);
    --card-accent-glow: rgba(58, 177, 255, 0.4);
  }
  .blackjack-game.variant-3 {
    --card-accent: #22e06a;
    --card-accent-soft: rgba(34, 224, 106, 0.06);
    --card-accent-glow: rgba(34, 224, 106, 0.4);
  }

  .blackjack-game .slide-down-enter-active,
  .blackjack-game .slide-down-leave-active {
    transition: transform 0.32s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.28s ease;
  }

  .blackjack-game .slide-down-enter-from,
  .blackjack-game .slide-down-leave-to {
    transform: translateY(-110%);
    opacity: 0;
  }

  .blackjack-game .game-table {
    display: none;
  }

  /* Dealer — NeonCard at top spanning both columns */
  .blackjack-game .game-dealer {
    grid-area: dealer;
    position: relative;
    transform: none;
    top: auto;
    left: auto;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    height: 100%;
    padding: 28px 18px 12px;
    background: #000;
    border: 1.5px solid var(--card-accent, #22e06a);
    border-radius: 18px;
    box-shadow:
      0 0 0 1px rgba(34, 224, 106, 0.06),
      0 0 18px -2px color-mix(in srgb, var(--card-accent, #22e06a) 33%, transparent),
      inset 0 0 24px -8px color-mix(in srgb, var(--card-accent, #22e06a) 20%, transparent);
    overflow: visible;
  }

  /* Corner glints on dealer card */
  .blackjack-game .game-dealer::before,
  .blackjack-game .game-dealer::after {
    content: "";
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
    filter: drop-shadow(0 0 4px color-mix(in srgb, var(--card-accent, #22e06a) 67%, transparent));
  }
  .blackjack-game .game-dealer::before {
    top: -1px;
    left: -1px;
    border-top: 2px solid var(--card-accent, #22e06a);
    border-left: 2px solid var(--card-accent, #22e06a);
    border-top-left-radius: 18px;
  }
  .blackjack-game .game-dealer::after {
    bottom: -1px;
    right: -1px;
    border-bottom: 2px solid var(--card-accent, #22e06a);
    border-right: 2px solid var(--card-accent, #22e06a);
    border-bottom-right-radius: 18px;
  }

  .blackjack-game .game-dealer .dealer-label {
    display: block;
    position: absolute;
    top: 10px;
    left: 12px;
    font-family: "JetBrains Mono", ui-monospace, Menlo, monospace;
    font-size: 10px;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, 0.45);
  }

  /* Face-down placeholder (countdown / between rounds) */
  .blackjack-game .game-dealer .dealer-facedown {
    display: block;
    width: 44px;
    height: 60px;
    border-radius: 6px;
    background: repeating-linear-gradient(
      45deg,
      color-mix(in srgb, var(--card-accent, #22e06a) 13%, transparent),
      color-mix(in srgb, var(--card-accent, #22e06a) 13%, transparent) 4px,
      color-mix(in srgb, var(--card-accent, #22e06a) 7%, transparent) 4px,
      color-mix(in srgb, var(--card-accent, #22e06a) 7%, transparent) 8px
    );
    border: 1.5px solid color-mix(in srgb, var(--card-accent, #22e06a) 53%, transparent);
    box-shadow: 0 0 10px -2px color-mix(in srgb, var(--card-accent, #22e06a) 40%, transparent);
  }

  /* Waiting-for-players state — pulse dots + label inside dealer card */
  .blackjack-game .game-dealer .dealer-waiting {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots {
    display: flex;
    gap: 6px;
    flex-shrink: 0;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots span {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--card-accent, #22e06a);
    box-shadow: 0 0 8px var(--card-accent, #22e06a);
    opacity: 0.4;
    animation: blackjack-pulse-dot 1.4s ease-in-out infinite;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots span:nth-child(1) { animation-delay: 0s; }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots span:nth-child(2) { animation-delay: 0.18s; }
  .blackjack-game .game-dealer .dealer-waiting .waiting-dots span:nth-child(3) { animation-delay: 0.36s; }
  .blackjack-game .game-dealer .dealer-waiting .waiting-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-msg {
    font-size: 15px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.78);
    letter-spacing: 0.2px;
    line-height: 1;
  }
  .blackjack-game .game-dealer .dealer-waiting .waiting-sub {
    font-family: "JetBrains Mono", monospace;
    font-size: 9px;
    letter-spacing: 2px;
    color: rgba(255, 255, 255, 0.32);
    line-height: 1;
  }

  /* Hide the centered "Waiting" overlay on mobile — moved into dealer area */
  .blackjack-game .inner-created {
    display: none;
  }

  .blackjack-game .game-dealer .blackjack-value {
    position: absolute !important;
    top: 12px !important;
    right: 14px !important;
    left: auto !important;
    bottom: auto !important;
    transform: none !important;
  }

  .blackjack-game .dealer-cards {
    position: relative;
    width: auto;
    height: auto;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    --bjc-w: 26px;
    --bjc-h: 36px;
  }

  .blackjack-game .dealer-cards .blackjack-card {
    width: var(--bjc-w);
    height: var(--bjc-h);
  }

  /* Inner overlays — slide-down controls and "Waiting" overlay */
  .blackjack-game .game-inner {
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    z-index: 100;
    pointer-events: none;
  }

  .blackjack-game .game-inner > * {
    pointer-events: auto;
    width: 100%;
  }

  /* Pulse-dot keyframes (used by dealer-waiting) */
  @keyframes blackjack-pulse-dot {
    0%, 100% { opacity: 0.25; transform: scale(0.85); }
    50% { opacity: 1; transform: scale(1.1); }
  }

  .blackjack-game .game-seats {
    display: contents;
  }
}
</style>
