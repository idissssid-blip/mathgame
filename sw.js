const CACHE_NAME = 'math-master-v3';
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './bgm.mp3',
  './correct.mp3',
  './wrong.mp3',
  './levelup.mp3'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});