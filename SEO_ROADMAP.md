# Luxbyt SEO Roadmap

Brand: **Luxbyt - Skin Marketplace and Crypto Gaming Hub**  
Domain: **luxbyt.com**

This document tracks SEO work for making Luxbyt discoverable in search and reliable when shared on Discord, X, Telegram, and other preview crawlers.

---

## Current Status

Luxbyt now has the core SEO foundation in place:

- Static SEO essentials are present in `public/index.html`, `public/robots.txt`, and `public/sitemap.xml`.
- Route-level metadata is handled through `src/utils/seo.js` and `vue-meta`.
- Main public navigation is exposed through header/footer links and `SiteNavigationElement` JSON-LD to help Google infer sitelinks.
- Public route prerendering is configured through `@prerenderer/webpack-plugin`, but it is opt-in with `ENABLE_PRERENDER=true` because Vercel's default build image cannot launch Puppeteer's Chrome without native system libraries.
- The default social preview image exists at `public/og-default.png` using the Luxbyt logo on a black 1200x630 background.
- Google-facing square favicon assets exist at `public/favicon-48x48.png`, `public/favicon-192x192.png`, and `public/apple-touch-icon.png`.
- `/roll` is consolidated into `/slide` with both a Vue Router redirect and a Vercel permanent redirect.

---

## Phase 0 - Brand Hygiene (DONE)

- [x] Remove off-brand gambling-vertical references from copy, package metadata, social links, and chat URL parsing.
- [x] Align `public/index.html` title and description with "Skin Marketplace and Crypto Gaming Hub".
- [x] Use Luxbyt branding consistently in metadata and social preview tags.

> Verify the real social handles in `src/components/footer/Footer.vue` before production launch.

## Phase 1 - Static Essentials (DONE)

- [x] `public/robots.txt` allows public routes and disallows admin/profile/cashier/deposit/withdraw plus OAuth and reset redirects.
- [x] `public/sitemap.xml` lists indexable public routes only.
- [x] `public/index.html` includes `lang="en"`, theme color, canonical, default OG/Twitter Card tags, Organization JSON-LD, WebSite JSON-LD, and a noscript fallback.
- [x] `public/index.html` includes `SiteNavigationElement` JSON-LD for key public pages.
- [x] `public/og-default.png` exists at 1200x630.
- [x] Dedicated square favicon assets are linked from `public/index.html` for Google search result icons and browser/app icons.
- [x] `vercel.json` includes security headers, immutable asset caching, no-cache for `index.html`, SPA rewrites, and a permanent `/roll` to `/slide` redirect.

## Phase 2 - Per-Route Metadata (DONE)

- [x] `src/utils/seo.js` builds title, description, canonical, robots, OG, Twitter, and optional breadcrumb JSON-LD metadata.
- [x] Public views have route-specific titles and descriptions.
- [x] Private/admin/account routes use `noindex` metadata where applicable.
- [x] Public pages include breadcrumb JSON-LD where useful.

## Phase 3 - Crawlable SPA Output (PARTIAL)

- [x] Installed `@prerenderer/webpack-plugin` and `@prerenderer/renderer-puppeteer`.
- [x] Added opt-in production prerendering in `vue.config.js` for public routes:
  `/`, `/cases`, `/battles`, `/crash`, `/mines`, `/roulette`, `/plinko`, `/blackjack`, `/towers`, `/slide`, `/marketplace`, `/rewards`, `/affiliate`, `/leaderboard`, `/fair/*`, `/faq`, `/terms`, and `/privacy`.
- [x] Added a prerender-only settings fallback in `src/App.vue` so static rendering does not wait for the general socket.
- [x] Verified the default production build passes without prerendering on Vercel.
- [ ] Run prerendering only in a Chrome-capable build environment with `ENABLE_PRERENDER=true`, or move to SSR/static generation if Vercel-hosted prerendered HTML is required.

## Phase 4 - Content & On-Page (PARTIAL)

- [x] Added `.sr-only` utility in `src/assets/css/global.css`.
- [x] Every public landing page has a semantic `<h1>`.
- [x] Home page now has a single page-level `<h1>`; carousel titles are `<h2>`.
- [x] High-impact catalog images have useful `alt` text and `loading="lazy"` where already touched.
- [ ] Add richer static body copy to the best SEO landing pages: `/marketplace`, `/cases`, `/fair`, `/crash`, `/mines`, `/roulette`, `/plinko`, `/blackjack`, `/towers`, and `/slide`.
- [ ] Write a stronger public "Provably Fair" explainer targeting long-tail queries such as "provably fair crypto gaming" and "provably fair crash mines roulette".
- [ ] Continue adding meaningful `alt` text and lazy loading to remaining image-heavy components as they are touched.
- [ ] Consider marking dynamic instance pages such as `/battles/:gameId` as `noindex`, while creating intentional SEO pages for case/category content if needed.

## Phase 5 - Performance / Core Web Vitals (PARTIAL)

- [x] Route views are lazy-loaded in `src/router/index.js`.
- [ ] Enable prerendering in a compatible CI/build environment so crawlers and social preview bots receive route HTML without executing JavaScript.
- [ ] Replace the global FontAwesome CDN stylesheet with local icon components or a smaller icon bundle.
- [ ] Self-host fonts or reduce loaded font families.
- [ ] Add a deliberate preload for the real above-the-fold hero image after the final hero design is settled.
- [ ] Run Lighthouse/PageSpeed after deployment and target LCP under 2.5s, CLS under 0.1, and INP under 200ms.

## Phase 6 - Off-Page / Launch Checks

- [ ] Verify Google Search Console and Bing Webmaster Tools.
- [ ] Submit `https://luxbyt.com/sitemap.xml` to both.
- [ ] Test `https://luxbyt.com/og-default.png` in Discord, X Card Validator, and Facebook Sharing Debugger.
- [ ] Run Google Rich Results Test against `/`, `/marketplace`, `/cases`, and `/fair`.
- [ ] Monitor Google Search Console for sitelinks. Google generates sitelinks algorithmically; they cannot be forced, but clear navigation, sitemap coverage, and brand search demand improve the odds.
- [ ] Add the site to relevant skin trading and crypto gaming directories after launch copy is final.

---

## Acceptance Checks

After deploy, verify:

1. `view-source:https://luxbyt.com/marketplace` contains the page title, meta description, canonical, and `<h1>`.
2. `view-source:https://luxbyt.com/cases` contains the route-specific metadata and visible/prerendered case content.
3. `https://luxbyt.com/roll` permanently redirects to `https://luxbyt.com/slide`.
4. `https://luxbyt.com/og-default.png` returns a 1200x630 PNG.
5. `https://luxbyt.com/favicon-48x48.png` returns a square 48x48 PNG; Google may take days or weeks to refresh the favicon shown in search results.
6. Search Console can fetch and parse `https://luxbyt.com/sitemap.xml`.
