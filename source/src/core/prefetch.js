// Background download: after the page has loaded, quietly fetch the rest of the site (in small batches, most useful first)
// so that every next page opens instantly. A service worker (sw.js) keeps what is fetched.
// The list of files is built into assets/prefetch.json. Nothing runs if the visitor turned on Data Saver or is on a very slow network.
const root = document.documentElement.dataset.root || '';
const c = navigator.connection || {};
const slow = c.saveData || /(^|-)2g$/.test(c.effectiveType || '');
const secure = location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname);
if ('serviceWorker' in navigator && secure) navigator.serviceWorker.register(root + 'sw.js').catch(() => {});

// Big downloads (every tool page) on any decent connection, mobile data included. Skipped only on 2G/3G-class speeds or Data Saver.
const fast = !c.saveData && (c.effectiveType === undefined || c.effectiveType === '4g');
const idle = (fn) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 4000 }) : setTimeout(fn, 1500));

async function pull(urls, n) {
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < urls.length) {
      const u = urls[i++];
      try { await fetch(root + u, { priority: 'low' }); } catch (e) { /* offline or blocked: skip */ }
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
    if (tier.fastOnly && !fast) continue;
    if (done[tier.name]) continue;
    await pull(tier.urls, tier.threads || 4);
    done[tier.name] = 1;
    try { localStorage.setItem('mt-pf', JSON.stringify(done)); } catch (e) {}
  }
}
if (!slow && secure) addEventListener('load', () => idle(run));
