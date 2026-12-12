// Favorites: a heart button on every tool page and a list on /favorites/. Saved in this browser only (localStorage).
const KEY = 'mt-fav';
const root = document.documentElement.dataset.root || '';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
const write = (l) => { try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) {} };

document.querySelectorAll('[data-fav]').forEach((b) => {
  const slug = b.dataset.fav;
  const paint = () => { const on = read().includes(slug); b.setAttribute('aria-pressed', String(on)); const t = on ? 'Remove from favorites' : 'Save to favorites'; b.title = t; b.setAttribute('aria-label', t); };
  b.addEventListener('click', () => { const l = read(); const i = l.indexOf(slug); i >= 0 ? l.splice(i, 1) : l.unshift(slug); write(l); paint(); });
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
