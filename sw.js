const CACHE = 'wb-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './assets/Gdansk-3209566349.jpg', './assets/lechia-gdansk-1065893278.jpg',
  './assets/00291-Gdańsk-dźwigi-stoczniowe-500x333-1551365712.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(clients.claim()); });
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match('./index.html'))));
});
