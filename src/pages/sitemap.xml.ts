import products from '../data/products.json';

// Generated from the products data (compare + migration guide per tool) so
// the sitemap cannot drift from the guides the hub actually links. lastmod
// is the build date: this endpoint is prerendered at build time.
const ORIGIN = 'https://software.planet-x.co';
export function GET() {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls: Array<[string, string]> = [[ORIGIN + '/', '1.0']];
  for (const p of products) {
    if (p.compare) urls.push([ORIGIN + p.compare, '0.8']);
    if (p.migration) urls.push([ORIGIN + p.migration, '0.8']);
  }
  for (const extra of ['/cratekeys/polar-alternative','/cratekeys/paddle-alternative','/cratekeys/trust']) urls.push([ORIGIN + extra, '0.8']);
  const body =
    '<?xml version="1.0" encoding="UTF-8"?>' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls
      .map(
        ([loc, priority]) =>
          '<url><loc>' + loc + '</loc><lastmod>' + lastmod + '</lastmod><priority>' + priority + '</priority></url>',
      )
      .join('') +
    '</urlset>';
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
