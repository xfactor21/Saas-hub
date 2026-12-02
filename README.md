# planet.X SaaS Hub

Dedicated source for the public SaaS directory at https://saas.planet-x.co. This repository is **not** the company website (`xfactor21/Planetx`).

Seven products are registered in `src/data/products.json`: Client Console, DispatchLoop, Ledgerloop, FormForge, CrateKeys, RelayDesk and StatusPost. The registry is the directory source of truth for purpose, audience, feature summary, official domains, app links, pricing, free-plan allowances and approved trial terms.

## Production status — 2026-12-02

- Vercel project: `planetx-saas-hub` · production domain: `saas.planet-x.co`.
- Production deployment: `dpl_Cu2FF21HZ1Hp4ftSPhpebYdJBT68` · READY · built from GitHub `main` commit `773d694ded66320cf613d84fb0433231a488c4ae`.
- Read-only browser QA confirmed all seven cards use branded homepage, app and pricing links; all seven branded homepages load; `robots.txt` and `sitemap.xml` load.
- Current source declares the Hub canonical as `https://saas.planet-x.co/`; the browser audit reported `https://www.planet-x.co/apps`. Re-check raw production HTML before declaring canonical fully reconciled.
- RelayDesk and StatusPost branded domains are assigned and verified: `relaydesk.planet-x.co`, `statuspost.planet-x.co`.

## Source boundaries

This repository contains the **directory only**. The seven individual application projects are independent Vercel projects and currently have no GitHub remote configured in their Vercel project records. Their production sources are available as Vercel deployment snapshots. Do not copy the application source into this public repository: create/connect private repositories for the individual applications before claiming GitHub source parity.

## Outstanding release-quality work

- FormForge and CrateKeys: branded domains are live, but their deployed canonical/Open Graph/robots/sitemap output still needs a tested source-level patch in each independent app.
- RelayDesk: approved public plan pricing/trial details are missing from its branded pricing page.
- StatusPost: annual Team pricing/trial disclosure should be made explicit on the public pricing page.
- Google Search Console: GSC Wizard access is subscription-gated; sitemap submission, indexing and Google-selected canonical remain unverified.

## Documentation

- [Seven-product marketing and sales guide](docs/marketing/saas-portfolio-marketing-guide.md)
- [FormForge / CrateKeys SEO rollout notes](ops/seo/README.md)
- [SEO postbuild patch](ops/seo/seo-canonical-postbuild.mjs)

Build and test: `npm install`, `npm test`, `npm run build` (Astro static export in `dist/`). This Hub has no API endpoints or secrets; customer accounts, subscriptions and payments stay in the individual products.
