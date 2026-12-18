// 626 Pantry Standalone Service Worker
const CACHE_NAME = '626-pantry-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass through all requests to network / local server
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
