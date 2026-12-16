import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
const html=readFileSync('dist/index.html','utf8');
const products=JSON.parse(readFileSync('src/data/products.json','utf8'));
const required=['rel="canonical"','href="https://software.planet-x.co/"','name="description"','name="robots"','property="og:image" content="https://software.planet-x.co/og.png"','name="twitter:card"','application/ld+json','CollectionPage','ItemList','SoftwareApplication','FAQPage','https://planet-x.co/#organization'];
for(const value of required) assert.ok(html.includes(value), 'missing rendered SEO/metadata: '+value);
assert.ok(!html.includes('https://www.planet-x.co/#organization'), 'JSON-LD Organization must use the non-www planet-x.co URL');
assert.ok(!html.includes('saas.planet-x.co'), 'stale saas.planet-x.co reference in rendered homepage');
assert.equal(products.length,7);
for(const p of products){assert.ok(html.includes(p.name),'missing card '+p.name);assert.ok(html.includes(p.home),'missing link '+p.home)}
for(const id of ['cratekeys','formforge','relaydesk','statuspost']){const p=products.find(x=>x.id===id);assert.ok(p.pricing.includes('#/pricing'), id+' pricing link must use the #/pricing hash route: '+p.pricing);assert.ok(html.includes(p.pricing),'missing pricing link '+p.pricing)}
for(const name of ['robots.txt','sitemap.xml','llms.txt','llms-full.txt','og.svg','og.png','favicon.svg','404.html'])assert.ok(existsSync('dist/'+name),'missing static output '+name);
assert.match(readFileSync('dist/robots.txt','utf8'),/Sitemap: https:\/\/software\.planet-x\.co\/sitemap\.xml/);
const sitemap=readFileSync('dist/sitemap.xml','utf8');
assert.ok(sitemap.includes('<lastmod>'), 'sitemap must carry <lastmod> entries');
assert.equal((sitemap.match(/<loc>/g)||[]).length,(sitemap.match(/<lastmod>/g)||[]).length,'every sitemap URL needs a <lastmod>');
const og=readFileSync('dist/og.png');
assert.equal(og.subarray(1,4).toString(),'PNG','dist/og.png must be a PNG');
assert.equal(og.readUInt32BE(16),1200,'dist/og.png width must be 1200');
assert.equal(og.readUInt32BE(20),630,'dist/og.png height must be 630');
const notFound=readFileSync('dist/404.html','utf8');
assert.ok(notFound.includes('Business Software')&&(notFound.includes('Page not found')||notFound.includes('PAGE NOT FOUND')),'custom 404 page must render the branded not-found content');
console.log('Rendered HTML SEO, 7 cards, static assets and canonical: PASS');
