# Luxbyt SEO Roadmap

Brand: **Luxbyt — Skin Marketplace and Crypto Gaming Hub**
Domain: **luxbyt.com**

This document tracks the work needed to make Luxbyt discoverable and shareable. Tasks are ordered cheapest-to-highest-effort.

---

## Phase 0 — Brand hygiene (DONE)

- [x] Remove off-brand gambling-vertical references from copy, package metadata, social links, and chat URL parsing.
- [x] Align `public/index.html` `<title>` + `<meta description>` with the official positioning ("Skin Marketplace and Crypto Gaming Hub").

> Note: the off-brand social handles in [src/components/footer/Footer.vue](src/components/footer/Footer.vue) were changed to `luxbyt`. **Verify the real handles exist** before deploy.

## Phase 1 — Static essentials (DONE)

- [x] [public/robots.txt](public/robots.txt) — allows public routes, disallows admin/profile/cashier/deposit/withdraw + OAuth/verify redirects, links sitemap.
- [x] [public/sitemap.xml](public/sitemap.xml) — 27 public URLs with `changefreq` + `priority`.
- [x] [public/index.html](public/index.html) — `lang="en"`, theme color, canonical, full OG + Twitter Card, JSON-LD `Organization` + `WebSite` with `SearchAction`, `<noscript>` fallback. **Still TODO: create `og-default.png` (1200×630).**
- [x] [vercel.json](vercel.json) — SPA rewrites, security headers (X-Frame, Referrer-Policy, Permissions-Policy), immutable cache for hashed assets, no-cache for `index.html`.

## Phase 2 — Per-route metadata (DONE)

- [x] Created [src/utils/seo.js](src/utils/seo.js) — single helper builds full meta block (title, description, OG, Twitter, canonical, optional `noindex`, optional `BreadcrumbList` JSON-LD).
- [x] Migrated all 29 views from minimal `metaInfo: { title }` to `metaInfo: seoMeta({ ... })`. Public views get descriptive titles + descriptions; auth/admin views (`profile/*`, `cashier`, `deposit/*`, `withdraw/*`, `admin/*`, `streammer/*`, `mbattles/*`) get `noindex: true`.

## Phase 4 — Content & on-page (PARTIAL)

- [x] Added `.sr-only` utility to [src/assets/css/global.css](src/assets/css/global.css).
- [x] Semantic `<h1>` on every public landing view (visible where the page already had a title element; sr-only on game pages where the UI is canvas/control-heavy).
- [x] `BreadcrumbList` JSON-LD on all public game/landing pages via `breadcrumbs: [...]` option of the helper.
- [x] `loading="lazy"` + `alt` added on high-impact catalog images: home `PaymentMethods`, `Games`, `FeaturedSkins`, footer `gambleaware`, `UnboxBoxElement`, `BattlesBoxElement`.
- [ ] **Remaining (large surface, low marginal SEO value):** the rest of the ~290 `<img>` tags in components/admin/modals. Add `loading="lazy"` + `alt` per file as you touch them, rather than in one risky sweep.
- [ ] Public "Provably Fair" explainer page content (you write; the route + JSON-LD is already wired).

## Phase 5 — Performance (PARTIAL)

- [x] Routes already lazy-loaded in [src/router/index.js](src/router/index.js) (only `Home` eager, by design).
- [ ] FontAwesome bulk CSS replacement (deferred — risky refactor, separate task).
- [ ] Self-host fonts / drop unused families (deferred).
- [ ] Hero image preload (depends on which hero variant goes live).

---

## Phase 1 — Static essentials (1 day)

### 1.1 `public/robots.txt`
Allow indexing of public pages, block `/admin`, `/profile`, `/cashier`, etc., and point to the sitemap.

```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /profile
Disallow: /cashier
Disallow: /deposit
Disallow: /withdraw

Sitemap: https://luxbyt.com/sitemap.xml
```

### 1.2 `public/sitemap.xml`
List every public route once: `/`, `/unbox`, `/battles`, `/upgrader`, `/blackjack`, `/crash`, `/mines`, `/roulette`, `/plinko`, `/towers`, `/rewards`, `/affiliates`, `/faq`, `/terms`, `/fairness`.

