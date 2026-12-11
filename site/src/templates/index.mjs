// All page HTML lives here. Change the markup in this file; build.mjs only prepares data.
export function makeTemplates({ cfg, tools, cats, title, esc, abs }) {
  const PER_PAGE = 48;
  const tint = (slug) => 'tint' + ([...slug].reduce((a, c) => a + c.charCodeAt(0), 0) % 5);
  const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
  const short = (s, n = 68) => (s.length > n + 2 ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s);

  const searchBox = '<div class="search"><input id="q" type="search" placeholder="Search tools…" autocomplete="off" aria-label="Search tools"><div id="results" class="results"></div></div>';

  const layout = ({ rel, head, body, heroSearch }) => `<!doctype html>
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
${heroSearch ? '' : searchBox}
</div></header>
<main><div class="wrap">
${body}
</div></main>
<footer class="site"><div class="wrap"><span><b>${esc(cfg.siteName)}</b> · ${esc(cfg.tagline)}<br>© ${new Date().getFullYear()} ${esc(cfg.siteName)}</span><span>${topCats().slice(0, 6).map(([c]) => `<a href="${rel}category/${c}/">${esc(title(c))}</a>`).join(' · ')}</span></div></footer>
<script type="module" src="${rel}assets/core/search.js"></script>
</body></html>`;

  const topCats = () => Object.entries(cats).sort((a, b) => b[1].length - a[1].length);
  const meta = (t, extra = '') => `<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.description)}">
${abs(t.path) ? `<link rel="canonical" href="${abs(t.path)}">` : ''}
${t.draft ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:title" content="${esc(t.title)}"><meta property="og:description" content="${esc(t.description)}"><meta property="og:type" content="website">
${extra}`;
  const tile = (t, rel) => `<a class="tile ${tint(t.slug)}" href="${rel}${t.slug}/"><img src="${rel}assets/icons/${t.slug}.svg" alt="" loading="lazy" width="46" height="46"><div><b>${esc(t.name)}</b><span>${esc(short(t.description))}</span></div></a>`;

  function toolPage(t) {
    const rel = '../';
    t.path = t.slug + '/';
    const related = [...new Set(t.categories.flatMap((c) => cats[c].slice(0, 12).map((x) => x.slug)))].filter((s) => s !== t.slug).slice(0, 6).map((s) => tools.find((x) => x.slug === s));
    const schema = [
      { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: t.name, description: t.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: abs('') || '../' }, { '@type': 'ListItem', position: 2, name: t.name }] },
    ];
    if (t.faq?.length) schema.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
    const body = `<nav class="crumbs"><a href="../">Home</a>${t.categories[0] ? ` › <a href="../category/${t.categories[0]}/">${esc(title(t.categories[0]))}</a>` : ''} › ${esc(t.name)}</nav>
<div class="head ${tint(t.slug)}"><img src="../assets/icons/${t.slug}.svg" alt=""><div><h1>${esc(t.name)}</h1></div></div>
<p class="lead">${esc(t.description)}</p>
${t.legacy ? `<div class="card tool-box"><iframe class="tool-frame" id="toolframe" src="../assets/legacy/${t.slug}.html" title="${esc(t.name)}" loading="lazy"></iframe></div>` : `<div class="card tool-box"><div id="tool"></div><noscript>Please enable JavaScript to use this tool.</noscript></div>
<h2>About this tool</h2><p>${esc(t.intro || t.description)}</p>`}
${t.howto?.length ? `<h2>How to use</h2><ol>${t.howto.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
${t.faq?.length ? `<h2>Frequently asked questions</h2>${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}` : ''}
${t.aliases.length ? `<p class="lead also">Also searched as: ${t.aliases.map(esc).join(', ')}.</p>` : ''}
${related.length ? `<h2>Related tools</h2><div class="grid">${related.map((x) => tile(x, rel)).join('')}</div>` : ''}
${t.legacy ? `<script>addEventListener('message',function(e){if(e.data&&e.data.tool==='${t.slug}'){document.getElementById('toolframe').style.height=Math.max(300,e.data.h)+'px'}})</script>` : `<script type="module">import { mount } from '../assets/core/ui.js'; import spec from '../assets/tools/${t.slug}/tool.js'; mount(document.getElementById('tool'), spec);</script>`}`;
    return layout({ rel, head: meta(t, ld(schema)), body });
  }

  // Category pages are paginated so they stay light even with hundreds of tools.
  function categoryPages(c) {
    const list = cats[c]; const pages = Math.max(1, Math.ceil(list.length / PER_PAGE)); const out = [];
    for (let p = 1; p <= pages; p++) {
      const rel = p === 1 ? '../../' : '../../../';
      const base = p === 1 ? '' : '../../';
      const name = title(c);
      const t = { title: `${name}${p > 1 ? ` – Page ${p}` : ''} – ${cfg.siteName}`, description: `Free online ${name.toLowerCase()} tools.`, path: p === 1 ? `category/${c}/` : `category/${c}/page/${p}/`, draft: false };
      const pager = pages > 1 ? `<nav class="pager" aria-label="Pages">${Array.from({ length: pages }, (_, i) => i + 1).map((n) => (n === p ? `<span class="on">${n}</span>` : `<a href="${n === 1 ? (p === 1 ? './' : '../../') : (p === 1 ? `page/${n}/` : `../${n}/`)}">${n}</a>`)).join('')}</nav>` : '';
      const body = `<nav class="crumbs"><a href="${rel}">Home</a> › ${esc(name)}</nav><h1>${esc(name)}</h1><p class="lead">Free online ${esc(name.toLowerCase())} tools. <span class="count">${list.length} tools</span></p><div class="grid">${list.slice((p - 1) * PER_PAGE, p * PER_PAGE).map((x) => tile(x, rel)).join('')}</div>${pager}`;
      out.push({ path: p === 1 ? `category/${c}/index.html` : `category/${c}/page/${p}/index.html`, html: layout({ rel, head: meta(t), body }) });
    }
    return out;
  }

  function homePage() {
    const rel = '';
    const t = { title: `${cfg.siteName} – ${cfg.tagline}`, description: `${cfg.tagline}. Fast, simple and free, with no sign-up.`, path: '' };
    const colors = ['p-coral', 'p-sky', 'p-sun', 'p-mint', 'p-lilac'];
    const by = Object.fromEntries(tools.map((x) => [x.slug, x]));
    const featured = (cfg.featured || []).map((s) => by[s]).filter(Boolean);
    const shown = (featured.length ? featured : tools).slice(0, cfg.homeTools || 24);
    const body = `<section class="hero"><span class="sticker">Free · No sign-up · Works on phone</span>
<h1>Every <span class="pill p-coral">calculator</span> and <span class="pill p-sky">converter</span> you need, in one place.</h1>
<p class="lead">Type what you are looking for, like “inches to meters” or “tip before tax”, and get the answer straight away.</p>
${searchBox}
<div class="chips">${topCats().map(([c], i) => `<a class="chip ${colors[i % 5]}" href="category/${c}/">${esc(title(c))}</a>`).join('')}</div></section>
<h2>Popular tools</h2><div class="grid">${shown.map((x) => tile(x, rel)).join('')}</div>`;
    return layout({ rel, head: meta(t), body, heroSearch: true });
  }

  const notFound = () => layout({ rel: '/', head: '<title>Page not found</title>', body: '<h1>Page not found</h1><p><a href="/">Back to home</a></p>' });
  return { toolPage, categoryPages, homePage, notFound };
}
