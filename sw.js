// Service worker minimal: syarat install PWA, tanpa cache,
// supaya data booking, jam, dan harga selalu terbaru dari server.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
