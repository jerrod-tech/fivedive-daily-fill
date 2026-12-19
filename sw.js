// Five & Dive Daily Fill — no service worker lives here.
// This file only exists to clear out the Command Center service worker that was accidentally installed on this
// address (the Command Center files were uploaded to the Daily Fill repo). Once it runs it wipes the cached
// Command Center, unregisters itself and reloads the open page. Safe to leave in the repo.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (event) {
  event.waitUntil((async function () {
    try { var keys = await caches.keys(); await Promise.all(keys.map(function (k) { return caches.delete(k); })); } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    try { var cs = await self.clients.matchAll({ type: 'window' }); cs.forEach(function (c) { try { c.navigate(c.url); } catch (e) {} }); } catch (e) {}
  })());
});
