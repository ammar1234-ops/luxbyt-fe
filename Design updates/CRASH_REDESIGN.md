# Crash Game Redesign

A focused pass over the Crash page replacing the previous animated-rocket layout with a clean, coordinate-style graph that follows the Luxbyt design tokens.

All colors, surfaces, and borders now come from `src/assets/css/tokens.css` — no more hardcoded purples, neon yellows, or one-off `#hex` shadows.

The bet-controls panel ([`CrashControls.vue`](src/components/crash/CrashControls.vue)) is the canonical example of the new control-panel theme. Re-use the recipes in the next section when restyling **mines**, **towers**, **slide / roll**, and any other game-side bet panels.

---

## Shared Controller UI Theme (apply to mines / towers / slide)

Copy these recipes into other game control panels for visual consistency. All values are token-driven — no game-specific hex codes.

### Panel chrome

```css
.<game>-controls {
  width: 320px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: var(--bg-card);
  border: 1px solid var(--hairline);
}

@container main (max-width: 768px) {
  .<game>-controls {
    width: 100%;
    padding: 16px;
  }
}
```

### Panel title

A plain bold label — not a gradient, not a pill.

```css
.<game>-controls .title {
  font-family: "Poppins", "Inter", sans-serif;
  font-weight: 600;
  font-size: 16px;
  color: var(--text-main);
  letter-spacing: -0.2px;
  margin-bottom: 16px;
}
```

### Section labels (above inputs)

```css
.<game>-controls .field-label {
  color: var(--text-dim);
  font-family: "Inter", "Poppins", sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  margin-bottom: 8px;
}
```

### Input pill

The amber focus state is the single visual signal that the field is active.

```css
.<game>-controls .field {
  width: 100%;
  height: 44px;
  position: relative;
  border-radius: 10px;
  background: var(--bg-dark);
  border: 1px solid var(--hairline);
  transition: border-color 0.15s ease;
}

.<game>-controls .field:focus-within {
  border-color: rgba(255, 188, 0, 0.4);
}

.<game>-controls .field input {
  width: 100%;
  height: 100%;
  padding: 0 14px;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-main);
  background: transparent;
  border: none;
  outline: none;
}

.<game>-controls .field input::placeholder {
  color: #4a4d5e;
  font-weight: 500;
}

.<game>-controls .field input:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### Inline mini-buttons inside an input (2x, Max, ↑, ↓)

```css
.<game>-controls .field-buttons {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 4px;
  top: 50%;
  right: 5px;
  transform: translateY(-50%);
}

.<game>-controls .field-buttons button {
  width: 44px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: rgba(255, 255, 255, 0.04);
  color: var(--text-dim);
  font-size: 12px;
  font-weight: 600;
  transition: background 0.15s ease, color 0.15s ease;
}

.<game>-controls .field-buttons button:hover:not(:disabled) {
  background: rgba(255, 188, 0, 0.12);
  color: var(--primary);
}
```

### Primary CTA (Place Bet / Confirm / Start)

```css
.<game>-controls .button-primary {
  width: 100%;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.3px;
  color: #0a0a0a;
  background: var(--primary);
  transition: background 0.15s ease, transform 0.1s ease;
}

.<game>-controls .button-primary:hover:not(:disabled) {
  background: var(--secondary);
}

.<game>-controls .button-primary:active:not(:disabled) {
  transform: scale(0.99);
}

.<game>-controls .button-primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### Destructive / Stop CTA

```css
.<game>-controls .button-danger {
  width: 100%;
  height: 48px;
  border-radius: 10px;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #ffffff;
  background: var(--loss);
}
```

### List rows (recent bets, active bets, mines history, etc.)

```css
.<game>-list-row {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
  padding: 8px 10px;
  border-radius: 8px;
  background: var(--bg-dark);
  border: 1px solid var(--glass-border);
}

.<game>-list-row:first-of-type {
  margin-top: 0;
}

.<game>-list-row .username {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 110px;
}
```

### Tokens cheat-sheet

| Use case | Token |
|---|---|
| Page background, input fields | `--bg-dark` (`#060606`) |
| Panel surface | `--bg-card` (`#0d0d0d`) |
| 1px panel border | `--hairline` (`#1f1f1f`) |
| Subtle row/glass border | `--glass-border` (`rgba(255,255,255,0.03)`) |
| Brand accent (buttons, focus) | `--primary` (`#ffbc00`) |
| Brand hover | `--secondary` (`#ff9d00`) |
| Win / positive / cashout | `--win` (`#2ed573`) |
| Loss / danger / round-over | `--loss` (`#ff4757`) |
| Headline text | `--text-main` (`#ffffff`) |
| Secondary / label text | `--text-dim` (`#9499b3`) |

