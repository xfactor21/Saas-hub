# planet.X Business Software Hub

Dedicated source for the public Business Software directory at https://software.planet-x.co (renamed from the SaaS Hub on 2026-12-15; the old `saas.planet-x.co` host 301-redirects here). This repository is **not** the company website (`xfactor21/Planetx`).

Seven products are registered in `src/data/products.json`: Client Console, DispatchLoop, Ledgerloop, FormForge, CrateKeys, RelayDesk and StatusPost. The registry is the directory source of truth for purpose, audience, feature summary, official domains, app links, pricing, free-plan allowances and approved trial terms.

## Production status — 2026-12-15

- Vercel project: `planetx-saas-hub` · production domain: `software.planet-x.co` (`saas.planet-x.co` 301-redirects to it via `vercel.json`).
- Production deployment: `dpl_8hKwwec716Uprecb1tXrNbeVGgmS` · READY · built from GitHub `main` commit `2f3ec09755ddafbfe22589af2e70ee534b9f788a` (Business Software rename).
- Read-only browser QA confirmed all seven cards use branded homepage, app and pricing links; all seven branded homepages load; `robots.txt` and `sitemap.xml` load.
- Post-merge live metadata verification confirms the Hub canonical, Open Graph URL and Twitter URL all resolve to `https://software.planet-x.co/`; `robots.txt` and `sitemap.xml` are reachable.
- RelayDesk and StatusPost branded domains are assigned and verified: `relaydesk.planet-x.co`, `statuspost.planet-x.co`.

## Source boundaries

This repository contains the **directory only**. The seven individual application projects are independent Vercel projects and currently have no GitHub remote configured in their Vercel project records. Their production sources are available as Vercel deployment snapshots. Do not copy the application source into this public repository: create/connect private repositories for the individual applications before claiming GitHub source parity.

## Outstanding release-quality work

- FormForge, CrateKeys, RelayDesk and StatusPost: public homepage canonical/Open Graph URLs still point at their `*.vercel.app` aliases rather than the branded domains. The portable FormForge/CrateKeys patch is staged in `ops/seo/`; RelayDesk and StatusPost need the same source-level treatment.
- FormForge, CrateKeys, RelayDesk and StatusPost: public pricing pages show Free and monthly paid plans plus the approved 14-day payment-method-required trial, but do not currently display the approved annual price. Client Console, DispatchLoop and Ledgerloop show monthly and annual prices.
- Google Search Console: GSC Wizard access is subscription-gated; sitemap submission, indexing and Google-selected canonical remain unverified.

## Documentation

- [Seven-product marketing and sales guide](docs/marketing/saas-portfolio-marketing-guide.md)
- [FormForge / CrateKeys SEO rollout notes](ops/seo/README.md)
- [SEO postbuild patch](ops/seo/seo-canonical-postbuild.mjs)

Build and test: `npm install`, `npm test`, `npm run build` (Astro static export in `dist/`). This Hub has no API endpoints or secrets; customer accounts, subscriptions and payments stay in the individual products.
