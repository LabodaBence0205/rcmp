// RCMP offline shell: the app opens from the phone when there is no connection, and takes the newest page when there is one.
// Calls to the Apps Script backend are never cached.
const CACHE = 'rcmp-r29a';
const SHELL = ['./index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './packs/index.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const keep = (key, r) => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(key, c)); } return r; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.pathname.endsWith('version.txt')) return;
  if (u.origin === location.origin && e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => keep('./index.html', r)).catch(() => caches.match('./index.html')));
    return;
  }
  if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname) || u.origin === location.origin)
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => keep(e.request, r))));
});
