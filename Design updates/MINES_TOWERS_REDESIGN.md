# Mines & Towers Controls Redesign

Bringing the Mines and Towers bet-control panels in line with the [Shared Controller UI Theme](./CRASH_REDESIGN.md#shared-controller-ui-theme-apply-to-mines--towers--slide) defined in `CRASH_REDESIGN.md`. The graph/grid components are out of scope — only the side panels were rewritten.

Both files had the same accumulated cruft already documented for crash/slide: the gradient `Welcome!` title, the 70-line bowling-pin SVG inside Place Bet, a `linear-gradient(180deg, #ffbc00 0%, #ff9d00 100%)` Cashout with a heavy `0 0 10.6px 3.2px rgba(255, 188, 0, 0.67)` shadow, hardcoded hex everywhere, and an invalid `border: 0px 1.06px 1.06px 0px` shorthand paired with an unused `border-image-source: linear-gradient(81.03deg, #1f1f1f 13.64%, #00000000 13.64%)`.

---

## 1. Mines controls — `src/components/gameMines/MinesControls.vue`

### Before

- Root class `container-actions` inside a 366px-wide panel with `padding: 32px 24px`, `border-radius: 20px`, `backdrop-filter: blur(25px)` on `#0d0d0d`.
- `Welcome!` title rendered as a gradient-clipped 24.49px Poppins headline.
- Bet input was a 51.11px-tall row with an invalid `border` shorthand and a meaningless `border-image-source`. Coin icon absolute-positioned 16px from the left.
- Three quick-amount buttons (`1/2`, `x2`, `Max`) sitting inside the bet input, all using the same flat `#0d0d0d` background — `Max` got no visual emphasis.
- Mines-count picker was a SECOND copy of the same broken input pattern, plus a row of four buttons (`1`, `3`, `5`, `10`) using `width: calc(25% - 12px)` and a fake "active" state that set `text-shadow: 2px 2px 4px 4px, #000000D3` (invalid syntax — extra comma) on top of the same background as inactive. The active button was nearly invisible.
- Place Bet wrapped the 70-line bowling-pin SVG and used a flat `#ffbc00` block; Cashout used the legacy `linear-gradient(180deg, #ffbc00 0%, #ff9d00 100%)` with a 10.6px amber drop shadow.
- A `clip-path: polygon(6px 0, ...)` was defined for `button.button-cashout .button-inner` but the button used a `border-radius: 19.8742px` instead — the clip-path rule was dead.
- Commented-out `.controls-risk` block with a `risk-low / risk-medium / risk-high` indicator that wasn't wired up.
- Fairness link and mute button used 91×32px pills with `font-size: 10.65px`, `letter-spacing: 0.255px` — values lifted directly from a Figma export and never reconciled.

### After

The component is now ~280 lines (down from ~960), all selectors prefixed with `.mines-controls`, all colors via tokens.

| Section | New treatment |
|---|---|
| Panel | `width: 320px`, `padding: 20px`, `border-radius: 14px`, `var(--bg-card)` surface, `1px solid var(--hairline)` border |
| Title | Plain `Place Your Bet`, 16px Poppins/Inter weight 600, `var(--text-main)` — no gradient |
| Field labels | Uppercase 11px, `0.6px` letter-spacing, `var(--text-dim)` — `Bet Amount`, `Number of Mines` |
| Bet input | 44px field, `var(--bg-dark)` bg, real hairline border, `rgba(255, 188, 0, 0.4)` focus, coin icon at `left: 12px`, inline `½ / 2× / Max` pill buttons |
| Mines input | Same 44px field recipe — inline `1 / 3 / 5 / 10` quick-pick pills. Active pick gets `rgba(255, 188, 0, 0.18)` fill, `var(--primary)` text, and an inset `1px` amber ring so it reads clearly against the inactive siblings |
| Place Bet | 52px, solid `var(--primary)`, `#0a0a0a` text, hover → `var(--secondary)`, `active` scale `0.99`, disabled fade — no SVG, no shadow |
| Cashout | 52px, solid `var(--win)` (green) instead of amber-gradient, `#0a0a0a` text, subtle `0 0 20px rgba(46, 213, 115, 0.25)` glow. Inline `Cashout` label + a small dark-tinted chip showing the live payout (coin icon + integer in bold, decimals dim) |
| Footer info row | Two equal-flex `Fairness` / `Mute|Unmute` buttons — 34px tall, `var(--bg-dark)` background, `var(--hairline)` border, `var(--text-dim)` icon-fill, hover transitions to `var(--primary)` |

The Cashout color choice is deliberate: keeping it amber would have made it visually indistinguishable from the Place Bet state, which is a constant source of mis-clicks on cashout games. Switching to `var(--win)` gives a clean "claim winnings" signal that doesn't conflict with the Stop CTA's `var(--loss)` red.

### Things deleted from this file

- The 70-line bowling-pin SVG + 5 `<linearGradient>` defs.
- The dead `clip-path: polygon(...)` octagonal clip rule on `.button-inner`.
- The `border-image-source: linear-gradient(81.03deg, #1f1f1f 13.64%, #00000000 13.64%)` rules (3 instances).
- The commented-out `controls-risk` block + 5 risk-level CSS rules (`risk-low`, `risk-medium`, `risk-high`).
- The `minesRevealButton` method (referenced nowhere — `MinesTile.vue` calls the store action directly).
- The `minesFairButton` method (the template uses `<router-link>` instead).
- A duplicate `<defs>` block in the unmute icon (the same gradient was redeclared inside two `<svg>` elements).

---

## 2. Towers controls — `src/components/gameTowers/TowersControls.vue`

### Before

- Same shape as Mines pre-redesign: 368px panel, gradient `Welcome!` title, bowling-pin Place Bet, amber-gradient + shadow Cashout, invalid `border: 0px 1.06px 1.06px 0px` shorthand on inputs.
- Risk selector was three `width: 30%` buttons inside a 50px-tall container declared as `width: Fixed (327.92px) px` — that's an unprocessed Figma annotation, invalid CSS that the browser silently dropped. The container otherwise had no styling.
- Active risk button was a flat `#ffbc00` block with `#141414` text. No visual distinction between the three risk levels — all three lit up amber when active.
- A `button.button-cashout .button-inner` `clip-path` polygon was declared but again unused (the actual button used `border-radius` instead).
- An imported `IconSkull` component was registered but never rendered.
- Page-level `@container` queries had a `.towers .container-actions { ... }` block that targeted the old root class.

### After

| Section | New treatment |
|---|---|
| Panel | Identical recipe to Mines — 320px, `padding: 20px`, `var(--bg-card)`, `var(--hairline)` border, `border-radius: 14px` |
| Title / labels / bet input | Same as Mines — `Place Your Bet`, `Bet Amount` label, 44px field with coin icon + `½ / 2× / Max` inline buttons |
| Risk selector | Segmented control (single bordered track, three flex-1 pills with 4px gap and inset 4px padding). Each pill is risk-tinted via a `--risk-rgb` CSS variable so the active state reads **green for Easy, amber for Medium, red for Hard** — a visual encoding that matches the in-game payout volatility. Active fill is `rgba(var(--risk-rgb), 0.14)`, text is `rgb(var(--risk-rgb))`, with an inset `1px` ring at `rgba(var(--risk-rgb), 0.35)` |
| Place Bet | Same recipe as Mines — solid `var(--primary)`, 52px |
| Cashout | Same as Mines — solid `var(--win)` green with the inline payout chip |
| Footer info row | Same as Mines |

The risk-tinted active state is the one place this controller diverges from a pure "shared theme" reuse — every other element is identical to Mines. The reasoning: Easy/Medium/Hard map directly to the design system's `--win` / `--primary` / `--accent` semantics (low / neutral / high stakes), so encoding them at the pill level gives a useful at-a-glance read of the chosen risk without an extra indicator chip.

### Things deleted from this file

- The 70-line bowling-pin SVG + gradient defs.
- The unused `IconSkull` import + component registration.
- The dead `clip-path: polygon(...)` rule on `.button-inner`.
- The `border-image-source` rules (4 instances).
- The `Figma annotation` styles (`width: Fixed (327.92px) px`, `border: 0px 1.06px 1.06px 0px`, `font-size: 24.4879px`, `border-radius: 19.8742px`).
- A large commented-out responsive block (~80 lines of `@container main (max-width: 640px)` rules that were already disabled).
- The `towersFairButton` method (template uses `<router-link>`).
- `.towers .container-actions` block in [src/views/Towers.vue](src/views/Towers.vue) (selector targeted the old root class — dead after rename).

---

## Shared changes (apply to both files)

### Active-state coloring lifted into CSS variables

Both files use the same pattern as `RollCard.vue`'s tier coloring: a per-element CSS custom property carries the active color, and the rules read it as `rgba(var(--X-rgb), <alpha>)`. This keeps a single source of truth per tier and means the active background, text color, and inset ring all stay in sync without three near-duplicate rule blocks per tier.

```css
.towers-controls .risk-selector button.risk-easy   { --risk-rgb:  46, 213, 115; }
.towers-controls .risk-selector button.risk-medium { --risk-rgb: 255, 188,   0; }
.towers-controls .risk-selector button.risk-hard   { --risk-rgb: 255,  71,  87; }

.towers-controls .risk-selector button.active {
  background: rgba(var(--risk-rgb), 0.14);
  color: rgb(var(--risk-rgb));
  box-shadow: inset 0 0 0 1px rgba(var(--risk-rgb), 0.35);
}
```

### `isGameActive` computed

Both files had ~6 instances of inline `v-bind:disabled="game !== null && game.state !== 'completed'"`. Pulled into a single `isGameActive` computed property so the template reads `v-bind:disabled="isGameActive"` and the bet-vs-cashout conditional reads `v-if="!isGameActive"`. No behavior change.

### Cashout payout chip

A new sub-element on both Cashout buttons — a dark-tinted (`rgba(0, 0, 0, 0.18)`) `6px`-radius chip sitting next to the `Cashout` label, holding the coin icon and the live payout value (integer bolded, decimals dim). Gives the green button a tangible "this is what you'd walk away with" signal without needing a separate row.

---

## Files touched

| File | Change |
|---|---|
| `src/components/gameMines/MinesControls.vue` | Full rewrite to shared controller theme; inline mines-count quick-picks; green Cashout with payout chip |
| `src/components/gameTowers/TowersControls.vue` | Full rewrite to shared controller theme; risk-tinted segmented control (green/amber/red); green Cashout with payout chip; removed unused `IconSkull` import |
| `src/views/Towers.vue` | Removed dead `.towers .container-actions` responsive block |

## Design tokens in use

From `src/assets/css/tokens.css`:

- Surfaces: `--bg-dark`, `--bg-card`
- Borders: `--hairline`
- Brand: `--primary` (amber), `--secondary` (deeper amber)
- Semantic: `--win` (green — Cashout, Easy risk), `--accent` (red — Hard risk)
- Text: `--text-main`, `--text-dim`

Risk pills and the active mines-count chip also expose a local `--risk-rgb` / inline amber RGB so the active background, text, and inset ring share a single source per tier.

---

## Follow-up pass — page layout, mobile, and win overlay

A second round of fixes after visual review. Scope expanded from the side-panel rewrite to the page wrappers, the game elements, and the win-result state.

### 4. Towers desktop centering + game-element resize

**Symptom:** the 612.5px parent container had `align-items: center`, so the natural-height controls panel and the fixed 480×478 game box both floated mid-container with ~70px of empty space top and bottom. The Towers page also looked noticeably smaller than the Mines page (which has a 600×600 grid filling its 633px container).

**Fix:**
- [`src/components/gameTowers/TowersGame.vue`](../src/components/gameTowers/TowersGame.vue) — `.game-inner` enlarged from `480×478` → `540 wide × height: 580px`. Swapped the legacy `#0d0d0d` / `border-radius: 20.8336px` / `backdrop-filter` chrome for `var(--bg-card)` + `1px solid var(--hairline)` + `border-radius: 14px`. `.inner-steps` set to `width: 100% / height: 100%` so the existing `justify-content: space-between` spreads the 8 rows across the new ~530px inner height instead of clustering in the original 428px.
- [`src/components/gameTowers/TowersControls.vue`](../src/components/gameTowers/TowersControls.vue) — fixed `height: 580px` (was natural-content height ~430px). Added `.actions-info { margin-top: auto }` so the Fairness/Mute row drops to the panel floor instead of sitting tight to the CTA with empty space below.
- [`src/views/Towers.vue`](../src/views/Towers.vue) — kept `align-items: center` on the parent so both 580px children center vertically with ~16px gap top and bottom. Mobile breakpoint switched to `height: auto` (the old fixed `930px / 780px` would have squeezed the now-larger children).
- [`src/components/gameTowers/TowersGame.vue`](../src/components/gameTowers/TowersGame.vue) — five overlapping `@container` mobile blocks (most with commented-out rules) collapsed to two clean ones: `<1024px` shrinks `.game-inner` to `height: 460px`, `<530px` further to `height: 400px` with tighter padding.

### 5. Towers tile gap regression on mobile

**Symptom:** on phones the three tiles in each row appeared flat against each other with no horizontal gap.

**Root cause:** [`src/components/gameTowers/TowersRow.vue`](../src/components/gameTowers/TowersRow.vue) declared `width: calc(33.33% - 12px)` then immediately overrode it on the next line with `width: 141.12px` (Figma export copy-paste). On viewports narrower than ~540px the three fixed-width tiles totaled 423.36px, overflowed the container, and the default `flex-shrink: 1` proportionally squished them flat — leaving zero remaining space for `justify-content: space-between` to draw a gap.

**Fix:** removed the `141.12px` override so the percentage rule wins. Tiles always leave room for the row to space them out. Also cleaned out a stray `left: 310.37px` (on a non-absolutely-positioned button — dead style) and duplicate `height` / `border-radius` declarations on `.row-revealed`. Added `gap: 8px` to `.inner-steps` in `TowersGame.vue` as a floor so vertical row spacing also survives in tight containers.

### 6. Mines mobile gap

[`src/views/Mines.vue`](../src/views/Mines.vue) — the `@container main (max-width: 768px)` block flipped `.mines-container` to `flex-direction: column` but never set `gap`, so the grid and the controls panel sat flush against each other. Added `gap: 12px` matching the Towers mobile spacing.

### 7. Mobile icon scaling

The 5×5 Mines grid shrinks tile widths to ~45–60px on a typical 380px phone, but the gem/bomb assets were tuned for the 90px desktop tile.

**Fix:**
- [`src/components/gameMines/MinesTile.vue`](../src/components/gameMines/MinesTile.vue) — added two breakpoints:
  - `<768px`: coin img and bomb SVG → `width: 65%; max-width: 56px / 48px; height: auto`. Multiplier overlay drops from 62×29 → 50×22 (font 15→12). "BOOM" label same treatment.
  - `<425px`: tighter caps at 40px / 36px for very small phones.
- [`src/components/gameTowers/TowersRow.vue`](../src/components/gameTowers/TowersRow.vue) — at `<530px`: `.button-lose img` (bomb) from `38px / margin-bottom: 18px` → `22px / no margin`. `.button-lose-explode img` (explosion) from `78px / margin-top: 5px` → `44px / no margin`. The desktop margins were tuned for the 43px row but pushed the icon above the 37px mobile row vertically. Also dropped `.won-amount` font from 12/15 → 10/12 so the live-payout text fits in narrower tiles.

### 8. Win-result overlay (new)

The Mines overlay used `background: rgba(255, 188, 0, 0.08)` — 8% amber on near-black — which was effectively invisible. Towers had no overlay at all.

**Fix:** matching overlay on both, replacing the old transparent layout with a solid celebration card.

| Element | Treatment |
|---|---|
| Container | `var(--bg-card)` solid surface, `1px solid var(--win)` green border, 14px radius, layered shadow (`0 0 0 1px rgba(46, 213, 115, 0.15)` inset halo + `0 8px 32px rgba(0, 0, 0, 0.5)` ambient drop + `0 0 40px rgba(46, 213, 115, 0.25)` celebration glow) |
| `You Won` label | 11px uppercase, `1.2px` letter-spacing, `var(--text-dim)` |
| Multiplier (`×4.50`) | 34px Poppins/Inter weight 700, `var(--win)` color, `0 0 18px rgba(46, 213, 115, 0.45)` text-shadow |
| Payout amount | Coin icon + integer (18px white, weight 700) and decimals (14px dim, weight 600) |
| Transition | `slide-fade` enter swapped from `translateY(20px)` → `scale(0.85)` with `cubic-bezier(0.16, 1, 0.3, 1)` so the card pops in instead of sliding |
| Positioning | `pointer-events: none` so the revealed tiles underneath stay inspectable |

For [`src/components/gameTowers/TowersGame.vue`](../src/components/gameTowers/TowersGame.vue) this also required:
- Wiring `mapGetters(["towersGame"])` + three new computeds: `towersShowWin` (game completed + payout > 0), `towersWinMultiplier` (`multiplierPerRow ^ revealed.length` using the same risk lookup as the controls), and a `towersFormatValue` helper.
- Adding `position: relative` to `.game-inner` so the absolutely positioned overlay anchors to the game card, not the page.

### 9. Mines `mix-blend-mode` cleanup

[`src/components/gameMines/MinesGame.vue`](../src/components/gameMines/MinesGame.vue) had `mix-blend-mode: lighten` on `.game-inner`. Combined with the new solid `var(--bg-card)` win overlay this produced odd composite artifacts (the overlay's dark surface was getting lightened against the tiles below). Removed. Also swapped the rule's hardcoded `background: #0d0d0d` for `var(--bg-card)` while I was in there.

While debugging the win overlay I also discovered the file had **two `.result-inner` rule blocks** — my new rules and an old leftover with `background: rgba(255, 188, 0, 0.08)` declared *after* the new ones. Same selector, same specificity, so source order wins and the old transparent rule was silently overriding everything. Removed the entire duplicate block (plus the dead `.inner-multiplier` / `.inner-won` / `.won-value` rules pointing at template classes no longer in use).

---

## Files touched (follow-up)

| File | Change |
|---|---|
| `src/views/Towers.vue` | `align-items: center` parent (verified), `height: auto` mobile so children can grow |
| `src/components/gameTowers/TowersGame.vue` | `.game-inner` 540×580 token-themed, win overlay added with `towersGame` getter + multiplier/payout computeds, mobile breakpoints consolidated |
| `src/components/gameTowers/TowersControls.vue` | Fixed `height: 580px`, `actions-info` pinned to bottom, mobile `height: auto` |
| `src/components/gameTowers/TowersRow.vue` | Removed `141.12px` Figma override, stray `left: 310.37px`, duplicate height/radius; cleaner `.row-revealed` state; mobile icon scaling for bomb + bomb-explode |
| `src/views/Mines.vue` | Mobile `gap: 12px` between game and controls |
| `src/components/gameMines/MinesGame.vue` | Win overlay rewritten with solid surface + green border + glow; removed dead duplicate `.result-inner` block; removed `mix-blend-mode: lighten`; tokenized `.game-inner` background |
| `src/components/gameMines/MinesTile.vue` | Mobile breakpoints scaling coin img and bomb SVG to tile-relative widths |
| `src/components/gameMines/MinesControls.vue` | `actions-info` pinned to bottom via `margin-top: auto` for stretched-panel layout consistency |
