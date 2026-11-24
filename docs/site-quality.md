# Site quality workflow

The site remains static HTML/CSS/JavaScript. Node dependencies are development-only audit tools; there is no application build step.

## Metadata and discoverability

Run `npm run seo` after editing page titles, descriptions or project content, then `npm run check`. The generator updates static canonical tags, Open Graph/Twitter metadata, JSON-LD, sitemap.xml, robots.txt, llms.txt and Markdown companions. Static head metadata works for share crawlers without JavaScript.

Canonical origin: https://www.yichencao.com. Legacy Case-study routes point to their project canonical. The obsolete yichenarch-portfolio route is noindex and excluded from the sitemap because its project data no longer exists. The private design-system reference is not in the sitemap.

The share preview is assets/brand/share-portfolio.png, 1200 × 630. It is a shared portfolio card; each page supplies its own title and description. llms.txt is a content navigation convention, not a ranking or indexing guarantee.

## Media

Referenced PNG screenshots have WebP delivery copies at the same pixel dimensions, quality 90. Originals are retained. Keep UI text readable when compressing new screenshots. The mobile walkthrough uses native controls and preload="none"; it should not download before playback. Most below-fold screenshots use loading="lazy".

The existing Procreate logo is now served locally from assets/tools/procreate.png. Source: https://upload.wikimedia.org/wikipedia/commons/0/03/Procreate_logo.png. Procreate remains its owner's trademark; the logo identifies a tool used by the designer.

## Audits

Run `npm ci`, then `npm run audit`. Lighthouse CI checks the homepage, MLAI Chat and About pages three times using mobile defaults. Reports are saved locally in output/lighthouse; the GitHub workflow uploads them as artifacts, not to a public report service. SEO below 90 fails CI; performance below 85, accessibility below 90 and best practices below 90 warn for review. Scores are lab measurements, not real-user field data.

On Windows, set CHROME_PATH to your Chromium browser executable if discovery fails. A quick single-run check is `npx lhci autorun --collect.numberOfRuns=1`.

## Design and agent review

src/styles.css is the design source of truth. Run `node scripts/export-design-tokens.cjs` to refresh design-system/tokens.json. The existing design-system page and portfolio-quiet-clarity guidance preserve the site's established visual direction.

Review changes for clear hierarchy, readable screenshots, responsive layouts, keyboard access, reduced motion, factual project claims and working links. Review the Git diff and local preview before committing. Push only when requested.

Impeccable, frontend-design, designlang and gstack were suggested as optional agent aids. They have not been installed or executed. Evaluate specific upstream repositories and their instructions before adopting them; they are not required runtime dependencies for this portfolio.
