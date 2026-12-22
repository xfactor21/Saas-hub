const LASTMOD='2026-12-21';
const URLS=[
['https://software.planet-x.co/','1.0'],
['https://software.planet-x.co/cratekeys/migrating-from-lemon-squeezy','0.8'],
['https://software.planet-x.co/cratekeys/keygen-alternative','0.8'],
['https://software.planet-x.co/formforge/typeform-alternative','0.8'],
['https://software.planet-x.co/formforge/migrating-from-typeform','0.8'],
['https://software.planet-x.co/relaydesk/zendesk-alternative','0.8'],
['https://software.planet-x.co/relaydesk/migrating-from-freshdesk','0.8'],
['https://software.planet-x.co/dispatchloop/servicetitan-alternative','0.8'],
['https://software.planet-x.co/dispatchloop/jobber-alternative','0.8'],
['https://software.planet-x.co/statuspost/uptimerobot-alternative','0.8'],
['https://software.planet-x.co/statuspost/better-stack-alternative','0.8'],
['https://software.planet-x.co/client-console/honeybook-alternative','0.8'],
['https://software.planet-x.co/client-console/dubsado-alternative','0.8'],
['https://software.planet-x.co/ledgerloop/chaser-alternative','0.8'],
['https://software.planet-x.co/ledgerloop/quickbooks-alternative','0.8']
];
export function GET(){const body='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+URLS.map(([loc,priority])=>'<url><loc>'+loc+'</loc><lastmod>'+LASTMOD+'</lastmod><priority>'+priority+'</priority></url>').join('')+'</urlset>';return new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8'}})}
