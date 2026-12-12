// Favorites: a heart button on every tool page and a list on /favorites/. Saved in this browser only (localStorage).
const KEY = 'mt-fav';
const root = document.documentElement.dataset.root || '';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const write = (l) => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} };

const HEART = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>';
// Instagram-style "like" effect: the button pops, a big heart bursts in the middle and small hearts fly out.
function burst(btn) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
  const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const big = document.createElement('div');
  big.className = 'heart-burst'; big.innerHTML = HEART;
  big.style.left = innerWidth / 2 + 'px'; big.style.top = Math.min(innerHeight * 0.45, Math.max(120, cy + 80)) + 'px';
  document.body.appendChild(big);
  for (let k = 0; k < 8; k++) {
    const h = document.createElement('div');
    h.className = 'heart-bit'; h.innerHTML = HEART;
    const a = (Math.PI * 2 * k) / 8 + Math.random() * 0.5, d = 50 + Math.random() * 50;
    h.style.left = cx + 'px'; h.style.top = cy + 'px';
    h.style.setProperty('--dx', Math.cos(a) * d + 'px'); h.style.setProperty('--dy', Math.sin(a) * d - 30 + 'px');
    h.style.setProperty('--s', 0.5 + Math.random() * 0.6);
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 900);
  }
  setTimeout(() => big.remove(), 1000);
}

document.querySelectorAll('[data-fav]').forEach((b) => {
  const slug = b.dataset.fav;
  const paint = () => { const on = read().includes(slug); b.setAttribute('aria-pressed', String(on)); const t = on ? 'Remove from favorites' : 'Save to favorites'; b.title = t; b.setAttribute('aria-label', t); };
  b.addEventListener('click', () => {
    const l = read(); const i = l.indexOf(slug);
    i >= 0 ? l.splice(i, 1) : l.unshift(slug);
    write(l); paint();
    if (i < 0) burst(b);
  });
  paint();
});

const box = document.getElementById('fav-list');
if (box) {
  (async () => {
    const slugs = read();
    const empty = document.getElementById('fav-empty');
    if (!slugs.length) { empty.hidden = false; return; }
    let idx = [];
    try { idx = await (await fetch(root + 'assets/search-index.json')).json(); } catch (e) {}
    const by = Object.fromEntries(idx.map((t) => [t.s, t]));
    const items = slugs.filter((s) => by[s]);
    if (!items.length) { empty.hidden = false; return; }
    box.replaceChildren(...items.map((s) => {
      const a = document.createElement('a');
      a.className = 'tile'; a.href = root + s + '/';
      a.innerHTML = '<img width="46" height="46" alt="" src="' + root + 'assets/icons/' + s + '.svg"><div><b></b><span></span></div>';
      a.querySelector('b').textContent = by[s].n; a.querySelector('span').textContent = by[s].d || '';
      return a;
    }));
  })();
}
