// Service worker: keeps pages, icons and scripts on the device so the site opens instantly and works with a weak connection.
// The version marker below is replaced at build time, so every new build starts a fresh cache and removes the old one.
const VER = '42481fd5';
const CACHE = 'mt-' + VER;
const MAX = 15000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('mt-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

let puts = 0;
async function trim(cache) { // checked only now and then: listing the whole cache after every single save made big pages freeze
  if (++puts % 400) return;
  const keys = await cache.keys();
  if (keys.length > MAX) for (const k of keys.slice(0, 500)) await cache.delete(k);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // never touch other sites
  if (url.pathname.endsWith('/sw.js')) return;
  const isPage = req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html');
  const versioned = url.search.includes('v=') || /\.(svg|woff2?|png|jpg|webp|ico)$/.test(url.pathname) || url.pathname.includes('/build/assets/');
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req);
    if (versioned && hit) return hit; // files with a version stamp never change: serve instantly
    if (isPage) { // pages: always try the network first so every page shows the latest menu and content; the saved copy is only for offline or a very slow connection
      try {
        const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(no, hit ? 4000 : 20000))]);
        if (res.ok && res.type === 'basic') cache.put(req, res.clone()).then(() => trim(cache));
        return res;
      } catch (err) {
        if (hit) return hit;
        const off = await cache.match(new URL('404.html', self.registration.scope));
        if (off) return off;
        throw err;
      }
    }
    const refresh = fetch(req).then((res) => {
      if (res.ok && res.type === 'basic') { cache.put(req, res.clone()).then(() => trim(cache)); }
      return res;
    });
    if (hit) { refresh.catch(() => {}); return hit; } // pages and data: show the saved copy now, update it quietly
    try { return await refresh; } catch (err) {
      if (isPage) { const off = await cache.match(new URL('404.html', self.registration.scope)); if (off) return off; }
      throw err;
    }
  })());
});
