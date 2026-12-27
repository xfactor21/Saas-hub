import products from '../data/products.json';

// Markdown mirror of the hub directory for LLM/search crawlers, generated
// from the same products data as the HTML directory so prices cannot drift.
export function GET() {
  const lines = [
    '# planet.X Business Software',
    '',
    'Seven focused business software tools from planet.X (planet-x.co), a developer-tool software studio. Chris Frerking is a workflow architect and founder of planet.X, a developer-tool software studio building custom workflow software and focused SaaS tools for businesses. Based in Forney, Texas.',
    '',
    'Verified 2026-12-27. Hub: https://software.planet-x.co/ — main site: https://www.planet-x.co/ — LLM index: https://software.planet-x.co/llms.txt — full index: https://software.planet-x.co/llms-full.txt',
    '',
    'Five of the seven tools start free (DispatchLoop, FormForge, CrateKeys, RelayDesk, StatusPost). Client Console and Ledgerloop have no free tier. Each tool has its own account and billing; annual billing is two months free. If a price here differs from a live product pricing page, the live page wins.',
    '',
    '## The seven tools',
    '',
  ];
  for (const p of products) {
    lines.push('### ' + p.name);
    lines.push('');
    lines.push(p.purpose);
    lines.push('');
    lines.push('- Category: ' + p.category + '. Audience: ' + p.audience + '.');
    lines.push('- Website: ' + p.home);
    lines.push('- Pricing: ' + p.pricing);
    lines.push(p.free ? '- ' + p.free : '- No free tier.');
    if (p.trial) lines.push('- Trial/guarantee: ' + p.trial);
    lines.push('- Paid: $' + p.monthly + '/month or $' + p.annual + '/year.');
    if (p.compare) lines.push('- Guide: [' + p.compareLabel.replace(/ →$/, '') + '](https://software.planet-x.co' + p.compare + ')');
    if (p.migration) lines.push('- Guide: [' + p.migrationLabel.replace(/ →$/, '') + '](https://software.planet-x.co' + p.migration + ')');
    lines.push('');
  }
  lines.push('## More CrateKeys guides');
  lines.push('');
  lines.push('- [CrateKeys vs Polar](https://software.planet-x.co/cratekeys/polar-alternative)');
  lines.push('- [CrateKeys vs Paddle](https://software.planet-x.co/cratekeys/paddle-alternative)');
  lines.push('- [CrateKeys trust and security](https://software.planet-x.co/cratekeys/trust)');
  lines.push('');
  lines.push('---');
  lines.push('Canonical: https://software.planet-x.co/');
  lines.push('Publisher: planet.X (https://www.planet-x.co/).');
  lines.push('');
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
