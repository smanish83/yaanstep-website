/* A small hidden message on the Yaanstep Sprouts home page: tap the name "Yaanstep Sprouts" three times.
   Nothing is stored or sent. The words are kept lightly encoded so they are not plain text in the page. */
(function () {
  'use strict';
  var name = document.querySelector('.mast h1'); if (!name) return;
  var HEAD = 'SGkgVmloYWFuISDwn5Kb', TEXT = 'WW91IGZvdW5kIHRoZSBzZWNyZXQhIFlvdSBhcmUgbG92ZWQgbW9yZSB0aGFuIGFsbCB0aGUgaGVhcnRzIGluIHRoaXMgcmFpbi4gU3RheSBjdXJpb3VzLCBiZSBraW5kLCBhbmQga2VlcCB0YWtpbmcgb25lIHNtYWxsIHN0ZXAgYXQgYSB0aW1lLg==';
  function read(t) { return decodeURIComponent(escape(atob(t))); }
  var taps = 0, timer = null, COLORS = ['#E0455E', '#F27C96', '#F6A5B5', '#D63A7A', '#F4B740'];
  var PATH = 'M12 21C5 15 2 11.500 2 7.800 2 5 4.200 3 6.800 3 9 3 11 4.300 12 6.200 13 4.300 15 3 17.200 3 19.800 3 22 5 22 7.800 22 11.500 19 15 12 21z';
  function heart(i) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), size = 14 + Math.random() * 26;
    s.setAttribute('viewBox', '0 0 24 24'); p.setAttribute('d', PATH); p.setAttribute('fill', COLORS[i % COLORS.length]); s.appendChild(p);
    s.style.cssText = 'left:' + (Math.random() * 100) + '%;width:' + size + 'px;height:' + size + 'px;opacity:' + (0.55 + Math.random() * 0.45) + ';--still:' + (Math.random() * 95) + '%;--sway:' + (Math.random() * 60 - 30) + 'px;animation-duration:' + (3.5 + Math.random() * 4) + 's;animation-delay:' + (-Math.random() * 7) + 's';
    return s;
  }
  function show() {
    if (document.getElementById('ys-hearts')) return;
    var d = document.createElement('dialog'), css = document.createElement('style'), rain = document.createElement('div'), card = document.createElement('div'), h = document.createElement('h2'), p = document.createElement('p'), b = document.createElement('button');
    d.id = 'ys-hearts'; d.setAttribute('aria-labelledby', 'ys-hearts-h');
    css.textContent = '#ys-hearts{border:0;padding:0;margin:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:none;overflow:hidden}#ys-hearts[open]{display:grid;place-items:center}#ys-hearts::backdrop{background:rgba(70,18,38,.55)}' +
      '#ys-hearts .rain{position:absolute;inset:0;overflow:hidden;pointer-events:none}#ys-hearts .rain svg{position:absolute;top:0;animation:ysh linear infinite}' +
      '@keyframes ysh{from{transform:translate(0,-50px) rotate(-12deg)}50%{transform:translate(var(--sway),52vh) rotate(12deg)}to{transform:translate(0,106vh) rotate(-12deg)}}@media (prefers-reduced-motion:reduce){#ys-hearts .rain svg{animation:none;top:var(--still)}}' +
      '#ys-hearts .msg{position:relative;box-sizing:border-box;width:min(340px,calc(100vw - 40px));background:#fff;color:#3A1524;border-radius:24px;padding:28px 24px 24px;text-align:center;box-shadow:0 18px 50px rgba(60,10,30,.35)}#ys-hearts h2{margin:0 0 10px;font-size:1.7rem;line-height:1.15;color:#B32650}#ys-hearts p{margin:0 0 20px;font-size:1.1rem;line-height:1.55}' +
      '#ys-hearts button{min-height:48px;padding:10px 28px;border:0;border-radius:999px;background:#B32650;color:#fff;font:inherit;font-weight:700;cursor:pointer}#ys-hearts button:focus-visible{outline:3px solid #F4B740;outline-offset:3px}';
    rain.className = 'rain'; rain.setAttribute('aria-hidden', 'true'); for (var i = 0; i < 80; i++) rain.appendChild(heart(i));
    card.className = 'msg'; h.id = 'ys-hearts-h'; h.textContent = read(HEAD); p.textContent = read(TEXT); b.type = 'button'; b.textContent = 'Close';
    b.onclick = function () { d.close(); }; d.addEventListener('close', function () { d.remove(); });
    card.appendChild(h); card.appendChild(p); card.appendChild(b); d.appendChild(css); d.appendChild(rain); d.appendChild(card); document.body.appendChild(d);
    d.showModal();
  }
  name.addEventListener('click', function () { taps++; clearTimeout(timer); timer = setTimeout(function () { taps = 0; }, 1500); if (taps >= 3) { taps = 0; show(); } });
})();
