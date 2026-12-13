// All page HTML lives here. Change the markup in this file; build.mjs only prepares data.
export function makeTemplates({ cfg, tools, cats, title, esc, abs, ver }) {
  const PER_PAGE = 48;
  const COLORS = ['coral', 'sky', 'sun', 'mint', 'lilac'];
  const GLYPH = {
    fast: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    private: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
    clear: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    find: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
    enter: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.5 7h7M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
    answer: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
    save: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>'
  };
  const glyph = (k) => `<svg class="feat-ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${GLYPH[k]}</svg>`;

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
<nav id="menu" class="menu" aria-label="Main"><a href="${rel}">Home</a><a href="${rel}all-tools/">All tools</a><a href="${rel}categories/">Categories</a><a href="${rel}favorites/">Favorites</a><a href="${rel}about/">About</a><a href="${rel}contact/">Contact</a><a class="btn small" href="${rel}tool-requests/">Suggest a tool</a></nav>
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

  const layout = ({ rel, head, body, heroSearch, bare, scope, tool }) => `<!doctype html>
<html lang="en"${tool ? ' class="is-tool"' : ''} data-root="${rel}"${scope ? ` data-scope="${scope}" data-scope-name="${esc(title(scope))}"` : ''}>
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
<script type="module" src="${rel}assets/core/loader.js?v=${ver}"></script>
<script type="module" src="${rel}assets/core/prefetch.js?v=${ver}"></script>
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
    return layout({ rel, head: meta(t, ld(schema)), body, tool: true });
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
    const t = { title: `All tools A to Z – ${cfg.siteName}`, description: `Every ${cfg.siteName} calculator, converter and tool in one alphabetical list.`, path: 'all-tools/' };
    const sortKey = (n) => n.replace(/^[^a-z0-9]+/i, ''); // ".htaccess" sorts under H
    const sorted = [...tools].sort((a, b) => sortKey(a.name).localeCompare(sortKey(b.name), 'en', { numeric: true, sensitivity: 'base' }));
    const body = `<nav class="crumbs"><a href="../">Home</a> › All tools</nav><h1>All tools</h1>
<div class="grid all-grid">${sorted.slice(0, 150).map((x) => tile(x, rel)).join('')}</div>
<template id="more">${sorted.slice(150).map((x) => tile(x, rel)).join('')}</template>
<script type="module" src="${rel}assets/core/more.js?v=${ver}"></script>`;
    return layout({ rel, head: meta(t), body });
  }
  const catRow = (c, l, i, rel) => `<li><a class="row c-${COLORS[i % 5]}" href="${rel}category/${c}/"><span class="row-icon"><img src="${catIcon(c, rel)}" alt="" width="34" height="34" loading="lazy"></span><span class="row-main"><span class="row-kicker">Topic</span><span class="row-name">${esc(title(c))}</span></span><span class="row-text">${esc(short(l.slice(0, 3).map((x) => x.name).join(', '), 70))}</span><span class="row-count"><b>${l.length.toLocaleString('en-US')}</b> tools</span></a></li>`;

  function homePage() {
    const rel = '';
    const t = { title: `${cfg.siteName} – ${cfg.tagline}`, description: `${cfg.tagline}. Fast, simple and free, with no sign-up.`, path: '' };
    const feat = (cfg.featured || []).map((s) => by[s]).filter(Boolean);
    const shown = (feat.length ? feat : tools).slice(0, 24);
    const mosaic = shown.slice(0, 6);
    const homeFaq = [
  ['Are the tools really free?', 'Yes. Every tool on MegaTools is free to use, with no sign-up, no subscription and no limit on how often you use it.'],
  ['Do I need to create an account?', 'No. Open a tool and use it straight away. The only thing we save is your list of favourites, and that stays in your own browser.'],
  ['Is my data safe?', 'Most tools run entirely in your browser, so the numbers and text you type stay on your device. A few tools may need to fetch something online; those say so on their page.'],
  ['How accurate are the results?', 'Each tool explains its formula so you can check the working yourself. Results are meant for everyday use and learning. For medical, legal, tax or financial decisions, please confirm with a qualified professional.'],
  ['Does it work on my phone?', 'Yes. The site is built for phones first, and pages you have opened once can open again even with a weak connection.'],
  ['How do I find a tool quickly?', 'Tap the search icon at the top and type a few words, like “tip” or “inch to cm”. You can also browse by topic, or open the A–Z list of all tools.'],
  ['A tool I need is missing. What can I do?', 'Tell us. Use the “Suggest a tool” button and describe what you need. We add new tools regularly.']
];
    const cardsTools = shown.slice(6, 12);
    const searches = shown.map((x) => x.aliases?.[0]).filter(Boolean).slice(0, 10);
    const nTools = many;
    const cList = topCats();
    const body = `
<section class="hero wrap"><span class="sticker">Free · No sign-up · Works on phone</span>
<h1>Every <span class="pill p-coral">calculator</span> and <span class="pill p-sky">converter</span> you need, in one place.</h1>
<p class="lead">Tap the search icon on top and type what you need, like “inches to meters” or “tip before tax”, and get the answer straight away.</p>
<div class="stats"><div class="stat c-coral"><svg class="stat-ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg><b>${nTools}</b><span>free tools</span></div><div class="stat c-sky"><svg class="stat-ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/></svg><b>${cList.length}</b><span>topics</span></div><div class="stat c-mint"><svg class="stat-ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z"/><path d="m9 12 2.2 2.2L15 10.5"/></svg><b>0</b><span>sign-ups needed</span></div></div>
<div class="actions"><a class="btn" href="categories/">Browse categories ${arrow}</a><a class="link" href="#popular">See popular tools</a></div>
<img class="hero-art" src="assets/hero-shapes.svg" alt="" width="360" height="270">
</section>
<section id="popular" class="wrap block"><h2 class="vh">Popular tools</h2><div class="mosaic">${mosaic.map((x, i) => `<a class="m-tile c-${COLORS[i % 5]}" href="${x.slug}/"><img src="assets/icons/${x.slug}.svg" alt="" width="96" height="96" loading="lazy"><span class="m-cap"><b>${esc(x.name)}</b><small>${esc(title(x.categories[0] || 'tools'))}</small></span><span class="m-go" aria-hidden="true">${arrow}</span></a>`).join('')}</div>
<p class="center"><a class="btn ghost" href="all-tools/">See all tools ${arrow}</a></p></section>
<section class="soft"><div class="wrap block"><div class="head2"><div><h2>Find tools by <span class="pill p-sun">topic</span></h2><p class="lead">Every tool sits in a clear topic, so you can browse when you do not know the exact name.</p></div><a class="link" href="categories/">All categories ${arrow}</a></div>
<ul class="rows">${cList.slice(0, 6).map(([c, l], i) => catRow(c, l, i, rel)).join('')}</ul></div></section>
<section class="wrap block split"><div class="split-art"><img src="assets/quick-answer.svg" alt="" width="420" height="263" loading="lazy"><span class="sticker alt">Built to be simple</span></div>
<div><h2>Made for quick answers, <span class="pill p-mint">not clutter.</span></h2><p class="big">No sign-up, no popups and no waiting. Open a tool, type your numbers and read the result.</p><p class="muted">Calculations run in your browser, so what you type stays on your device. Every tool explains its formula so you can trust the answer.</p></div></section>
<section class="wrap block"><div class="head2"><div><h2>Why people <span class="pill p-lilac">use it</span></h2></div></div>
<div class="feats"><article class="feat c-sky">${glyph('fast')}<h3>Fast</h3><p>Pages are light and results appear as you type, even on a slow phone.</p></article><article class="feat c-sun">${glyph('private')}<h3>Private</h3><p>Your numbers are processed in the browser and are not sent to a server.</p></article><article class="feat c-mint">${glyph('clear')}<h3>Clear</h3><p>Each tool shows the formula and gives examples, so you know how the answer was found.</p></article></div></section>
<section class="wrap block"><div class="strip" id="rand-searches"><p class="strip-label">Popular searches</p>${searches.map((s, i) => `<a class="chip c-${COLORS[i % 5]}" href="${shown.find((x) => x.aliases?.[0] === s).slug}/">${esc(s)}</a>`).join('')}</div></section>
<section class="wrap block"><div class="head2"><div><h2>How to <span class="pill p-coral">use it</span></h2><p class="lead">Four quick steps, no sign-up needed.</p></div><a class="link" href="favorites/">Your favorites ${arrow}</a></div>
<div class="feats steps"><article class="feat c-coral">${glyph('find')}<span class="step-n">1</span><h3>Find your tool</h3><p>Tap the search icon, or pick a topic. Type a few words like “tip” or “inch to cm”.</p></article><article class="feat c-sky">${glyph('enter')}<span class="step-n">2</span><h3>Enter your numbers</h3><p>Fill in the fields. Results update as you type, so there is no button to wait for.</p></article><article class="feat c-sun">${glyph('answer')}<span class="step-n">3</span><h3>Read the answer</h3><p>Every tool shows the result with its formula and examples, so you can check it yourself.</p></article><article class="feat c-mint">${glyph('save')}<span class="step-n">4</span><h3>Save your favourites</h3><p>Tap the heart on a tool to keep it in Favorites and open it fast next time.</p></article></div></section>
<section class="wrap block"><div class="head2"><div><h2>Questions? <span class="pill p-sky">Answers</span></h2><p class="lead">The things people ask us most.</p></div></div>
<div class="faq">${homeFaq.map(([q, a]) => `<details class="qa"><summary><span>${esc(q)}</span></summary><p>${esc(a)}</p></details>`).join('')}</div></section>
<section class="wrap block"><div class="cta"><div><h2>Missing a tool? Tell us.</h2><p>We add new tools every week. Suggest the one you need and we will build it.</p></div><div class="cta-actions"><a class="btn" href="tool-requests/">Suggest a tool ${arrow}</a></div><img class="cta-art" src="assets/art/toolbox.svg" alt="" width="230" height="192" loading="lazy"></div></section>`;
    return layout({ rel, head: meta(t, ld({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: homeFaq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })), body, heroSearch: true, bare: true });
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
    { path: 'favorites/index.html', html: textPage('favorites/', 'Favorites', `Your saved tools on ${cfg.siteName}`, `<p class="lead">Tools you saved with the heart button. They are stored only in this browser, on this device.</p><div id="fav-list" class="grid"></div><div id="fav-empty" class="empty" hidden><img src="../assets/art/wrench-circle.svg" alt="" width="88" height="88"><p class="muted">Nothing saved yet. Open any tool and tap the heart next to its title.</p></div>`) },
  ];

  // The 404 page can be shown from any folder, so a tiny script points every link at the site root (also works when the site lives in a sub-folder, like GitHub Pages).
  const notFound = () => layout({ rel: '', head: '<title>Page not found</title><script>document.write(\'<base href="\'+(location.hostname.slice(-10)==="github.io"?"/"+location.pathname.split("/")[1]+"/":"/")+\'">\')</script>', body: '<section class="wrap block empty big"><img src="assets/art/tools-cross.svg" alt="" width="120" height="120"><h1>Page not found</h1><p class="lead">This page does not exist, or the tool was moved.</p><a class="btn" href="./">Back to home</a></section>' });
  return { toolPage, categoryPages, categoriesPage, allToolsPage, homePage, pages, notFound };
}
