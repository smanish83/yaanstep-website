/* Yaanstep Sprouts: picture menus (preview, 23 Dec 2026).
   Every game menu becomes a grid of cards. Each card plays a short silent picture of the game itself, so a child who cannot
   read yet can see what to do. The lesson becomes a round "?" button in the corner of the menu.
   - One card moves at a time, each one twice, then everything rests. "Stop pictures" rests them at once.
   - With motion switched off (device setting or calm mode) nothing moves: each card shows its last picture.
   - The old description is kept for screen readers.
   Loaded by profile.js. No page needs its own code: a card is found by page name and button id in SCENES below. */
(function () {
  'use strict';
  var PAGE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '').replace(/-preview$/, '');
  var D = 6, INK = '#17312D', TEAL = '#1F7A6D', ORANGE = '#D9602B', AMBER = '#F2A93B', GREEN = '#1b8a4b', RED = '#d3423a', BLUE = '#2F6FBF', GREY = '#8aa49b';

  /* ---------- drawing words: small helpers that return svg text. Times run from 0 to 1 over one play. ---------- */
  function n3(x) { return Math.round(x * 1000) / 1000; }
  function keys(pts, f) {
    var p = pts.filter(function (k) { return k[0] <= 1; }); if (!p.length) p = [[0].concat(pts[0].slice(1))]; if (p[0][0] > 0) p.unshift([0].concat(p[0].slice(1))); if (p[p.length - 1][0] < 1) p.push([1].concat(p[p.length - 1].slice(1)));
    return 'values="' + p.map(f).join(';') + '" keyTimes="' + p.map(function (k) { return n3(k[0]); }).join(';') + '" dur="' + D + 's" repeatCount="indefinite"';
  }
  function fade(s, pts) { return '<g opacity="' + pts[pts.length - 1][1] + '"><animate attributeName="opacity" ' + keys(pts, function (k) { return k[1]; }) + '/>' + s + '</g>'; }
  function on(s, a, b) { return fade(s, b === undefined ? [[a, 0], [a + .04, 1]] : a <= 0 ? [[0, 1], [b, 1], [b + .04, 0]] : [[a, 0], [a + .04, 1], [b, 1], [b + .04, 0]]); }
  function off(s, a) { return on(s, 0, a); }
  function mv(s, pts) { return '<g><animateTransform attributeName="transform" type="translate" ' + keys(pts, function (k) { return k[1] + ' ' + k[2]; }) + '/>' + s + '</g>'; }
  function turn(s, cx, cy, pts) { return '<g><animateTransform attributeName="transform" type="rotate" ' + keys(pts, function (k) { return k[1] + ' ' + cx + ' ' + cy; }) + '/>' + s + '</g>'; }
  function at(s, x, y, k) { return '<g transform="translate(' + x + ' ' + y + ')' + (k ? ' scale(' + k + ')' : '') + '">' + s + '</g>'; }
  function t(x, y, s, z, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="' + (z || 20) + '" fill="' + (c || INK) + '" text-anchor="' + (a || 'middle') + '">' + String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>'; }
  function r(x, y, w, h, c, rx, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx === undefined ? 8 : rx) + '" fill="' + c + '"' + (st ? ' stroke="' + st + '" stroke-width="2.5"' : '') + '/>'; }
  function c(x, y, q, f, st) { return '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"' + (st ? ' stroke="' + st + '" stroke-width="2.5"' : '') + '/>'; }
  function p(d, f, st, w) { return '<path d="' + d + '" fill="' + (f || 'none') + '"' + (st ? ' stroke="' + st + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' : '') + '/>'; }
  function tri(x, y, s, f) { return p('M' + x + ' ' + (y - s) + 'l' + s + ' ' + s * 1.8 + 'h-' + s * 2 + 'z', f); }
  function star(x, y, s, f) { var d = ''; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? s * .45 : s; d += (i ? 'L' : 'M') + n3(x + q * Math.cos(a)) + ' ' + n3(y + q * Math.sin(a)); } return p(d + 'z', f || AMBER); }
  /** Part of a photo: name, [x, y, w, h] of the 360 px picture, then where to put it. */
  var CLEAN = { compare: 'apple', rhymes: 'cat', watch: 'fish', sentences: 'train' };
  function ph(name, crop, x, y, w, h, rx) {
    if (CLEAN[name] || /^w:/.test(name)) return '<image href="assets/word-photos/' + (CLEAN[name] || name.slice(2)) + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="mix-blend-mode:multiply"/>';
    if (/^o:/.test(name)) return '<image href="assets/opposite-photos/' + name.slice(2) + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice" style="clip-path:inset(0 round 10px)"/>';
    var dir = /^space-/.test(name) ? 'topic-photos/' : /^balloon-/.test(name) ? 'scene-photos/' : 'sprouts-photos/', k = crop || [0, 0, 360, 360];
    return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + k.join(' ') + '" preserveAspectRatio="xMidYMid slice" style="border-radius:' + (rx === undefined ? 8 : rx) + 'px;overflow:hidden"><image href="assets/' + dir + name + '.webp" width="360" height="360" preserveAspectRatio="none"/></svg>';
  }
  function balloon(col, x, y, w) { return '<image href="assets/scene-photos/balloon-' + col + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w * 1.33 + '"/>'; }
  var HAND = '<path d="M0 0c-3 0-5 2-5 5v17l-4-4c-3-2-7 1-5 5l9 13c2 3 5 4 9 4h5c7 0 11-5 11-11V17c0-4-5-4-6-1 0-4-6-5-6-1 0-4-6-4-6 0V5c0-3 0-5-2-5z" fill="#fff" stroke="' + INK + '" stroke-width="2.2" stroke-linejoin="round"/>';
  /** The pointing hand. pts: [time, x, y, tap?]. It waits, moves, and a ring shows each tap. */
  function hand(pts) {
    var k = [], out = '';
    pts.forEach(function (q, i) { if (i) k.push([Math.max(pts[i - 1][0] + .02, q[0] - .11), pts[i - 1][1], pts[i - 1][2]]); k.push([q[0], q[1], q[2]]); if (q[3]) k.push([q[0] + .05, q[1], q[2]]); });
    pts.forEach(function (q) { if (q[3]) out += '<g transform="translate(' + q[1] + ' ' + q[2] + ')">' + fade(c(0, 0, 13, 'none', AMBER) + c(0, 0, 7, 'rgba(242,169,59,.45)'), [[q[0], 0], [q[0] + .02, 1], [q[0] + .08, 0]]) + '</g>'; });
    return out + fade(mv(HAND, k), [[0, 0], [.03, 1], [.9, 1], [.94, 0]]);
  }
  function drag(s, a, x0, y0, b, x1, y1) { return mv(s, [[0, x0, y0], [a, x0, y0], [b, x1, y1], [1, x1, y1]]); }
  function tick(x, y, a) { return on(c(x, y, 11, GREEN, '#fff') + p('M' + (x - 5) + ' ' + y + 'l4 4 7-8', null, '#fff', 3), a); }
  function tile(x, y, w, h, s, st) { return r(x, y, w, h, '#fff', 9, st || GREY) + s; }
  /** The most common game: something to look at, then tiles, and the hand taps the right one. */
  function quiz(top, opts, right, z) {
    var w = opts.length > 3 ? 42 : 54, g = 8, x0 = 100 - (opts.length * w + (opts.length - 1) * g) / 2, out = top;
    opts.forEach(function (o, i) {
      var x = x0 + i * (w + g), s = typeof o === 'function' ? o(x + w / 2, 104) : t(x + w / 2, 111, o, z || 20);
      out += tile(x, 82, w, 44, s); if (i === right) out += on(r(x, 82, w, 44, 'rgba(27,138,75,.16)', 9, GREEN), .5) + tick(x + w - 3, 84, .54);
    });
    var hx = x0 + right * (w + g) + w / 2; return out + hand([[.12, 178, 60], [.46, hx, 112, 1], [.72, hx + 4, 118]]);
  }
  function face(x, y, h, m, q) { // a clock
    var a = (h % 12 + m / 60) * 30, b = m * 6, s = c(x, y, q, '#fff', INK);
    for (var i = 0; i < 12; i++) s += '<line x1="' + x + '" y1="' + (y - q + 4) + '" x2="' + x + '" y2="' + (y - q + (i % 3 ? 7 : 10)) + '" stroke="' + INK + '" stroke-width="2" transform="rotate(' + i * 30 + ' ' + x + ' ' + y + ')"/>';
    return { back: s, h: '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y - q * .5) + '" stroke="' + ORANGE + '" stroke-width="5" stroke-linecap="round"/>', m: '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y - q * .76) + '" stroke="' + TEAL + '" stroke-width="3.5" stroke-linecap="round"/>', ha: a, ma: b, x: x, y: y, dot: c(x, y, 3.5, INK) };
  }
  function clock(x, y, h, m, q) { var f = face(x, y, h, m, q); return f.back + '<g transform="rotate(' + f.ha + ' ' + x + ' ' + y + ')">' + f.h + '</g><g transform="rotate(' + f.ma + ' ' + x + ' ' + y + ')">' + f.m + '</g>' + f.dot; }
  function sweep(x, y, h0, m0, mins, q, a, b) { // a clock whose hands go forward by mins
    var f = face(x, y, h0, m0, q);
    return f.back + turn(f.h, x, y, [[a, f.ha], [b, f.ha + mins / 2]]) + turn(f.m, x, y, [[a, f.ma], [b, f.ma + mins * 6]]) + f.dot;
  }
  function coin(x, y, v) { var q = { 25: 16, 10: 11.5, 5: 14, 1: 12.5 }[v], col = v === 1 ? '#c98148' : '#c3c9cd'; return c(x, y, q, col, v === 1 ? '#8c5226' : '#7f898f') + c(x, y, q - 3.5, 'none', 'rgba(255,255,255,.6)') + t(x, y + 4.5, v + '¢', v === 25 ? 12 : 10); }
  function rod(x, y) { var s = r(x, y, 9, 70, BLUE, 2); for (var i = 1; i < 10; i++) s += '<path d="M' + x + ' ' + (y + i * 7) + 'h9" stroke="#fff" stroke-width="1"/>'; return s; }
  function cube(x, y) { return r(x, y, 9, 9, ORANGE, 2); }
  function pie(x, y, q, parts, full, col) { var s = ''; for (var i = 0; i < parts; i++) { var a = i * 2 * Math.PI / parts - Math.PI / 2, b = a + 2 * Math.PI / parts; s += p('M' + x + ' ' + y + 'L' + n3(x + q * Math.cos(a)) + ' ' + n3(y + q * Math.sin(a)) + 'A' + q + ' ' + q + ' 0 0 1 ' + n3(x + q * Math.cos(b)) + ' ' + n3(y + q * Math.sin(b)) + 'z', i < full ? col || TEAL : '#fff', INK, 2); } return s; }
  function bar(x, y, w, h, parts, full, col) { var s = ''; for (var i = 0; i < parts; i++) s += r(x + i * w / parts, y, w / parts, h, i < full ? col || TEAL : '#fff', 0, INK); return s; }
  function frac(x, y, a, b, z) { z = z || 18; return t(x, y - 3, a, z) + '<path d="M' + (x - z * .6) + ' ' + (y + 2) + 'h' + z * 1.2 + '" stroke="' + INK + '" stroke-width="2.4"/>' + t(x, y + z + 1, b, z); }
  function speaker(x, y, a) { return p('M' + x + ' ' + (y - 5) + 'h5l7-6v22l-7-6h-5z', TEAL) + on(p('M' + (x + 17) + ' ' + (y - 6) + 'q5 6 0 12M' + (x + 22) + ' ' + (y - 10) + 'q9 10 0 20', null, TEAL, 2.6), a); }
  function chip(x, y, w, s, f, z) { return r(x, y, w, 30, f || '#fff', 8, f ? f : GREY) + t(x + w / 2, y + 21, s, z || 16, f ? '#fff' : INK); }
  var sun = function (x, y, q) { var s = ''; for (var i = 0; i < 8; i++) s += '<path d="M' + x + ' ' + (y - q - 4) + 'v-' + q * .45 + '" stroke="' + AMBER + '" stroke-width="3.5" stroke-linecap="round" transform="rotate(' + i * 45 + ' ' + x + ' ' + y + ')"/>'; return s + c(x, y, q, '#ffc94d'); };
  var cloud = function (x, y, k, f) { return at('<path d="M-18 8a9 9 0 0 1 1-18 13 13 0 0 1 24-3 11 11 0 0 1 10 21z" fill="' + (f || '#b9c9d4') + '"/>', x, y, k); };
  function rain(x, y) { return cloud(x, y - 6, .8) + p('M' + (x - 8) + ' ' + (y + 6) + 'l-3 8M' + (x + 1) + ' ' + (y + 6) + 'l-3 8M' + (x + 10) + ' ' + (y + 6) + 'l-3 8', null, BLUE, 2.6); }
  function flake(x, y, q) { var s = ''; for (var i = 0; i < 3; i++) s += '<path d="M' + x + ' ' + (y - q) + 'v' + 2 * q + '" stroke="#5aa7d8" stroke-width="3" stroke-linecap="round" transform="rotate(' + i * 60 + ' ' + x + ' ' + y + ')"/>'; return s; }
  function thermo(x, a, b, t0, t1) { return r(x - 6, 14, 12, 82, '#fff', 6, INK) + '<rect x="' + (x - 3) + '" width="6" fill="' + RED + '" y="' + b + '" height="' + (100 - b) + '"><animate attributeName="y" ' + keys([[t0, a], [t1, b]], function (k) { return k[1]; }) + '/><animate attributeName="height" ' + keys([[t0, 100 - a], [t1, 100 - b]], function (k) { return k[1]; }) + '/></rect>' + c(x, 104, 11, RED, INK); }
  /** Letters or words that come together: each part slides from its own place into the row. */
  function join(parts, word, extra) {
    var n = parts.length, w = Math.min(60, 170 / n - 6), x0 = 100 - (n * w + (n - 1) * 8) / 2, s = '';
    parts.forEach(function (q, i) { var x = x0 + i * (w + 8); s += off(drag(tile(0, 0, w, 36, t(w / 2, 25, q, 20), TEAL), .15 + i * .1, x, 22, .27 + i * .1, x, 22), .6); });
    return s + on(r(100 - 52, 20, 104, 40, '#E6F4EF', 10, TEAL) + t(100, 48, word, 26), .62) + (extra || '');
  }
  /** A sentence with one word that lights up. words: list; hot: index; col: its color. */
  function sentence(words, hot, col, y, under) {
    var z = 17, ws = words.map(function (q) { return Math.max(12, q.length * 9.4 + 8); }), W = ws.reduce(function (a, b) { return a + b; }, 0), k = Math.min(1, 186 / W), x = 0, s = '';
    words.forEach(function (q, i) { if (hot.indexOf(i) > -1) s += on(r(x, -19, ws[i], 28, col, 7), .3) ; s += t(x + ws[i] / 2, 0, q, z) + (hot.indexOf(i) > -1 ? on(t(x + ws[i] / 2, 0, q, z, '#fff'), .3) : ''); x += ws[i]; });
    return '<g transform="translate(' + n3(100 - W * k / 2) + ' ' + y + ') scale(' + n3(k) + ')">' + s + '</g>' + (under || '');
  }
  /** Two sentences where a word or mark changes. */
  function change(a, b, z, extra) { return off(t(100, 74, a, z || 22), .42) + on(t(100, 74, b, z || 22), .46) + tick(100, 104, .6) + (extra || ''); }
  var cat = [70, 30, 170, 200], train = [10, 90, 340, 200], fish = [50, 90, 260, 150];
  function pic(name, crop, q) { return function (x, y) { q = q || 38; return ph(name, crop, x - q / 2, y - q / 2, q, q, 6); }; }

  /* ---------- the pictures, by page and button ---------- */
  function cardBack(x, y) { return r(x, y, 50, 50, TEAL, 9) + star(x + 25, y + 26, 13, '#cfe8e1'); }
  function memory() {
    var a = [[20, 12], [75, 12], [130, 12], [20, 70], [75, 70], [130, 70]], f = ['space-earth', 'watch', 'rhymes', 'watch', 'rhymes', 'space-earth'], cr = [0, fish, cat, fish, cat, 0], s = '';
    a.forEach(function (q, i) { s += cardBack(q[0], q[1]); });
    [[0, .2], [5, .42]].forEach(function (k) { var q = a[k[0]]; s += on(r(q[0], q[1], 50, 50, '#fff', 9, GREEN) + ph(f[k[0]], cr[k[0]], q[0] + 4, q[1] + 4, 42, 42, 6), k[1]); });
    return s + tick(68, 14, .56) + tick(178, 72, .56) + hand([[.05, 100, 128], [.18, 46, 40, 1], [.4, 156, 98, 1], [.7, 170, 122]]);
  }
  function groups(a, b, more) {
    function g(x, n) { var s = r(x, 14, 80, 76, '#fff', 12, GREY); for (var i = 0; i < n; i++) s += ph('compare', [60, 70, 180, 210], x + 9 + (i % 3) * 21, 22 + Math.floor(i / 3) * 21, 19, 20, 9); return s; }
    var x = more ? 140 : 60; return g(14, a) + g(106, b) + t(54, 118, a, 24) + t(146, 118, b, 24) + on(r(106, 14, 80, 76, 'none', 12, GREEN), .5) + tick(180, 18, .54) + hand([[.12, 100, 110], [.46, x, 60, 1], [.72, x + 8, 74]]);
  }
  function dots(xs, col) { return xs.map(function (q) { return c(q[0], q[1], 9, col); }).join(''); }
  function numberPick(a, b) { return tile(20, 30, 70, 64, t(55, 74, a, 34)) + tile(110, 30, 70, 64, t(145, 74, b, 34)) + on(r(110, 30, 70, 64, 'rgba(27,138,75,.14)', 9, GREEN), .5) + tick(176, 34, .54) + hand([[.12, 100, 118], [.46, 146, 80, 1], [.72, 154, 94]]); }
  function sumCount(a, b) { var s = '', i; for (i = 0; i < a; i++) s += ph('compare', [60, 70, 180, 210], 14 + i * 20, 18, 19, 20, 9); for (i = 0; i < b; i++) s += on(ph('compare', [60, 70, 180, 210], 24 + (a + i) * 20, 18, 19, 20, 9), .16 + i * .08); return quiz(s + t(100, 68, a + ' + ' + b + ' = ?', 24), [a + b - 1, a + b, a + b + 2], 1); }
  function barModel(a, b) { return t(8, 40, 'Sam', 14, INK, 'start') + r(44, 22, 70, 28, TEAL, 4, INK) + t(79, 42, a, 18, '#fff') + t(8, 78, 'Mia', 14, INK, 'start') + r(44, 60, 70, 28, TEAL, 4, INK) + t(79, 80, a, 18, '#fff') + drag(r(0, 0, 42, 28, ORANGE, 4, INK) + t(21, 20, b, 18, '#fff'), .22, 150, 96, .44, 114, 60) + on(p('M44 96v6h112v-6', null, INK, 2.4) + t(100, 124, a + b, 22, GREEN), .6) + hand([[.12, 170, 112, 1], [.44, 134, 76], [.7, 168, 116]]); }

  /** One thing from the topic on screen, drawn by topics.js. */
  function thing(q, x, y, w) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" viewBox="0 0 64 64">' + q.art + '</svg>'; }
  var SCENES = {
    'brain:play-memory': memory,
    'brain:play-next': function () { return quiz(c(28, 42, 14, TEAL) + tri(64, 40, 14, ORANGE) + c(100, 42, 14, TEAL) + tri(136, 40, 14, ORANGE) + off(r(156, 26, 32, 32, '#FFF1C9', 8, AMBER) + t(172, 50, '?', 22), .5) + on(c(172, 42, 14, TEAL), .54), [function (x, y) { return tri(x, y - 2, 12, ORANGE); }, function (x, y) { return c(x, y, 12, TEAL); }, function (x, y) { return r(x - 11, y - 11, 22, 22, BLUE, 3); }], 1); },
    'brain:play-odd': function () { return ph('find-difference', [0, 60, 360, 175], 12, 18, 176, 86, 12) + on(c(97, 63, 25, 'none', GREEN), .5) + tick(118, 38, .54) + hand([[.12, 170, 112], [.46, 99, 66, 1], [.72, 118, 96]]); },
    'brain:play-shapes': function () { return r(24, 18, 84, 84, '#EDE7D8', 12) + p('M48 60a18 18 0 0 1 36 0v24h-36z', '#fff', GREY, 2.5) + drag(p('M-18 0a18 18 0 0 1 36 0v24h-36z', ORANGE, INK, 2.5), .26, 152, 50, .52, 66, 60) + tick(104, 24, .6) + hand([[.16, 152, 58, 1], [.52, 68, 70], [.72, 120, 108]]); },
    'brain:play-look': function () { var s = '', i; for (i = 0; i < 8; i++) s += star(32 + (i % 4) * 45, 40 + Math.floor(i / 4) * 48, i === 6 ? 12 : 18, i === 6 ? '#8bb8e8' : AMBER); return s + on(c(122, 88, 22, 'none', GREEN), .5) + tick(140, 70, .54) + hand([[.12, 40, 118], [.46, 122, 90, 1], [.72, 136, 110]]); },

    'clocks:play-read': function () { return quiz(clock(100, 38, 3, 0, 34), ['3:00', '6:00', '12:15'], 0, 17); },
    'clocks:play-set': function () { return tile(16, 48, 56, 34, t(44, 72, '4:30', 20), TEAL) + sweep(136, 66, 4, 0, 30, 48, .25, .6) + tick(178, 26, .66) + hand([[.18, 136, 30, 1], [.4, 170, 66], [.6, 136, 102], [.8, 150, 118]]); },
    'clocks:play-howlong': function () { return clock(48, 52, 2, 0, 34) + sweep(152, 52, 2, 0, 45, 34, .2, .6) + p('M88 52h22m-7-7l7 7-7 7', null, AMBER, 4) + on(r(56, 98, 88, 28, '#E6F4EF', 9, TEAL) + t(100, 118, '45 min', 18), .64); },
    'clocks:play-world': function () { return ph('topics', [90, 40, 200, 230], 62, 14, 76, 88, 14) + on(clock(32, 44, 8, 0, 24) + sun(32, 98, 9), .2) + on(clock(168, 44, 8, 0, 24) + p('M174 88a11 11 0 1 0 6 18a12 12 0 0 1-6-18z', '#3a4a8a'), .5); },
    'clocks:play-timer': function () { return r(52, 14, 96, 100, '#fff', 18, INK) + r(66, 26, 68, 34, '#DDEFE9', 7) + off(t(100, 51, '00:00', 22), .3) + on(t(100, 51, '45:00', 22, TEAL), .34) + c(100, 86, 15, GREEN) + p('M96 78l12 8-12 8z', '#fff') + on(p('M38 20l-12-8M34 40h-15M162 20l12-8M166 40h15', null, AMBER, 4), .66) + hand([[.12, 160, 110], [.28, 122, 46, 1], [.55, 102, 90, 1], [.78, 130, 116]]); },

    'compare:play-size': function () { return ph('compare', [60, 60, 190, 220], 30, 14, 90, 104, 16) + ph('compare', [60, 60, 190, 220], 140, 74, 38, 44, 8) + on(r(27, 11, 96, 110, 'none', 18, GREEN), .5) + tick(118, 18, .54) + hand([[.12, 166, 40], [.46, 78, 76, 1], [.72, 108, 110]]); },
    'compare:play-real': function () { return p('M34 40h34v32a12 12 0 0 1-12 12h-10a12 12 0 0 1-12-12z', '#fff', INK) + p('M68 48q14 0 12 12t-14 12', null, INK) + p('M118 34h58l-7 62h-44z', '#8bb8e8', INK) + p('M118 36q29-40 58 0', null, INK) + on(c(54, 62, 38, 'none', GREEN), .5) + tick(86, 34, .54) + hand([[.12, 100, 118], [.46, 54, 64, 1], [.72, 70, 100]]); },
    'compare:play-count': function () { return groups(3, 8, true); },
    'compare:play-number': function () { return numberPick(7, 12); },

    'find-difference:play-odd': function () { return SCENES['brain:play-odd'](); },
    'find-difference:play-spot': function () {
      function im(n, x, y, w) { return '<image href="assets/find-photos/' + n + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" preserveAspectRatio="xMidYMax meet"/>'; }
      function h(x, d) { return '<svg x="' + x + '" y="18" width="86" height="88" viewBox="0 0 86 88"><image href="assets/find-photos/bg-field.webp" width="150" height="90" x="-32" y="-1"/>' + im('tree', -2, 12, 44) + im('dog', 6, 48, 34) + im('umbrella' + (d ? '-blue' : ''), 40, 38, 42) + im('butterfly', 50, 6, 22) + '</svg>' + r(x, 18, 86, 88, 'none', 8, GREY); }
      return h(9) + h(105, 1) + on(c(166, 77, 23, 'none', '#fff') + c(166, 77, 21, 'none', RED), .5) + tick(182, 54, .54) + hand([[.12, 90, 118], [.46, 167, 82, 1], [.72, 178, 112]]);
    },

    'first-steps:play-shapes': function () { return quiz(at(p('M0-24a24 24 0 1 1-.1 0z', null, TEAL, 5), 100, 40) + on(c(100, 40, 22, '#bfe3d9'), .56), [function (x, y) { return tri(x, y - 2, 12, ORANGE); }, function (x, y) { return r(x - 12, y - 12, 24, 24, BLUE, 3); }, function (x, y) { return c(x, y, 13, TEAL); }], 2); },
    'first-steps:play-colors': function () { return drag(c(0, 0, 34, '#ffd23f'), .16, 48, 62, .46, 82, 62) + '<g style="mix-blend-mode:multiply">' + drag(c(0, 0, 34, '#4aa3e8'), .16, 152, 62, .46, 118, 62) + '</g>' + on(star(100, 62, 11, '#fff'), .56); },
    'first-steps:play-numbers': function () { var s = ''; [0, 1, 2].forEach(function (i) { s += balloon(['red', 'blue', 'yellow'][i], 48 + i * 36, 8, 32) + on(c(64 + i * 36, 26, 9, '#fff') + t(64 + i * 36, 31, i + 1, 14), .14 + i * .1); }); return quiz(s, [2, 3, 5], 1); },
    'first-steps:play-animals': function () { return quiz(speaker(40, 40, .12) + on(r(76, 18, 90, 42, '#fff', 14, TEAL) + t(121, 47, 'Meow!', 23), .16), [pic('watch', fish), pic('rhymes', cat), pic('sprouts', 0)].slice(0, 2).concat([function (x, y) { return ph('nb-frog', [60, 150, 170, 170], x - 19, y - 19, 38, 38, 6); }]), 1); },
    'first-steps:play-listen': function () { return ph('rhymes', cat, 56, 14, 88, 104, 16) + on(p('M152 46q9 12 0 24M162 38q16 20 0 40', null, TEAL, 5) + r(6, 24, 62, 30, '#fff', 11, TEAL) + t(37, 45, 'Meow', 17), .48) + hand([[.12, 176, 116], [.44, 104, 84, 1], [.7, 130, 116]]); },

    'fractions:play-name': function () { return quiz(pie(100, 40, 34, 4, 3), [function (x, y) { return frac(x, y - 1, 1, 4, 15); }, function (x, y) { return frac(x, y - 1, 3, 4, 15); }, function (x, y) { return frac(x, y - 1, 1, 2, 15); }], 1); },
    'fractions:play-equal': function () { return r(30, 14, 24, 28, '#fff', 0, INK) + r(54, 14, 116, 28, '#fff', 0, INK) + bar(30, 52, 140, 28, 3, 0) + r(30, 90, 90, 28, '#fff', 0, INK) + r(120, 90, 50, 28, '#fff', 0, INK) + on(bar(30, 52, 140, 28, 3, 3, '#bfe3d9'), .5) + tick(174, 54, .54) + hand([[.12, 184, 112], [.46, 100, 68, 1], [.72, 130, 110]]); },
    'fractions:play-shade': function () { var s = bar(22, 48, 116, 44, 4, 0) + frac(168, 62, 3, 4, 26); [0, 1, 2].forEach(function (i) { s += on(r(22 + i * 29, 48, 29, 44, TEAL, 0, INK), .24 + i * .16); }); return s + tick(138, 46, .66) + hand([[.08, 40, 118], [.22, 36, 74, 1], [.38, 66, 74, 1], [.54, 94, 74, 1], [.76, 118, 110]]); },

    'money:play-count': function () { return quiz(coin(56, 40, 25) + coin(98, 40, 10) + coin(136, 40, 5) + on(t(56, 74, '25', 13), .12) + on(t(98, 74, '35', 13), .22) + on(t(136, 74, '40', 13), .32), ['30¢', '40¢', '15¢'], 1, 18); },
    'money:play-pay': function () { return ph('compare', [60, 70, 180, 210], 24, 16, 42, 48, 12) + r(20, 70, 50, 26, '#FFF1C9', 7, AMBER) + t(45, 89, '35¢', 17) + r(92, 18, 92, 48, '#DDEFE9', 12, TEAL) + drag(coin(0, 0, 25), .2, 112, 102, .36, 120, 42) + drag(coin(0, 0, 10), .5, 158, 102, .66, 156, 42) + tick(182, 20, .74) + hand([[.12, 112, 106, 1], [.36, 122, 46], [.48, 158, 106, 1], [.66, 158, 46], [.82, 176, 110]]); },
    'money:play-change': function () { return drag(r(-32, -17, 64, 34, '#b9dcb3', 5, '#4d8a4a') + t(0, 7, '$1', 19), .12, 44, 38, .36, 92, 38) + ph('compare', [60, 70, 180, 210], 144, 14, 40, 46, 12) + t(164, 78, '75¢', 16) + on(at(p('M0 0h-34m9-8l-9 8 9 8', null, AMBER, 4), 118, 100), .5) + on(coin(50, 100, 25), .56) + on(t(50, 129, '?', 14), 2); },

    'number-bonds:play-bonds': function () { return drag(c(0, 0, 9, TEAL) + c(22, 0, 9, TEAL) + c(11, 19, 9, TEAL), .16, 28, 28, .46, 72, 28) + drag(r(-9, -9, 18, 18, ORANGE, 4) + r(13, -9, 18, 18, ORANGE, 4), .16, 146, 36, .46, 112, 36) + t(54, 116, 3, 24, TEAL) + t(78, 116, '+', 22) + t(100, 116, 2, 24, ORANGE) + t(122, 116, '=', 22) + on(t(146, 116, 5, 28, GREEN), .54) + p('M20 72h160', null, '#E4DFD3', 2); },
    'number-bonds:play-take': function () { var s = '', col = ['red', 'blue', 'yellow', 'green', 'red']; col.forEach(function (k, i) { var x = 12 + i * 36; s += i === 1 || i === 3 ? mv(balloon(k, 0, 0, 32), [[i === 1 ? .2 : .46, x, 38], [i === 1 ? .42 : .68, x + 8, -60]]) : balloon(k, x, 38, 32); }); return s + off(t(100, 122, '5', 24), .2) + on(t(100, 122, '5 − 1', 24), .22, .44) + on(t(100, 122, '5 − 2 = 3', 24), .48) + hand([[.05, 100, 104], [.18, 65, 62, 1], [.44, 137, 62, 1], [.72, 160, 108]]); },
    'number-bonds:play-track': function () { var s = '', i; for (i = 0; i < 7; i++) s += r(10 + i * 26, 82, 24, 28, i === 5 ? '#FFF1C9' : '#fff', 5, GREY) + t(22 + i * 26, 102, i + 3, 16); var k = [[.14, 48, 72]]; for (i = 0; i < 4; i++) { k.push([.2 + i * .14, 61 + i * 26, 46]); k.push([.26 + i * .14, 74 + i * 26, 72]); k.push([.28 + i * .14, 74 + i * 26, 72]); } return s + mv(ellipse(0, -2, 12, 9, '#58b368') + c(-6, -11, 4.5, '#58b368') + c(6, -11, 4.5, '#58b368') + c(-6, -12, 2, INK) + c(6, -12, 2, INK), k) + t(100, 30, '4 + 4', 24); },

    'opposites:play-find': function () { return ph('o:hot', 0, 10, 30, 74, 74, 12) + p('M92 66h16m-6-6l6 6-6 6M108 66', null, AMBER, 4) + off(r(116, 30, 74, 74, '#FFF1C9', 12, AMBER) + t(153, 80, '?', 38), .44) + on(ph('o:cold', 0, 116, 30, 74, 74, 12), .48) + tick(186, 34, .58); },
    'opposites:play-pairs': function () { return tile(16, 20, 74, 40, t(53, 47, 'big', 22)) + tile(110, 20, 74, 40, t(147, 47, 'small', 22)) + t(100, 48, '↔', 18) + chip(48, 84, 46, '✓', GREEN, 20) + chip(106, 84, 46, '✗', RED, 20) + on(r(45, 81, 52, 36, 'none', 10, INK), .5) + hand([[.12, 176, 118], [.46, 72, 104, 1], [.72, 92, 122]]); },
    'opposites:play-words': function () { return quiz(speaker(40, 40, .14) + t(112, 48, 'fast', 28), ['tall', 'slow', 'wet'], 1, 18); },
    'opposites:play-prefix': function () { return drag(tile(0, 0, 40, 36, t(20, 25, 'un', 20, '#fff')).replace('#fff', ORANGE), .2, 22, 86, .5, 48, 34) + tile(90, 34, 66, 36, t(123, 59, 'happy', 20), TEAL) + tick(158, 34, .6) + tile(80, 86, 40, 36, t(100, 111, 'im', 20)) + tile(138, 86, 40, 36, t(158, 111, 'dis', 20)) + hand([[.14, 42, 108, 1], [.5, 70, 56], [.72, 100, 124]]); },

    'parts:play-pizza': function () { var P = '<image href="assets/food-photos/pizza.webp" x="14" y="12" width="104" height="104" clip-path="url(#', w = 'M66 64L118 64A52 52 0 0 1 102.800 100.800z', cut = '';
      for (var i = 0; i < 8; i++) cut += '<path d="M66 64L118 64" stroke="#fff" stroke-width="2.5" transform="rotate(' + i * 45 + ' 66 64)"/>';
      return '<clipPath id="gcp1"><path clip-rule="evenodd" d="M14 12h104v104H14z' + w + '"/></clipPath><clipPath id="gcp2"><path d="' + w + '"/></clipPath>' + P + 'gcp1)"/>' + cut + mv(P + 'gcp2)"/>', [[.2, 0, 0], [.5, 16, 8]]) + on(frac(164, 58, 1, 8, 30), .5); },
    'parts:play-of': function () { return t(100, 30, '⅔ of 12', 24) + bar(22, 44, 156, 32, 3, 0) + on([0, 1, 2].map(function (i) { return t(48 + i * 52, 66, 4, 20); }).join(''), .22) + on(bar(22, 44, 104, 32, 2, 2, '#9fd6c8') + t(48, 66, 4, 20) + t(100, 66, 4, 20), .42) + on(p('M22 86v6h104v-6', null, INK, 2.4) + t(74, 120, 8, 26, GREEN), .6); },
    'parts:play-dec': function () { var s = '<path d="M14 84h172" stroke="' + INK + '" stroke-width="3"/>'; for (var i = 0; i <= 10; i++) s += '<path d="M' + (14 + i * 17.2) + ' ' + (i % 5 ? 78 : 73) + 'v' + (i % 5 ? 12 : 22) + '" stroke="' + INK + '" stroke-width="2"/>'; return s + t(14, 114, 0, 16) + t(100, 114, '0.5', 16) + t(186, 114, 1, 16) + mv(p('M0 0l-8-14h16z', ORANGE), [[.2, 14, 70], [.6, 134.400, 70]]) + on(t(134, 46, '0.7', 26, ORANGE), .6); },
    'parts:play-pct': function () { var s = '', i; for (i = 0; i < 10; i++) { var g = ''; for (var k = 0; k < 10; k++) g += r(16 + k * 9.6, 14 + (9 - i) * 9.6, 8.6, 8.6, i < 4 ? TEAL : '#fff', 1.5); s += i < 4 ? r(15, 13 + (9 - i) * 9.6, 98, 10, '#cfdcd7', 1) + on(g, .16 + i * .1) : r(15, 13 + (9 - i) * 9.6, 98, 10, '#cfdcd7', 1) + g; } return s + on(t(154, 72, '40%', 30, TEAL), .56); },
    'parts:play-match': function () { return pie(38, 44, 28, 4, 1) + on(frac(92, 40, 1, 4, 20) + t(116, 50, '=', 20), .18) + on(t(152, 51, '0.25', 24), .36) + on(t(66, 112, '=', 22) + t(112, 113, '25%', 30, TEAL), .54); },
    'parts:play-life': function () { return r(34, 14, 62, 100, '#fff', 4, GREY) + p('M44 30h42M44 44h42M44 58h28', null, GREY, 3) + t(65, 86, '$20', 18) + on(at(r(-26, -16, 52, 32, RED, 8) + t(0, 7, '−25%', 16, '#fff'), 128, 40), .24) + on(p('M50 80h30', null, RED, 3) + t(140, 98, '$15', 30, GREEN), .5); },

    'phonograms:play-split': function () { return off(r(30, 30, 140, 50, '#fff', 12, TEAL) + t(100, 66, 'sheep', 34), .36) + on([['sh', 24], ['ee', 82], ['p', 140]].map(function (q, i) { return tile(q[1], 30, i > 1 ? 40 : 50, 50, t(q[1] + (i > 1 ? 20 : 25), 65, q[0], 30, [TEAL, ORANGE, BLUE][i]), [TEAL, ORANGE, BLUE][i]); }).join(''), .4) + hand([[.1, 176, 118], [.26, 76, 62], [.36, 132, 62, 1], [.7, 150, 110]]); },
    'phonograms:play-build': function () { return ph('sentences', train, 60, 8, 80, 44, 10) + r(28, 60, 144, 32, '#EDE7D8', 8) + [['tr', 22, 34], ['ai', 82, 82], ['n', 142, 130]].map(function (q, i) { return drag(tile(0, 0, 38, 26, t(19, 20, q[0], 19, [TEAL, ORANGE, BLUE][i]), [TEAL, ORANGE, BLUE][i]), .14 + i * .2, q[1], 100, .28 + i * .2, q[2], 63); }).join('') + tick(174, 62, .74); },
    'phonograms:play-read': function () { return quiz(['c', 'a', 't'].map(function (q, i) { return tile(42 + i * 40, 20, 34, 40, t(59 + i * 40, 49, q, 26), TEAL) + on(r(42 + i * 40, 20, 34, 40, 'rgba(242,169,59,.35)', 9, AMBER), .08 + i * .09, .17 + i * .09); }).join(''), [pic('sentences', train), pic('rhymes', cat), pic('watch', fish)], 1); },

    'rhymes:play-rhyme': function () { return quiz(ph('rhymes', cat, 34, 10, 52, 60, 10) + t(130, 50, 'cat', 30), ['dog', 'hat', 'sun'], 1, 19); },
    'rhymes:play-poems': function () { function hh(x, a) { return turn(at('<path d="M-9 26V4a5 5 0 0 1 10 0v-14a5 5 0 0 1 10 0V-14a5 5 0 0 1 10 0V-8a5 5 0 0 1 9 1v24q0 16-16 16h-8q-12 0-15-7z" fill="#e8b48c" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round" transform="scale(' + (a < 0 ? -1 : 1) + ' 1)"/>', x, 66), 100, 118, [[.1, a], [.16, 0], [.22, a], [.36, a], [.42, 0], [.48, a], [.62, a], [.68, 0], [.74, a]]); } return hh(86, -14) + hh(114, 14) + [.16, .42, .68].map(function (k, i) { return on(p('M100 26V10M70 32L60 20M130 32l10-12', null, AMBER, 5), k, k + .07); }).join('') + t(24, 40, '♪', 30, TEAL) + t(176, 40, '♫', 30, ORANGE); },
    'rhymes:play-teams': function () { return join(['s', 'h'], 'sh') + on(ph('nb-bowls', 0, 0, 0, 1, 1), 1.5) + speaker(86, 98, .7); },

    'sentences:play-game': function () { return t(14, 46, 'The cat', 20, INK, 'start') + off(r(84, 26, 46, 28, '#FFF1C9', 7, AMBER), .5) + t(138, 46, 'fast.', 20, INK, 'start') + drag(tile(0, 0, 46, 30, t(23, 21, 'ran', 19), TEAL), .24, 26, 88, .5, 84, 25) + tile(82, 88, 46, 30, t(105, 109, 'blue', 18)) + tile(138, 88, 46, 30, t(161, 109, 'cup', 18)) + tick(130, 24, .6) + hand([[.16, 48, 106, 1], [.5, 108, 44], [.72, 150, 126]]); },
    'sounds:play-first': function () { return quiz(speaker(38, 40, .12) + r(80, 14, 56, 52, '#fff', 12, TEAL) + t(108, 54, 'f', 42, TEAL), [pic('rhymes', cat), pic('watch', fish), pic('sentences', train)], 1); },
    'sounds:play-beats': function () { return ph('compare', [60, 70, 180, 210], 78, 8, 44, 50, 12) + [['ap', 48, .18], ['ple', 106, .42]].map(function (q) { return tile(q[1], 66, 46, 30, t(q[1] + 23, 88, q[0], 20)) + on(r(q[1], 66, 46, 30, 'rgba(242,169,59,.4)', 9, AMBER), q[2], q[2] + .14) + on(c(q[1] + 23, 114, 9, TEAL), q[2]); }).join(''); },

    'tens-and-ones:play-read': function () { return quiz(at(rod(48, 0) + rod(64, 0) + rod(80, 0) + [0, 1, 2, 3].map(function (i) { return cube(108 + (i % 2) * 13, 32 + Math.floor(i / 2) * 13); }).join(''), 0, 6), [43, 34, 30], 1); },
    'tens-and-ones:play-build': function () { return t(38, 72, '23', 40) + r(74, 16, 112, 88, '#F3EEE3', 12) + drag(rod(0, 0), .14, 90, 140, .28, 90, 24) + drag(rod(0, 0), .3, 108, 140, .44, 108, 24) + [0, 1, 2].map(function (i) { return drag(cube(0, 0), .46 + i * .07, 140 + i * 13, 140, .54 + i * .07, 134 + i * 14, 84); }).join('') + tick(184, 18, .76); },
    'tens-and-ones:play-compare': function () { return rod(26, 20) + rod(40, 20) + cube(56, 81) + rod(130, 20) + rod(144, 20) + rod(158, 20) + t(44, 118, 21, 22) + t(150, 118, 30, 22) + off(t(98, 66, '?', 30), .46) + on(t(98, 68, '<', 40, GREEN), .5); },

    'topics:play-play': function () {
      var T = window.YS_TOPIC_NOW; if (!T || T.things.length < 3) return quiz(speaker(24, 40, .12) + t(116, 48, 'Find Earth', 24), [pic('space-moon'), pic('space-saturn'), pic('space-earth')], 2);
      var say = 'Find ' + T.things[2].name;
      return quiz(speaker(12, 40, .12) + t(118, 48, say, Math.min(24, Math.floor(300 / say.length))), T.things.slice(0, 3).map(function (q) { return function (x, y) { return thing(q, x - 19, y - 19, 38); }; }), 2);
    },
    'topics:play-scene': function () {
      var T = window.YS_TOPIC_NOW; if (T && T.id !== 'space') return T.things.map(function (q, i) { return on(thing(q, 14 + (i % 3) * 60, 10 + Math.floor(i / 3) * 58, 52), .06 + i * .1); }).join('');
      return [['sun', 24, 60, 46], ['mercury', 66, 40, 16], ['venus', 86, 66, 22], ['earth', 112, 38, 24], ['mars', 138, 72, 18], ['jupiter', 166, 46, 42]].map(function (q, i) { return i === 0 ? ph('space-sun', [30, 30, 420, 420], q[1] - 23, q[2] - 23, 46, 46, 23) : on(ph('space-' + q[0], [18, 18, 324, 324], q[1] - q[3] / 2, q[2] - q[3] / 2, q[3], q[3], q[3] / 2), .08 + i * .1); }).join(''); },

    'weather:play-find': function () { return quiz(t(100, 48, 'Rainy', 28, BLUE), [function (x, y) { return sun(x, y, 9); }, function (x, y) { return flake(x, y, 13); }, rain], 2); },
    'weather:play-dress': function () { return flake(36, 30, 12) + flake(66, 62, 9) + flake(28, 88, 10) + p('M118 34l-24 16 8 14 8-5v46h48V59l8 5 8-14-24-16q-16 12-32 0z', '#e4ebef', GREY, 2.5) + on(p('M118 34l-24 16 8 14 8-5v46h48V59l8 5 8-14-24-16q-16 12-32 0z', RED, INK, 2.5) + p('M134 44v60', null, '#fff', 3) + p('M112 34q22 18 44 0v-9q-22 12-44 0z', AMBER, INK, 2.4), .5) + hand([[.12, 176, 118], [.46, 136, 78, 1], [.72, 164, 116]]); },
    'weather:play-read': function () { return thermo(62, 84, 34, .16, .5) + [30, 50, 70, 86].map(function (y) { return p('M72 ' + y + 'h9', null, INK, 2); }).join('') + on(t(132, 62, '80°', 34, RED) + sun(132, 94, 9), .54); },
    'weather:play-compare': function () { return thermo(56, 90, 74, .1, .3) + thermo(140, 90, 28, .3, .56) + flake(90, 30, 10) + sun(176, 30, 8) + tick(162, 104, .64); },

    'words:go-browse': function () { return ph('words', 0, 18, 14, 74, 100, 12) + ['a', 'b', 'c'].map(function (q, i) { return tile(106, 14 + i * 35, 32, 30, t(122, 36 + i * 35, q, 20)); }).join('') + on(ph('rhymes', cat, 146, 48, 44, 52, 8), .52) + on(r(106, 84, 32, 30, 'rgba(242,169,59,.35)', 9, AMBER), .48) + hand([[.12, 178, 122], [.44, 122, 102, 1], [.72, 170, 118]]); },
    'words:play-play': function () { return ph('watch', fish, 62, 8, 76, 48, 10) + ['f', 'i', 's', 'h'].map(function (q, i) { return drag(tile(0, 0, 32, 32, t(16, 24, q, 22), TEAL), .14 + i * .13, [140, 20, 60, 100][i], 96, .25 + i * .13, 28 + i * 37, 62); }).join('') + tick(176, 62, .74); },
    'grammar:play-play': function () { return quiz(t(100, 48, 'She ___ fast.', 24), ['run', 'runs'], 1, 19); },
    'reading:0': function () { return tile(66, 16, 68, 64, t(100, 66, 's', 52, TEAL), TEAL) + hand([[.1, 176, 118], [.36, 104, 62, 1], [.64, 130, 104]]) + on(p('M146 34q10 14 0 28M157 26q18 22 0 44', null, AMBER, 5), .42) + t(100, 118, '', 1); },
    'reading:1': function () { return ph('rhymes', cat, 58, 8, 84, 84, 14) + on(r(56, 98, 88, 30, '#fff', 9, TEAL) + t(100, 120, 'cat', 23), .42) + hand([[.1, 178, 118], [.36, 104, 60, 1], [.64, 158, 108]]); },
    'reading:2': function () { return join(['c', 'a', 't'], 'cat', on(ph('rhymes', cat, 76, 70, 48, 56, 9), .72)); },
    'reading:3': function () { return sentence(['I', 'see', 'the', 'cat.'], [2], TEAL, 56) + on(ph('rhymes', cat, 78, 72, 44, 52, 9), .6); }
  };
  function ellipse(x, y, a, b, f) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + f + '"/>'; }
  /* Grammar topics: a tiny example instead of a description. */
  var G = {
    nouns: function () { return ph('rhymes', cat, 74, 8, 52, 60, 10) + sentence(['The', 'cat', 'sat.'], [1], BLUE, 104); },
    verbs: function () { return sentence(['The', 'frog', 'jumps.'], [2], ORANGE, 108) + mv(ellipse(0, 0, 13, 10, '#58b368') + c(-6, -9, 5, '#58b368') + c(6, -9, 5, '#58b368') + c(-6, -10, 2, INK) + c(6, -10, 2, INK), [[.1, 50, 62], [.3, 100, 24], [.5, 150, 62]]); },
    blanks: function () { return quiz(t(100, 48, 'I ___ milk.', 25), ['drink', 'sit', 'red'], 0, 17); },
    capitals: function () { return change('the dog ran', 'The dog ran.', 26); },
    building: function () { return [['ran', 14, 128], ['dog', 78, 78], ['The', 142, 22]].map(function (q, i) { return drag(tile(0, 0, 48, 32, t(24, 23, q[0], 20), TEAL), .16 + (2 - i) * .15, q[1], 24, .3 + (2 - i) * .15, q[2], 78); }).join('') + tick(180, 78, .7); },
    adjectives: function () { return ph('compare', [60, 70, 180, 210], 74, 8, 52, 60, 14) + sentence(['a', 'big', 'red', 'apple'], [1, 2], '#8a4fbf', 104); },
    plurals: function () { return ph('compare', [60, 70, 180, 210], 20, 18, 38, 44, 10) + t(39, 94, 'apple', 18) + p('M72 42h16m-6-6l6 6-6 6', null, AMBER, 4) + on([0, 1, 2].map(function (i) { return ph('compare', [60, 70, 180, 210], 98 + i * 30, 18, 38, 44, 10); }).join('') + t(142, 94, 'apples', 22, TEAL), .4); },
    mixups: function () { return quiz(t(100, 48, 'bigger ___ me', 23), ['then', 'than'], 1, 18); },
    punctuation: function () { return change('Let’s eat Grandma', 'Let’s eat, Grandma', 20); },
    endmarks: function () { return t(88, 60, 'Who is it', 24) + drag(t(0, 0, '?', 40, ORANGE), .24, 60, 116, .5, 154, 64) + t(100, 116, '.', 40) + t(140, 116, '!', 34) + tick(178, 34, .6); },
    pronouns: function () { return change('Mia runs.', 'She runs.', 28); },
    tenses: function () { return [['walked', 36, .14], ['walks', 100, .32], ['will walk', 162, .5]].map(function (q, i) { return on(sunArc(q[1], i) + t(q[1], 100, q[0], i === 2 ? 15 : 17, [GREY, TEAL, BLUE][i] === GREY ? '#51675f' : [0, TEAL, BLUE][i]), q[2]); }).join(''); },
    fragments: function () { return tile(16, 20, 168, 38, t(100, 46, 'The big dog', 20)) + on(at(c(0, 0, 11, RED, '#fff') + p('M-4-4l8 8M4-4l-8 8', null, '#fff', 3), 180, 22), .3) + tile(16, 74, 168, 38, t(100, 100, 'The big dog ran.', 20)) + tick(180, 76, .56); },
    adverbs: function () { return sentence(['He', 'ran', 'quickly.'], [2], TEAL, 100) + mv(ph('sentences', train, 0, 0, 56, 34, 8), [[.3, 4, 26], [.6, 140, 26]]); },
    joining: function () { return drag(tile(0, 0, 66, 34, t(33, 24, 'I ran', 18)), .16, 8, 24, .42, 14, 52) + drag(tile(0, 0, 66, 34, t(33, 24, 'I fell', 18)), .16, 126, 24, .42, 120, 52) + on(tile(82, 52, 36, 34, t(100, 76, 'and', 16, '#fff')).replace('#fff', ORANGE), .46); },
    commas: function () { return change('red blue green', 'red, blue, green', 23); },
    subject: function () { return tile(18, 44, 76, 40, t(56, 71, 'The cat', 19)) + tile(104, 44, 78, 40, t(143, 71, 'sleeps.', 19)) + on(r(18, 44, 76, 40, 'rgba(47,111,191,.2)', 9, BLUE) + t(56, 108, 'who?', 16, BLUE), .2) + on(r(104, 44, 78, 40, 'rgba(217,96,43,.2)', 9, ORANGE) + t(143, 108, 'what?', 16, ORANGE), .5); }
  };
  function sunArc(x, i) { return i === 1 ? sun(x, 50, 13) : c(x, 50, 13, i ? '#d9e4ff' : '#e6dfd0') + p(i ? 'M' + (x - 5) + ' 50h10m-4-4l4 4-4 4' : 'M' + (x + 5) + ' 50h-10m4-4l-4 4 4 4', null, INK, 2.6); }
  Object.keys(G).forEach(function (k) { SCENES['grammar:topic-' + k] = G[k]; });
  var BANDS = { '3-4': function () { var s = ''; for (var i = 0; i < 3; i++) s += balloon(['red', 'blue', 'yellow'][i], 40 + i * 42, 10, 38) + on(c(59 + i * 42, 32, 11, '#fff') + t(59 + i * 42, 38, i + 1, 17), .16 + i * .16); return s + on(t(100, 116, 3, 38, GREEN), .66); }, '5-6': function () { return sumCount(3, 2); }, '7-8': function () { return quiz(at(rod(54, 0) + rod(68, 0), 0, 4) + t(98, 46, '+', 26) + at(rod(116, 0) + cube(132, 61) + cube(145, 61), 0, 4), [31, 32, 42], 1); }, '9-10': function () { return quiz([0, 1, 2].map(function (y) { return [0, 1, 2, 3, 4, 5].map(function (x) { return on(c(34 + x * 15, 16 + y * 17, 5.5, TEAL), .08 + y * .1); }).join(''); }).join('') + t(156, 40, '3 × 6', 24), [9, 18, 36], 1); }, '11-12': function () { return SCENES['parts:play-match'](); } };
  Object.keys(BANDS).forEach(function (k) { SCENES['maths:band-' + k] = BANDS[k]; });
  function story(w, move) { return function () { return p('M0 104h200v28H0z', '#d9ecc9') + (move ? mv(ph('w:' + w, 0, 0, 0, 78, 78), [[.05, 14, 30], [.5, 100, 30], [.8, 100, 30]]) : ph('w:' + w, 0, 56, 22, 88, 88)); }; }
  SCENES['stories:story-ball'] = story('ball', true); SCENES['stories:story-rain'] = function () { return ph('w:duck', 0, 60, 34, 84, 84) + mv(p('M30 -40l-5 14M70 -30l-5 14M110 -42l-5 14M150 -30l-5 14M180 -44l-5 14M50 -10l-5 14M130 -8l-5 14', null, BLUE, 4), [[0, 0, 20], [.3, -14, 150], [.31, 0, 20], [.6, -14, 150], [.61, 0, 20], [.95, -6, 80]]); };
  SCENES['stories:story-boat'] = function () { return p('M0 98h200v34H0z', '#a9d3ec') + ph('w:goat', 0, 60, 20, 80, 80); }; SCENES['stories:story-bun'] = story('bun');
  SCENES['bar-models:any'] = function () { return barModel(5, 3); };

  /* ---------- turning a menu into cards ---------- */
  var TINT = ['#FFF1D6', '#DDF0EA', '#E3EDFB', '#FBE5DB', '#ECE6F7', '#E4F2DA'];
  function el(tag, attrs, text) { var e = document.createElement(tag); Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); }); if (text !== undefined) e.textContent = text; return e; }
  function calm() {
    if (document.documentElement.classList.contains('ys-calm')) return true;
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function sceneFor(b) {
    var id = b.id || (b.hasAttribute('data-i') ? b.getAttribute('data-i') : '');
    if (PAGE === 'maths') return SCENES['maths:band-' + b.getAttribute('data-b')];
    if (PAGE === 'bar-models') return SCENES['bar-models:any'];
    if (!id && b.getAttribute('href') === 'grammar.html') return SCENES['grammar:topic-nouns'];
    return SCENES[PAGE + ':' + id];
  }
  var LESSON = { 'play-learn': 1, 'play-lesson': 1 };
  var cards = [], stopped = false, now = -1, timer = 0, seen = null;

  function name(b) { // the words of the button without the small print
    var s = ''; Array.prototype.forEach.call(b.childNodes, function (n) { if (n.nodeType === 3) s += n.textContent; });
    if (!s.trim()) { var c1 = b.querySelector('.topic-head > span') || b.querySelector('span'); s = c1 ? Array.prototype.filter.call(c1.childNodes, function (n) { return n.nodeType === 3; }).map(function (n) { return n.textContent; }).join('') : b.textContent; }
    return s.replace(/^\s*\d+\.\s+/, '').replace(/\s*\([^)]*\)\s*$/, '').trim();
  }
  function card(b, i) {
    if (b.classList.contains('gc')) return;
    var make = sceneFor(b), art = b.querySelector('.topic-head svg'), small = b.querySelector('small'), title = name(b);
    if (!make && !art) return;
    b.setAttribute('aria-label', title + '. ' + (small ? small.textContent.trim() : ''));
    b.classList.add('gc'); b.style.setProperty('--gc', TINT[i % TINT.length]);
    var box = el('span', { 'class': 'gc-art', 'aria-hidden': 'true' });
    if (make) {
      box.innerHTML = '<svg viewBox="0 0 200 132" focusable="false">' + make() + '</svg>';
      var svg = box.firstChild; svg.pauseAnimations && svg.pauseAnimations();
      cards.push({ b: b, svg: svg, left: 2 });
    } else box.appendChild(art);
    Array.prototype.forEach.call(b.childNodes, function (n) { if (n.nodeType === 3) n.textContent = ''; });
    Array.prototype.forEach.call(b.children, function (n) { n.classList.add('gc-old'); });
    b.insertBefore(box, b.firstChild); b.insertBefore(el('span', { 'class': 'gc-name', 'aria-hidden': 'true' }, title), box.nextSibling);
  }
  function rest(k) { try { k.svg.setCurrentTime(D * .95); k.svg.pauseAnimations(); } catch (e) { /* stays as drawn */ } k.b.classList.remove('gc-on'); }
  function visible(k) { if (!k.b.getClientRects().length) return false; var q = k.svg.getBoundingClientRect(); return q.bottom > 40 && q.top < window.innerHeight - 40; }
  function play(k) { cards.forEach(function (o) { if (o !== k && o.b.classList.contains('gc-on')) rest(o); }); k.left -= 1; k.b.classList.add('gc-on'); k.svg.setCurrentTime(0); k.svg.unpauseAnimations(); clearTimeout(timer); timer = setTimeout(function () { rest(k); timer = setTimeout(next, 350); }, D * 950); }
  /* One card at a time, in order, among the cards on the screen. */
  function next() {
    clearTimeout(timer); timer = 0;
    if (stopped || calm() || document.hidden) return;
    for (var i = 1; i <= cards.length; i++) { var j = (now + i) % cards.length, k = cards[j]; if (k.left > 0 && visible(k)) { now = j; play(k); return; } }
    button();
  }
  function wake() { if (!timer && !stopped) next(); }
  function button() {
    Array.prototype.forEach.call(document.querySelectorAll('.gc-stop'), function (b) {
      var done = stopped || !cards.some(function (k) { return k.left > 0; });
      b.hidden = calm(); b.textContent = done ? 'Play pictures' : 'Stop pictures'; b.setAttribute('data-done', done ? '1' : '');
    });
  }
  function dress(list) {
    if (list.classList.contains('gc-grid')) return;
    var all = Array.prototype.slice.call(list.children).filter(function (b) { return b.matches('.step, .chip.big'); });
    if (!all.some(function (b) { return sceneFor(b) || b.querySelector('.topic-head svg'); })) return;
    list.classList.add('gc-grid');
    var head = el('div', { 'class': 'gc-head' }), wrap = list.closest('.card') || list.parentNode, intro = list.previousElementSibling;
    while (intro && !intro.querySelector('b')) intro = intro.previousElementSibling;
    var label = el('span', { 'class': 'gc-title' }, /topic/i.test(intro ? intro.textContent : '') ? 'Pick a topic' : { stories: 'Pick a story', maths: 'Pick an age', 'bar-models': 'Pick an age' }[PAGE] || 'Pick a game');
    if (intro && intro.parentNode === list.parentNode) { list.parentNode.insertBefore(head, intro); if (intro.querySelector('#topic-count')) { var tc = intro.querySelector('#topic-count'); label.appendChild(document.createTextNode(' ')); label.appendChild(tc); } intro.hidden = true; } else list.parentNode.insertBefore(head, list);
    head.appendChild(label);
    var i = 0, any = false;
    all.forEach(function (b) {
      if (LESSON[b.id]) {
        var words = name(b), small = b.querySelector('small');
        b.setAttribute('aria-label', words + '. ' + (small ? small.textContent : '')); b.setAttribute('title', words);
        b.classList.remove('step'); b.classList.add('gc-help'); Array.prototype.forEach.call(b.children, function (n) { n.classList.add('gc-old'); });
        b.insertAdjacentHTML('afterbegin', '<span class="gc-q" aria-hidden="true">?</span>');
        head.appendChild(b); return;
      }
      if (b.id === 'other-topic') { b.classList.add('gc-plain'); return; }
      card(b, i++); any = any || !!sceneFor(b);
    });
    if (any) {
      var s = el('button', { type: 'button', 'class': 'gc-stop' }, 'Stop pictures'); s.hidden = calm();
      s.addEventListener('click', function () {
        if (s.getAttribute('data-done')) { stopped = false; now = -1; cards.forEach(function (k) { k.left = 2; }); button(); next(); }
        else { stopped = true; clearTimeout(timer); timer = 0; cards.forEach(rest); button(); }
      });
      list.parentNode.insertBefore(s, list.nextSibling);
    }
  }
  function scan() {
    Array.prototype.forEach.call(document.querySelectorAll('main .steps, main #bands, main #bandlist, main #storylist'), dress);
    // cards a page adds later (topics fills its menu when a topic is picked)
    Array.prototype.forEach.call(document.querySelectorAll('.gc-grid'), function (g) { Array.prototype.forEach.call(g.children, function (b, i) { if (b.matches('.step:not(.gc):not(.gc-plain)')) { card(b, i); } }); });
    cards = cards.filter(function (k) { return document.contains(k.b); });
    cards.forEach(function (k) { if (!k.set) { k.set = true; rest(k); } });
    var help = document.querySelector('.gc-help'); if (help && !help.getAttribute('data-named')) { /* the page may rename its lesson */ }
    Array.prototype.forEach.call(document.querySelectorAll('.gc-help'), function (b) { var w = name(b); if (w && b.getAttribute('title') !== w) { b.setAttribute('title', w); b.setAttribute('aria-label', w); } });
    button(); wake();
  }
  function start() {
    var l = el('link', { rel: 'stylesheet', href: 'assets/game-cards.css' }); document.head.appendChild(l);
    document.documentElement.classList.add('ys-cards');
    Array.prototype.forEach.call(document.querySelectorAll('main small, main .gnote'), function (x) { // games no longer stop after 8 rounds
      if (!x.children.length && /8 (short )?rounds/.test(x.textContent)) x.textContent = x.textContent.replace(/8 rounds: (.)/, function (m, c) { return c.toUpperCase(); }).replace(/8 (short )?rounds( in each)?\.\s*/, '').trim();
    });
    scan();
    var due = 0; new MutationObserver(function () { if (!due) due = setTimeout(function () { due = 0; scan(); }, 60); }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] });
    document.addEventListener('visibilitychange', function () { if (document.hidden) { clearTimeout(timer); timer = 0; cards.forEach(rest); } else wake(); });
    window.addEventListener('scroll', wake, { passive: true });
  }
  /** A page gives a card or the "?" button new words (for example a new topic). Says false when this button is not one of ours yet. */
  function rename(b, text, small) {
    var help = b.classList.contains('gc-help'); if (!help && !b.classList.contains('gc')) return false;
    if (text) {
      var said = text + (small ? '. ' + small : ''), sm = b.querySelector('small'); if (small && sm) sm.textContent = small;
      b.setAttribute('aria-label', said);
      if (help) { b.setAttribute('title', text); Array.prototype.forEach.call(b.childNodes, function (n) { if (n.nodeType === 3 && n.textContent.trim()) n.textContent = text; }); }
      else b.querySelector('.gc-name').textContent = text;
    }
    var make = !help && sceneFor(b), k = cards.filter(function (o) { return o.b === b; })[0];
    if (make && k) { k.svg.innerHTML = make(); k.left = 2; rest(k); clearTimeout(timer); timer = 0; setTimeout(wake, 80); }
    return true;
  }
  window.YSCards = { rename: rename, scenes: SCENES, playing: function () { return document.querySelectorAll('.gc-on').length; }, D: D };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
}());
