import { defineConfig } from 'astro/config';

// GA4 (G-1SHC3B1ZYX, same property as planet-x.co) injected into every
// page head via an Astro integration, so current and future pages are
// tagged without per-page markup. Cross-domain linker stitches sessions
// across planet-x.co, its tagged subdomains, and cratekeys.net (added
// Dec 23, 2026 for the distribution-sprint signal table: hub migration
// page -> cratekeys.net signup must read as one session/funnel).
const googleAnalytics = {
  name: 'planetx-google-analytics',
  hooks: {
    'astro:config:setup': ({ injectScript }) => {
      injectScript(
        'head-inline',
        [
          'window.dataLayer = window.dataLayer || [];',
          'function gtag(){dataLayer.push(arguments);}',
          "gtag('js', new Date());",
          "gtag('config', 'G-1SHC3B1ZYX', { linker: { domains: ['planet-x.co', 'software.planet-x.co', 'xfactoros.planet-x.co', 'rea.planet-x.co', 'cratekeys.net', 'cratekeys.planet-x.co'] } });",
          "var gaScript = document.createElement('script');",
          'gaScript.async = true;',
          "gaScript.src = 'https://www.googletagmanager.com/gtag/js?id=G-1SHC3B1ZYX';",
          'document.head.appendChild(gaScript);',
        ].join('\n'),
      );
    },
  },
};

export default defineConfig({
  site: 'https://software.planet-x.co/',
  output: 'static',
  integrations: [googleAnalytics],
});
