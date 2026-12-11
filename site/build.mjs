// Static site builder: reads src/tools/*/meta.json and writes dist/.
import fs from 'fs';
import path from 'path';
const here = path.dirname(new URL(import.meta.url).pathname);
const cfg = JSON.parse(fs.readFileSync(path.join(here, 'config.json'), 'utf8'));
const SRC = path.join(here, 'src');
const OUT = path.join(here, 'dist');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const title = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ').replace(' And ', ' & ').replace('Time Date', 'Time & Date').replace('Statistics Data Analysis', 'Statistics & Data Analysis').replace('Travel Automotive', 'Travel & Automotive').replace('Health Fitness', 'Health & Fitness').replace('Food Cooking', 'Food & Cooking').replace('Weather Environment', 'Weather & Environment').replace('Web Seo Tools', 'Web & SEO Tools').replace('Real Estate Finance', 'Real Estate & Finance').replace('Physics Chemistry', 'Physics & Chemistry').replace('Electrical Electronics', 'Electrical & Electronics');
const abs = (p) => (cfg.siteUrl ? cfg.siteUrl.replace(/\/$/, '') + '/' + p : null);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, 'assets/icons'), { recursive: true });
const copyDir = (a, b) => { fs.mkdirSync(b, { recursive: true }); for (const f of fs.readdirSync(a)) { const s = path.join(a, f); fs.statSync(s).isDirectory() ? copyDir(s, path.join(b, f)) : fs.copyFileSync(s, path.join(b, f)); } };
copyDir(path.join(SRC, 'core'), path.join(OUT, 'assets/core'));
fs.copyFileSync(path.join(SRC, 'styles/site.css'), path.join(OUT, 'assets/site.css'));

// ---- load tools ----
const inv = fs.existsSync(path.join(here, cfg.inventory)) ? JSON.parse(fs.readFileSync(path.join(here, cfg.inventory), 'utf8')) : [];
const invBy = Object.fromEntries(inv.map((t) => [t.slug, t]));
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

// ---- templates ----
const layout = ({ rel, head, body, hideHeaderSearch }) => `<!doctype html>
<html lang="en" data-root="${rel}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${head}
<link rel="icon" href="${rel}assets/logo.svg">
<link rel="stylesheet" href="${rel}assets/site.css">
</head>
<body>
<header class="site"><div class="wrap">
<a class="brand" href="${rel || './'}"><img src="${rel}assets/logo.svg" alt=""><span>${esc(cfg.siteName)}</span></a>
${hideHeaderSearch ? '' : '<div class="search"><input id="q" type="search" placeholder="Search tools…" autocomplete="off" aria-label="Search tools"><div id="results" class="results"></div></div>'}
</div></header>
<main><div class="wrap">
${body}
</div></main>
<footer class="site"><div class="wrap"><span><b>${esc(cfg.siteName)}</b> · ${esc(cfg.tagline)}<br>© ${new Date().getFullYear()} ${esc(cfg.siteName)}</span><span>${Object.keys(cats).slice(0, 6).map((c) => `<a href="${rel}category/${c}/">${esc(title(c))}</a>`).join(' · ')}</span></div></footer>
<script type="module" src="${rel}assets/core/search.js"></script>
</body></html>`;

const meta = (t, rel, extra = '') => `<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
${abs(t.path) ? `<link rel="canonical" href="${abs(t.path)}">` : ''}
${t.draft ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:type" content="website">
${extra}`;
const tint = (slug) => 'tint' + ([...slug].reduce((a, c) => a + c.charCodeAt(0), 0) % 5);
const tile = (t, rel) => `<a class="tile ${tint(t.slug)}" href="${rel}${t.slug}/"><img src="${rel}assets/icons/${t.slug}.svg" alt="" loading="lazy"><div><b>${esc(t.name)}</b><span>${esc(t.description.length > 70 ? t.description.slice(0, 68).replace(/\s+\S*$/, '') + '…' : t.description)}</span></div></a>`;
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;

