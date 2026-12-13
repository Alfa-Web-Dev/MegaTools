// Static site builder. Reads src/tools/*/meta.json and writes dist/.
// Data and file output live here; all HTML lives in src/templates/index.mjs; all styling in src/styles/.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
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
// Tools that are not rewritten yet run their existing code inside a sandboxed frame (temporary bridge).
const nativeSlugs = new Set(tools.map((t) => t.slug));
const legacyDir = path.join(here, 'legacy'); // old tool code kept only until each tool is rewritten (see PLAN.md)
const legacy = [];
if (cfg.legacyBridge !== false) {
  for (const t of inv) {
    if (nativeSlugs.has(t.slug) || !fs.existsSync(path.join(legacyDir, 'hosts', t.slug + '.html'))) continue;
    legacy.push({ slug: t.slug, name: t.name, title: `${t.name} – Free Online Tool`, description: t.description || `Free online ${t.name.toLowerCase()}.`, categories: t.categories || [], aliases: [t.name.toLowerCase()], legacy: true, draft: true });
  }
  tools.push(...legacy);
  tools.sort((a, b) => (a.slug < b.slug ? -1 : 1));
}
const siteLogo = path.join(SRC, 'assets/logo.svg');
for (const t of tools) {
  const ic = path.join(here, cfg.iconsDir, t.slug, 'logo.svg');
  fs.copyFileSync(fs.existsSync(ic) ? ic : siteLogo, path.join(OUT, 'assets/icons', t.slug + '.svg'));
  if (!t.legacy) { copyDir(path.join(SRC, 'tools', t.slug), path.join(OUT, 'assets/tools', t.slug)); fs.rmSync(path.join(OUT, 'assets/tools', t.slug, 'meta.json')); }
}
fs.copyFileSync(siteLogo, path.join(OUT, 'assets/logo.svg'));
fs.copyFileSync(path.join(SRC, 'assets/hero-shapes.svg'), path.join(OUT, 'assets/hero-shapes.svg'));
fs.copyFileSync(path.join(SRC, 'assets/quick-answer.svg'), path.join(OUT, 'assets/quick-answer.svg'));
fs.copyFileSync(path.join(SRC, 'assets/loader.gif'), path.join(OUT, 'assets/loader.gif'));
copyDir(path.join(SRC, 'assets/art'), path.join(OUT, 'assets/art'));
fs.mkdirSync(path.join(OUT, 'assets/fonts'), { recursive: true });
for (const f of fs.readdirSync(path.join(SRC, 'assets/fonts'))) fs.copyFileSync(path.join(SRC, 'assets/fonts', f), path.join(OUT, 'assets/fonts', f));
const cats = {};
for (const t of tools) for (const c of t.categories) (cats[c] ||= []).push(t);

let hosts = 0;
for (const t of legacy) { fs.mkdirSync(path.join(OUT, 'assets/legacy'), { recursive: true }); fs.copyFileSync(path.join(legacyDir, 'hosts', t.slug + '.html'), path.join(OUT, 'assets/legacy', t.slug + '.html')); hosts++; }
if (legacy.length) copyDir(path.join(legacyDir, 'build'), path.join(OUT, 'build'));

