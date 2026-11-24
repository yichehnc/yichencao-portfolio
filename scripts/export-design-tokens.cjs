const fs = require('node:fs');
const css = fs.readFileSync('src/styles.css', 'utf8');
const root = css.match(/:root\s*\{([\s\S]*?)\}/)[1];
const tokens = Object.fromEntries([...root.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [name, value.trim()]));
fs.writeFileSync('design-system/tokens.json', JSON.stringify({ source: 'src/styles.css', tokens, bodyFont: css.match(/body\s*\{[\s\S]*?font-family:\s*([^;]+);/)[1].replace(/\s+/g, ' ').trim(), accentFont: 'Caveat' }, null, 2) + '\n');
