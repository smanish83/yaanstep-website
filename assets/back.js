/* The phone's back button goes one screen back inside an app, instead of leaving it.
   Games, books, topics and pop-ups on the Sprouts and Diya pages are found by themselves (LAYERS below).
   Apps with tabs (Akshar, Dhyan) call YSBack.screens(). Nothing is stored or sent. */
(function () {
  'use strict';
  function $(id) { return document.getElementById(id); }
  function shown(id) { var e = $(id); return !!e && !e.hidden; }
  function press(ids) { return function () { ids.some(function (id) { var b = $(id); if (b) b.click(); return !!b; }); }; }
  function put(how, s) { try { history[how](s, ''); } catch (e) {} }
  function state() { var o = {}, s = history.state; if (s && typeof s === 'object') Object.keys(s).forEach(function (k) { o[k] = s[k]; }); return o; }

  /* ---------- screens that open over a menu ---------- */
  var LAYERS = [
    { n: 'topic', open: function () { return !!$('picker') && !shown('picker'); }, close: press(['other-topic']) },
    { n: 'browse', open: function () { return shown('browse'); }, close: press(['browse-back']) },
    { n: 'entry', open: function () { return shown('entry'); }, close: press(['entry-back']) },
    { n: 'reader', open: function () { return shown('reader'); }, close: press(['rexit', 'exit']) },
    { n: 'game', open: function () { return shown('game'); }, close: press(['exit']) },
    { n: 'dialog', open: function () { return !!document.querySelector('dialog[open]'); }, close: function () { Array.prototype.forEach.call(document.querySelectorAll('dialog[open]'), function (d) { if (d.close) d.close(); else d.removeAttribute('open'); }); } }
  ];
  var stack = [], base = {}, own = 0;
  function by(n) { return LAYERS.filter(function (l) { return l.n === n; })[0]; }
  function check() {
    LAYERS.forEach(function (l) {
      if (!l.open()) { base[l.n] = false; return; }
      if (base[l.n] || stack.indexOf(l.n) >= 0) return;
      stack.push(l.n); var s = state(); s.ysl = stack.slice(); put('pushState', s);
    });
    /* closed with a button on the page: take its step out of the history too. A screen under an open one still counts as open. */
    var steps = 0, top = (history.state && history.state.ysl) || [];
    while (stack.length && !by(stack[stack.length - 1]).open()) { var n = stack.pop(); if (top[top.length - 1 - steps] === n) steps++; }
    if (steps) { own++; history.go(-steps); }
  }
  window.addEventListener('popstate', function () {
    if (own) { own--; return; }
    var want = (history.state && history.state.ysl) || [];
    while (stack.length && want.indexOf(stack[stack.length - 1]) < 0) { var l = by(stack.pop()); if (l.open()) l.close(); }
    if (want.some(function (n) { return stack.indexOf(n) < 0; })) history.back(); /* a step whose screen is gone */
  });
  function start() {
    if (history.state && history.state.ysl) { var s = state(); delete s.ysl; put('replaceState', s); }
    LAYERS.forEach(function (l) { base[l.n] = l.open(); });
    new MutationObserver(check).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['hidden', 'open'] });
  }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);

  /* ---------- apps with tabs ---------- */
  window.YSBack = {
    /** first: the screen shown now. restore(name) draws a screen. Returns { visit(name), is(name) }. */
    screens: function (first, restore) {
      var now = first, busy = false, s = state(); s.ysv = first; put('replaceState', s);
      window.addEventListener('popstate', function () { var n = history.state && history.state.ysv; if (!n || n === now) return; now = n; busy = true; try { restore(n); } finally { busy = false; } });
      return { visit: function (n) { if (busy || n === now) return; now = n; put('pushState', { ysv: n }); }, is: function (n) { return now === n; } };
    }
  };
})();
