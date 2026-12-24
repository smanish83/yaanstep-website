/* Yaanstep Sprouts, Calm corner: pop the balloons (next version, 23 Dec 2026).
   Shiny balloons and soap bubbles drift up a soft sky. Tap one and it pops with a small sound; a new one floats in.
   Nothing to win or lose: one that floats away is simply gone. The child picks what floats and how fast. Sound can be switched off.
   Sounds are made here, very short and quiet, and only when a child taps. With calm mode the old still bubbles are used instead. */
(function () {
  'use strict';
  var COLORS = ['red', 'blue', 'yellow', 'green'], ac = null, loud = true;
  function el(t, a, x) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); }); if (x !== undefined) e.textContent = x; return e; }
  function sound(kind) {
    if (!loud) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      var t = ac.currentTime + .005, g = ac.createGain(); g.connect(ac.destination);
      if (kind === 'bubble') { // a small wet "blip" that slides up
        var o = ac.createOscillator(), f = 380 + Math.random() * 260; o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.6, t + .09);
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.28, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + .13); o.connect(g); o.start(t); o.stop(t + .15);
      } else { // a soft balloon pop: a puff of noise and a low thump
        var n = Math.floor(ac.sampleRate * .11), b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 5);
        var s = ac.createBufferSource(), lp = ac.createBiquadFilter(); s.buffer = b; lp.type = 'lowpass'; lp.frequency.value = 2600; g.gain.value = .5; s.connect(lp); lp.connect(g); s.start(t);
        var o2 = ac.createOscillator(), g2 = ac.createGain(); o2.frequency.setValueAtTime(210, t); o2.frequency.exponentialRampToValueAtTime(70, t + .09); g2.gain.setValueAtTime(.3, t); g2.gain.exponentialRampToValueAtTime(.0001, t + .11); o2.connect(g2); g2.connect(ac.destination); o2.start(t); o2.stop(t + .13);
      }
      window.YSPop.last = kind;
    } catch (e) { /* no sound here */ }
  }
  var CSS = '.popsky{position:relative;height:min(62vh,460px);border-radius:20px;overflow:hidden;background:linear-gradient(#8fc3e8,#cfe6f5 60%,#f4f9fc);margin:10px 0;touch-action:manipulation}' +
    'main .popsky .flo{position:absolute;left:0;top:0;border:0!important;background:none!important;padding:0!important;margin:0;min-width:0;min-height:0;border-radius:50%!important;box-shadow:none;will-change:transform;-webkit-tap-highlight-color:transparent}' +
    'main .popsky .flo:focus-visible{outline:4px solid #17312D;outline-offset:2px}.flo img{display:block;width:100%;height:auto;pointer-events:none}' +
    '.flo i{display:block;width:100%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 32% 26%,rgba(255,255,255,.95) 0 6%,rgba(255,255,255,.25) 13%,transparent 24%),radial-gradient(circle at 70% 78%,rgba(255,255,255,.55) 0 4%,transparent 12%),radial-gradient(circle,transparent 56%,rgba(255,170,220,.35) 66%,rgba(140,215,255,.55) 78%,rgba(190,255,215,.5) 90%,rgba(255,255,255,.8) 100%);box-shadow:inset 0 0 14px rgba(255,255,255,.6)}' +
    '.flo svg{position:absolute;left:50%;top:97%;width:22%;transform:translateX(-50%);overflow:visible}' +
    '.burst{position:absolute;pointer-events:none;width:0;height:0}.burst b{position:absolute;width:12px;height:16px;margin:-8px;border-radius:60% 40% 55% 45%;animation:ysBurst .55s ease-out forwards}.burst.wet b{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.95)!important}' +
    '@keyframes ysBurst{to{transform:translate(var(--x),var(--y)) rotate(160deg) scale(.4);opacity:0}}' +
    '.popbar{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}main .popbar button{min-height:48px;border-radius:999px!important;padding:6px 16px!important}main .popbar button[aria-pressed=true]{background:#1F7A6D;color:#fff}';
  function mount(sec) {
    document.head.appendChild(el('style', {}, CSS));
    sec.querySelector('h2').textContent = 'Pop the balloons';
    var say = document.getElementById('bubbles-say'); say.textContent = 'Balloons and bubbles float up. Tap one to pop it.';
    var link = document.querySelector('.calm-nav a[href="#bubbles"]'); if (link) link.textContent = 'Pop the balloons';
    var old = document.getElementById('bubble-field'), status = document.getElementById('bubble-status');
    var sky = el('div', { 'class': 'popsky', role: 'group', 'aria-label': 'Balloons and bubbles floating up' }), bar = el('div', { 'class': 'popbar', role: 'group', 'aria-label': 'What floats, how fast, and sound' });
    old.replaceWith(sky); sky.insertAdjacentElement('beforebegin', bar);
    var what = 'both', pace = 1, live = [], turn = 0, raf = 0, last = 0, shown = true;
    function choose(list, now, set) { list.forEach(function (x) { var b = el('button', { type: 'button', 'aria-pressed': String(x[1] === now) }, x[0]); b.addEventListener('click', function () { list.forEach(function (y) { y[2].setAttribute('aria-pressed', String(y === x)); }); set(x[1]); }); x[2] = b; bar.appendChild(b); }); }
    choose([['Balloons', 'balloon'], ['Bubbles', 'bubble'], ['Both', 'both']], what, function (v) { what = v; live.slice().forEach(function (o) { if (v !== 'both' && o.kind !== v) drop(o); }); fill(false); });
    choose([['Slow', .55], ['Medium', 1], ['Fast', 1.9]], pace, function (v) { pace = v; });
    var snd = el('button', { type: 'button', 'aria-pressed': 'true' }, 'Sound on'); snd.addEventListener('click', function () { loud = !loud; snd.setAttribute('aria-pressed', String(loud)); snd.textContent = loud ? 'Sound on' : 'Sound off'; }); bar.appendChild(snd);
    function drop(o) { o.b.remove(); live.splice(live.indexOf(o), 1); }
    function add(anywhere) {
      var W = sky.clientWidth, H = sky.clientHeight, kind = what === 'both' ? (turn % 5 < 3 ? 'balloon' : 'bubble') : what, color = COLORS[turn % 4], w = kind === 'balloon' ? Math.min(92, W * .2) + (turn % 3) * 8 : 52 + (turn % 4) * 12, lane = (turn * .382 + .1) % 1; turn++;
      var b = el('button', { type: 'button', 'class': 'flo', 'aria-label': 'Pop the ' + (kind === 'balloon' ? color + ' balloon' : 'bubble') }); b.style.width = w + 'px';
      b.innerHTML = kind === 'balloon' ? '<img src="assets/scene-photos/balloon-' + color + '.webp" alt="" draggable="false"><svg viewBox="0 0 20 60" aria-hidden="true"><path d="M10 0c8 16-10 26 1 58" fill="none" stroke="#5d7079" stroke-width="2"/></svg>' : '<i></i>';
      var h = kind === 'balloon' ? w * 1.33 : w, o = { b: b, kind: kind, color: color, w: w, h: h, x: lane * (W - w), y: anywhere ? Math.random() * (H - h) * .95 : H + 10 + Math.random() * 90, v: (kind === 'balloon' ? 34 : 27) + (turn % 5) * 5, p: turn * 1.7, t: 0 };
      b.addEventListener('click', function () { pop(o); }); place(o); sky.appendChild(b); live.push(o);
    }
    function place(o) { o.b.style.transform = 'translate(' + (o.x + Math.sin(o.t * .8 + o.p) * (o.kind === 'bubble' ? 20 : 12)).toFixed(1) + 'px,' + o.y.toFixed(1) + 'px) rotate(' + (Math.sin(o.t * .9 + o.p) * (o.kind === 'balloon' ? 4 : 0)).toFixed(1) + 'deg)'; }
    function fill(anywhere) { var n = sky.clientWidth > 560 ? 9 : 7; while (live.length < n) add(anywhere); }
    function pop(o) {
      var keys = document.activeElement === o.b, box = el('span', { 'class': 'burst' + (o.kind === 'bubble' ? ' wet' : ''), 'aria-hidden': 'true' }), r = o.b.getBoundingClientRect(), s = sky.getBoundingClientRect(), hex = { red: '#d8323c', blue: '#2f6fd0', yellow: '#f2b82a', green: '#2f9a58' }[o.color];
      box.style.left = r.left - s.left + r.width / 2 + 'px'; box.style.top = r.top - s.top + r.height / 2 + 'px';
      for (var i = 0; i < 9; i++) { var a = i * .698, d = o.w * (.6 + (i % 3) * .2), c = el('b'); c.style.background = hex; c.style.setProperty('--x', Math.cos(a) * d + 'px'); c.style.setProperty('--y', Math.sin(a) * d + 18 + 'px'); box.appendChild(c); }
      sky.appendChild(box); setTimeout(function () { box.remove(); }, 600); sound(o.kind); var at = live.indexOf(o); drop(o); status.textContent = o.kind === 'balloon' ? 'Pop! A ' + o.color + ' balloon.' : 'Pop! A bubble.';
      if (keys && live.length) live[at % live.length].b.focus({ preventScroll: true }); // keyboard users go on to the next one
      setTimeout(function () { fill(false); }, 500);
    }
    function frame(now) {
      raf = 0; var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      live.slice().forEach(function (o) { o.t += dt * pace; if (document.activeElement !== o.b) o.y -= o.v * dt * pace; else o.y = Math.max(8, o.y - o.v * dt * pace); place(o); if (o.y < -o.h - 70) { drop(o); add(false); } });
      run();
    }
    function run() { if (!raf && shown && !document.hidden) raf = requestAnimationFrame(frame); else if (!shown || document.hidden) last = 0; }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) { shown = e[0].isIntersecting; last = 0; run(); }).observe(sky);
    document.addEventListener('visibilitychange', function () { last = 0; run(); });
    fill(true); run();
  }
  window.YSPop = mount;
}());
