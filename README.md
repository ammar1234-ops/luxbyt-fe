# luxbyt-frontend

Luxbyt — Skin Marketplace and Crypto Gaming Hub. Buy, sell, and trade CS2 skins, deposit and withdraw crypto, and play provably-fair Cases, Crash, Mines, Roulette, Plinko, and Battles on the same balance.

## Project setup
```
npm install
```

### Compiles and hot-reloads for development
```
npm run serve
```

### Compiles and minifies for production
```
npm run build
```
javascript-obfuscator dist --output dist-web

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).



## Color tokens (2026 redesign)

Defined in `src/assets/css/tokens.css` (auto-imported via `main.js`). Prefer `var(--token)` in new code.

| Token              | Hex / value                  | Role                                    |
| ------------------ | ---------------------------- | --------------------------------------- |
| `--bg-dark`        | `#060606`                    | App background base                     |
| `--bg-card`        | `#0d0d0d`                    | Cards, header, dropdowns                |
| `--bg-chat`        | `#0a0a0a`                    | Chat input area                         |
| `--bg-modal`       | `#141414`                    | Modal surfaces                          |
| `--bg-active`      | `rgba(255,188,0,0.08)`       | Amber-tinted active/selected highlight  |
| `--primary`        | `#ffbc00`                    | Brand gold/amber — CTAs, gradients      |
| `--secondary`      | `#ff9d00`                    | Gradient pair with primary              |
| `--accent`         | `#ff4757`                    | Notification badge, expired/sold        |
| `--text-main`      | `#ffffff`                    | Primary text                            |
| `--text-dim`       | `#9499b3`                    | Secondary / muted text                  |
| `--glass-bg`       | `rgba(13,13,13,0.7)`         | Glassmorphism panels                    |
| `--glass-border`   | `rgba(255,255,255,0.03)`     | Hairline borders                        |
| `--hairline`       | `#1f1f1f`                    | Solid hairline (when rgba won't work)   |
| `--win`            | `#2ed573`                    | Wins / buys                             |
| `--loss`           | `#ff4757`                    | Losses / sold                           |
| `--grad-primary`   | `linear-gradient(135deg,...)`| Brand gradient (primary → secondary)    |

### Legacy palette (replaced — do not reuse)

| Old        | →   | New       |
| ---------- | --- | --------- |
| `#0E1318`  | →   | `#060606` |
| `#151A23`  | →   | `#0d0d0d` |
| `#222835`  | →   | `#141414` |
| `#232B3A`  | →   | `#1a1a1a` |
| `#172327`  | →   | `#1f1f1f` |
| `#9D6B26`  | →   | `#ffbc00` |
| `#B8860B`  | →   | `#ff9d00` |
| `#EEEEEE`  | →   | `#ffffff` |