### Don'ts

- No `clip-path` polygon/octagonal buttons.
- No `linear-gradient(180deg, #f8fb3b 0%, #956723 100%)` style ad-hoc gradients on CTAs — flat brand color only.
- No inputs implemented as `position: absolute; top: 1px; left: 1px` inside a parent — use a real bordered container with a transparent `<input>`.
- No legacy purple (`#9731FD`), purple-grey (`#2b2339`), or mustard (`#e6bc4e`) — they pre-date the amber redesign.

---

## 1. Page layout — `src/views/Crash.vue`

**Before:** the data row used `justify-content: space-between` with a magic `calc(100% - 340px)` left column. The history strip lived *below* the graph, which meant the user's eye had to jump past the active game to find recent multipliers. Page padding was an arbitrary `70px 10px`.

**After:**
- History strip moved **above** the graph — recent results are now the first thing you see, matching how every mainstream crash game lays it out.
- Two-column flex: `flex: 1` on the data column and a fixed `320px` sidebar, joined by a real `gap: 16px`. No more `calc()` arithmetic to leave room for the sidebar.
- Vertical rhythm inside the data column uses `gap: 12px` between history and graph.
- Page padding: `40px 16px 60px` desktop, `20px 12px 40px` under the 768px breakpoint.
- Loading skeleton heights updated (600px main, 320px sidebar) to match the new graph height.

---

## 2. Graph panel — `src/components/crash/CrashGame.vue`

**Before:** the panel had three competing visual effects layered on top of each other:
1. `background: radial-gradient(ellipse at 30% 0%, rgba(255,188,0,0.04) 0%, transparent 60%)` — a glow so subtle it just looked like a smudge.
2. `box-shadow: inset 0px 0px 60px rgba(0,0,0,0.6)` — a heavy black vignette that darkened the corners and made the canvas look dirty.
3. The old `crash-back.gif` background image (previously removed).

The "NETWORK STATUS" indicator was full-width white text up top, and the `+coins` payout chip was a raw value floating at the bottom-center.

**After:**
- Single flat `var(--bg-card)` surface — applied via the `::after` pseudo-element (see "Animated state ring" below) — and `border-radius: 14px`. Nothing else competing.
- "NETWORK STATUS" became a small uppercase pill in the **top-right** with a glowing green dot (`var(--win)` + `box-shadow: 0 0 8px var(--win)`).
- Multiplier overlay (`1.64`, `Current Payout`) anchored to the **top-left** with proper `position: absolute; top: 24px; left: 28px`. Font sized down to 60px with a soft amber glow.
- `+coins` payout indicator now a green capsule with `rgba(46,213,115,0.1)` background and `rgba(46,213,115,0.25)` border — reads as a "live winnings" badge rather than a stray number.
- Ended-state multiplier swaps to `var(--loss)` (red) for clear "round over" signaling.
- Mobile panel height tightened to `320px` under the 768px breakpoint (was 380px → felt too tall on phones).

### Animated state ring (new)

Ported from `RainJoin.vue`. The panel uses two pseudo-elements to draw a conditional border ring:

- `::before` is an oversized square (`top/left: -50%; width/height: 200%`) sitting at `z-index: -2`. Its `background` determines the ring color.
- `::after` is inset 1px with `var(--bg-card)`, `border-radius: 13px`, `z-index: -1` — it covers everything except the 1px ring.

State classes (bound on the root `.crash-game` div):

| State | Class | `::before` background | Animation |
|---|---|---|---|
| Idle / starting | (none) | `var(--hairline)` | none |
| Rolling, `crashMultiplier > 1.5x` | `.state-rolling` | `conic-gradient(transparent, rgba(255,188,0,0.85), transparent 30%)` | `crash-rotate-border 4s linear infinite` |
| Round over | `.state-ended` | `var(--loss)` | none (solid red ring) |

The 1.5× threshold is a hard cutoff in the template binding (`crashMultiplier > 150000`, since the live multiplier is stored as `actual × 100000`). Below 1.5×, the panel keeps the calm hairline ring; above it, the rotating arc kicks in.

