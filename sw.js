/* E1_66 Versioned Network-First Data & SWR Asset PWA Service Worker (구파일방: 혈월의 밤) */
const BUILD_VERSION = "20261210-204827-ab0871";
const CACHE_NAME = 'gupa-survivors-' + BUILD_VERSION;
const SCOPE_PREFIX = new URL('./', self.location.href).pathname;
// E1_115: In-flight dedupe + per-session revalidation throttle for story/ending images (0 duplicate requests on Fast 3G!)
const IN_FLIGHT_STORY = new Map();
const STORY_REVALIDATED_AT = new Map();
const STORY_REVALIDATE_TTL_MS = 10 * 60 * 1000;
const CORE_SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/pwa/icon-192.png',
  './assets/pwa/icon-512.png',
  './assets/manifest.json',
  './assets/audio/manifest.json',
  './assets/sprites/manifest.json',
  './data/characters.json',
  './data/skills.json',
  './data/enemies.json',
  './data/meta.json',
  './data/texts.ko.json',
  './data/stages/ch01.json',
  './data/audio.json',
  './data/controls.json',
];
// E1_264: Legacy 2.5-head hero sprites are rollback-only — NEVER precached in CORE_SHELL or stored in SW offline cache!
const LEGACY_HERO_SPRITE_RE = /^assets\/sprites\/(huashan|shaolin|wudang|emei|kunlun|kongtong|diancang|qingcheng|zhongnan|gaibang)\//i;

function canonicalUrl(rawUrl) {
  const u = new URL(rawUrl, self.location.href);
  return u.origin + u.pathname;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      for (const u of CORE_SHELL) {
        try {
          const res = await fetch(u, { cache: 'no-cache' });
          if (res && res.ok) {
            await cache.put(canonicalUrl(u), res);
          }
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

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    void self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Never intercept Firebase Auth redirect handler paths if hosted on firebaseapp/web.app
  if (url.pathname.startsWith('/__/auth/') || url.pathname.startsWith('/__/firebase/')) return;
  // Subpath isolation: never intercept requests outside this app's deployed subfolder (e.g. /gupa/)!
  if (!url.pathname.startsWith(SCOPE_PREFIX)) return;
  if (url.searchParams.has('nosw')) return;

  const relPath = url.pathname.slice(SCOPE_PREFIX.length);

  // Never intercept or cache sw.js, version.json, or VERSION.txt — let browser hit network directly (no-store)!
  if (
    relPath === 'sw.js' ||
    relPath === 'VERSION.txt' ||
    relPath === 'version.json' ||
    relPath.endsWith('/version.json') ||
    relPath.endsWith('/VERSION.txt')
  ) {
    return;
  }

  const isNavOrHtml =
    req.mode === 'navigate' ||
    relPath === '' ||
    relPath === 'index.html' ||
    relPath === 'manifest.webmanifest';

  const isDataOrManifest =
    (relPath.startsWith('data/') && relPath.endsWith('.json')) ||
    relPath === 'assets/manifest.json' ||
    relPath === 'assets/audio/manifest.json' ||
    relPath === 'assets/sprites/manifest.json';

  // E1_264: Rollback-only legacy 2.5-head hero sprites bypass SW offline cache (fetched on-demand ONLY if heroP35All=false!)
  if (LEGACY_HERO_SPRITE_RE.test(relPath)) {
    return;
  }

  // 1) Network-First (cache only on network failure / offline): HTML, data/*.json, manifests
  if (isNavOrHtml || isDataOrManifest) {
    const key = canonicalUrl(url.href);
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(key, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cache = await caches.open(CACHE_NAME);
          const hit =
            (await cache.match(key)) ||
            (await cache.match(req, { ignoreSearch: true })) ||
            (isNavOrHtml ? (await cache.match(canonicalUrl('./index.html'))) || (await cache.match(canonicalUrl('./'))) : undefined);
          if (hit) return hit;
          return new Response('', { status: 503, statusText: 'Offline' });
        })
    );
    return;
  }

  // 2) Cache-First ONLY for immutable Vite content-hashed JS/CSS bundles (assets/*-<hash>.js|css)
  const isHashedBundle = /^assets\/[^/]+-[A-Za-z0-9_-]{6,}\.(js|css)$/i.test(relPath);
  if (isHashedBundle) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        const res = await fetch(req);
        if (res && res.ok) {
          cache.put(req, res.clone()).catch(() => {});
        }
        return res;
      })
    );
    return;
  }

  // 2b) E1_115: Story & Ending illustrations (assets/story/chNN_end, ending_n, chNN_1~3, title)
  //     NEVER prefetched during SW install (keeps initial boot light). Once fetched, served instantly from
  //     cache (stale-while-revalidate with 10m throttle & in-flight deduplication -> 0 duplicate fetches on Fast 3G!).
  const isStoryAsset = /^assets\/story\/.+\.(webp|png|jpg|jpeg)$/i.test(relPath);
  if (isStoryAsset) {
    const canonKey = canonicalUrl(url.href);
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = (await cache.match(canonKey)) || (await cache.match(req, { ignoreSearch: true }));
        const fetchDeduped = () => {
          let p = IN_FLIGHT_STORY.get(canonKey);
          if (!p) {
            p = fetch(req)
              .then((res) => {
                if (res && res.ok) {
                  cache.put(canonKey, res.clone()).catch(() => {});
                  STORY_REVALIDATED_AT.set(canonKey, Date.now());
                }
                return res;
              })
              .catch(() => null)
              .finally(() => {
                IN_FLIGHT_STORY.delete(canonKey);
              });
            IN_FLIGHT_STORY.set(canonKey, p);
          }
          return p;
        };

        if (cached) {
          const lastRev = STORY_REVALIDATED_AT.get(canonKey) || 0;
          if (Date.now() - lastRev > STORY_REVALIDATE_TTL_MS) {
            event.waitUntil(fetchDeduped());
          }
          return cached;
        }

        const fresh = await fetchDeduped();
        if (fresh) return fresh.clone();
        return new Response('', { status: 503, statusText: 'Offline' });
      })
    );
    return;
  }

  // 3) Fixed-name assets (sprites, portraits, icons, env, audio): Stale-While-Revalidate + ?v= query busting
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const exactCached = await cache.match(req.url);
      const networkFetch = fetch(req, { cache: 'no-cache' })
        .then((res) => {
          if (res && res.ok) {
            cache.put(req.url, res.clone()).catch(() => {});
          }
          return res;
        })
        .catch(() => null);

      if (exactCached) {
        event.waitUntil(networkFetch);
        return exactCached;
      }

      const fresh = await networkFetch;
      if (fresh) return fresh;

      const offlineFallback = await cache.match(req, { ignoreSearch: true });
      if (offlineFallback) return offlineFallback;
      return new Response('', { status: 503, statusText: 'Offline' });
    })
  );
});

// E1_120: Clicking a seclusion-complete notification focuses or opens the game on the training screen
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.postMessage({ type: 'GUPA_OPEN_TRAINING_SECLUSION' });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow('./?screen=training');
      }
      return undefined;
    })
  );
});
