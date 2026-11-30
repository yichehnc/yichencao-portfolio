const fs = require('node:fs');
const path = require('node:path');
global.window = {};
require('../src/data.js');
const projects = window.PORTFOLIO_PROJECTS;
const origin = 'https://www.yichencao.com';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = s => String(s).replace(/<\/(?:p|li|h[1-6])>/g, '\n\n').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').trim();
const pages = ['index.html', 'resume/index.html', 'background/index.html',
  ...fs.readdirSync('projects').map(slug => `projects/${slug}/index.html`),
  ...fs.readdirSync('Case-study').map(slug => `Case-study/${slug}/index.html`)];
const canonicalPages = [];
for (const file of pages) {
  let html = fs.readFileSync(file, 'utf8');
  const route = '/' + file.replace(/index\.html$/, '').replace('Case-study/', 'projects/');
  const project = route.startsWith('/projects/') ? projects.find(p => route === `/projects/${p.slug}/`) : null;
  const missing = route.startsWith('/projects/') && !project;
  const title = html.match(/<title>(.*?)<\/title>/s)[1];
  const description = html.match(/name="description"\s+content="([^"]+)"/s)[1];
  const url = origin + route;
  const image = origin + '/assets/brand/share-portfolio.png';
  const person = { '@type': 'Person', '@id': origin + '/#person', name: 'Yichen Cao', url: origin + '/', jobTitle: 'AI Product Engineer', sameAs: ['https://github.com/yichehnc', 'https://linkedin.com/in/ycaoc'] };
  const page = { '@type': route === '/resume/' ? 'AboutPage' : route === '/' ? 'CollectionPage' : 'WebPage', '@id': url + '#webpage', url, name: title, description, isPartOf: { '@id': origin + '/#website' }, about: { '@id': person['@id'] }, primaryImageOfPage: { '@type': 'ImageObject', url: image, width: 1200, height: 630 } };
  const graph = [person, { '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/', name: 'Yichen Cao — AI Product Engineer', author: { '@id': person['@id'] } }, page];
  if (project) {
    page.mainEntity = { '@id': url + '#project' };
    graph.push({ '@type': 'CreativeWork', '@id': url + '#project', name: project.title, description: project.summary, url, creator: { '@id': person['@id'] } });
  }
  const meta = [
    '<link rel="icon" type="image/svg+xml" href="/assets/brand/favicon.svg" />',
    ...(route === '/resume/' ? ['<link rel="preload" as="image" href="/assets/brand/atmosphere.svg" fetchpriority="high" />'] : []),
    `<link rel="canonical" href="${url}" />`,
    '<link rel="describedby" href="/llms.txt" type="text/plain" />',
    ...(missing ? ['<meta name="robots" content="noindex, follow" />'] : [`<link rel="alternate" type="text/markdown" href="${route}index.md" />`]),
    ...Object.entries({ 'og:type': 'website', 'og:site_name': 'Yichen Cao', 'og:title': title, 'og:description': description, 'og:url': url, 'og:image': image, 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': 'Yichen Cao — AI Product Engineer. Research, design and shipped AI products.' }).map(([key, value]) => `<meta property="${key}" content="${esc(value)}" />`),
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`
  ].join('\n    ');
  html = html.replace(/\s*<!-- SEO:start -->[\s\S]*?<!-- SEO:end -->/, '');
  html = html.replace('</head>', `<!-- SEO:start -->\n    ${meta}\n    <!-- SEO:end -->\n  </head>`);
  html = html.replace(/(src\/(?:data|main)\.js)\?v=[^"\s]+/g, '$1?v=ai-pe1');
  html = html.replace(/(src\/styles\.css)\?v=[^"\s]+/g, '$1?v=ai-pe1');
  html = html.replace(/<script src=/g, '<script defer src=');
  fs.writeFileSync(file, html);
  if (!file.startsWith('Case-study') && !missing) {
    canonicalPages.push({ route, title, description });
    const story = project ? (project.sections || []).map(s => [s.title ? `## ${s.title}` : '', s.body || s.text || '', ...(s.paragraphs || [])].filter(x => typeof x === 'string' && x).map(plain).join('\n\n')).join('\n\n') : route === '/resume/' ? window.PORTFOLIO_PROFILE.summary : route === '/background/' ? window.PORTFOLIO_BACKGROUND.map(s => `## ${s.title}\n\n${s.period}\n\n${s.body}\n\n${(s.highlights || []).map(h => `- ${h}`).join('\n')}`).join('\n\n') : projects.filter(p => !p.archive).map(p => `## ${p.title}\n\n${p.summary}${p.aiLens ? `\n\n**AI lens:** ${p.aiLens}` : ''}`).join('\n\n') + `\n\n## Earlier work\n\n${projects.filter(p => p.archive).map(p => `- [${p.title}](${p.externalUrl}): ${p.summary}`).join('\n')}`;
    const metrics = project?.communityMetrics || (route === '/' ? window.MLAI_COMMUNITY_METRICS : null);
    const community = metrics ? `## The MLAI community\n\n${metrics.map(m => `- ${m.value} ${m.label}`).join('\n')}\n\n` : '';
    fs.writeFileSync(path.join(path.dirname(file), 'index.md'), `# ${title}\n\n${description}\n\n${project?.summary || ''}\n\n${project?.aiLens ? `**AI lens:** ${project.aiLens}\n\n` : ''}${community}${story}\n\n[View portfolio](${url})\n`);
  }
}
fs.writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
fs.writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${canonicalPages.map(p => `  <url><loc>${origin}${p.route}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync('llms.txt', `# Yichen Cao — AI Product Engineer\n\n> Portfolio of a Melbourne-based AI product engineer working across research, UX/UI, front-end and AI-native product builds.\n\nProject descriptions distinguish prototypes and explorations from shipped work.\n\n## Portfolio pages\n\n${canonicalPages.map(p => `- [${p.title}](${origin}${p.route}index.md): ${p.description}`).join('\n')}\n\n## Contact\n\n- [LinkedIn](https://linkedin.com/in/ycaoc)\n- [GitHub](https://github.com/yichehnc)\n- Email: yichenc2017@gmail.com\n`);
console.log(`Generated metadata, Markdown and sitemap for ${canonicalPages.length} canonical pages.`);