Use a generator script in `scripts/generate-sitemap.js` and run on build (`vue-cli-service build && node scripts/generate-sitemap.js`).

### 1.3 `public/index.html` upgrades
- Set `<html lang="en">` (currently empty).
- Add canonical: `<link rel="canonical" href="https://luxbyt.com/" />` (dynamic per route via vue-meta later).
- Add Open Graph + Twitter Card defaults:
  ```html
  <meta property="og:site_name" content="Luxbyt" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Luxbyt — Skin Marketplace and Crypto Gaming Hub" />
  <meta property="og:description" content="Buy, sell, and trade CS2 skins; deposit and withdraw crypto; play provably-fair games on one balance." />
  <meta property="og:image" content="https://luxbyt.com/og-default.png" />
  <meta property="og:url" content="https://luxbyt.com/" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:site" content="@luxbyt" />
  ```
- Create `public/og-default.png` (1200×630). One per major page later.
- Add JSON-LD `Organization` + `WebSite` blocks:
  ```html
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Luxbyt",
    "url": "https://luxbyt.com",
    "logo": "https://luxbyt.com/logo.png",
    "sameAs": ["https://x.com/luxbyt", "https://discord.gg/wUm54sUrgb"]
  }
  </script>
  ```

### 1.4 `vercel.json` review
Confirm SPA rewrites don't 200-mask genuine 404s. Make sure HTTPS is enforced and add long-cache headers for hashed assets.

---

## Phase 2 — Per-route metadata via `vue-meta` (1–2 days)

`vue-meta@2` is already in dependencies but currently unused for SEO purposes. Each top-level view should declare:

```js
metaInfo() {
  return {
    title: 'CS2 Cases — Open Provably-Fair Cases | Luxbyt',
    meta: [
      { name: 'description', content: 'Open CS2 cases with crypto on Luxbyt. Provably-fair, instant payouts, real skin withdrawals.' },
      { property: 'og:title', content: 'CS2 Cases — Luxbyt' },
      { property: 'og:description', content: '...' },
      { property: 'og:url', content: 'https://luxbyt.com/unbox' },
      { property: 'og:image', content: 'https://luxbyt.com/og/unbox.png' },
    ],
    link: [{ rel: 'canonical', href: 'https://luxbyt.com/unbox' }],
  };
}
```

Files that need `metaInfo` blocks:

| View | Target title |
| --- | --- |
| [Home.vue](src/views/Home.vue) | Luxbyt — Skin Marketplace and Crypto Gaming Hub |
| [unbox/Unbox.vue](src/views/unbox/Unbox.vue) | CS2 Cases — Open Provably-Fair Cases \| Luxbyt |
| [Battles.vue](src/views/Battles.vue) | Case Battles — 1v1, 2v2, Group \| Luxbyt |
| [Crash.vue](src/views/Crash.vue) | Crash — Provably-Fair Crypto Game \| Luxbyt |
| [Mines.vue](src/views/Mines.vue) | Mines — Provably-Fair Crypto Game \| Luxbyt |
| [Roulette.vue](src/views/Roulette.vue) | Roulette — Provably-Fair Crypto Game \| Luxbyt |
| [Plinko.vue](src/views/Plinko.vue) | Plinko — Provably-Fair Crypto Game \| Luxbyt |
| [Blackjack.vue](src/views/Blackjack.vue) | Blackjack — Provably-Fair Crypto Game \| Luxbyt |
| [Upgrader.vue](src/views/Upgrader.vue) | Skin Upgrader — Trade Up CS2 Skins \| Luxbyt |
| [Towers.vue](src/views/Towers.vue) | Towers — Provably-Fair Crypto Game \| Luxbyt |
| [Rewards.vue](src/views/Rewards.vue) | Rewards & Promo Codes \| Luxbyt |
| [Affiliates.vue](src/views/Affiliates.vue) | Affiliate Program \| Luxbyt |
| [Fairness.vue](src/views/Fairness.vue) | Provably-Fair System \| Luxbyt |
| [Terms.vue](src/views/Terms.vue) | Terms of Service \| Luxbyt |
| [Faq.vue](src/views/Faq.vue) | FAQ \| Luxbyt |

