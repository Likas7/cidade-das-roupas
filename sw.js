/* Cidade das Roupas — Service Worker para funcionar 100% offline no celular (PWA) */
const CACHE_NAME = 'cidade-das-roupas-v6';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './css/style.css',
  './css/scenes.css',
  './js/data/pets.js',
  './js/data/characters.js',
  './js/data/clothes.js',
  './js/data/places.js',
  './js/data/minigames.js',
  './js/core/icons.js',
  './js/core/state.js',
  './js/core/audio.js',
  './js/core/effects.js',
  './js/core/renderer.js',
  './js/core/photo.js',
  './js/core/gacha.js',
  './js/core/runway.js',
  './js/core/drawpad.js',
  './js/core/trophies.js',
  './js/core/kitchen.js',
  './js/views/cityMap.js',
  './js/views/sceneView.js',
  './js/views/wardrobeView.js',
  './js/views/creatorView.js',
  './js/views/arcadeView.js',
  './js/app.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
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
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
