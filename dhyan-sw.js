/* Yaanstep Dhyan offline support. Registered for dhyan.html only, so it works beside the site's other worker (sw.js). Only Dhyan's own files are cached; every other page on the site is left alone. */
var CACHE = 'dhyan-0.5.0';
var CORE = ['dhyan.html', 'dhyan.webmanifest', 'assets/dhyan-data.js?v=0.5.0', 'assets/dhyan-meanings.js?v=0.5.0', 'assets/dhyan-app.js?v=0.5.0', 'assets/logo-mark.svg', 'assets/site-config.js', 'assets/site-flags.js', 'assets/dhyan/chime.mp3', 'assets/dhyan/om.mp3', 'assets/dhyan/om-voice.mp3', 'assets/dhyan/mrityunjaya-voice.mp3', 'assets/dhyan/gayatri-voice.mp3', 'assets/back.js'];
var SOUNDS = ['tanpura-real', 'bowls', 'pad', 'rain', 'ocean', 'forest', 'thunder', 'fan', 'steady', 'heartbeat'].map(function (s) { return 'assets/dhyan/' + s + '.mp3'; });
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf('dhyan-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('message', function (e) { if (e.data === 'cache-all') e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SOUNDS); }).then(function () { e.source.postMessage('cached'); }, function () { e.source.postMessage('cache-failed'); })); });
function mine(url) { var p = new URL(url).pathname; return /\/(dhyan\.html|dhyan\.webmanifest|assets\/dhyan[^/]*|assets\/dhyan\/.*|assets\/logo-mark\.svg|assets\/back\.js|assets\/site-config\.js|assets\/site-flags\.js)$/.test(p) || /\/assets\/dhyan\//.test(p); }
/* Phones ask for sound in pieces: answer from the saved copy with exactly the piece asked for. */
function piece(hit, range) {
  var m = /bytes=(\d*)-(\d*)/.exec(range || ''); if (!m) return Promise.resolve(hit);
  return hit.arrayBuffer().then(function (b) {
    var n = b.byteLength, from = m[1] ? +m[1] : Math.max(0, n - (+m[2] || 0)), to = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
    if (from >= n) return new Response('', { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
    return new Response(b.slice(from, to + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': 'bytes ' + from + '-' + to + '/' + n, 'Content-Length': String(to - from + 1) } });
  });
}
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || !mine(e.request.url)) return;
  if (!/\.mp3$/.test(new URL(e.request.url).pathname)) {
    e.respondWith(fetch(e.request).then(function (r) { if (r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); } return r; })
      .catch(function () { return caches.open(CACHE).then(function (c) { return c.match(e.request, { ignoreSearch: true }); }); }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(function (c) { return c.match(e.request.url, { ignoreSearch: true }); }).then(function (hit) { return hit ? piece(hit, e.request.headers.get('range')) : fetch(e.request); }));
});
