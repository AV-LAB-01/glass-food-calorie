const CACHE_PREFIX = 'glass-food-calorie-' + self.registration.scope;
const CACHE_NAME = CACHE_PREFIX + 'v4';
const STATIC_ASSETS = [
  './',
  'demo.html',
  'food-hub.js',
  'icon-192.png',
  'icon-512.png',
  'index.html',
  'manifest.json',
  'locales/en.json',
  'locales/es.json',
  'locales/fr.json',
  'locales/de.json',
  'locales/it.json',
  'locales/ja.json',
  'locales/ko.json',
  'locales/pt.json',
  'locales/zh.json',
  'locales/ar.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(c => c.addAll(STATIC_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);

  // Runtime cache for TF.js / CDN assets (stale-while-revalidate-ish)
  if (url.hostname.includes('cdn.jsdelivr.net') || url.hostname.includes('unpkg.com')) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        const fetchPromise = fetch(e.request).then(res => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
          return res;
        }).catch(() => cached);
        return cached || fetchPromise;
      })
    );
    return;
  }

  // Cache-first for locales
  if (url.href.startsWith(new URL('locales/', self.registration.scope).href)) {
    e.respondWith(
      caches.match(e.request).then(r => r || fetch(e.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(e.request, clone));
        return res;
      }))
    );
    return;
  }

  // Default: cache-first for app shell
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
