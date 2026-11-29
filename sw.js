// ManhwaGerx service worker — network-only (no caching) so the app always
// serves the latest published version. It exists to enable PWA installability.
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => { event.respondWith(fetch(event.request)); });
