/* Yaanstep Sprouts: endless games with a level the child controls (Manish, 23 Dec 2026).
   A game keeps making new questions until the child leaves. The − and + buttons in the game's top row change how hard
   the questions are. Each game says how many levels it has and what each level means.
   - The level is chosen by the child or parent only. It never moves by itself. After 5 right first tries in a row the + button is outlined.
   - Levels are kept for this visit only (in memory). Nothing is stored or sent.
   - Every 10 questions a quiet line says so, because an endless game has no natural stopping point.
   PREVIEW: on only when this browser has sprouts-next = on (set by sprouts-next.html). Off: every game works as before. */
(function () {
  'use strict';
  // A link that ends in ?next=1 switches the preview on in this browser; ?next=0 switches it off.
  var ask = (/[?&]next=([01])\b/.exec(window.location.search) || [])[1];
  try { if (ask === '1') window.localStorage.setItem('sprouts-next', 'on'); if (ask === '0') window.localStorage.removeItem('sprouts-next'); } catch (e) { /* this page only */ }
  var on = false; try { on = window.localStorage.getItem('sprouts-next') === 'on'; } catch (e) { on = ask === '1'; }
  var kept = {}, cur = null, box = null;
  function $(id) { return document.getElementById(id); }
  function age() { try { var p = JSON.parse(window.localStorage.getItem('ys-profile') || 'null'), a = p && +p.age; return a >= 3 && a <= 12 ? a : 0; } catch (e) { return 0; } }
  function paint() {
    if (!cur || !box) return;
    var l = kept[cur.key], down = $('lv-down'), up = $('lv-up');
    $('lv-now').textContent = 'Level ' + l;
    down.setAttribute('aria-disabled', String(l <= 1)); up.setAttribute('aria-disabled', String(l >= cur.max));
    var ready = cur.streak >= 5 && l < cur.max;
    up.classList.toggle('ready', ready);
    up.setAttribute('aria-label', ready ? 'Harder. You got ' + cur.streak + ' right in a row, so you could try this' : 'Harder');
    $('lv-note').textContent = cur.done && cur.done % 10 === 0 ? cur.done + ' done! Stop here, or keep going.' : '';
  }
  function move(by, id) {
    var l = kept[cur.key] + by; if (l < 1 || l > cur.max) return;
    kept[cur.key] = l; cur.streak = 0; cur.missed = false; paint();
    cur.change(l); var b = $(id); if (b) b.focus({ preventScroll: true });
  }
  /** Start of a game. o: { key, max, start (first level), set (force this level), change (draw a new question) }. */
  function open(o) {
    var c = (o && o.slot) || $('count'); if (!on || !c) return;
    c.textContent = ''; box = null; cur = null; c.classList.remove('lvbox');
    if (!o || !o.max) return;
    cur = { key: o.key, max: o.max, change: o.change, streak: 0, done: 0, missed: false };
    if (o.set) kept[o.key] = o.set;
    if (!kept[o.key]) kept[o.key] = Math.max(1, Math.min(o.max, o.start || 1));
    kept[o.key] = Math.min(o.max, kept[o.key]);
    c.classList.add('lvbox');
    c.innerHTML = '<span class="lv" role="group" aria-label="How hard"' + (o.max < 2 ? ' hidden' : '') + '><button type="button" id="lv-down" aria-label="Easier">&minus;</button><b id="lv-now" aria-live="polite"></b><button type="button" id="lv-up">+</button></span><span id="lv-note" role="status"></span>';
    box = c.firstChild;
    $('lv-down').addEventListener('click', function () { move(-1, 'lv-down'); });
    $('lv-up').addEventListener('click', function () { move(1, 'lv-up'); });
    paint();
  }
  /** One question answered right; a wrong try on the way there. */
  function won() { if (!cur) return; cur.done++; cur.streak = cur.missed ? 0 : cur.streak + 1; cur.missed = false; paint(); }
  function missed() { if (cur) { cur.missed = true; cur.streak = 0; paint(); } }
  /** First level from the child's age: 1, plus one for every age in the list the child has reached. Level 1 with no profile. */
  function byAge(list) { var a = age(); return a ? Math.max(1, list.filter(function (x) { return a >= x; }).length) : 1; }
  /* ---------- no question twice in one sitting ----------
     Every game asks here before it shows a question. What was asked is kept only until the tab closes (sessionStorage).
     When a game has truly asked everything it can at a level, the one asked longest ago comes back first. */
  var asked = {}; try { asked = JSON.parse(window.sessionStorage.getItem('ys-asked') || '{}') || {}; } catch (e) { asked = {}; }
  function note(key, id) {
    var l = asked[key] = (asked[key] || []).filter(function (x) { return x !== id; }); l.push(id); if (l.length > 400) l.shift();
    try { window.sessionStorage.setItem('ys-asked', JSON.stringify(asked)); } catch (e) { /* this page only */ }
  }
  function seen(key, id) { return (asked[key] || []).indexOf(String(id)); }
  /** One of a list that has not been asked yet; idOf gives its name. */
  function fresh(key, list, idOf) {
    var name = idOf || String, left = list.filter(function (x) { return seen(key, name(x)) < 0; }), x;
    if (left.length) x = left[Math.floor(Math.random() * left.length)];
    else x = list.slice().sort(function (a, b) { return seen(key, name(a)) - seen(key, name(b)); })[0];
    note(key, String(name(x))); return x;
  }
  /** A made-up question that has not been asked yet: make() is tried up to 80 times. */
  function unseen(key, make, idOf) {
    var best = null, at = Infinity, i, q, n;
    for (i = 0; i < 80; i++) { q = make(); n = seen(key, idOf(q)); if (n < 0) { best = q; break; } if (n < at) { at = n; best = q; } }
    note(key, String(idOf(best))); return best;
  }

  /* ---------- moving pictures ----------
     Some computers and phones are set to show less motion (on Windows: Animation effects off). Then every moving picture here
     stood still, with nothing to say why. Now the page says so once and lets a grown-up choose, for this site only. Calm mode still wins. */
  var MQ = '(prefers-reduced-motion: reduce)', real = window.matchMedia ? window.matchMedia.bind(window) : null;
  var less = false; try { less = !!real && real(MQ).matches; } catch (e) { less = false; }
  var pickd = null; try { pickd = window.localStorage.getItem('ys-motion'); } catch (e) { pickd = null; }
  function fixSheets() {
    Array.prototype.forEach.call(document.styleSheets, function (sh) {
      var rules; try { rules = sh.cssRules; } catch (e) { return; }
      Array.prototype.forEach.call(rules || [], function (r) {
        if (!r.media || r.media.mediaText.indexOf('prefers-reduced-motion') < 0) return;
        r.media.mediaText = r.media.mediaText.indexOf('no-preference') > -1 ? 'all' : 'not all';
      });
    });
  }
  if (on && less && pickd === 'on') {
    window.matchMedia = function (q) { return String(q).indexOf('prefers-reduced-motion') > -1 ? { matches: String(q).indexOf('reduce)') < 0, media: q, addEventListener: function () {}, removeEventListener: function () {}, addListener: function () {}, removeListener: function () {} } : real(q); };
    document.addEventListener('DOMContentLoaded', fixSheets); window.addEventListener('load', fixSheets);
    new MutationObserver(function () { setTimeout(fixSheets, 0); setTimeout(fixSheets, 400); }).observe(document.head, { childList: true });
  }
  if (on && pickd === 'off') { // chosen in Settings: still pictures, whatever the device says
    window.matchMedia = function (q) { return String(q).indexOf('prefers-reduced-motion') > -1 ? { matches: String(q).indexOf('reduce)') > 0, media: q, addEventListener: function () {}, removeEventListener: function () {}, addListener: function () {}, removeListener: function () {} } : real(q); };
    var quiet = function () { Array.prototype.forEach.call(document.styleSheets, function (sh) { var rs; try { rs = sh.cssRules; } catch (e) { return; } Array.prototype.forEach.call(rs || [], function (r) { if (r.media && r.media.mediaText.indexOf('no-preference') > -1) r.media.mediaText = 'not all'; }); }); };
    document.addEventListener('DOMContentLoaded', quiet); window.addEventListener('load', quiet); new MutationObserver(function () { setTimeout(quiet, 0); setTimeout(quiet, 400); }).observe(document.head, { childList: true });
  }
  window.YSMotion = { less: less, choice: pickd, set: function (v) { try { window.localStorage.setItem('ys-motion', v); } catch (e) { /* this visit */ } } };

  /** True, and remembered, when this question is new here. last: take it anyway. */
  function newOne(key, id, last) { id = String(id); if (seen(key, id) > -1 && !last) return false; note(key, id); return true; }

  window.YSLevels = { newOne: newOne, fresh: fresh, unseen: unseen, on: on, open: open, get: function () { return cur ? kept[cur.key] : 1; }, won: won, missed: missed, byAge: byAge, age: age };
  if (on) {
    (/sprouts-next/.test(location.pathname) ? [] : /\/sprouts(\.html)?$/.test(location.pathname) ? ['sprouts-next.js'] : ['sprouts-next.js', 'game-cards.js']).forEach(function (f) { var x = document.createElement('script'); x.src = 'assets/' + f; x.async = false; document.head.appendChild(x); });
    var st = document.createElement('style');
    st.textContent = '.count.lvbox{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 10px;color:#17312D}' +
      '.lv{display:inline-flex;align-items:center;gap:4px;background:#EEF6F3;border-radius:999px;padding:4px}.lv[hidden]{display:none}' +
      'main .lv button{width:48px;height:48px;min-width:48px!important;min-height:48px!important;padding:0!important;border-radius:50%!important;border:2px solid #1F7A6D!important;background:#fff;color:#17604F;font:700 1.6rem/1 "Baloo 2",system-ui,sans-serif}' +
      'main .lv button[aria-disabled=true]{border-color:#c3cec9!important;color:#5f6f69;background:#EEF6F3;cursor:default}' +
      'main .lv button.ready{background:#F2A93B;border-color:#17312D!important;color:#17312D}' +
      '#lv-now{min-width:4.6em;text-align:center;font:700 1.1rem/1 "Baloo 2",system-ui,sans-serif}#lv-note:not(:empty){flex-basis:100%;text-align:center;font-size:.9rem}' +
      '@media (max-width:599px){.top .count.lvbox{order:3;flex-basis:100%}}';
    document.head.appendChild(st);
  }
}());
