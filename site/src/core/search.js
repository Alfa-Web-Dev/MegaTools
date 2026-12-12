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
async function run(input, box) {
  const full = !!input.closest('#sheet');
  const q = norm(input.value);
  if (!q) { if (full) { box.innerHTML = '<p class="hint">Type any tool name, e.g. “percentage”, “inch to cm”, “json”…</p>'; } else box.style.display = 'none'; return; }
  const words = q.split(' ');
  const hits = (await load()).map((t) => [score(t, words), t]).filter((x) => x[0]).sort((a, b) => b[0] - a[0]).slice(0, full ? 60 : 8);
  box.replaceChildren(...hits.map(([, t]) => {
    const a = document.createElement('a');
    a.href = root + t.s + '/';
    a.innerHTML = '<img width="24" height="24" alt="" src="' + root + 'assets/icons/' + t.s + '.svg"><span></span>';
    a.querySelector('span').textContent = t.n;
    return a;
  }));
  if (!hits.length) { const p = document.createElement('p'); p.className = 'no-results'; p.textContent = 'No tools found'; box.replaceChildren(p); }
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
  const toggle = (open) => { sheet.hidden = !open; document.body.classList.toggle('sheet-open', open); if (open) { document.body.classList.remove('menu-open'); sIn.focus(); run(sIn, sheet.querySelector('.results')); } };
  sbtn.addEventListener('click', () => toggle(sheet.hidden));
  sheet.querySelector('.sheet-close').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); toggle(true); }
  });
}
