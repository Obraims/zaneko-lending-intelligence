// Self-destructive Service Worker to clear any aggressively cached index.html or bundle files
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          console.log('Clearing PWA Cache:', cacheName);
          return caches.delete(cacheName);
        })
      );
    }).then(() => {
      return self.clients.claim();
    }).then(() => {
      // Direct clients to reload
      return self.clients.matchAll().then((clients) => {
        clients.forEach((client) => {
          if (client.url) {
            client.navigate(client.url);
          }
        });
      });
    })
  );
});

self.addEventListener('fetch', (event) => {
  // Pass-through to network, do not cache, do not serve from cache
  return;
});
