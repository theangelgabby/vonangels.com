// Offline support was removed. This cleans up browsers that still have the old version:
// it deletes the saved pages and turns itself off. Safe to delete this file in a few months.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.map(k => caches.delete(k))))
      .then(() => self.registration.unregister())
  );
});