### Centered waiting timer

`.waiting-timer` is `32px / weight 700 / var(--primary)` with `text-shadow: 0 0 24px rgba(255, 188, 0, 0.4)`. The wrapper `.inner-waiting` is centered via `top: 50% / left: 50% / translate(-50%, -50%)`. Drops to `22px` on the 768px breakpoint.

---

## 3. History strip — `src/components/crash/CrashHistory.vue` + `CrashHistoryElement.vue`

**Before:** a bare 42px-tall flex row of 70×42px rectangles. Each chip had a layered linear-gradient using the legacy purple `#9731FD` and a default `opacity: 0.5` that made the row look dimmed-out. Color logic used `#e6bc4e` (mustard) and `#33c16c` (green) — neither in the design tokens.

**After:**
- The strip is now its own card: `border-radius: 12px`, `var(--bg-card)` background, `var(--hairline)` border, `14px` horizontal padding.
- Right-edge fade mask (`::after` with a transparent-to-card linear-gradient) hints that the list extends past the viewport.
- Chips: pill-shaped (`border-radius: 999px`), `28px` tall, `12px` horizontal padding. Subtle `1px` glass border by default.
- Hover: chip translates up `1px` and the background lightens — small, but makes the row feel interactive.
- **Color mapping** uses brand tokens:

| Outcome | Background | Text |
|---|---|---|
| `< 2x` (default) | `rgba(255,255,255,0.03)` | `var(--loss)` |
| `2x – 10x` (`.element-mid`) | same | `var(--win)` |
| `≥ 10x` (`.element-high`) | `rgba(255,188,0,0.08)` w/ amber border | `var(--primary)` |

The high-multiplier amber tint catches the eye without needing a separate icon or animation.

---

## 4. Controls panel — `src/components/crash/CrashControls.vue`