function toolPage(t) {
  const rel = '../';
  t.path = t.slug + '/';
  const related = [...new Set(t.categories.flatMap((c) => cats[c].map((x) => x.slug)))].filter((s) => s !== t.slug).slice(0, 6).map((s) => tools.find((x) => x.slug === s));
  const schema = [
    { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: t.name, description: t.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: abs('') || '../' }, { '@type': 'ListItem', position: 2, name: t.name }] },
  ];
  if (t.faq?.length) schema.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const body = `<nav class="crumbs"><a href="../">Home</a>${t.categories[0] ? ` › <a href="../category/${t.categories[0]}/">${esc(title(t.categories[0]))}</a>` : ''} › ${esc(t.name)}</nav>
<div class="head ${tint(t.slug)}"><img src="../assets/icons/${t.slug}.svg" alt=""><div><h1>${esc(t.name)}</h1></div></div>
<p class="lead">${esc(t.description)}</p>
<div class="card tool-box"><div id="tool"></div><noscript>Please enable JavaScript to use this tool.</noscript></div>
<h2>About this tool</h2><p>${esc(t.intro || t.description)}</p>
${t.howto?.length ? `<h2>How to use</h2><ol>${t.howto.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
${t.faq?.length ? `<h2>Frequently asked questions</h2>${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}` : ''}
${t.aliases.length ? `<p class="lead" style="margin-top:20px">Also searched as: ${t.aliases.map(esc).join(', ')}.</p>` : ''}
${related.length ? `<h2>Related tools</h2><div class="grid">${related.map((x) => tile(x, rel)).join('')}</div>` : ''}
<script type="module">import { mount } from '../assets/core/ui.js'; import spec from '../assets/tools/${t.slug}/tool.js'; mount(document.getElementById('tool'), spec);</script>`;
  return layout({ rel, head: meta(t, rel, ld(schema)), body });
}

function listPage(rel, name, desc, list, pathStr, h1) {
  const t = { title: `${name} – ${cfg.siteName}`, description: desc, path: pathStr };
  const body = `<h1>${esc(h1 || name)}</h1><p class="lead">${esc(desc)}</p><div class="grid">${list.map((x) => tile(x, rel)).join('')}</div>`;
  return layout({ rel, head: meta(t, rel), body });
}


function homePage() {
  const rel = '';
  const t = { title: `${cfg.siteName} – ${cfg.tagline}`, description: `${cfg.tagline}. Fast, simple and free, with no sign-up.`, path: '' };
  const colors = ['p-coral', 'p-sky', 'p-sun', 'p-mint', 'p-lilac'];
  const catList = Object.entries(cats).sort((a, b) => b[1].length - a[1].length);
  const body = `<section class="hero"><span class="sticker">Free · No sign-up · Works on phone</span>
<h1>Every <span class="pill p-coral">calculator</span> and <span class="pill p-sky">converter</span> you need, in one place.</h1>
<p class="lead">Type what you are looking for, like “inches to meters” or “tip before tax”, and get the answer straight away.</p>
<div class="search"><input id="q" type="search" placeholder="Search tools…" autocomplete="off" aria-label="Search tools"><div id="results" class="results"></div></div>
<div class="chips">${catList.map(([c], i) => `<a class="chip ${colors[i % 5]}" href="category/${c}/">${esc(title(c))}</a>`).join('')}</div></section>
<h2>All tools</h2><div class="grid">${tools.map((x) => tile(x, rel)).join('')}</div>`;
  return layout({ rel, head: meta(t, rel), body, hideHeaderSearch: true });
}

const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(OUT, p)), { recursive: true }); fs.writeFileSync(path.join(OUT, p), s); };
for (const t of tools) write(`${t.slug}/index.html`, toolPage(t));
for (const [c, list] of Object.entries(cats)) write(`category/${c}/index.html`, listPage('../../', title(c), `Free online ${title(c).toLowerCase()} tools.`, list, `category/${c}/`));
write('index.html', homePage());
write('404.html', layout({ rel: '/', head: '<title>Page not found</title>', body: '<h1>Page not found</h1><p><a href="/">Back to home</a></p>' }));
write('assets/search-index.json', JSON.stringify(tools.map((t) => ({ s: t.slug, n: t.name, d: t.description, a: t.aliases }))));
write('robots.txt', `User-agent: *\nAllow: /\n${cfg.siteUrl ? `Sitemap: ${cfg.siteUrl.replace(/\/$/, '')}/sitemap.xml\n` : ''}`);
if (cfg.siteUrl) write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...tools.filter((t) => !t.draft).map((t) => t.slug + '/'), ...Object.keys(cats).map((c) => `category/${c}/`)].map((p) => `<url><loc>${abs(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${tools.filter((t) => t.draft).length} tools still have draft copy (noindex until draft is removed from meta.json)`);
console.log(`Built ${tools.length} tools, ${Object.keys(cats).length} categories into dist/ (inventory: ${inv.length} tools total)`);
