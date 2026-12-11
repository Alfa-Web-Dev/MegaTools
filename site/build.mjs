// Static site builder. Reads src/tools/*/meta.json and writes dist/.
// Data and file output live here; all HTML lives in src/templates/index.mjs; all styling in src/styles/.
import fs from 'fs';
import path from 'path';
import { makeTemplates } from './src/templates/index.mjs';
const here = path.dirname(new URL(import.meta.url).pathname);
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'config.json'), 'utf8'));
const SRC = path.join(here, 'src');
const OUT = path.join(here, 'dist');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TITLES = { 'time-date': 'Time & Date', 'physics-chemistry': 'Physics & Chemistry', 'electrical-electronics': 'Electrical & Electronics', 'statistics-data-analysis': 'Statistics & Data Analysis', 'travel-automotive': 'Travel & Automotive', 'health-fitness': 'Health & Fitness', 'food-cooking': 'Food & Cooking', 'weather-environment': 'Weather & Environment', 'web-seo-tools': 'Web & SEO Tools', 'real-estate-finance': 'Real Estate & Finance', 'construction-real-estate': 'Construction & Real Estate', 'agriculture-horticulture': 'Agriculture & Horticulture', 'encoding-encryption': 'Encoding & Encryption', 'engineering-fluid-mechanics': 'Engineering & Fluid Mechanics', 'environment-sustainability': 'Environment & Sustainability', 'text-editors-viewers': 'Text Editors & Viewers', 'audio-video-tools': 'Audio & Video Tools', 'pdf-document-tools': 'PDF & Document Tools', 'qr-barcode-tools': 'QR & Barcode Tools', 'manufacturing-machining': 'Manufacturing & Machining', 'lifestyle-entertainment': 'Lifestyle & Entertainment' };
const title = (slug) => TITLES[slug] || slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
const abs = (p) => (cfg.siteUrl ? cfg.siteUrl.replace(/\/$/, '') + '/' + p : null);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets/icons'), { recursive: true });
const copyDir = (a, b) => { fs.mkdirSync(b, { recursive: true }); for (const f of fs.readdirSync(a)) { const s = path.join(a, f); fs.statSync(s).isDirectory() ? copyDir(s, path.join(b, f)) : fs.copyFileSync(s, path.join(b, f)); } };
copyDir(path.join(SRC, 'core'), path.join(OUT, 'assets/core'));
// one stylesheet: tokens first, then components
fs.writeFileSync(path.join(OUT, 'assets/site.css'), ['tokens.css', 'site.css'].map((f) => fs.readFileSync(path.join(SRC, 'styles', f), 'utf8')).join('\n'));

const inv = fs.existsSync(path.join(here, cfg.inventory)) ? JSON.parse(fs.readFileSync(path.join(here, cfg.inventory), 'utf8')) : [];
const tools = fs.readdirSync(path.join(SRC, 'tools')).filter((d) => fs.existsSync(path.join(SRC, 'tools', d, 'meta.json'))).sort().map((slug) => {
  const meta = JSON.parse(fs.readFileSync(path.join(SRC, 'tools', slug, 'meta.json'), 'utf8'));
  return { slug, ...meta, aliases: meta.aliases || [], categories: meta.categories || [] };
});
const siteLogo = path.join(SRC, 'assets/logo.svg');
for (const t of tools) {
  const ic = path.join(here, cfg.iconsDir, t.slug, 'logo.svg');
  fs.copyFileSync(fs.existsSync(ic) ? ic : siteLogo, path.join(OUT, 'assets/icons', t.slug + '.svg'));
  copyDir(path.join(SRC, 'tools', t.slug), path.join(OUT, 'assets/tools', t.slug));
  fs.rmSync(path.join(OUT, 'assets/tools', t.slug, 'meta.json'));
}
fs.copyFileSync(siteLogo, path.join(OUT, 'assets/logo.svg'));
const cats = {};
for (const t of tools) for (const c of t.categories) (cats[c] ||= []).push(t);

const T = makeTemplates({ cfg, tools, cats, title, esc, abs });
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(OUT, p)), { recursive: true }); fs.writeFileSync(path.join(OUT, p), s); };
for (const t of tools) write(`${t.slug}/index.html`, T.toolPage(t));
let catPages = 0;
for (const c of Object.keys(cats)) for (const pg of T.categoryPages(c)) { write(pg.path, pg.html); catPages++; }
write('index.html', T.homePage());
write('404.html', T.notFound());
write('assets/search-index.json', JSON.stringify(tools.map((t) => ({ s: t.slug, n: t.name, d: t.description.slice(0, 60), a: t.aliases }))));
write('robots.txt', `User-agent: *\nAllow: /\n${cfg.siteUrl ? `Sitemap: ${cfg.siteUrl.replace(/\/$/, '')}/sitemap.xml\n` : ''}`);
if (cfg.siteUrl) write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...tools.filter((t) => !t.draft).map((t) => t.slug + '/'), ...Object.keys(cats).map((c) => `category/${c}/`)].map((p) => `<url><loc>${abs(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${tools.filter((t) => t.draft).length} tools still have draft copy (noindex until draft is removed from meta.json)`);
console.log(`Built ${tools.length} tools, ${Object.keys(cats).length} categories (${catPages} category pages) into dist/ (inventory: ${inv.length} tools total)`);
