// Header search: loads a small JSON index and filters it on the client.
const root = document.documentElement.dataset.root || '';
let index = null;
async function load() {
  if (index) return index;
  try { index = await (await fetch(root + 'assets/search-index.json')).json(); } catch (e) { index = []; }
  return index;
}
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function score(t, words) {
  const name = norm(t.n), alias = norm(t.a.join(' '));
  let s = 0;
  for (const w of words) {
    if (name.startsWith(w)) s += 5; else if (name.includes(' ' + w)) s += 4; else if (name.includes(w)) s += 3;
    else if (alias.includes(w)) s += 2; else if (norm(t.d).includes(w)) s += 1; else return 0;
  }
  return s;
}
const scope = document.documentElement.dataset.scope || '';
const scopeName = document.documentElement.dataset.scopeName || '';
let scoped = !!scope; // on a category page, search that category first; the visitor can switch to all tools
// Empty search = a fresh random mix every time it opens (like a store's search home): topics, tools to try, and a few picks with a line about them.
const pick = (arr, n) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); };
const nice = (slug) => slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
const icon = (slug) => { const i = new Image(); i.alt = ''; i.width = 24; i.height = 24; i.src = root + 'assets/icons/' + slug + '.svg'; return i; };
async function discover(box, inScope) {
  const all = (await load()).filter((t) => !inScope || (t.c || []).includes(scope));
  if (!all.length) return;
  const cats = [...new Set(all.flatMap((t) => t.c || []))];
  const frag = document.createDocumentFragment();
  const section = (title) => { const h = el('h3', 'disc-h', title); frag.appendChild(h); };
  if (cats.length > 1) {
    section('What are you looking for?');
    const row = el('div', 'disc-chips');
    pick(cats, 8).forEach((c, i) => {
      const a = el('a', 'disc-chip c-' + ['coral', 'sky', 'sun', 'mint', 'lilac'][i % 5]); a.href = root + 'category/' + c + '/';
      const img = new Image(); img.alt = ''; img.width = 28; img.height = 28; img.src = root + 'assets/cats/' + c + '.svg';
      a.append(img, el('span', '', nice(c))); row.appendChild(a);
    });
    frag.appendChild(row);
  }
  section('Suggested for you');
  const strip = el('div', 'disc-strip');
  pick(all, 10).forEach((t) => {
    const a = el('a', 'disc-app'); a.href = root + t.s + '/';
    const img = icon(t.s); img.width = 64; img.height = 64; a.append(img, el('b', '', t.n)); strip.appendChild(a);
  });
  frag.appendChild(strip);
  section('Worth a try today');
  const list = el('div', 'disc-list');
  pick(all, 4).forEach((t, i) => {
    const a = el('a', 'disc-row c-' + ['sky', 'mint', 'coral', 'lilac'][i % 4]); a.href = root + t.s + '/';
    const img = icon(t.s); img.width = 44; img.height = 44;
    const txt = el('span', 'disc-txt'); txt.append(el('b', '', t.n), el('small', '', (t.d || '').slice(0, 90)));
    a.append(txt, img); list.appendChild(a);
  });
  frag.appendChild(list);
  box.replaceChildren(frag);
  box.style.display = 'block';
}
async function run(input, box) {
  const full = !!input.closest('#sheet');
  const inScope = full && scoped;
  const q = norm(input.value);
  if (!q) { if (full) discover(box, inScope); else box.style.display = 'none'; return; }
  const words = q.split(' ');
  const hits = (await load()).filter((t) => !inScope || (t.c || []).includes(scope)).map((t) => [score(t, words), t]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).slice(0, full ? 60 : 8);
  box.replaceChildren(...hits.map(([, t]) => {
    const a = document.createElement('a');
    a.href = root + t.s + '/';
    a.innerHTML = '<img width="24" height="24" alt="" src="' + root + 'assets/icons/' + t.s + '.svg"><span></span>';
    a.querySelector('span').textContent = t.n;
    return a;
  }));
  if (!hits.length) { const p = document.createElement('p'); p.className = 'no-results'; p.textContent = inScope ? 'No tools found in ' + scopeName : 'No tools found'; box.replaceChildren(p); }
  box.style.display = 'block';
}
document.querySelectorAll('.search').forEach((wrap) => {
  const input = wrap.querySelector('input'), box = wrap.querySelector('.results');
  input.addEventListener('input', () => run(input, box));
  input.addEventListener('focus', () => run(input, box));
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const a = box.querySelector('a'); if (a) location.href = a.href; } });
});
document.addEventListener('click', (e) => {
  document.querySelectorAll('.search').forEach((w) => { if (!w.closest('#sheet') && !w.contains(e.target)) w.querySelector('.results').style.display = 'none'; });
});
// Header search icon opens a search bar under the header, on every page.
const sheet = document.getElementById('sheet'), sbtn = document.querySelector('.search-btn');
if (sheet && sbtn) {
  const sIn = sheet.querySelector('input');
  const bar = sheet.querySelector('.scope-bar'), label = bar.querySelector('.scope-label'), tog = bar.querySelector('.scope-toggle');
  const paintScope = () => {
    if (!scope) return;
    bar.hidden = false;
    sIn.placeholder = scoped ? 'Search in ' + scopeName + '…' : sIn.dataset.all;
    label.textContent = scoped ? 'Searching only in ' + scopeName : 'Searching all tools';
    tog.textContent = scoped ? 'Search all tools' : 'Only ' + scopeName;
    placeResults();
  };
  const placeResults = () => { const r = sheet.querySelector('.results'); if (!sheet.hidden && !bar.hidden) r.style.top = bar.getBoundingClientRect().bottom + 'px'; };
  addEventListener('resize', placeResults);
  sIn.dataset.all = sIn.placeholder;
  tog.addEventListener('click', () => { scoped = !scoped; paintScope(); run(sIn, sheet.querySelector('.results')); sIn.focus(); });
  paintScope();
  const toggle = (open) => { sheet.hidden = !open; document.body.classList.toggle('sheet-open', open); if (open) requestAnimationFrame(() => typeof placeResults === 'function' && placeResults()); if (open) { document.body.classList.remove('menu-open'); sIn.focus(); run(sIn, sheet.querySelector('.results')); } };
  sbtn.addEventListener('click', () => toggle(sheet.hidden));
  sheet.querySelector('.sheet-close').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); toggle(true); }
  });
}

