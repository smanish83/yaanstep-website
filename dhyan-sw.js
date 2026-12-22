/* Yaanstep Dhyan offline support. Only Dhyan's own files are cached; every other page on the site is left alone. */
var CACHE = 'dhyan-0.2.0';
var CORE = ['dhyan-preview.html', 'dhyan.webmanifest', 'assets/dhyan-data.js?v=0.2.0', 'assets/dhyan-meanings.js?v=0.2.0', 'assets/dhyan-app.js?v=0.2.0', 'assets/logo-mark.svg', 'assets/dhyan/chime.mp3', 'assets/dhyan/om.mp3', 'assets/dhyan/om-voice.mp3', 'assets/dhyan/mrityunjaya-voice.mp3'];
var SOUNDS = ['tanpura', 'bowls', 'pad', 'rain', 'ocean', 'forest', 'thunder', 'fan', 'steady', 'heartbeat'].map(function (s) { return 'assets/dhyan/' + s + '.mp3'; });
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('dhyan-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('message', function (e) { if (e.data === 'cache-all') caches.open(CACHE).then(function (c) { return c.addAll(SOUNDS); }).then(function () { e.source.postMessage('cached'); }); });
function mine(url) { var p = new URL(url).pathname; return /\/(dhyan-preview\.html|dhyan\.webmanifest|assets\/dhyan[^/]*|assets\/dhyan\/.*|assets\/logo-mark\.svg)$/.test(p) || /\/assets\/dhyan\//.test(p); }
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || !mine(e.request.url)) return;
  var isAudio = /\.mp3$/.test(new URL(e.request.url).pathname);
  if (!isAudio) { e.respondWith(fetch(e.request).then(function (r) { if (r.ok) caches.open(CACHE).then(function (c) { c.put(e.request, r.clone()); }); return r; }).catch(function () { return caches.match(e.request); })); return; }
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: isAudio }).then(function (hit) {
      if (hit && !e.request.headers.get('range')) return hit;
      if (hit) return hit; /* audio from cache: the browser handles a full response fine */
      return fetch(e.request).then(function (r) { if (r.ok && r.status === 200 && isAudio) c.put(e.request, r.clone()); return r; });
    });
  }));
});
