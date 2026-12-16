// Immer zuerst aus dem Netz laden (Updates kommen sofort an), sonst aus dem Zwischenspeicher
const CACHE = 'vtfz-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  const own = u.origin === location.origin;
  const lib = u.hostname === 'www.gstatic.com' || u.hostname === 'cdn.jsdelivr.net';
  if (e.request.method !== 'GET' || (!own && !lib)) return; // Datenbank und Anmeldung nie zwischenspeichern
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: own })));
});
