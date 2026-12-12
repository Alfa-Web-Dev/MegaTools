// Background download: after the page has loaded, quietly fetch the rest of the site (in small batches, most useful first)
// so that every next page opens instantly. A service worker (sw.js) keeps what is fetched.
// The list of files is built into assets/prefetch.json. Nothing runs if the visitor turned on Data Saver or is on a very slow network.
const root = document.documentElement.dataset.root || '';
const c = navigator.connection || {};
const slow = c.saveData || /(^|-)2g$/.test(c.effectiveType || '');
const secure = location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname);
if ('serviceWorker' in navigator && secure) navigator.serviceWorker.register(root + 'sw.js').catch(() => {});

// Gentle by design: one file at a time, only while the visitor is not scrolling or tapping, so it never competes with what is on screen.
let busy = 0;
const touch = () => { busy = Date.now(); };
['scroll', 'touchstart', 'touchmove', 'pointerdown', 'keydown'].forEach((t) => addEventListener(t, touch, { passive: true, capture: true }));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const idle = (fn) => setTimeout(fn, 5000);

async function pull(urls, n) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < urls.length) {
      while (Date.now() - busy < 1500 || document.hidden) await sleep(500);
      const u = urls[i++];
      try { await fetch(root + u, { priority: 'low' }); } catch (e) { /* offline or blocked: skip */ }
      await sleep(80);
    }
  }));
}

async function run() {
  let m;
  try { m = await (await fetch(root + 'assets/prefetch.json')).json(); } catch (e) { return; }
  let done = {};
  try { done = JSON.parse(localStorage.getItem('mt-pf') || '{}'); } catch (e) {}
  if (done.v !== m.v) done = { v: m.v };
  for (const tier of m.tiers) {
    if (tier.onlyOn && !document.querySelector(tier.onlyOn)) continue;
    if (done[tier.name] && !tier.onlyOn) continue;
    await pull(tier.urls, tier.threads || 4);
    if (!tier.onlyOn) done[tier.name] = 1;
    try { localStorage.setItem('mt-pf', JSON.stringify(done)); } catch (e) {}
  }
}
if (!slow && secure && !document.documentElement.classList.contains('is-tool')) addEventListener('load', () => idle(run));
