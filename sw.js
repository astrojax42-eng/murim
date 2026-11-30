/* E1_23 Offline-Capable Subpath-Safe PWA Service Worker (구파일방: 혈월의 밤) */
const CACHE_NAME = 'gupa-survivors-11301451';
const SCOPE_PREFIX = new URL('./', self.location.href).pathname;
const CORE_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/pwa/icon-192.png',
  './assets/pwa/icon-512.png',
  './assets/manifest.json',
  './assets/audio/manifest.json',
  './data/characters.json',
  './data/skills.json',
  './data/enemies.json',
  './data/meta.json',
  './data/texts.ko.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      for (const u of CORE_SHELL) {
        try {
          const res = await fetch(u, { cache: 'no-cache' });
          if (res && res.ok) await cache.put(u, res);
        } catch {
          // Skip transient network error cleanly during install
        }
      }
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Subpath isolation: never intercept requests outside this app's deployed subfolder (e.g. /gupa/)!
  if (!url.pathname.startsWith(SCOPE_PREFIX)) return;
  if (url.searchParams.has('nosw')) return;

  const isNavOrManifest =
    req.mode === 'navigate' ||
    url.pathname.endsWith('/') ||
    url.pathname.endsWith('/index.html') ||
    url.pathname.endsWith('/manifest.json') ||
    url.pathname.endsWith('/VERSION.txt');

  if (isNavOrManifest) {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Static assets, hashed bundles, and data JSONs: Cache-First with network fallback (zero duplicate fetch storm!)
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