// Home "Popular searches": a fresh random set of phrases people might type, every time the page opens (the server-built chips stay as the fallback).
const strip = document.getElementById('rand-searches');
if (strip) load().then((all) => {
  const pool = all.filter((t) => t.a && t.a[0] && t.a[0].length <= 26);
  if (pool.length < 10) return;
  const label = strip.querySelector('.strip-label');
  const colors = ['coral', 'sky', 'sun', 'mint', 'lilac'];
  const chips = pick(pool, 10).map((t, i) => {
    const a = el('a', 'chip c-' + colors[i % 5], t.a[0]);
    a.href = root + t.s + '/';
    return a;
  });
  strip.replaceChildren(label, ...chips);
});

// Home page: the six popular tools and the six topics are a fresh random pick on every visit.
// The page ships with a normal set (works without scripts); here the same six cards are refilled in place, so layout and animation stay as they are.
const mosaic = document.querySelector('#popular .mosaic');
const rows = document.querySelectorAll('.soft .rows .row');
if (mosaic || rows.length) Promise.all([load(), fetch(root + 'assets/cats.json').then((r) => r.json()).catch(() => ({}))]).then(([all, names]) => {
  const label = (c) => names[c] || nice(c);
  if (mosaic) {
    const good = all.filter((t) => t.n.length <= 42 && t.c && t.c[0]);
    const tiles = mosaic.querySelectorAll('.m-tile');
    pick(good, tiles.length).forEach((t, i) => {
      const a = tiles[i];
      a.href = root + t.s + '/';
      a.querySelector('img').src = root + 'assets/icons/' + t.s + '.svg';
      a.querySelector('b').textContent = t.n;
      a.querySelector('small').textContent = label(t.c[0]);
    });
  }
  if (rows.length) {
    const byCat = {};
    all.forEach((t) => (t.c || []).forEach((c) => (byCat[c] = byCat[c] || []).push(t)));
    const slugs = Object.keys(byCat).filter((c) => byCat[c].length >= 20);
    pick(slugs, rows.length).forEach((c, i) => {
      const a = rows[i], list = byCat[c];
      a.href = root + 'category/' + c + '/';
      a.querySelector('.row-icon img').src = root + 'assets/cats/' + c + '.svg';
      a.querySelector('.row-name').textContent = label(c);
      a.querySelector('.row-text').textContent = pick(list, 3).map((t) => t.n).join(', ').slice(0, 70);
      a.querySelector('.row-count').innerHTML = '<b>' + list.length.toLocaleString('en-US') + '</b> tools';
    });
  }
});
