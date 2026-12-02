// Manhwa Gerx service worker — network-only (no caching) so the app always
// serves the latest published version. Enables PWA installability + Web Push.
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', (event) => { event.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (event) => { event.respondWith(fetch(event.request)); });

self.addEventListener('push', (event) => {
  let data = { title: 'Manhwa Gerx', body: '', url: '/manhwa_gerx/?open=notifications' };
  if (event.data) {
    try { data = Object.assign(data, event.data.json()); }
    catch (e) { try { data.body = event.data.text(); } catch (e2) {} }
  }
  const options = {
    body: data.body || '',
    icon: '/manhwa_gerx/icon.png',
    badge: '/manhwa_gerx/badge.png',
    dir: 'rtl',
    lang: 'ar',
    tag: data.tag || undefined,
    data: { url: data.url || '/manhwa_gerx/?open=notifications' }
  };
  event.waitUntil(self.registration.showNotification(data.title || 'Manhwa Gerx', options));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = (event.notification.data && event.notification.data.url) || '/manhwa_gerx/?open=notifications';
  event.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of wins) {
      if (c.url.includes('/manhwa_gerx/') && 'focus' in c) {
        await c.focus();
        if ('navigate' in c) { try { await c.navigate(targetUrl); } catch (e) {} }
        return;
      }
    }
    if (self.clients.openWindow) await self.clients.openWindow(targetUrl);
  })());
});
