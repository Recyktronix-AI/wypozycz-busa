const CACHE = 'wb-v6';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png',
  './assets/gdansk-collage.webp','./assets/gdansk-2.jpg',
  './assets/veh-ducato.webp','./assets/veh-sprinter.webp','./assets/veh-minivan.webp','./assets/veh-man.webp',
  './assets/veh-bus.webp','./assets/veh-corolla.webp','./assets/veh-silver.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put('./index.html', copy));
      return r;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
