// Writes public/sitemap.xml and public/robots.txt before every build.
// Set your real address with:  SITE_URL=https://printover.co.ke npm run build
import { writeFileSync } from 'node:fs';
import { products } from '../src/data/products.js';
import { categories } from '../src/data/categories.js';

const site = (process.env.SITE_URL || 'https://printover.co.ke').replace(/\/$/, '');
const paths = ['/', '/shop', ...categories.map((c) => `/category/${c.slug}`), ...products.map((p) => `/products/${p.slug}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
  .map((p) => `  <url><loc>${site}${p}</loc></url>`)
  .join('\n')}\n</urlset>\n`;
writeFileSync('public/sitemap.xml', xml);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
console.log(`sitemap: ${paths.length} pages for ${site}`);
