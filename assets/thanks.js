/* A small hidden thank-you: tap the version line in the footer five times within three seconds.
   Nothing is stored or sent. The names are first names only, kept lightly encoded so they are not plain text. */
(function () {
  'use strict';
  var line = document.querySelector('.ys-version'); if (!line) return;
  var taps = 0, timer = null;
  function show() {
    var d = document.getElementById('ys-thanks');
    if (!d) {
      var names = atob('QXlhYW58UHJpeWFua2F8SGVtYW5nfFJ1c2hhfEtlYW51fFJpbmthbA==').split('|');
      d = document.createElement('dialog'); d.id = 'ys-thanks'; d.setAttribute('aria-labelledby', 'ys-thanks-h');
      d.style.cssText = 'border:0;border-radius:16px;padding:24px 28px;max-width:320px;text-align:center;font:inherit;box-shadow:0 10px 40px rgba(0,0,0,.25)';
      var h = document.createElement('h2'); h.id = 'ys-thanks-h'; h.textContent = 'Made with love for'; h.style.cssText = 'font-size:1.1rem;margin:0 0 12px';
      var p = document.createElement('p'); p.textContent = names.join(' · '); p.style.cssText = 'font-size:1.15rem;font-weight:700;line-height:1.8;margin:0 0 16px';
      var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Close'; b.className = 'btn'; b.onclick = function () { d.close(); };
      d.appendChild(h); d.appendChild(p); d.appendChild(b); document.body.appendChild(d);
    }
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  line.addEventListener('click', function () {
    taps++; clearTimeout(timer); timer = setTimeout(function () { taps = 0; }, 3000);
    if (taps >= 5) { taps = 0; show(); }
  });
})();
