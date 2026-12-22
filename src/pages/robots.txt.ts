// Explicit AI/search bot allows matching www.planet-x.co robots.txt, so the
// hub is crawlable by the same agents as the main site. Specific groups
// override User-agent: *, so each carries the same disallows.
const BOTS = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot',
  'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended',
  'Googlebot', 'Bingbot', 'CCBot', 'Meta-ExternalAgent', 'Meta-ExternalFetcher',
  'Applebot-Extended', 'DuckDuckBot', 'anthropic-ai', 'cohere-ai', 'YouBot',
  'Bytespider', 'Amazonbot', 'Applebot',
];
const RULES = 'Allow: /\nDisallow: /api/\nDisallow: /account/\nDisallow: /admin/\n';
export function GET() {
  const body =
    'User-agent: *\n' + RULES +
    '\n# AI Search Bots - Explicit Allow for GEO/AEO - DO NOT BLOCK\n' +
    BOTS.map((bot) => 'User-agent: ' + bot + '\n' + RULES).join('\n') +
    '\nSitemap: https://software.planet-x.co/sitemap.xml\n';
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
