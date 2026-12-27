'use strict';
const CACHE = 'mandalart-v1';
const APP_SHELL = [
  './',
  './manifest.webmanifest',
  './assets/app.css',
  './assets/app.js',
  './assets/bootstrap.min.css',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith('mandalart-') && key !== CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          if (!response.ok) return response;
          const copy = response.clone();
          return caches.open(CACHE)
            .then(cache => cache.put('./', copy))
            .then(() => response);
        })
        .catch(() => caches.match(event.request, { ignoreSearch: true })
          .then(response => response || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (!response.ok) return response;
        const copy = response.clone();
        return caches.open(CACHE)
          .then(cache => cache.put(event.request, copy))
          .then(() => response);
      })
      .catch(() => caches.match(event.request))
  );
});
