// The whole game lives in this list: if a file the app needs is missing here,
// the app breaks the moment the phone is offline. Everything is precached on
// install, then the shell is served cache-first so it opens with no network.
const CACHE_NAME = 'hamza-game-v4';
// Cache storage is shared by every app on this domain, so cleanup below only
// touches this game's own caches and never another app's.
const CACHE_PREFIX = 'hamza-game-';
const SHELL = [
  './',
  './index.html',
  './styles.css',
  './progress.js',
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
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function offlineResponse() {
  return new Response('', { status: 504, statusText: 'offline' });
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const cachePromise = caches.open(CACHE_NAME);
  const isNavigation = request.mode === 'navigate';
  // A navigation can arrive as '/', '/index.html' or with a query string, and
  // all of them must land on the one cached app shell.
  const key = isNavigation ? './index.html' : request;

  // Refresh the copy in the background on every hit. It never delays the load,
  // so the next open gets the newest build without needing the network now.
  const networkPromise = cachePromise.then((cache) =>
    fetch(request, { cache: 'no-store' })
      .then((response) => {
        if (response && response.status === 200) cache.put(key, response.clone());
        return response;
      })
      .catch(() => null)
  );
  event.waitUntil(networkPromise);

  event.respondWith(
    cachePromise
      .then((cache) => cache.match(key))
      .then((hit) => hit || networkPromise)
      .then((response) => response || offlineResponse())
  );
});

