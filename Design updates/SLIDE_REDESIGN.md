# Slide Game Redesign

A pass over the Slide page (route name `Slide`, code-named `Roll` in the repo) to remove the four tier-PNG card backgrounds and bring the bet controller in line with the [Shared Controller UI Theme](./CRASH_REDESIGN.md#shared-controller-ui-theme-apply-to-mines--towers--slide) from `CRASH_REDESIGN.md`.

All colors, surfaces, and borders now come from `src/assets/css/tokens.css` — no `roll/1.png`–`4.png`, no `--grad-primary` CTA, no SVG bowling-pin icon.

---

## 1. Reel cards — `src/components/roll/RollCard.vue`

**Before:** each card sat on top of a tier-specific PNG (`roll/1.png` → default/sub-2×, `roll/2.png` → low, `roll/3.png` → mid, `roll/4.png` → high) layered via an absolutely positioned `<img class="card-inner-icon">`. The card body also rendered an unused `inner-win` block (with a commented-out hat-image background pulled from `rbxcdn.com`), a commented-out `inner-lose` SVG, and a `card-inner` div that was `position: absolute; top: 1px; left: 1px` — the same anti-pattern called out in the crash doc. The data block carried 50 hardcoded Roblox hat URLs that never appeared on screen.

**After:**
- All four PNGs removed from the template — no `card-inner-icon`, no `inner-win` / `win-image`, no `inner-lose`.
- Card body collapsed to two elements: an optional `card-amount` pill (only when the viewer has a winning bet at or above this multiplier) and a single large `card-multiplier`.
- Surface is now a real bordered container — `var(--bg-dark)` background, `var(--hairline)` border, `14px` radius. No more `position: absolute; top: 1px; left: 1px` shim.
- The 50-item `rollItems` Roblox-hat data block and the `rollGetItem` computed were deleted (both unused after the image removal).

### Two-axis tier coloring

The original code conflated two ideas into one class set (`card-low` / `card-mid` / `card-high`) that only applied when the card was *also* within the user's win range. The new component splits them:

| Signal | Drives | Trigger |
|---|---|---|
| `tier-low` / `tier-mid` / `tier-high` (always present) | Multiplier-text color, landing-glow color | Absolute multiplier value (≥ 2× / ≥ 5× / ≥ 20×) |
| `is-win` (conditional) | Card border-color + faint gradient fill | Multiplier ≥ user's lowest active bet multiplier |

So the *number* always reads in its tier color, while the *card chrome* only "lights up" for cards that would pay out at the user's current bet. Both signals share a `--tier-color` / `--tier-rgb` CSS variable per tier so the landing animation, border, and fill all stay in sync.

| Tier | `--tier-color` | `--tier-rgb` |
|---|---|---|
| `tier-base` (< 2×) | `var(--text-dim)` | `148, 153, 179` |
| `tier-low` (2× – 5×) | `var(--win)` | `46, 213, 115` |
| `tier-mid` (5× – 20×) | `var(--primary)` | `255, 188, 0` |
| `tier-high` (≥ 20×) | `var(--accent)` | `255, 71, 87` |

### Landing celebration (new)

When the reel settles, the outcome card briefly celebrates. The animation is driven by an `is-landed` boolean prop set from the parent (see §2). Three layered effects with **two-phase timing** — the scale pop ends before the snap-back slide so the card has settled to `scale: 1` before it starts moving, while the glow + ring run longer and trail through the slide for a "trailing-light" finish rather than a hard cut.

| Effect | Duration | Implementation | Rationale |
|---|---|---|---|
| Pop | 500ms | `card-land-pop` scales `1 → 1.085 → 1`, `cubic-bezier(0.16, 1, 0.3, 1)` | Must return to `scale: 1` *before* snap-back at `timeLeft + 500ms` — a scaled card sliding off-center looks broken |
| Radial glow (`::before`) | 900ms | `radial-gradient` tinted by `--tier-rgb`, scales `0.8 → 1.4` while fading `0 → 1 → 0`, `ease-out forwards` | Trails through the 200ms snap-back slide and fades out shortly after the reel resettles — reads as "this is where it landed" |
| Ring (`::after`) | 900ms | 1.5px tier-colored border + layered `box-shadow` (inner 1px ring + 24px outer glow), fades in for ~20% then back out, `ease-out forwards` | Same trailing-light treatment as the glow |

The `is-landed` window is held open by `RollGame.vue` for the full **900ms** (not 500ms) so the glow and ring get to play out rather than being clipped when the class is removed. The original implementation used a 500ms hold which cut the glow/ring mid-fade — extended to 900ms so the longer effects can complete on their own keyframes.

---

## 2. Reel container — `src/components/roll/RollGame.vue`

The reel renders 60 cards (3 rows × 20). Row 2 col 9 (index **49**) is special: when game state is `rolling` or `completed`, `rollGetMultipliers` injects `rollGame.outcome / 100` there — that is *the* outcome card, the one the reel ends up centering on the spinner selector.

Two new pieces of state surface that to the cards:

```js
data() {
  return {
    // ...
    rollLandedTimeout: null,
    landedIndex: null,
  };
}
```

`landedIndex` is non-null only during the 900ms after the spin lands:

- Set to `49` inside the existing `setTimeout(..., timeLeft)` that also flips `rollWin = true` (i.e., the exact moment the reel finishes its `cubic-bezier(0.05, 0.85, 0.25, 1)` transit).
- Cleared 900ms later by `rollLandedTimeout`. That's deliberately longer than the snap-back's `timeLeft + 500ms` trigger — the pop animation has already ended by then (it's a 500ms keyframe), but the glow + ring keyframes run 900ms so they trail through the snap-back slide and fade naturally instead of being clipped when the class is removed.
- Force-cleared on `state === "created"` (new round) — same place `rollWin` resets — so a fast round-over → round-start never leaves a stale celebration.
- `clearTimeout(this.rollLandedTimeout)` added to `beforeDestroy` alongside the existing `rollEndTimeout` cleanup.

The template binds it per card:

```vue
<RollCard
  v-for="(multiplier, index) in rollGetMultipliers"
  v-bind:key="index"
  v-bind:multiplier="multiplier"
  v-bind:is-landed="index === landedIndex" />
```

No changes to the reel math, transform targets, or transition timings — those are documented in the existing inline comments on lines 144–185 and are still the source of truth for the `2542px` / `-2418px` / `124px-pitch` magic numbers.

---

## 3. Controls panel — `src/components/roll/RollControls.vue`

This file inherited the same accumulated cruft the crash doc called out. The original used:

- A `--grad-primary` `linear-gradient` CTA with a heavy `0 6px 18px rgba(255, 188, 0, 0.25)` shadow.
- A large inline SVG of a stylized bowling pin (over 70 lines of `<path>` + gradient defs) wedged into the Place Bet button.
- Five amount buttons (`CLEAR`, `+10`, `1/2`, `2x`, `MAX`) where `MAX` got its own gradient treatment and `+10` was hidden under 768px.
- A side-by-side `multiplier-input + Place Bet button` layout (`flex: 1 1 50%` on each) that fought with mobile (the `flex` shorthand needed an explicit `flex: 0 0 auto` reset on the column flip).
- A dead `RollRecentElement` import + a commented-out `controls-recent` block.

The new file is a direct application of the shared controller theme. Going section by section:

| Element | Old | New |
|---|---|---|
| Panel | `padding: 18px 20px`, `border-radius: 16px`, `border: 1px solid var(--glass-border)` | `padding: 20px`, `border-radius: 14px`, `border: 1px solid var(--hairline)` |
| Title | (none) | Plain `Place Your Bet`, `16px Poppins/Inter`, weight 600, `var(--text-main)` |
| Section labels | `13px / weight 600 / 0.4px` letter-spacing | `11px / weight 500 / 0.6px` letter-spacing, uppercase, `var(--text-dim)` |
| Bet-amount input | 46px tall, `overflow: hidden` to clip a non-bordered pseudo-element | 44px tall, real `1px solid var(--hairline)` border, `rgba(255, 188, 0, 0.4)` on `:focus-within` |
| Multiplier input | 56px tall, separate `bet-multiplier` styles, `overflow: hidden` | Identical 44px field as bet-amount — single recipe, two instances |
| Coin icon | `position: absolute; left: 10px` — same pattern, retained | Same — pulled to `.field-icon` and reused |
| Inline buttons | `min-width: 44px`, `height: 34px`, `border: 1px solid var(--glass-border)`, hover swaps to `--bg-active` + `--primary` border | `min-width: 44px`, `height: 32px`, no border, transparent `rgba(255, 255, 255, 0.04)` background, hover `rgba(255, 188, 0, 0.12)` + `var(--primary)` text |
| `MAX` button | Special-cased with `--grad-primary` background + `#1a1208` text | Identical treatment to every other inline button — no special case |
| Place Bet | `flex: 1 1 50%`, 56px, `--grad-primary`, `0 6px 18px rgba(255, 188, 0, 0.25)` shadow, embedded 70-line SVG | Full-width, 52px, solid `var(--primary)`, no shadow, no icon, `#0a0a0a` text, hover → `var(--secondary)`, active `scale(0.99)`, disabled while `socketSendLoading !== null` |

The desktop layout also flipped from a 50/50 row to a vertical stack (label → amount field → label → multiplier field → CTA). Mobile already stacked everything, so the responsive logic that did the column-flip reset (`flex: 0 0 auto` override) is no longer needed — the column is the only layout now.

Inline amount buttons are now `Clear / ½ / 2× / Max` (using glyphs instead of `1/2` / `2x` / `MAX` text) and the multiplier buttons are `−` / `+` text rather than the `iconup.png` / `icondown.png` chevron PNGs.

### Things deleted from this file

- The 70-line bowling-pin SVG + its five `<linearGradient>` defs and `<mask>` clip paths.
- `iconup.png` / `icondown.png` `<img>` references inside the multiplier `±` buttons.
- `rollRepeat` data + `rollToggleRepeat` method + the `rollSetBet` method (no recent-bets UI to call them from anymore).
- The `RollRecentElement` import + `components` registration + the `controls-recent` / `recent-title` / `recent-list` CSS rules.
- The `rollGetRecentBets` computed property (only consumer was the deleted block).
- `.button-add`, `.button-max` style branches; the `.amount-buttons` / `.multiplier-buttons` selector pair (now `.field-buttons`).

---

## Files touched

| File | Change |
|---|---|
| `src/components/roll/RollCard.vue` | Removed 4 PNG backgrounds + 50-row hardcoded items data, added two-axis tier classes (`tier-*` + `is-win`), added `is-landed` celebration (pop + radial glow + ring) |
| `src/components/roll/RollGame.vue` | Added `landedIndex` data + `rollLandedTimeout`, set/clear in the rolling-state watcher and `created`/`beforeDestroy`, bound to `<RollCard :is-landed>` |
| `src/components/roll/RollControls.vue` | Full restyle to the shared controller theme — flat panel, plain title, real bordered fields, solid `--primary` CTA, vertical stack, SVG bowling-pin removed |

## Files no longer referenced

- `src/assets/img/roll/1.png`
- `src/assets/img/roll/2.png`
- `src/assets/img/roll/3.png`
- `src/assets/img/roll/4.png`
- `src/assets/img/iconup.png` *(also check other consumers before deleting)*
- `src/assets/img/icondown.png` *(also check other consumers before deleting)*

`RollRecentElement.vue` is also no longer imported anywhere; left on disk in case the "recent bets" sidebar is revived.

Safe to delete the four `roll/*.png` assets once verified visually.

## Design tokens in use

From `src/assets/css/tokens.css`:

- Surfaces: `--bg-dark`, `--bg-card`
- Borders: `--hairline`, `--glass-border`
- Brand: `--primary` (amber), `--secondary` (deeper amber)
- Semantic: `--win` (green), `--accent` / `--loss` (red)
- Text: `--text-main`, `--text-dim`

Per-tier color is also exposed locally on `.roll-card` as `--tier-color` and `--tier-rgb`, so the multiplier text, win-state border, and the three landing-animation effects (pop, glow, ring) all read from the same source.
