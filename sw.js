// Keeps the two draft pages available offline after the first visit. Network first when online, cached copy otherwise.
const CACHE = 'yaanstep-drafts-v2';
const PAGES = ['/maths-draft.html', '/reading-draft.html'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(PAGES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.startsWith('yaanstep-drafts-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  // Yaanstep Diya: when the parent has downloaded the stories, serve them from that copy if the network fails.
  if (e.request.method === 'GET' && u.origin === location.origin && (u.pathname === '/diya.html' || u.pathname.startsWith('/assets/diya'))) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: u.pathname === '/diya.html' })));
    return;
  }
  if (e.request.method !== 'GET' || u.origin !== location.origin || !PAGES.includes(u.pathname)) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(u.pathname, copy)); return r; }).catch(() => caches.match(u.pathname)));
});
