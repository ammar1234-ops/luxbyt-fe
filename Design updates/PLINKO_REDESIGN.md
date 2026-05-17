# Plinko Redesign

Bringing Plinko in line with the [Shared Controller UI Theme](./CRASH_REDESIGN.md#shared-controller-ui-theme-apply-to-mines--towers--slide), plus a handful of game-element bugs that surfaced once the panel was rebuilt: the dropping ball rendering as a 2px dot, the pyramid overflowing on mobile, and the row dropdown letting players pick configurations that physically don't fit on phones.

Plinko's controls live inline in [`src/views/Plinko.vue`](../src/views/Plinko.vue) — there's no separate `PlinkoControls.vue`, so the rewrite is contained to one file (plus the dropdown subcomponent).

---

## 1. Controls panel — `src/views/Plinko.vue`

Same accumulated cruft as Mines / Towers pre-redesign: the gradient `Welcome!`-style flow, the 70-line bowling-pin SVG inside Place Bet, hardcoded hex everywhere, the legacy `linear-gradient` / `backdrop-filter: blur(25.15px)` panel, an unprocessed Figma annotation `padding: 1 0px` (invalid CSS).

### Before

- 380×650 fixed panel with `padding: 32px 24px`, `border-radius: 18px`, `backdrop-filter: blur(25.15px)` over `#0d0d0d`.
- Mode toggle: two flat `#141414` rectangles with `margin-right: 15px` gap.
- Bet input: 58px tall, no border, three text-button quick-picks "1/2 / x2 / MAX" floating on the right.
- Risk pills: three flat `#141414` blocks, **all amber when active** — no visual distinction between Easy / Medium / Hard.
- Auto bets count: 58px input + an absolutely-positioned `∞` SVG inside the field when count=0.
- Place Bet / Start Autobet: 68px, the 70-line bowling-pin SVG icon, `font-size: 20.83px`, `backdrop-filter: blur(19.99px)`.
- Stop Autobet: `rgba(255, 71, 87, 0.88)` with a blur backdrop.
- Footer: 91×32px text-only Fairness link with another gradient SVG; sound button commented out.

### After

| Section | New treatment |
|---|---|
| Panel | 320 wide / auto height, `padding: 20px`, `border-radius: 14px`, `var(--bg-card)` + `1px solid var(--hairline)` |
| Mode toggle | Single bordered track segmented control. Active state filled with `rgba(255, 188, 0, 0.14)` + amber text + inset ring |
| Bet input | 44px `.field` recipe — coin icon at left, inline `½ / 2× / Max` pill buttons (40×32, amber-tint hover) |
| Rows | Reusing the `.field-label` recipe above [`PlinkoFilterRows`](../src/components/gamePlinko/PlinkoFilterRows.vue) — see §2 for the dropdown restyle |
| Risk selector | Risk-tinted segmented control (same recipe as Towers) — Easy fills green (`--win`), Medium amber (`--primary`), Hard red (`--accent`) via per-button `--risk-rgb` CSS var |
| Auto bets count | 44px `.field` with a clean `∞` text suffix when count=0, placeholder `∞ (0 = infinite)` |
| Place Bet / Start Autobet | 52px solid `var(--primary)`, `#0a0a0a` text, hover → `var(--secondary)`, active scale 0.99. No SVG, no backdrop-filter |
| Stop Autobet | 52px solid `var(--loss)`, uppercase white text — same recipe as the crash spec's destructive CTA |
| Footer | 34px `.info-button` with `var(--hairline)` border, hover transitions border + text to amber |

Plinko doesn't have a cashout state (balls fall and resolve automatically), so no green button needed — the two CTAs are Place Bet/Start (`--primary`) and Stop Autobet (`--loss`), matching the crash spec's primary/destructive pairing.

### Things deleted

- The 70-line bowling-pin SVG + 5 `<linearGradient>` defs from Place Bet.
- Another gradient `<linearGradient id="paint0_linear_456_73373">` SVG inside the Fairness link.
- The `.plinko-man` rule block (referenced a 100px-tall absolute-positioned image already commented out of the template).
- Three near-identical `@container` blocks (one was a duplicate of another at the same breakpoint).
- The stray `padding: 1 0px` invalid CSS, the `font-size: 20.83px / 10.65px` Figma exports, the `backdrop-filter: blur(19.99px)` on flat CTAs.

---

## 2. Rows dropdown — `src/components/gamePlinko/PlinkoFilterRows.vue`

The dropdown had its own scoped styles tuned for the old panel — 58px toggle, hardcoded `#060606`, `370px` keyframe target for the open animation (which clipped weirdly because the menu's actual content was ~324px tall).

### Restyle

- Toggle button: 44px (was 58px), real `1px solid var(--hairline)` border (was none), amber border on hover and when open, chevron uses `currentColor` and rotates + transitions to amber on hover/open.
- Dropdown menu: `var(--bg-card)` surface with `1px solid var(--hairline)`, `0 8px 24px rgba(0, 0, 0, 0.45)` ambient shadow for clear separation from the panel beneath.
- Options: 36px tall (was 40px), centered text, `var(--text-dim)` default → `var(--primary)` + amber tint on hover (was a barely-visible `#0d0d0d` swap).
- Transition rewritten: `height: 370px` keyframe → `max-height: 240px` + opacity fade for smoother open/close.
- Custom 6px hairline scrollbar for when the option list scrolls on short viewports.

### Mobile row cap (new behavior)

The pyramid's bottom multipliers row renders at `9 × rows + plinkoWith` pixels (template line 22 of `PlinkoGame.vue`) — so on phones, 13–16 rows physically can't fit even with the pyramid sized to its minimum. Cap the dropdown to 8–12 on mobile:

```js
const MOBILE_MAX_ROWS = 12;
const MOBILE_BREAKPOINT = 900;
```

- Replaced the 9 hardcoded option buttons with a `v-for` over a computed `availableRows` (returns `[8..12]` on mobile, `[8..16]` desktop).
- `isMobile` tracks `window.innerWidth <= 900` via a resize listener hooked up in `mounted` and torn down in `beforeDestroy`.
- `plinkoUpdateBreakpoint` also **clamps the stored Vuex value** when crossing into mobile while holding rows > 12 — so users who resize down (or load on mobile with a 16-row saved state) get bumped to 12 automatically rather than rendering an overflowing pyramid.

The 900px cutoff matches the layout-flip breakpoint in `Plinko.vue` where the controls stack below the game. Below that the game gets full width but still needs to fit the multipliers row in viewport.

---

## 3. The dropping ball — `src/components/gamePlinko/PlinkoBall.vue`

Reported as: *"on mobile the dropping coin is too small, looks like a dot."*

**Root cause:** the ball had `width: 28px; height: 28px` **commented out** at both the base rule and the `<650px` breakpoint. With no dimensions set anywhere, only the `1px solid` border rendered — which on any viewport reads as a single pixel dot.

**Fix:** restored sizing as a four-step responsive ladder (the original 28px would have been too big to fit between the 9px pegs cleanly):

| Breakpoint | Ball width |
|---|---|
| Default (≥900px) | 16px |
| `<900px` | 14px |
| `<650px` | 12px (also drops the shadow blur from 8px → 6px so it doesn't smear) |
| `<425px` | 10px |

Also swapped the hex colors for tokens (`var(--primary)` body, `var(--secondary)` border) and added a soft `0 0 8px rgba(255, 188, 0, 0.45)` amber glow so the ball reads against the dark game surface. Removed the dead `.plinko-ball img` rule — the template doesn't render an img child.

The pyramid spacing math in [`PlinkoBall.vue`](../src/components/gamePlinko/PlinkoBall.vue) uses `plinkoWith / (rows + 1)` per gap with a 9px peg-edge buffer added between them, so on a 360px phone with the new mobile pyramid width (~212px at 12 rows), each gap is ~16px — the 10–12px mobile balls sit cleanly in it.

---

## 4. Pyramid sizing — `PlinkoGame.vue` + `PlinkoBall.vue`

Reported as: *"on mobile this section width is a little narrow"* → fix attempt → *"You increased too much, so overflowed."*

### What was wrong

The original formula:

```js
this.plinkoWith = containerWidth <= 790 ? containerWidth - 210 : 580;
```

The `-210` carve-out was tuned for the old desktop layout where the controls panel sat to the **right** of the pyramid. After the controls-panel rewrite, the layout flips to column at 900px and the controls stack BELOW the game — but the math still stripped 210px on every viewport ≤790px, leaving the pyramid at ~150px on a 360px phone.

My first fix (`containerWidth - 40`) **overflowed**, because the bottom multipliers row is wider than the pyramid itself:

```js
// inline style in PlinkoGame.vue template line 22
<div class="inner-multipliers" :style="{ width: 9 * plinkoFilterRows + plinkoWith + 'px' }">
```

On a 360px phone with 16 rows: pyramid was 320px (correct), but the multipliers row at the bottom rendered at `9 × 16 + 320 = 464px`, overflowing the 360px container by ~100px.

### Final formula

```js
this.plinkoWith = Math.min(containerWidth - 9 * rows - 40, 580);
```

Subtracts the multipliers-row extension (`9 × rows`) **and** a 40px breathing margin. Capped at the 580px design width so wide desktops don't render an oversized pyramid.

| Viewport | Rows | Pyramid | Multipliers row | Fits? |
|---|---|---|---|---|
| 360px phone | 8 | 248px | 320px | ✓ |
| 360px phone | 12 (mobile cap) | 212px | 320px | ✓ |
| 700px tablet | 16 | 516px | 660px | ✓ |
| 1200px desktop | 16 | 580px (capped) | 724px | ✓ |

Both `PlinkoGame.vue` (canonical) and `PlinkoBall.vue` (mirrors for coordinate math) use the same formula — the ball's `plinkoWith` must match the rendered pyramid or its hop animation lands between pegs.

### `plinkoFilterRows` watcher (new)

The pyramid width now depends on row count. Added a watcher on `plinkoFilterRows` in `PlinkoGame.vue` so the sizing recomputes when the user changes the dropdown — without it, switching from 8 → 12 rows wouldn't have updated `plinkoWith` until the next window resize.

---

## Files touched

| File | Change |
|---|---|
| `src/views/Plinko.vue` | Full inline-controls rewrite to shared controller theme — mode toggle, field pills, risk-tinted segmented control, auto-bets count, primary/danger CTAs, info-button footer. Removed bowling-pin SVG, gradient SVGs, dead `.plinko-man` block, invalid `padding: 1 0px`, duplicate `@container` blocks |
| `src/components/gamePlinko/PlinkoFilterRows.vue` | Toggle + menu restyled to `.field` recipe; transition rewritten to `max-height` + opacity; added `MOBILE_MAX_ROWS = 12` cap with resize listener + Vuex value clamping |
| `src/components/gamePlinko/PlinkoBall.vue` | Restored commented-out `width / height` with responsive ladder (16 → 14 → 12 → 10px); tokenized colors; added amber glow; mirrored pyramid sizing formula |
| `src/components/gamePlinko/PlinkoGame.vue` | Pyramid sizing accounts for multipliers-row extension (`-9 * rows - 40`, capped at 580); added `plinkoFilterRows` watcher to recompute on row change |

## Design tokens in use

From `src/assets/css/tokens.css`:

- Surfaces: `--bg-dark`, `--bg-card`
- Borders: `--hairline`
- Brand: `--primary` (amber — mode toggle active, Medium risk, primary CTA), `--secondary` (hover, ball border)
- Semantic: `--win` (green — Easy risk), `--accent` (red — Hard risk), `--loss` (red — Stop Autobet)
- Text: `--text-main`, `--text-dim`

Risk pills expose a local `--risk-rgb` so the active background, text, and inset ring share one source per tier — same pattern as the Towers risk selector.
