/* Yaanstep Sprouts, Number bonds: things a child can tap (23 Dec 2026). Loaded before bonds.js, which uses it when it is there.
   Take away: tap balloons to let them float away (or pop them), then tap the ones that stay to count them.
   Number bonds: tap each counter to count it.
   Design rule: every movement belongs to the sum. Nothing moves by itself while a child is thinking, and every tapped thing shows its number.
   Nothing is stored or sent. No timers that hurry the child. */
(function () {
  'use strict';
  var DIR = 'assets/scene-photos/balloon-', COLORS = ['red', 'blue', 'yellow', 'green'];
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function still() {
    if (document.documentElement.classList.contains('ys-calm')) return true;
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  var STRING = '<svg class="bstr" viewBox="0 0 20 34" aria-hidden="true"><path d="M10 0c5 10-6 16 1 34" fill="none" stroke="#6b7d86" stroke-width="1.6"/></svg>';
  var SCRAPS = '<svg class="bpop" viewBox="0 0 60 60" aria-hidden="true"><g fill="currentColor"><path d="M8 14q10 2 12 12q-12 0-12-12z"/><path d="M46 8q2 10-8 15q-2-12 8-15z"/><path d="M10 48q4-10 14-10q-2 12-14 10z"/><path d="M50 46q-10 2-14-8q12-2 14 8z"/></g></svg>';

  /* The next thing to tap gets the keyboard focus, so keyboard users are never dropped. */
  function focusNext(list, from) {
    for (var k = 1; k <= list.length; k++) { var b = list[(from + k) % list.length]; if (!b.disabled) { b.focus(); return; } }
  }

  /** The sky with r.t balloons. onChange() runs after each balloon leaves. */
  function sky(r, onChange) {
    r.gone = 0; r.counted = 0;
    var box = el('div', { 'class': 'sky', role: 'group', 'aria-label': r.t + ' balloons' }), all = [];
    for (var i = 0; i < r.t; i++) (function (i) {
      var color = COLORS[i % 4];
      var b = el('button', { type: 'button', 'class': 'bln', 'data-gone': '0', 'data-color': color });
      b.innerHTML = '<span class="bimg"><img src="' + DIR + color + '.webp" alt="" width="90" height="120" draggable="false"><b class="bnum" aria-hidden="true"></b></span>' + STRING;
      b.setAttribute('aria-label', color + ' balloon. ' + (r.pop ? 'Pop it' : 'Let it float away'));
      b.addEventListener('click', function () {
        if (r.gone < r.k) {
          r.gone += 1; b.setAttribute('data-gone', '1'); b.disabled = true;
          b.setAttribute('aria-label', color + ' balloon, ' + (r.pop ? 'popped' : 'floated away'));
          if (r.pop) b.insertAdjacentHTML('beforeend', SCRAPS);
          b.insertAdjacentHTML('beforeend', '<b class="bgone" aria-hidden="true">' + r.gone + '</b>');
          b.classList.add(r.pop ? 'popped' : 'away'); if (still()) b.classList.add('now');
          if (r.gone === r.k) all.forEach(function (x) { if (!x.disabled) x.setAttribute('aria-label', x.getAttribute('data-color') + ' balloon. Tap to count it'); });
          onChange(); if (r.gone < r.k) focusNext(all, i);
          return;
        }
        if (b.classList.contains('counted')) return;
        r.counted += 1; b.classList.add('counted');
        b.querySelector('.bnum').textContent = r.counted; b.setAttribute('aria-label', color + ' balloon, number ' + r.counted);
        onChange(true);
      });
      all.push(b); box.appendChild(b);
    }(i));
    return box;
  }

  /** Two groups of counters: tap one to count it. */
  function counters(r, onChange) {
    var box = el('div', { 'class': 'trays' }), n = 0;
    [[r.a, 'teal', 'circle'], [r.b, 'orange', 'square']].forEach(function (g) {
      var tray = el('div', { 'class': 'tray', role: 'group', 'aria-label': g[0] + ' ' + g[1] + ' ' + g[2] + (g[0] === 1 ? '' : 's') });
      for (var i = 0; i < g[0]; i++) (function () {
        var b = el('button', { type: 'button', 'class': 'ctr2 ' + g[1], 'aria-label': g[1] + ' ' + g[2] + '. Tap to count it' });
        b.addEventListener('click', function () {
          if (b.textContent) return;
          n += 1; b.textContent = n; b.classList.add('counted'); b.setAttribute('aria-label', g[1] + ' ' + g[2] + ', number ' + n); onChange(n);
        });
        tray.appendChild(b);
      }());
      box.appendChild(tray);
    });
    return box;
  }
  window.YSBondsPlay = { sky: sky, counters: counters };
}());
