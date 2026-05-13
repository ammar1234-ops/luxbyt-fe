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