This is the **reference implementation** for the [Shared Controller UI Theme](#shared-controller-ui-theme-apply-to-mines--towers--slide) at the top of this document. The narrative below is just the rationale.

This file had the most accumulated cruft. The original used `clip-path: polygon(...)` octagonal mode buttons (which were *commented out* in the template but the CSS rules remained), and an absolute-positioned hexagonal inner element for the cashout button. Most inputs were rendered as `position: absolute; top: 1px; left: 1px` inside a parent — a workaround for missing border styles.

**Before:**
- Title was a gradient `Welcome!` clipped to text in `#ffbc00`.
- Bet/Cashout buttons used `linear-gradient(180deg, #f8fb3b 0%, #956723 100%)` — a yellow→bronze gradient that doesn't appear anywhere else in the design system.
- Inputs had no real border, just a colored inner div positioned 1px inside a parent.
- The `Stop` button for auto-betting used the same orange-yellow gradient as the start button.

**After:**
- Panel: `var(--bg-card)`, `1px solid var(--hairline)`, `border-radius: 14px`, `20px` padding.
- Title rewritten as plain `Place Your Bet` in `var(--text-main)`, 16px Poppins/Inter.
- Section labels (`BET AMOUNT`, `MULTIPLIER`) are uppercase `11px` with `0.6px` letter-spacing in `var(--text-dim)`.
- Inputs use a real bordered container with a transparent `<input>` inside. Focus state: `border-color: rgba(255, 188, 0, 0.4)`.
- Inline 2x / Max / ↑ / ↓ buttons live inside the input pill, `44×32px`, hover transitions to the amber tint.
- Primary action buttons (Place Bet, Cashout): solid `var(--primary)` block, `52px` tall, `border-radius: 10px`, dark `#0a0a0a` text. Hover transitions to `var(--secondary)`; active state scales to `0.99`.
- Auto-betting:
  - Start button = `var(--primary)`
  - Stop button = `var(--loss)` with white text — semantic red instead of the previous yellow gradient.
  - Inputs share the same border + background treatment as the bet inputs for consistency.

---

## 5. Bet rows — `src/components/crash/CrashBetElement.vue`

**Before:** 10px padding, 13px Poppins username, hardcoded `#dbba56` for the multiplier text and `#bbbfd0` for the amount decimals. No overflow protection on long usernames.

**After:**
- Tightened padding to `8px 10px`, `border-radius: 8px`.
- Background: `var(--bg-dark)` with a `var(--glass-border)` outline so rows stand out against the panel.
- Avatar: `24×24px` with a `var(--hairline)` border, `flex-shrink: 0`.
- Username: clipped with `text-overflow: ellipsis` at `max-width: 110px` so long names don't push the multiplier off-screen.
- Multiplier color: `var(--win)` (the bet has cashed out at this multiplier — green is correct).
- Coin amount values use `var(--text-main)` for the integer and `var(--text-dim)` for decimals (subtle hierarchy).

---

## 6. Graph engine — `src/components/crash/CrashGraph.js`

This is the canvas renderer. Several visual improvements and cleanup passes:

**Grid lines.** `drawAxes` now emits a faint grid in `rgba(255, 255, 255, 0.04)` — one horizontal line at every Y tick and one vertical at every X tick, drawn before the labels. This gives the plot the "coordinate plane" feel of the reference design without competing with the curve.

**Label styling.** Tick labels use `11px Inter / Poppins, sans-serif` in `#5e6478` (soft cool grey). Y-axis labels (`1.2x`, `1.4x`, …) sit on the **right** edge of the plot at `plotWidth + 14`; X-axis labels (`1s`, `2s`, …) sit below at `+14px`.

**Plot padding & breakpoints.** Padding inside the canvas frame is split by viewport:

| Viewport | `xStart` (left) | right margin | `yStart` (top) | bottom margin |
|---|---|---|---|---|
| Desktop (≥ 768px) | 60 | 100 | 80 | 80 |
| Mobile (< 768px) | 30 | 60 | 50 | 50 |

Doubling the desktop padding shrinks the plot inside the panel so the curve doesn't feel like it's bursting at the edges.

**X-axis whole-second floor.** Time-tick separation is clamped via `Math.max(1000, tickSeparation(...))` so the axis never shows sub-second labels (`0.1s`, `0.5s`). First visible label is always `1s`, then `2s`, `5s`, etc., depending on auto-spacing.

**Initial slope.** `XDA = 5000`, `YDA = 200` — the graph starts zoomed-in on the early 1.0×–2.0× range, so the curve has a visible angle from t=0 instead of looking flat.

**Smooth curve.** The original `calcGamePayout` floored the multiplier to 2 decimal places, producing a visible staircase pattern. The render loop now uses the raw exponential `Math.pow(Math.E, 0.00006 * t)` and samples every `2 / XScale` ms (≈ 2px on screen). Combined with `lineJoin: round`, the curve is continuous.

**Frozen end state.** When the round ends, `Engine.multi` is set to the crash outcome (instead of being reset to `1.0001`), so the render loop keeps painting the curve at the exact crash point until the next round begins. Line, fill, glow, and tip-dot all switch to `--loss` red during this freeze.

**Cleanup.** Removed unused constants (`XTICK_LABEL_OFFSET`, `XTICK_MARK_LENGTH`, `YTICK_LABEL_OFFSET`, `YTICK_MARK_LENGTH`), the unused `calcGamePayout` helper, the leftover `smoothWidth` variable, and the `formatDecimals` helper. The rocket image asset (`rocket.webp`) is no longer loaded.

---

## Files touched

| File | Change |
|---|---|
| `src/views/Crash.vue` | layout, padding, loading skeleton |
| `src/components/crash/CrashGame.vue` | panel surface, overlay positioning, state ring, network pill, waiting timer |
| `src/components/crash/CrashHistory.vue` | strip card, fade mask |
| `src/components/crash/CrashHistoryElement.vue` | pill chips, token-based colors |
| `src/components/crash/CrashControls.vue` | full restyle of inputs and buttons (reference for shared controller theme) |
| `src/components/crash/CrashBetElement.vue` | row layout, ellipsis, tokens |
| `src/components/crash/CrashGraph.js` | grid lines, axis styling, padding split, whole-second X axis, smooth curve, cleanup |

## Files no longer referenced

- `src/assets/img/crash/crash-back.gif`
- `src/assets/img/crash/rocket.webp`

Safe to delete from the assets directory once verified visually.

## Design tokens in use

From `src/assets/css/tokens.css`:

- Surfaces: `--bg-dark`, `--bg-card`
- Borders: `--hairline`, `--glass-border`
- Brand: `--primary` (amber), `--secondary` (deeper amber)
- Semantic: `--win` (green), `--loss` (red)
- Text: `--text-main`, `--text-dim`
