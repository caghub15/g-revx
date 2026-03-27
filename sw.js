const CACHE_NAME = 'gorevx-v1';
const ASSETS = ['/', '/index.html'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

// Push notification handler
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : { title: 'GörevX', body: 'Görev hatırlatıcısı!' };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      tag: data.tag || 'reminder',
      requireInteraction: true,
      actions: [
        { action: 'done', title: '✓ Tamamlandı' },
        { action: 'snooze', title: '⏰ 10 dk Ertele' }
      ]
    })
  );
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  if (e.action === 'snooze') {
    // Snooze 10 minutes
    const tag = e.notification.tag;
    setTimeout(() => {
      self.registration.showNotification('⏰ ' + e.notification.title, {
        body: e.notification.body,
        tag: tag
      });
    }, 10 * 60 * 1000);
  }
});
