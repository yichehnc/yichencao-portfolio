const fs = require('node:fs');
const assert = require('node:assert/strict');
const urls = [...fs.readFileSync('sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert(urls.length > 0);
for (const url of urls) {
  const route = new URL(url).pathname.slice(1);
  const html = fs.readFileSync(route + 'index.html', 'utf8');
  assert(html.includes(`rel="canonical" href="${url}"`), `Canonical mismatch: ${url}`);
  for (const property of ['og:title', 'og:description', 'og:image', 'twitter:card']) assert(html.includes(property), `Missing ${property}: ${url}`);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert(graph['@graph'].some(item => item.url === url));
  assert(fs.existsSync(route + 'index.md'));
}
assert(fs.readFileSync('robots.txt', 'utf8').includes('/sitemap.xml'));
assert(fs.readFileSync('llms.txt', 'utf8').includes('index.md'));
assert(fs.existsSync('assets/brand/share-portfolio.png'));
console.log(`SEO metadata and files verified for ${urls.length} pages.`);
