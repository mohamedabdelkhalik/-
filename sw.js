const CACHE_NAME = 'hamza-game-v2';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-512-maskable.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  // Network-first, so a new build lands on the next open, with the cache kept
  // only as the offline fallback. Shell files are fetched with cache: 'no-store'
  // because GitHub Pages serves them with max-age=600, and a stale app.js next
  // to fresh HTML breaks the page.
  const url = new URL(event.request.url);
  const isShell =
    url.origin === self.location.origin &&
    (event.request.mode === 'navigate' || /\.(?:html|js|css|json|svg|webmanifest)$/i.test(url.pathname));

  event.respondWith(
    fetch(event.request, isShell ? { cache: 'no-store' } : undefined)
      .then((resp) => {
        if (resp && resp.status === 200 && resp.type === 'basic') {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return resp;
      })
      .catch(() =>
        caches.match(event.request).then((hit) => hit || caches.match('./index.html'))
      )
  );
});
