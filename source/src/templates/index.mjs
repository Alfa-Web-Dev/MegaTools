// All page HTML lives here. Change the markup in this file; build.mjs only prepares data.
export function makeTemplates({ cfg, tools, cats, title, esc, abs, ver }) {
  const PER_PAGE = 48;
  const COLORS = ['coral', 'sky', 'sun', 'mint', 'lilac'];
  const hash = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0);
  const tint = (slug) => 'tint' + (hash(slug) % 5);
  const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
  const short = (s, n = 68) => (s.length > n + 2 ? s.slice(0, n).replace(/\s+\S*$/, '') + '…' : s);
  const topCats = () => Object.entries(cats).sort((a, b) => b[1].length - a[1].length);
  const by = Object.fromEntries(tools.map((x) => [x.slug, x]));
  // Never show the exact total: round down to a friendly "5,000+".
  const step = tools.length >= 1000 ? 1000 : tools.length >= 100 ? 100 : 10;
  const many = (Math.floor(tools.length / step) * step).toLocaleString('en-US') + '+';
  const arrow = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const searchBox = '<div class="search"><input type="search" placeholder="Search tools…" autocomplete="off" aria-label="Search tools"><div class="results"></div></div>';
  const searchIcon = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

  const header = (rel, heroSearch) => `<header class="site"><a class="skip" href="#main">Skip to content</a><div class="wrap bar">
<a class="brand" href="${rel || './'}" aria-label="${esc(cfg.siteName)} home"><img src="${rel}assets/logo.svg" alt="" width="30" height="30"><span>${esc(cfg.siteName)}</span></a>
<button class="search-btn" type="button" aria-label="Search all tools" aria-controls="sheet">${searchIcon}</button>
<button class="nav-toggle" type="button" aria-label="Open or close menu" aria-controls="menu" aria-expanded="false"><svg class="i-open" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg><svg class="i-close" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
<nav id="menu" class="menu" aria-label="Main"><a href="${rel}all-tools/">All tools</a><a href="${rel}categories/">Categories</a><a href="${rel}favorites/">Favorites</a><a href="${rel}about/">About</a><a class="btn small" href="${rel}tool-requests/">Suggest a tool</a></nav>
</div>
<div id="sheet" class="sheet" hidden role="dialog" aria-modal="true" aria-label="Search all tools"><div class="sheet-top"><button class="sheet-close" type="button" aria-label="Back"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><div class="search"><input type="search" placeholder="Search all ${many} tools…" autocomplete="off" aria-label="Search tools"><div class="results"></div></div></div><div class="scope-bar" hidden><span class="scope-label"></span><button type="button" class="scope-toggle"></button></div></div></header>`;

  const footer = (rel) => `<footer class="site"><div class="wrap">
<div class="foot-top">
<div class="foot-brand"><a class="brand light" href="${rel || './'}"><img src="${rel}assets/logo.svg" alt="" width="30" height="30"><span>${esc(cfg.siteName)}</span></a><p>${esc(cfg.tagline)}. Fast, simple and free, with no sign-up.</p></div>
<div><p class="foot-h">Topics</p><ul>${topCats().slice(0, 6).map(([c]) => `<li><a href="${rel}category/${c}/">${esc(title(c))}</a></li>`).join('')}<li><a href="${rel}categories/">All categories</a></li><li><a href="${rel}all-tools/">All tools A–Z</a></li></ul></div>
<div><p class="foot-h">Site</p><ul><li><a href="${rel}about/">About</a></li><li><a href="${rel}favorites/">Favorites</a></li><li><a href="${rel}privacy/">Privacy</a></li><li><a href="${rel}disclaimer/">Disclaimer</a></li><li><a href="${rel}contact/">Contact</a></li></ul></div>
<div><p class="foot-h">Help us grow</p><ul><li><a href="${rel}tool-requests/">Suggest a tool</a></li><li><a href="${rel}tool-requests/">Report a problem</a></li></ul></div>
</div>
<p class="wordmark" aria-hidden="true">${esc(cfg.siteName)}</p>
<div class="foot-bottom"><span>© ${new Date().getFullYear()} ${esc(cfg.siteName)}. All rights reserved.</span><span>${many} free tools</span></div>
</div></footer>`;

  const layout = ({ rel, head, body, heroSearch, bare, scope }) => `<!doctype html>
<html lang="en" data-root="${rel}"${scope ? ` data-scope="${scope}" data-scope-name="${esc(title(scope))}"` : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
${head}
<link rel="icon" href="${rel}assets/logo.svg">
<script>if(!matchMedia("(prefers-reduced-motion:reduce)").matches){document.documentElement.classList.add("js-anim");setTimeout(function(){if(!window.__reveal)document.documentElement.classList.remove("js-anim")},4000)}</script>
<link rel="preload" href="${rel}assets/fonts/dm-sans.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${rel}assets/site.css?v=${ver}">
</head>
<body>
${header(rel, heroSearch)}
<main id="main">${bare ? body : `<div class="wrap page">${body}</div>`}</main>
${footer(rel)}
<script type="module" src="${rel}assets/core/search.js?v=${ver}"></script>
<script type="module" src="${rel}assets/core/reveal.js?v=${ver}"></script>
<script type="module" src="${rel}assets/core/favorites.js?v=${ver}"></script>
<script src="${rel}assets/core/nav.js?v=${ver}" defer></script>
</body></html>`;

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
    const related = [...new Set(t.categories.flatMap((c) => cats[c].slice(0, 12).map((x) => x.slug)))].filter((s) => s !== t.slug).slice(0, 6).map((s) => by[s]);
    const schema = [
      { '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: t.name, description: t.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: abs('') || '../' }, { '@type': 'ListItem', position: 2, name: t.name }] },
    ];
    if (t.faq?.length) schema.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
    const toolBox = t.legacy
      ? `<div class="card tool-box"><iframe class="tool-frame" id="toolframe" src="../assets/legacy/${t.slug}.html" title="${esc(t.name)}" loading="lazy"></iframe></div>`
      : `<div class="card tool-box"><div id="tool"></div><noscript>Please enable JavaScript to use this tool.</noscript></div>\n<h2>About this tool</h2><p>${esc(t.intro || t.description)}</p>`;
    const script = t.legacy
      ? `<script>addEventListener('message',function(e){if(e.data&&e.data.tool==='${t.slug}'){document.getElementById('toolframe').style.height=Math.max(300,e.data.h)+'px'}})</script>`
      : `<script type="module">import { mount } from '../assets/core/ui.js?v=${ver}'; import spec from '../assets/tools/${t.slug}/tool.js'; mount(document.getElementById('tool'), spec);</script>`;
    const body = `<nav class="crumbs"><a href="../">Home</a>${t.categories[0] ? ` › <a href="../category/${t.categories[0]}/">${esc(title(t.categories[0]))}</a>` : ''} › ${esc(t.name)}</nav>
<div class="head ${tint(t.slug)}"><img src="../assets/icons/${t.slug}.svg" alt=""><div><h1>${esc(t.name)}</h1></div><button class="fav-btn" type="button" data-fav="${t.slug}" aria-pressed="false" aria-label="Save to favorites" title="Save to favorites"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg></button></div>
<p class="lead">${esc(t.description)}</p>
${toolBox}
${t.howto?.length ? `<h2>How to use</h2><ol>${t.howto.map((x) => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
${t.faq?.length ? `<h2>Frequently asked questions</h2>${t.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}` : ''}
${t.aliases.length ? `<p class="lead also">Also searched as: ${t.aliases.map(esc).join(', ')}.</p>` : ''}
${related.length ? `<h2>Related tools</h2><div class="grid">${related.map((x) => tile(x, rel)).join('')}</div>` : ''}
${script}`;
    return layout({ rel, head: meta(t, ld(schema)), body });
  }

  function categoryPages(c) {
    const list = cats[c]; const pages = Math.max(1, Math.ceil(list.length / PER_PAGE)); const out = [];
    for (let p = 1; p <= pages; p++) {
      const rel = p === 1 ? '../../' : '../../../../';
      const name = title(c);
      const t = { title: `${name}${p > 1 ? ` – Page ${p}` : ''} – ${cfg.siteName}`, description: `Free online ${name.toLowerCase()} tools.`, path: p === 1 ? `category/${c}/` : `category/${c}/page/${p}/`, draft: false };
      const pager = pages > 1 ? `<nav class="pager" aria-label="Pages">${Array.from({ length: pages }, (_, i) => i + 1).map((n) => (n === p ? `<span class="on">${n}</span>` : `<a href="${n === 1 ? (p === 1 ? './' : '../../') : (p === 1 ? `page/${n}/` : `../${n}/`)}">${n}</a>`)).join('')}</nav>` : '';
      const body = `<nav class="crumbs"><a href="${rel}">Home</a> › <a href="${rel}categories/">Categories</a> › ${esc(name)}</nav><h1>${esc(name)}</h1><p class="lead">Free online ${esc(name.toLowerCase())} tools. <span class="count">${list.length} tools</span></p><div class="grid">${list.slice((p - 1) * PER_PAGE, p * PER_PAGE).map((x) => tile(x, rel)).join('')}</div>${pager}`;
      out.push({ path: p === 1 ? `category/${c}/index.html` : `category/${c}/page/${p}/index.html`, html: layout({ rel, head: meta(t), body, scope: c }) });
    }
    return out;
  }

  const catIcon = (c, rel) => `${rel}assets/cats/${c}.svg`;
  function categoriesPage() {
    const rel = '../';
    const t = { title: `All categories – ${cfg.siteName}`, description: `Browse every topic: calculators, converters and tools grouped by subject.`, path: 'categories/' };
    const body = `<nav class="crumbs"><a href="../">Home</a> › Categories</nav><h1>All categories</h1><p class="lead">Pick a topic to see its tools.</p><ul class="rows">${topCats().map(([c, l], i) => catRow(c, l, i, rel)).join('')}</ul>`;
    return layout({ rel, head: meta(t), body });
  }

  function allToolsPage() {
    const rel = '../';
    const t = { title: `All tools A to Z – ${cfg.siteName}`, description: `Every ${cfg.siteName} calculator, converter and tool in one alphabetical list. Sort A to Z or Z to A and filter by name.`, path: 'all-tools/' };
    const key = (n) => { const c = n.trim()[0] || '#'; return /[a-z]/i.test(c) ? c.toUpperCase() : /[0-9]/.test(c) ? '0-9' : '#'; };
    const groups = {};
    for (const x of [...tools].sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true, sensitivity: 'base' }))) (groups[key(x.name)] ||= []).push(x);
    const order = Object.keys(groups).sort((a, b) => (a === '0-9' ? -1 : b === '0-9' ? 1 : a === '#' ? 1 : b === '#' ? -1 : a < b ? -1 : 1));
    const id = (k) => 'l-' + (k === '0-9' ? 'num' : k === '#' ? 'sym' : k.toLowerCase());
    const bar = order.map((k) => `<a href="#${id(k)}">${k}</a>`).join('');
    const secs = order.map((k) => `<section class="az-sec" id="${id(k)}"><h2>${k} <span class="az-n">${groups[k].length}</span></h2><ul class="az-list">${groups[k].map((x) => `<li><a href="${rel}${x.slug}/"><img src="${rel}assets/icons/${x.slug}.svg" alt="" width="28" height="28" loading="lazy"><span>${esc(x.name)}</span></a></li>`).join('')}</ul></section>`).join('');
    const body = `<nav class="crumbs"><a href="../">Home</a> › All tools</nav><h1>All tools</h1><p class="lead">Every tool in one list, sorted by name.</p>
<div class="az-tools"><input id="az-q" type="search" placeholder="Filter this list…" autocomplete="off" aria-label="Filter the list of tools"><button id="az-sort" class="az-sort" type="button" aria-label="Change sort order">A → Z</button></div>
<nav class="az-bar" id="az-bar" aria-label="Jump to letter">${bar}</nav>
<div id="az">${secs}</div><p id="az-none" class="muted" hidden>No tool matches that name.</p>
<script type="module" src="${rel}assets/core/alltools.js?v=${ver}"></script>`;
    return layout({ rel, head: meta(t), body });
  }
  const catRow = (c, l, i, rel) => `<li><a class="row c-${COLORS[i % 5]}" href="${rel}category/${c}/"><span class="row-icon"><img src="${catIcon(c, rel)}" alt="" width="34" height="34" loading="lazy"></span><span class="row-main"><span class="row-kicker">Topic</span><span class="row-name">${esc(title(c))}</span></span><span class="row-text">${esc(short(l.slice(0, 3).map((x) => x.name).join(', '), 70))}</span><span class="row-count"><b>${l.length.toLocaleString('en-US')}</b> tools</span></a></li>`;

  function homePage() {
    const rel = '';
    const t = { title: `${cfg.siteName} – ${cfg.tagline}`, description: `${cfg.tagline}. Fast, simple and free, with no sign-up.`, path: '' };
    const feat = (cfg.featured || []).map((s) => by[s]).filter(Boolean);
    const shown = (feat.length ? feat : tools).slice(0, 24);
    const mosaic = shown.slice(0, 6);
    const cardsTools = shown.slice(6, 12);
    const searches = shown.map((x) => x.aliases?.[0]).filter(Boolean).slice(0, 10);
    const nTools = many;
    const cList = topCats();
    const body = `
<section class="hero wrap"><span class="sticker">Free · No sign-up · Works on phone</span>
<h1>Every <span class="pill p-coral">calculator</span> and <span class="pill p-sky">converter</span> you need, in one place.</h1>
<p class="lead">Type what you are looking for, like “inches to meters” or “tip before tax”, and get the answer straight away.</p>
${searchBox}
<div class="actions"><a class="btn" href="categories/">Browse categories ${arrow}</a><a class="link" href="#popular">See popular tools</a></div>
<img class="hero-art" src="assets/hero-shapes.svg" alt="" width="360" height="270">
</section>
<section id="popular" class="wrap block"><h2 class="vh">Popular tools</h2><div class="mosaic">${mosaic.map((x, i) => `<a class="m-tile c-${COLORS[i % 5]}" href="${x.slug}/"><img src="assets/icons/${x.slug}.svg" alt="" width="96" height="96" loading="lazy"><span class="m-cap"><b>${esc(x.name)}</b><small>${esc(title(x.categories[0] || 'tools'))}</small></span><span class="m-go" aria-hidden="true">${arrow}</span></a>`).join('')}</div>
<p class="center"><a class="btn ghost" href="all-tools/">See all tools ${arrow}</a></p></section>
<section class="soft"><div class="wrap block"><div class="head2"><div><h2>Find tools by <span class="pill p-sun">topic</span></h2><p class="lead">Every tool sits in a clear topic, so you can browse when you do not know the exact name.</p></div><a class="link" href="categories/">All categories ${arrow}</a></div>
<ul class="rows">${cList.slice(0, 6).map(([c, l], i) => catRow(c, l, i, rel)).join('')}</ul></div></section>
<section class="wrap block split"><div class="split-art"><img src="assets/hero-shapes.svg" alt="" width="420" height="315" loading="lazy"><span class="sticker alt">Built to be simple</span></div>
<div><h2>Made for quick answers, <span class="pill p-mint">not clutter.</span></h2><p class="big">No sign-up, no popups and no waiting. Open a tool, type your numbers and read the result.</p><p class="muted">Calculations run in your browser, so what you type stays on your device. Every tool explains its formula so you can trust the answer.</p>
<div class="facts"><div><b>${nTools}</b><span>free tools</span></div><div><b>${cList.length}</b><span>topics</span></div><div><b>0</b><span>sign-ups needed</span></div></div></div></section>
<section class="wrap block"><div class="head2"><div><h2>Why people <span class="pill p-lilac">use it</span></h2></div></div>
<div class="feats"><article class="feat c-sky"><h3>Fast</h3><p>Pages are light and results appear as you type, even on a slow phone.</p></article><article class="feat c-sun"><h3>Private</h3><p>Your numbers are processed in the browser and are not sent to a server.</p></article><article class="feat c-mint"><h3>Clear</h3><p>Each tool shows the formula and gives examples, so you know how the answer was found.</p></article></div></section>
<section class="wrap block"><div class="strip"><p class="strip-label">Popular searches</p>${searches.map((s, i) => `<a class="chip c-${COLORS[i % 5]}" href="${shown.find((x) => x.aliases?.[0] === s).slug}/">${esc(s)}</a>`).join('')}</div></section>
<section class="wrap block"><div class="head2"><div><h2>Handy tools to <span class="pill p-coral">try</span></h2><p class="lead">A few favourites for money, time and everyday maths.</p></div><a class="link" href="categories/">Browse all ${arrow}</a></div>
<div class="cards">${cardsTools.map((x, i) => `<a class="pcard" href="${x.slug}/"><span class="pcard-img c-${COLORS[(i + 2) % 5]}"><img src="assets/icons/${x.slug}.svg" alt="" width="80" height="80" loading="lazy"></span><span class="badge c-sun">${esc(title(x.categories[0] || 'tools'))}</span><h3>${esc(x.name)}</h3><p>${esc(short(x.description, 90))}</p></a>`).join('')}</div></section>
<section class="wrap block"><div class="cta"><span class="shape s1" aria-hidden="true"></span><span class="shape s2" aria-hidden="true"></span><div><h2>Missing a tool? Tell us.</h2><p>We add new tools every week. Suggest the one you need and we will build it.</p></div><div class="cta-actions"><a class="btn" href="tool-requests/">Suggest a tool ${arrow}</a></div></div></section>`;
    return layout({ rel, head: meta(t), body, heroSearch: true, bare: true });
  }

  const textPage = (path, name, desc, html) => {
    const rel = '../';
    const t = { title: `${name} – ${cfg.siteName}`, description: desc, path };
    return layout({ rel, head: meta(t), body: `<nav class="crumbs"><a href="../">Home</a> › ${esc(name)}</nav><h1>${esc(name)}</h1><div class="prose">${html}</div>` });
  };
  const pages = () => [
    { path: 'about/index.html', html: textPage('about/', 'About', `About ${cfg.siteName}`, `<p>${esc(cfg.siteName)} is a collection of free online calculators, converters and everyday tools. The goal is simple: open a page, enter your numbers and get a clear answer without sign-ups or clutter.</p><p>Each tool explains how it works and shows the formula behind the result. Tools run in your browser, so the values you type are not sent to a server.</p><p>New tools are added regularly. If something is missing or a result looks wrong, please <a href="../tool-requests/">tell us</a>.</p>`) },
    { path: 'privacy/index.html', html: textPage('privacy/', 'Privacy', `Privacy policy of ${cfg.siteName}`, `<p>Tools on ${esc(cfg.siteName)} calculate in your browser. The numbers and text you enter are not uploaded to our servers.</p><p>We may use privacy-friendly analytics to count page visits and improve the site. If advertising or analytics services are added, this page will list them and explain the cookies they use.</p><p>Questions about privacy can be sent through the <a href="../contact/">contact page</a>.</p>`) },
    { path: 'contact/index.html', html: textPage('contact/', 'Contact', `Contact ${cfg.siteName}`, `<p>The fastest way to reach us is to <a href="../tool-requests/">open an issue</a> to suggest a tool or report a problem.</p>${cfg.contactEmail ? `<p>Email: <a href="mailto:${esc(cfg.contactEmail)}">${esc(cfg.contactEmail)}</a></p>` : ''}`) },
    { path: 'disclaimer/index.html', html: textPage('disclaimer/', 'Disclaimer', `Disclaimer for ${cfg.siteName}`, `<p>The calculators, converters and tools on ${esc(cfg.siteName)} are provided for general information and everyday convenience only.</p><p><strong>Not professional advice.</strong> Results about money, health, taxes, law, construction or electrical work are estimates. They are not financial, medical, legal or engineering advice. Please check important numbers yourself and talk to a qualified professional before you act on them.</p><p><strong>No guarantee.</strong> We work to keep every formula correct, but we cannot promise that every result is free of errors or right for your situation. Use the tools at your own risk.</p><p><strong>External links.</strong> Links to other websites are for your convenience. We are not responsible for what those sites contain.</p><p>If you find a mistake, please <a href="../tool-requests/">tell us</a> so we can fix it.</p>`) },
    { path: 'tool-requests/index.html', html: textPage('tool-requests/', 'Request a tool', `Suggest a new tool or report a problem on ${cfg.siteName}`, `<p class="lead">Can\'t find the calculator or converter you need? Or did a result look wrong? Tell us below. No account needed.</p><form id="req" class="reqform" data-endpoint="${esc(cfg.requestEndpoint || '')}" data-email="${esc(cfg.contactEmail || '')}" data-github="${esc(cfg.suggestUrl)}/new" novalidate><label>What do you need?<select name="type"><option>Suggest a new tool</option><option>Report a wrong result</option><option>Something else</option></select></label><label>Tool name or page link<input name="tool" type="text" maxlength="200" placeholder="e.g. Rent vs Buy Calculator"></label><label>Details<textarea name="details" rows="5" maxlength="2000" required placeholder="What should it do? What numbers did you enter and what did you expect?"></textarea></label><label>Your email <span class="muted">(optional, only if you want a reply)</span><input name="email" type="email" maxlength="200" autocomplete="email"></label><input name="website" type="text" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true"><button class="btn" type="submit">Send request</button><p id="req-msg" class="req-msg" role="status" hidden></p></form><script type="module" src="../assets/core/request.js?v=${ver}"></script>`) },
    { path: 'favorites/index.html', html: textPage('favorites/', 'Favorites', `Your saved tools on ${cfg.siteName}`, `<p class="lead">Tools you saved with the heart button. They are stored only in this browser, on this device.</p><div id="fav-list" class="grid"></div><p id="fav-empty" class="muted" hidden>Nothing saved yet. Open any tool and tap the heart next to its title.</p>`) },
  ];

  const notFound = () => layout({ rel: '/', head: '<title>Page not found</title>', body: '<h1>Page not found</h1><p><a href="/">Back to home</a></p>' });
  return { toolPage, categoryPages, categoriesPage, allToolsPage, homePage, pages, notFound };
}