Replace the ad-hoc `document.title` assignments (e.g. [Withdraw.vue:75](src/views/withdraw/Withdraw.vue#L75)) with `metaInfo`.

---

## Phase 3 — Make the SPA crawlable (2–4 days)

This is the real SEO blocker. Today bots fetch `<div id="app"></div>` and have to execute JS. Google can; Bing, LinkedIn, Discord, Slack, Twitter cannot.

**Recommended: prerender static marketing/game-list pages at build.**

1. Install `@prerenderer/webpack-plugin` and `@prerenderer/renderer-puppeteer`.
2. Add to [vue.config.js](vue.config.js):
   ```js
   const PrerenderPlugin = require('@prerenderer/webpack-plugin');
   const PuppeteerRenderer = require('@prerenderer/renderer-puppeteer');

   module.exports = {
     configureWebpack: {
       plugins: [
         new PrerenderPlugin({
           staticDir: path.join(__dirname, 'dist-web'),
           routes: [
             '/', '/unbox', '/battles', '/crash', '/mines', '/roulette',
             '/plinko', '/blackjack', '/upgrader', '/towers',
             '/rewards', '/affiliates', '/fairness', '/faq', '/terms',
           ],
           renderer: new PuppeteerRenderer({ renderAfterTime: 2000 }),
         }),
       ],
     },
   };
   ```
3. Game tables, chat, and authenticated routes stay client-rendered (no SEO value).
4. Verify with `curl https://luxbyt.com/unbox | grep '<h1'` — should see actual HTML.

**Alternative (heavier):** migrate to Nuxt 2 for SSR. Only worth it if user-state-aware SEO is needed (it isn't, for a marketplace).

---

## Phase 4 — Content & on-page (ongoing)

- Add semantic `<h1>` to each landing view (one per page).
- Add `alt` text to all images, especially case/skin thumbnails.
- Use `loading="lazy"` on below-the-fold images.
- Add a public "Provably Fair" explainer page targeting `provably fair crypto gaming` and `provably fair crash mines roulette` long-tail keywords (use them in body text, not meta).
- Add per-game JSON-LD `Game` schema where applicable.
- Add `BreadcrumbList` JSON-LD on game pages.

---

## Phase 5 — Performance (Core Web Vitals)

Google ranks slow SPAs lower. Measure with Lighthouse on each major route.

- Lazy-load routes: `() => import('./views/Crash.vue')` in [router/index.js](src/router/index.js).
- Strip unused fonts — `index.html` loads Outfit + Montserrat + Archivo Black + Space Grotesk. Audit which are actually used.
- Replace `font-awesome/6.4.0/css/all.min.css` (huge) with only the icons used, via `@fortawesome/vue-fontawesome` or SVG sprites.
- Self-host fonts to remove the `fonts.googleapis.com` round-trip.
- Add `<link rel="preload">` for hero images.

Target: LCP < 2.5s, CLS < 0.1, INP < 200ms.

---

## Phase 6 — Off-page

- Submit verified property in Google Search Console + Bing Webmaster Tools.
- Submit `sitemap.xml` in both.
- Add the site to relevant directories (skin trading aggregators, crypto-gaming review sites).
- Set up `link rel="me"` on social handles for verified ownership.

---

## Out of scope (deliberately)

- AMP — dead.
- Hreflang / i18n — only English for now.
- Server-rendered authenticated routes — not SEO-relevant.

---

## Acceptance checks

After each phase, confirm:

1. `view-source:https://luxbyt.com/unbox` contains the page's `<h1>` and meta description in raw HTML.
2. Twitter Card Validator and Facebook Sharing Debugger render the OG image and title correctly.
3. `https://search.google.com/test/rich-results` passes JSON-LD validation.
4. `https://pagespeed.web.dev/` shows LCP < 2.5s on mobile for the home page.
