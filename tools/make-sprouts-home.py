"""Builds sprouts.html (the Yaanstep Sprouts home, Diya style) from the game cards in sprouts-classic.html (the old home),
so the two pages always list the same games with the same icons."""
import re, json, html, sys, os

import os
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..') + '/'
src = open(SITE + 'sprouts-classic.html', encoding='utf8').read()

SECTION = {'frame-maths': 'maths', 'frame-english': 'reading', 'frame-puzzles': 'puzzles', 'frame-world': 'world', 'frame-drawing': 'make'}
LINK_FOR_BUTTON = {'start-maths-auto': 'sprouts-classic.html#play-quick-maths', 'start-sorting': 'sprouts-classic.html#play-sorting'}

# Photo-style pictures for each tile (AI-generated, 23 Dec 2026). A tile without one keeps its drawn icon.
PHOTO = {'maths.html': 'maths', 'sprouts-classic.html#play-quick-maths': 'quick-maths', 'bar-models.html': 'bar-models', 'number-bonds.html': 'number-bonds',
  'tens-and-ones.html': 'tens-and-ones', 'fractions.html': 'fractions', 'parts.html': 'parts', 'money.html': 'money', 'clocks.html': 'clocks', 'compare.html': 'compare',
  'reading.html': 'reading', 'library.html': 'library', 'words.html': 'words', 'grammar.html': 'grammar', 'sounds.html': 'sounds', 'sentences.html': 'sentences',
  'rhymes.html': 'rhymes', 'phonograms.html': 'phonograms', 'opposites.html': 'opposites', 'brain.html': 'brain', 'find-difference.html': 'find-difference',
  'sprouts-classic.html#play-sorting': 'sorting', 'first-steps.html': 'first-steps', 'topics.html': 'topics', 'topics.html#space': 'space', 'weather.html': 'weather',
  'watch.html': 'watch', 'calm.html': 'calm', 'drawing.html': 'drawing'}
games = []
for fr in re.finditer(r'<section class="frame ([^"]*)"[^>]*>(.*?)</ul>', src, re.S):
    sec = SECTION[fr.group(1)]
    for li in re.finditer(r'<li([^>]*)>(.*?)</li>', fr.group(2), re.S):
        a, b = li.group(1), li.group(2)
        title = re.search(r'<h4>(.*?)</h4>', b).group(1)
        desc = re.sub(r'<[^>]+>', '', re.search(r'<p>(.*?)</p>', b, re.S).group(1)).strip()
        href = re.search(r'href="([^"]*)"', b)
        btn = re.search(r'<button[^>]*id="([^"]*)"', b)
        link = href.group(1) if href else LINK_FOR_BUTTON[btn.group(1)]
        svg = re.search(r'(<svg class="card-icon".*?</svg>)', b, re.S).group(1)
        svg = re.sub(r'^<svg class="card-icon"([^>]*?) width="\d+" height="\d+"', r'<svg class="ic"\1', svg)
        ages = re.search(r'data-ages="([^"]*)"', a).group(1)
        if link in ('calm.html', 'watch.html'): sec = 'make'
        photo = PHOTO.get(link)
        if photo and os.path.exists(SITE + 'assets/sprouts-photos/' + photo + '.webp'): svg = '<img src="assets/sprouts-photos/' + photo + '.webp" alt="" loading="lazy" width="360" height="360">'
        games.append({'s': sec, 't': html.unescape(title), 'd': html.unescape(desc), 'h': link, 'a': ages, 'svg': svg})

# Shorter lines for the tiles. The full description shows on the "Today" card.
calm_ids = ['calm.html', 'watch.html']
print(len(games), 'games', file=sys.stderr)

