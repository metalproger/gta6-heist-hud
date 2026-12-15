const CACHE_NAME = 'gta6-ops-v4';
const ASSETS = [
  '/gta6-heist-hud/',
  '/gta6-heist-hud/index.html',
  '/gta6-heist-hud/manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
