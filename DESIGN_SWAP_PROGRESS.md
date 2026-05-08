# Design Swap — TODO

Hardcoded UI shipped ahead of the BE. Each item below is a swap-to-real-data task.

---

## 1. Home banner carousel
**File:** [`src/views/Home.vue`](src/views/Home.vue) → `data().banners`
4 slides hardcoded (Marketplace / Leaderboard / Discord / FAIR PLAY). Replace with CMS-driven list. Shape: `{ id, tag, title, subtitle, cta_label, cta_action: 'route'|'external'|'register', cta_target, image_url }`. The `bannerCtaClick(banner)` dispatcher already supports all three action types — just feed it real data.

## 2. Home Featured Skins
**File:** [`src/views/Home.vue`](src/views/Home.vue) → `data().featuredSkins`
10 hardcoded skin cards. Pull from marketplace inventory. Either reuse `marketplaceSteamData` with `limit=10, sort=discount_desc`, or add a `/api/marketplace/featured` endpoint. Drop the local `require()` image calls — image URLs come from the provider.

## 3. Home Games carousel
**File:** [`src/views/Home.vue`](src/views/Home.vue) → `data().games`
9 games hardcoded. Routes are correct. Low priority — only swap if you need feature flags / new-game badges. Also: `src/assets/img/games/*.webp` artwork still needs to be replaced with the new design's banners (PNG copies in `src/assets/img/home/` for reference).

## 4. Home Payment Strip
**File:** [`src/views/Home.vue`](src/views/Home.vue) → `data().paymentIcons`
11 hardcoded logos. Drive from the cashier's enabled-methods config so disabling a provider hides its logo automatically.

## 5. RECENT TRADES tab
**File:** [`src/components/bets/Bets.vue`](src/components/bets/Bets.vue) → `data().recentTrades`
5 hardcoded rows. Times are static strings (`"Just now"`, `"1 min ago"`) — not from timestamps. Add a `generalGetTradesDataSocket` action mirroring `generalGetBetsDataSocket`. Shape: `{ id, user: {username, avatar, anonymous}, item: {name, condition, image_url}, timestamp, action: 'bought'|'sold' }`. Use `dayjs().fromNow()` for relative time. Avatar URL building (`${beUrl}/public/img/avatar/N.webp`) becomes unnecessary once BE returns full avatar URLs.

## 6. `coins.webp` file content
**Files:** `src/assets/img/coins.webp`, `src/assets/img/coin_big.d7ac8d43.webp`
Both files contain GEM **PNG bytes** under a `.webp` extension (~540 KB each). Browsers content-sniff so it works, but it's wasteful. Either run `cwebp GEM.png -o coins.webp` to encode properly, or rename to `gem.webp` and rewrite the 93 reference sites in one sweep.

## 7. FontAwesome Pro icons
**File:** [`src/components/bets/BetsElement.vue`](src/components/bets/BetsElement.vue) → `data().gameIconMap`
The new design specifies `fa-swords` (Case Battles) and `fa-cards` (Blackjack) — both FA Pro. Currently substituted with `fa-khanda` and `fa-clone`. Either upgrade to FA Pro (replace cdnjs `<link>` in [`public/index.html`](public/index.html) with a Pro Kit URL, then swap the two map entries) or provide custom inline SVGs.

## 8. Auth-aware banner CTAs
**File:** [`src/views/Home.vue`](src/views/Home.vue) → `bannerCtaClick`
The old "Sign up now and get 50%" overlay for logged-out users is gone. Restore by either:
- Adding a 5th banner with `cta_action: 'register'` filtered in via a computed when `authUser.user === null`, or
- Changing banner #1's action to `register` for logged-out users.
The handler already supports `'register'` — just no banner uses it.

## 9. Right TradesSidebar (ACTIVE TRADES)
**File:** [`src/components/trades/TradesSidebar.vue`](src/components/trades/TradesSidebar.vue) → `data().deposits`, `data().withdrawals`
Entire component is hardcoded mock for the new design's right sidebar. **Two pending deposit cards** (Dragon Lore 4:00, Gungnir 9:00) and **one pending withdrawal** (M9 Tiger Tooth 5:00). Each card has a local-only countdown timer that ticks down to "EXPIRED" — no backend signal involved.

**To wire to real data:**
- New socket channel for the user's active trades (or extend an existing user/inventory feed). Shape per row: `{ id, type: 'deposit'|'withdrawal', item: {name, image_url}, counterparty: {username}, price, expires_at, status: 'pending'|'awaiting_offer'|'expired' }`.
- Replace `data().deposits` and `data().withdrawals` with computeds filtered from a `tradesActive` getter. Pull `expires_at` from BE; the `tick()` setInterval can stay since timer math is purely client-side.
- `SEND OFFER` button (deposits) — wire to `generalSendTradeOfferSocket` (or the equivalent action that opens Steam trade URLs).
- `AWAITING OFFER` button (withdrawals) is currently a disabled placeholder; once seller sends the offer, the BE event should bump the row's `status` and the button can become active "ACCEPT OFFER" / open the Steam trade URL.
- Visibility (`tradesShow`) is currently local state in `App.vue`. Swap to a Vuex action `generalSetTradesShow(bool)` to mirror the chat sidebar pattern, and persist preference if desired.

**Layout note:** App.vue's `<main>` uses `right: 320px` when trades are open; `page-notrades` class flips it to `right: 0`. Same pattern as `page-nochat` for the left chat sidebar.

## 10. Orphaned old-home components
Not deleted (no imports remain):
```
src/components/home/HomeGameElement.vue
src/components/home/HomeBannerAffiliate.vue
src/components/home/HomeBannerPromo.vue
src/components/home/HomeBannerUser.vue
src/components/home/HomeDepositMethods.vue
```
Verify with `git grep -l '<one of those names>'` returning no hits, then `rm`. **Don't delete `HomeBannerRewards.vue`** — still used by `Rewards.vue`.