// Version stamp for cache busting: changes whenever any shared asset changes.
const ver = crypto.createHash('md5').update(fs.readFileSync(path.join(OUT, 'assets/site.css'))).update(['search.js', 'reveal.js', 'more.js', 'favorites.js', 'request.js', 'prefetch.js', 'loader.js', 'nav.js', 'ui.js', 'util.js'].map((f) => fs.readFileSync(path.join(OUT, 'assets/core', f))).join('')).update(fs.readFileSync(path.join(SRC, 'sw.js'))).digest('hex').slice(0, 8);
// Background-download manifest and service worker (see src/core/prefetch.js and src/sw.js)
{
  const slugs = tools.map((t) => t.slug);
  const catKeys = Object.keys(cats);
  const catPages = catKeys.flatMap((c) => { const n = Math.ceil(cats[c].length / 48); return [`category/${c}/`, ...Array.from({ length: n - 1 }, (_, k) => `category/${c}/page/${k + 2}/`)]; });
  const feat = (cfg.featured || []).filter((s) => slugs.includes(s));
  const toolFiles = (s) => { const t = tools.find((x) => x.slug === s); return [`${s}/`, t.legacy ? `assets/legacy/${s}.html` : `assets/tools/${s}/tool.js`]; };
  const manifest = { v: ver, tiers: [
    { name: 'core', threads: 1, urls: ['', 'categories/', 'all-tools/', 'favorites/', 'tool-requests/', 'about/', 'assets/search-index.json', 'assets/logo.svg', 'assets/hero-shapes.svg', 'assets/loader.gif', 'assets/fonts/dm-sans.woff', '404.html', ...catKeys.map((c) => `assets/cats/${c}.svg`)] },
    { name: 'categories', threads: 1, urls: catPages },
    { name: 'popular', threads: 1, urls: feat.flatMap((s) => [...toolFiles(s), `assets/icons/${s}.svg`]) },
  ] };
  fs.writeFileSync(path.join(OUT, 'assets/prefetch.json'), JSON.stringify(manifest));
  fs.writeFileSync(path.join(OUT, 'sw.js'), fs.readFileSync(path.join(SRC, 'sw.js'), 'utf8').split('__VER__').join(ver));
}
const T = makeTemplates({ cfg, tools, cats, title, esc, abs, ver });
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(OUT, p)), { recursive: true }); fs.writeFileSync(path.join(OUT, p), s); };
for (const t of tools) write(`${t.slug}/index.html`, T.toolPage(t));
let catPages = 0;
fs.mkdirSync(path.join(OUT, 'assets/cats'), { recursive: true });
for (const c of Object.keys(cats)) { const ci = path.join(here, cfg.catIconsDir || '', c, 'logo-illustrated-v1.svg'); fs.copyFileSync(fs.existsSync(ci) ? ci : siteLogo, path.join(OUT, 'assets/cats', c + '.svg')); }
write('categories/index.html', T.categoriesPage());
write('all-tools/index.html', T.allToolsPage());
for (const pg of T.pages()) write(pg.path, pg.html);
for (const c of Object.keys(cats)) for (const pg of T.categoryPages(c)) { write(pg.path, pg.html); catPages++; }
write('index.html', T.homePage());
write('404.html', T.notFound());
write('assets/cats.json', JSON.stringify(Object.fromEntries(Object.keys(cats).map((c) => [c, title(c)]))));
write('assets/search-index.json', JSON.stringify(tools.map((t) => ({ s: t.slug, n: t.name, d: t.description.slice(0, 60), a: t.aliases, c: t.categories }))));
write('robots.txt', `User-agent: *\nAllow: /\n${cfg.siteUrl ? `Sitemap: ${cfg.siteUrl.replace(/\/$/, '')}/sitemap.xml\n` : ''}`);
if (cfg.siteUrl) write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...tools.filter((t) => !t.draft).map((t) => t.slug + '/'), 'categories/', 'all-tools/', 'about/', 'privacy/', 'contact/', 'disclaimer/', 'tool-requests/', ...Object.keys(cats).map((c) => `category/${c}/`)].map((p) => `<url><loc>${abs(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${tools.filter((t) => t.draft).length} tools still have draft copy (noindex until draft is removed from meta.json)`);
console.log(`${legacy.length} tools run through the legacy bridge (${hosts} frames, ${legacy.filter((t) => t.hostMissing).length} without a tool root)`);
console.log(`Built ${tools.length} tools, ${Object.keys(cats).length} categories (${catPages} category pages) into dist/ (inventory: ${inv.length} tools total)`);