PAGE = r'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Yaanstep Sprouts: learning for ages 3 to 12 | Yaanstep</title>
<meta name="description" content="Yaanstep Sprouts: free maths and reading games for children aged 3 to 12, to play with a grown-up. No sign-in.">
<link rel="icon" href="assets/logo-mark.svg" type="image/svg+xml">
<meta name="theme-color" content="#F7F5F0">
<style>
@font-face{font-family:"Baloo 2";font-style:normal;font-weight:700;font-display:swap;src:url(assets/diya-fonts/baloo-2-latin-700.woff2) format("woff2")}
:root{--teal:#1F7A6D;--teal2:#155C52;--ink:#17312D;--muted:#55655F;--bg:#F7F5F0;--line:#E4DFD3;--tint:#EAF4F1;--amber:#F2A93B;--amber2:#FFE9C2;
 --disp:"Baloo 2",system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;--body:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;
 --maths:#FFE9C2;--reading:#DCEFE9;--puzzles:#ECE6F7;--world:#DFEDF9;--make:#FCE3DA}
*{box-sizing:border-box}
body{margin:0;font-family:var(--body);background:var(--bg);color:var(--ink);line-height:1.5;padding-bottom:96px}
h1,h2,h3,p{margin:0}
a{color:var(--teal)}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
a:focus-visible,button:focus-visible{outline:3px solid #E8A33D;outline-offset:2px}
.skip{position:absolute;left:-999px}.skip:focus{left:8px;top:8px;background:#fff;padding:8px;z-index:9}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
main{max-width:980px;margin:0 auto;padding:0 16px}
.mast{display:flex;align-items:center;gap:12px;padding:0 0 6px}
.crumb{display:inline-flex;align-items:center;min-height:44px;margin-top:6px;font-weight:600;font-size:.9rem;text-decoration:none;color:var(--teal)}
.mast svg{width:40px;height:40px;flex:none}
.mast h1{font:700 1.6rem/1.05 var(--disp)}
@media (max-width:359px){.mast h1{font-size:1.35rem}}
.mast p{color:var(--muted);font-size:.9rem;font-weight:600}
.hello{color:var(--muted);margin:6px 0 12px;font-weight:600}
/* today */
.today{display:grid;grid-template-columns:120px 1fr;gap:16px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:24px;padding:16px;text-decoration:none;color:inherit;position:relative;overflow:hidden}
.today .art{width:120px;height:120px;border-radius:20px;display:flex;align-items:center;justify-content:center}
.today .art svg{width:84px;height:84px}
.today small{display:block;font-weight:700;color:var(--teal);letter-spacing:.02em}
.today h2{font:700 1.5rem/1.15 var(--disp);margin:2px 0 4px}
.today p{color:var(--muted);font-size:.92rem;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.today .go{display:inline-flex;align-items:center;gap:8px;margin-top:10px;background:var(--amber);color:var(--ink);font-weight:800;border-radius:999px;padding:8px 18px 8px 12px}
.today .go svg{width:22px;height:22px}
.today:hover{border-color:#cfc8b8}
/* chips */
.chips{display:flex;gap:8px;overflow-x:auto;padding:14px 0 4px;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chip{flex:none;min-height:44px;border-radius:999px;border:1px solid var(--line);background:#fff;padding:6px 16px;font-weight:700}
.chip[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:#fff}
/* shelves */
.shelf{margin-top:22px}
.shelf-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:10px}
.shelf-h h2{font:700 1.35rem/1.2 var(--disp)}
.shelf-h button{border:0;background:none;color:var(--teal);font-weight:700;min-height:44px;padding:0 4px}
.row{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x proximity;padding-bottom:6px;scrollbar-width:thin}
.shelf.open .row{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));overflow:visible}
.tile{flex:none;width:140px;scroll-snap-align:start;text-decoration:none;color:inherit;display:block}
.shelf.open .tile{width:auto}
.tile .art{aspect-ratio:1/1;border-radius:20px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(23,49,45,.06)}
.tile .art svg{width:58%;height:58%}
.art{overflow:hidden}.art img{width:100%;height:100%;object-fit:cover;display:block}
.tile h3{font:700 1rem/1.2 var(--disp);margin-top:8px}
.tile span{display:block;color:var(--muted);font-size:.82rem;font-weight:600}
.tile:hover .art{filter:brightness(.97)}
.bg-maths{background:var(--maths)}.bg-reading{background:var(--reading)}.bg-puzzles{background:var(--puzzles)}.bg-world{background:var(--world)}.bg-make{background:var(--make)}
.empty{color:var(--muted)}
/* grown-ups */
.panel{background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px 18px;margin-top:14px}
.panel h2{font:700 1.3rem/1.2 var(--disp);margin-bottom:6px}
.panel p+p{margin-top:8px}
.panel .muted{color:var(--muted);font-size:.92rem}
.pill{display:inline-flex;align-items:center;min-height:44px;border-radius:14px;border:2px solid var(--teal);background:#fff;padding:6px 16px;font-weight:700;text-decoration:none;color:var(--ink);margin:8px 8px 0 0}
.pill.primary{background:var(--teal);color:#fff}
.preview-note{background:var(--amber2);border:1px solid #F0D49A;border-radius:14px;padding:10px 14px;font-size:.9rem;margin:6px 0 0}
/* tab bar */
.tabs{position:fixed;left:0;right:0;bottom:0;z-index:30;background:rgba(255,255,255,.97);border-top:1px solid var(--line);display:flex;justify-content:center;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}
.tabs div{display:flex;width:100%;max-width:560px;justify-content:space-around}
.tabs button{border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:64px;min-height:52px;font-size:.78rem;font-weight:700;color:var(--muted);padding:4px 6px;border-radius:16px}
#about:focus{outline:none}.tabs.six button{min-width:52px;padding:4px 2px;font-size:.72rem}.pill[aria-pressed=true]{background:var(--teal);color:#fff}
.tabs svg{width:24px;height:24px}
.tabs button[aria-current="page"]{color:var(--teal)}
.tabs button[aria-current="page"] svg{background:var(--tint);border-radius:999px;padding:2px 10px;width:44px;box-sizing:content-box}
[hidden]{display:none!important}
/* the age question from profile.js, in this page's look */
.ys-ask{background:#fff!important;border:1px solid var(--line)!important;border-radius:20px!important;margin-top:14px!important}
.ys-ask h2{font-family:var(--disp)}
.ys-badge.ys-noscore #ys-pts,.ys-badge.ys-noscore #ys-split,.ys-badge.ys-noscore #ys-pts-sr{display:none!important}
.ys-badge{bottom:84px!important;border-radius:20px!important;border:1px solid var(--line)!important;background:#fff!important;box-shadow:0 4px 14px rgba(23,49,45,.12)!important}
@media (min-width:700px){.tile{width:164px}.today{grid-template-columns:160px 1fr}.today .art{width:160px;height:160px}.today .art svg{width:110px;height:110px}}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto}}
</style>
</head>
<body data-ask-age>
<a class="skip" href="#main">Skip to content</a>
<main id="main">
<a class="crumb" href="index.html">&larr; Yaanstep</a>
<header class="mast">
<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#DCEFE9"/><path d="M32 52V30" stroke="#1F7A6D" stroke-width="4" stroke-linecap="round"/><path d="M32 34c-10 0-15-7-15-15 9 0 15 5 15 15z" fill="#3E9B6B"/><path d="M32 30c0-9 6-15 16-15 0 9-6 15-16 15z" fill="#1F7A6D"/><path d="M20 52h24" stroke="#8A5A2B" stroke-width="4" stroke-linecap="round"/></svg>
<div><h1>Yaanstep Sprouts</h1><p>Maths and reading, 3 to 12</p></div>
</header>

<section id="v-home" aria-label="Home">
<p class="preview-note" id="look-off-note" hidden>You chose the old look on this device, so the game pages use it. <button type="button" class="chip" id="look-on">Switch it back on</button></p>
<p class="hello lead" id="hello">What shall we play today?</p>
<a class="today" id="today" href="#"><span class="art" id="t-art"></span><span><small>Today's game</small><h2 id="t-title"></h2><p id="t-desc"></p><span class="go"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#17312D"/><path d="M10 8l6 4-6 4z" fill="#F2A93B"/></svg>Play</span></span></a>
<div class="chips" role="group" aria-label="Show games about">
<button type="button" class="chip" data-f="all" aria-pressed="true">All</button>
<button type="button" class="chip" data-f="maths" aria-pressed="false">Maths</button>
<button type="button" class="chip" data-f="reading" aria-pressed="false">Reading</button>
<button type="button" class="chip" data-f="puzzles" aria-pressed="false">Puzzles</button>
<button type="button" class="chip" data-f="world" aria-pressed="false">World</button>
<button type="button" class="chip" data-f="make" aria-pressed="false">Draw and calm</button>
</div>
<div id="shelves"></div>
<p class="empty" id="agenote" hidden></p>
<p style="margin-top:18px;font-size:.82rem;color:var(--muted)">The pictures on this page were made with AI to look like photos.</p>
</section>

<section id="v-grown" aria-labelledby="g-h" hidden>
<div class="panel">
<h2 id="g-h">For grown-ups</h2>
<p>Yaanstep Sprouts has short lessons and games in maths and reading for ages 3 to 12, best played with a grown-up. Every puzzle is made fresh when it is played, so no two rounds are the same.</p>
<p class="muted">Made by Yaanstep's AI team and not yet tested with children. Not a replacement for school. No sign-in and no ads. Visits and games are not counted here. Points are kept only on this device, and only once you set a child profile (tap the picture in the corner).</p>
<p><a class="pill" href="parents.html">Tips for parents</a><a class="pill" href="sprouts-classic.html#comfort">Comfort settings</a><a class="pill" href="whats-new.html#yaanstep-sprouts">What's new</a></p>
</div>
<div class="panel">
<h2>Prefer the old look?</h2>
<p class="muted">Sprouts now has the same look as Yaanstep Diya. Points show only on pages with a game. If you liked the old pages better, you can switch back on this device.</p>
<p><button type="button" class="pill" id="look-off">Go back to the old look</button></p>
<p class="muted" id="look-msg" role="status"></p>
</div>
<p class="muted" style="margin-top:14px;font-size:.85rem"><a href="privacy.html">Privacy</a> &middot; <a href="terms.html">Terms</a> &middot; <a href="accessibility.html">Accessibility</a></p>
</section>

<section id="v-settings" aria-labelledby="set-h" hidden>
<div class="panel">
<h2 id="set-h">Settings</h2>
<p>These stay on this device only.</p>
<p><button type="button" class="pill primary" id="set-comfort">Comfort settings</button></p>
<p class="muted">Calm mode, bigger buttons, fewer choices, easy reading and more.</p>
</div>
<div class="panel" role="group" aria-labelledby="mv-h">
<h2 id="mv-h">Moving pictures</h2>
<p id="mv-now" class="muted"></p>
<p><button type="button" class="pill" data-mv="on">Play them</button><button type="button" class="pill" data-mv="off">Keep them still</button></p>
</div>
</section>

<section id="v-about" aria-labelledby="about" hidden>
<div class="panel">
<h2 id="about" tabindex="-1">About these games</h2>
<p>One place for the notes that used to be on every page.</p>
<ul style="margin:8px 0 0;padding-left:20px">
<li>For ages 3 to 12, best played with a grown-up. Each game on the home page shows its ages.</li>
<li>Made by Yaanstep's AI team. Not yet tested with children, and not a replacement for school or for advice from a teacher or doctor.</li>
<li>The photo-style pictures were made with AI. The other drawings are our own.</li>
<li>Questions are made as your child plays and keep coming until you leave. Your child, or you, picks the level with the minus and plus buttons. We do not ask the same question twice in one sitting until a game has run out of new ones.</li>
<li>Words are read by your device's own voice. The slow letter sounds in Phonogram games come from a free computer voice.</li>
<li>No microphone and no camera. Nothing your child says or types is recorded.</li>
<li>No sign-in and no ads. Visits and games are not counted here. Points are kept only on this device, and only with a child profile.</li>
</ul>
</div>
</section>
<!--APPVER--><!--/APPVER-->
</main>

<nav class="tabs" aria-label="Sprouts"><div>
<button type="button" data-tab="all" aria-current="page"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/></svg>Play</button>
<button type="button" data-tab="maths"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 7h6M8 4v6M14 7h5M5 17h6M14 15h5M14 19h5"/></svg>Maths</button>
<button type="button" data-tab="reading"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/></svg>Reading</button>
<button type="button" data-tab="explore"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" stroke-linejoin="round"/></svg>Explore</button>
<button type="button" data-tab="grown"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.2"/><path d="M15.5 14.5c2.5-.3 5.5 1 5.5 4"/></svg>Grown-ups</button>
<button type="button" data-tab="settings" id="tab-settings" hidden><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>Settings</button>
</div></nav>

<script src="assets/levels.js"></script>
<script>
(function () {
  'use strict';
  var GAMES = __GAMES__;
  var NAMES = { maths: 'Maths', reading: 'Reading and words', puzzles: 'Brain games and puzzles', world: 'The world around us', make: 'Draw and calm' };
  var ORDER = ['maths', 'reading', 'puzzles', 'world', 'make'];
  var TAB_SECTIONS = { all: ORDER, maths: ['maths'], reading: ['reading'], explore: ['puzzles', 'world', 'make'] };
  var $ = function (id) { return document.getElementById(id); };
  var NEXT = !!(window.YSLevels && window.YSLevels.on); // the next version of Sprouts, preview only
  var filter = 'all', tab = 'all', showAll = false;
  // This page switches the new look on for this device; profile.js reads it on every Sprouts page.
  var chosen = null; try { chosen = localStorage.getItem('sprouts-look'); } catch (e) {}
  if (chosen !== 'old') { try { localStorage.setItem('sprouts-look', 'new'); } catch (e) {} }
  else { var bn = $('look-off-note'); if (bn) bn.hidden = false; }

  function age() { try { var p = JSON.parse(localStorage.getItem('ys-profile') || 'null'); return p && p.age ? +p.age : 0; } catch (e) { return 0; } }
  function fits(g, a) { if (!a) return true; var r = g.a.split('-'); return a >= +r[0] && a <= +r[1]; }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ages(g) { return 'Ages ' + g.a.replace('-', ' to '); }
  function list() { var a = showAll ? 0 : age(); return GAMES.filter(function (g) { return fits(g, a); }); }

  function drawToday() {
    var pool = list().filter(function (g) { return g.s !== 'make'; });
    if (!pool.length) pool = GAMES;
    var d = new Date(), n = d.getFullYear() * 400 + d.getMonth() * 32 + d.getDate();
    var g = pool[n % pool.length];
    $('today').href = g.h; $('t-art').className = 'art bg-' + g.s; $('t-art').innerHTML = g.svg;
    $('t-title').textContent = g.t; $('t-desc').textContent = g.d;
  }
  function tile(g) {
    return '<a class="tile" href="' + esc(g.h) + '"><span class="art bg-' + g.s + '">' + g.svg + '</span><h3>' + esc(g.t) + '</h3><span>' + ages(g) + '</span></a>';
  }
  function drawShelves() {
    var secs = TAB_SECTIONS[tab] || ORDER, games = list(), html = '';
    if (tab === 'all' && filter !== 'all') secs = [filter];
    secs.forEach(function (s) {
      var gs = games.filter(function (g) { return g.s === s; });
      if (!gs.length) return;
      var open = tab !== 'all' || filter !== 'all';
      html += '<section class="shelf' + (open ? ' open' : '') + '" aria-labelledby="sh-' + s + '"><div class="shelf-h"><h2 id="sh-' + s + '">' + NAMES[s] + '</h2>' +
        (open ? '' : '<button type="button" data-open="' + s + '" aria-label="See all ' + NAMES[s] + ' games">See all (' + gs.length + ')</button>') + '</div><div class="row">' + gs.map(tile).join('') + '</div></section>';
    });
    $('shelves').innerHTML = html;
    var a = age();
    $('agenote').hidden = !a;
    $('agenote').innerHTML = showAll ? 'Showing games for every age. <button type="button" class="chip" id="fitonly">Only age ' + a + '</button>' : 'Showing games that fit age ' + a + '. <button type="button" class="chip" id="showall">Show every age</button>';
    var b = $('showall') || $('fitonly'); if (b) b.onclick = function () { showAll = !showAll; draw(); var nb = $('showall') || $('fitonly'); if (nb) nb.focus(); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-open]'), function (b) {
      b.onclick = function () { var sh = b.closest('.shelf'); sh.classList.add('open'); b.remove(); var t = sh.querySelector('.tile'); if (t) t.focus(); };
    });
  }
  function draw() {
    var home = tab !== 'grown' && tab !== 'settings';
    $('v-home').hidden = !home; $('v-grown').hidden = tab !== 'grown'; $('v-settings').hidden = tab !== 'settings'; $('v-about').hidden = !(NEXT && tab === 'grown');
    $('today').hidden = tab !== 'all'; document.querySelector('.chips').hidden = tab !== 'all';
    $('hello').textContent = { all: 'What shall we play today?', maths: 'Maths games', reading: 'Reading and word games', explore: 'Puzzles, the world, drawing and calm' }[tab] || '';
    if (home) { drawToday(); drawShelves(); }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.chip[data-f]'), function (c) {
    c.onclick = function () { filter = c.getAttribute('data-f'); Array.prototype.forEach.call(document.querySelectorAll('.chip[data-f]'), function (x) { x.setAttribute('aria-pressed', String(x === c)); }); drawShelves(); };
  });
  Array.prototype.forEach.call(document.querySelectorAll('.tabs button'), function (b) {
    b.onclick = function () {
      tab = b.getAttribute('data-tab'); filter = 'all'; if (nav) nav.visit(tab);
      Array.prototype.forEach.call(document.querySelectorAll('.chip[data-f]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-f') === 'all')); });
      Array.prototype.forEach.call(document.querySelectorAll('.tabs button'), function (x) { if (x === b) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current'); });
      draw(); window.scrollTo(0, 0);
    };
  });
  /* the phone's back button returns to the tab before */
  var nav = null; document.addEventListener('DOMContentLoaded', function () { if (window.YSBack) nav = window.YSBack.screens(tab, pressTab); });
  function pressTab(name) { document.querySelector('.tabs button[data-tab="' + name + '"]').click(); }
  if (NEXT) {
    $('tab-settings').hidden = false; document.querySelector('.tabs').classList.add('six');
    $('set-comfort').onclick = function (e) { if (window.YSComfort) window.YSComfort.open(e); };
    var M = window.YSMotion, shownMv = function () { var c = M.choice || (M.less ? 'off' : 'on'); $('mv-now').textContent = c === 'on' ? 'Pictures move.' : M.choice ? 'Pictures stand still.' : 'This device is set to show less motion, so pictures stand still.'; Array.prototype.forEach.call(document.querySelectorAll('[data-mv]'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mv') === c)); }); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-mv]'), function (b) { b.onclick = function () { M.choice = b.getAttribute('data-mv'); M.set(M.choice); shownMv(); var n = $('ys-motion'); if (n) n.remove(); }; });
    shownMv();
    if (location.hash === '#about') setTimeout(function () { pressTab('grown'); $('about').focus(); $('about').scrollIntoView(); }, 0);
    if (location.hash === '#settings') setTimeout(function () { pressTab('settings'); }, 0);
  }
  $('look-on').onclick = function () { try { localStorage.setItem('sprouts-look', 'new'); } catch (e) {} $('look-off-note').hidden = true; var h = $('hello'); h.setAttribute('tabindex', '-1'); h.textContent = 'The new look is back on. What shall we play today?'; h.focus(); };
  $('look-off').onclick = function () {
    try { localStorage.setItem('sprouts-look', 'old'); } catch (e) {}
    $('look-msg').textContent = 'The old look is back on this device. Opening the old Sprouts home…';
    setTimeout(function () { location.href = 'sprouts-classic.html'; }, 700);
  };
  // The age can change from the picture in the corner (profile.js), so look again now and then.
  var last = age();
  setInterval(function () { var a = age(); if (a !== last) { last = a; draw(); } }, 800);
  window.addEventListener('storage', draw);
  draw();
}());
</script>
<script src="assets/voices.js"></script>
<script src="assets/profile.js"></script><script src="assets/back.js?v=1" defer></script><script src="assets/hearts.js?v=1" defer></script>
</body>
</html>
'''
out = PAGE.replace('__GAMES__', json.dumps(games, ensure_ascii=False))
open(SITE + 'sprouts.html', 'w', encoding='utf8').write(out)
