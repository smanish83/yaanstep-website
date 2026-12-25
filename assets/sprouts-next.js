/* Yaanstep Sprouts, next version (preview, 23 Dec 2026). Loaded by levels.js only when the preview is on in this browser.
   One short line at the foot of each page instead of a long note; the full notes live in one place (sprouts.html, Grown-ups).
   Says once when the device is set to less motion. Keeps preview pages linked to each other. */
(function () {
  'use strict';
  var PAGE = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  function el(t, a, x) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); }); if (x !== undefined) e.textContent = x; return e; }
  function links() {
    Array.prototype.forEach.call(document.querySelectorAll('a[href="watch.html"], a[href="number-bonds.html"]'), function (a) { a.setAttribute('href', a.getAttribute('href').replace('.html', '-preview.html')); });
  }
  function motion() {
    var M = window.YSMotion; if (!M || !M.less || M.choice || document.getElementById('ys-motion')) return;
    var box = el('div', { id: 'ys-motion', role: 'region', 'aria-label': 'Moving pictures' }), main = document.querySelector('main'); if (!main) return;
    box.appendChild(el('p', {}, 'This device is set to show less motion, so our moving pictures are standing still.'));
    [['Play moving pictures', 'on'], ['Keep them still', 'off']].forEach(function (b) {
      var x = el('button', { type: 'button', 'data-v': b[1] }, b[0]);
      x.addEventListener('click', function () { M.set(b[1]); if (b[1] === 'on') location.reload(); else { box.remove(); var h = document.querySelector('main h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus(); } } });
      box.appendChild(x);
    });
    var h1 = main.querySelector('h1'), at = PAGE === 'sprouts' ? document.getElementById('hello') : h1; if (at) at.insertAdjacentElement('afterend', box); else main.insertBefore(box, main.firstChild);
  }
  function foot() {
    if (PAGE === 'sprouts' || PAGE === 'sprouts-next') return;
    Array.prototype.forEach.call(document.querySelectorAll('main > p.note, #menu p.note, #level-note'), function (n) {
      if (n.id === 'novoice' || n.id === 'loaderr' || n.closest('noscript')) return;
      n.setAttribute('data-ys-moved', '1'); n.style.display = 'none';
    });
    var pa = document.querySelector('.parent p:nth-of-type(2)'); if (PAGE === 'phonograms' && pa && window.YS_PHON) pa.textContent = 'Each word is said slowly by a free computer voice, and each letter box lights up while its own sound is heard. Tap a box to hear that sound again. A computer voice is not perfect, so say the sounds yourself too.';
    var v = document.querySelector('main .ys-version');
    if (v && !document.getElementById('ys-foot')) v.insertAdjacentHTML('beforebegin', '<p id="ys-foot">Made by Yaanstep\'s AI team. Most photo-style pictures were made with AI, and the people in those are not real. <a href="sprouts.html#about">About these games</a></p>');
  }
  function go() {
    var st = el('style'); st.textContent = '#ys-motion{display:flex;flex-wrap:wrap;gap:8px 10px;align-items:center;background:#FFF1D6;border:1px solid #F0D49A;border-radius:16px;padding:12px 16px;margin:10px 0}#ys-motion p{margin:0;flex:1 1 260px}' +
      '#ys-motion button{min-height:48px;border-radius:999px;border:2px solid #1F7A6D;background:#fff;padding:6px 18px;font:inherit;font-weight:700;color:#17312D}#ys-motion button[data-v=on]{background:#1F7A6D;color:#fff}' +
      '#ys-foot{text-align:center;font-size:.9rem;margin:28px 0 0;color:#55655F}#ys-foot a{display:inline-block;padding:12px 4px;color:#1F7A6D;font-weight:600}';
    document.head.appendChild(st);
    motion(); foot(); links(); setTimeout(links, 300); setTimeout(foot, 300);
    document.addEventListener('click', function () { setTimeout(links, 0); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
}());
