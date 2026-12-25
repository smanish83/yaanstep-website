/* Yaanstep Akshar: listen and speak first.
   Every game round is made up on the spot from the word lists; no rounds are stored.
   Only settings and the child's progress (sessions, days practised, which words are known or due) are kept, in this browser. Nothing is sent anywhere.
   The microphone (off unless a grown-up turns it on) records 5 seconds, plays it back once, and throws it away. */
(function () {
  'use strict';
  var VERSION = '0.8.1';
  var $ = function (id) { return document.getElementById(id); };
  var LANGS = window.YA_LANGS, WORDS = window.YA_WORDS, GROUPS = window.YA_GROUPS;
  var PICS = Object.assign({}, window.YS_PICTURES || {}, window.YA_PICTURES || {});
  var GREET = window.YA_GREET, NUMS = window.YA_NUMBERS, FRAMES = window.YA_FRAMES, CLUES = window.YA_CLUES, WARM = window.YA_WARM, ACTS = window.YA_ACTS;

  /* ---------- settings and practice memory (this browser only) ---------- */
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null || typeof v !== typeof d || Array.isArray(v) !== Array.isArray(d) ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var lang = load('akshar-lang', 'es'); if (typeof lang !== 'string') lang = 'es';
  try { var old = localStorage.getItem('akshar-lang'); if (old && old.charAt(0) !== '"') lang = old; } catch (e) {}
  if (!LANGS.some(function (l) { return l.id === lang; })) lang = 'es';
  var S = load('akshar-settings', { script: false, mic: false, phase: 0 });
  var MEM = load('akshar-mem', {}); /* MEM[lang] = { sessions: n, words: { en: [box, dueSession] } } */
  function M() { var m = MEM[lang]; if (!m || typeof m !== 'object') m = MEM[lang] = {}; ['words', 'greet', 'nums', 'acts'].forEach(function (k) { if (!m[k] || typeof m[k] !== 'object') m[k] = {}; }); if (!m.sessions) m.sessions = 0; if (!Array.isArray(m.days)) m.days = []; if (!m.frames) m.frames = 0; return m; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function touchDay() { var m = M(), t = today(); if (m.days.indexOf(t) < 0) { m.days.push(t); if (m.days.length > 400) m.days.shift(); } save('akshar-mem', MEM); }
  function tally(kind, key) { var m = M(); m[kind][key] = (m[kind][key] || 0) + 1; touchDay(); }
  function saveLang() { try { localStorage.setItem('akshar-lang', lang); } catch (e) {} }

  /* ---------- helpers ---------- */
  function L() { return LANGS.filter(function (l) { return l.id === lang; })[0]; }
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return a[rnd(a.length)]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hasPic(w) { return (w.pic && PICS[w.pic]) || w.emo; }
  function pic(w) { return w.pic && PICS[w.pic] ? '<svg viewBox="0 0 64 64" role="img" aria-label="' + esc(w.en) + '">' + PICS[w.pic] + '</svg>' : w.emo ? '<span class="emo" role="img" aria-label="' + esc(w.en) + '">' + w.emo + '</span>' : '<div class="nopic" aria-hidden="true">' + esc(w.en) + '</div>'; }
  function picSmall(w) { return w.pic && PICS[w.pic] ? '<svg viewBox="0 0 64 64" aria-hidden="true">' + PICS[w.pic] + '</svg>' : '<span class="emo" aria-hidden="true">' + (w.emo || '') + '</span>'; }
  function nouns(groups) { return WORDS.filter(function (w) { return w[lang] && hasPic(w) && groups.indexOf(w.g) >= 0 && !(lang === 'es' && !w.esArt); }); }
  function phase() { if (S.phase >= 1 && S.phase <= 4) return S.phase; var n = M().sessions; return n < 8 ? 1 : n < 20 ? 2 : n < 35 ? 3 : 4; }
  /* How a word or phrase is shown: the English-letter hint first; the written word only if a grown-up turns it on. */
  function shown(pair, en, big) {
    return '<div class="' + (big ? 'bigsay' : 'sayw') + '">' + esc(pair[1]) + '</div>' +
      (S.script ? '<div class="' + (big ? 'bigscript' : 'script') + '" lang="' + lang + '">' + esc(pair[0]) + '</div>' : '') +
      (en ? '<div class="' + (big ? 'bigen' : 'e') + '">' + esc(en) + '</div>' : '');
  }

  /* ---------- one thing at a time ----------
     Every timer goes through later(), so leaving a game, changing tab or changing language really ends it. */
  var timers = [], speech = 0, live = null, stopRec = null;
  function later(fn, ms) { var t = setTimeout(function () { timers.splice(timers.indexOf(t), 1); fn(); settle(); }, ms); timers.push(t); }
  function endAll() { timers.forEach(clearTimeout); timers = []; speech++; try { speechSynthesis.cancel(); } catch (e) {} if (stopRec) { var f = stopRec; stopRec = null; f(); } }
  /* Start something in one place: whatever was running ends, and an old game elsewhere is cleared. */
  function begin(el) { endAll(); if (live && el && live.contains(el)) return; if (live && live !== el) live.innerHTML = ''; live = el; }
  /* When a round is redrawn, the button that had the keyboard focus is gone: put the focus on the new round. */
  function settle() { if (live && document.activeElement === document.body) { var b = live.querySelector('#g-hear, #a-hear, #tt-hear, #t-next, .primary, button'); if (b) b.focus({ preventScroll: true }); } }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || document.body.contains(b)) return;
    if (document.activeElement !== document.body) return;
    var sel = b.id ? '#' + b.id : ''; ['data-g', 'data-p'].forEach(function (a) { if (!sel && b.hasAttribute(a)) sel = 'button[' + a + '="' + b.getAttribute(a) + '"]'; });
    var n = sel && document.querySelector('main section:not([hidden]) ' + sel); if (n) n.focus({ preventScroll: true }); else settle();
  });

  /* ---------- voice ---------- */
  var waited = false;
  function noVoice() { return !voiceFor() && (voices.length > 0 || waited); }
  /* With no voice on the device, the listening games show the word in English letters for the grown-up to say. */
  function readAloud(t) { return noVoice() ? '<p class="note">Grown-up, read this aloud: <strong>' + esc(t) + '</strong></p>' : ''; }
  var voices = [];
  function voiceFor() {
    var l = L(), code = l.voice;
    var mine = voices.filter(function (v) { return v.lang && v.lang.toLowerCase().replace('_', '-').indexOf(code) === 0; });
    if (l.prefer) for (var i = 0; i < l.prefer.length; i++) { var p = l.prefer[i].toLowerCase(); var f = mine.filter(function (v) { return v.lang.toLowerCase().replace('_', '-') === p; })[0]; if (f) return f; }
    return mine[0] || null;
  }
  function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } voiceNote(); }
  function voiceNote() { var ok = !!voiceFor(); $('voicenote').hidden = !noVoice(); $('vtext').textContent = 'This device has no ' + L().name + ' voice yet.'; $('fixlang').textContent = L().name; if (ok) $('fixbox').hidden = true; }
  function say(text, rate, done) {
    var me = speech, next = function () { if (done && me === speech) done(); };
    var v = voiceFor(); if (!v) { if (done) later(next, 600); return; }
    try { var u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate || 0.8; if (done) u.onend = next; speechSynthesis.speak(u); } catch (e) { next(); }
  }
  function hush() { speech++; try { speechSynthesis.cancel(); } catch (e) {} }
  function sayNow(text, rate, done) { hush(); say(text, rate, done); }
  function sayList(list, gapMs) { hush(); var i = 0, me = speech; (function next() { if (i >= list.length || me !== speech) return; say(list[i++], 0.7, function () { later(next, gapMs || 350); }); })(); }

  /* ---------- microphone: record 5 seconds, play back once, keep nothing ---------- */
  function recButton(id) { return S.mic && window.MediaRecorder && navigator.mediaDevices ? '<button type="button" class="rec" id="' + id + '">🎙️ Say it and hear yourself</button>' : ''; }
  function wireRec(id) {
    var b = $(id); if (!b) return;
    b.onclick = function () {
      if (stopRec) { var f = stopRec; stopRec = null; f(); }
      b.disabled = true;
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        var chunks = [], r, left = 5, gone = false, a = null, t = null;
        stopRec = function () { gone = true; b.disabled = false; b.textContent = '🎙️ Say it and hear yourself'; clearInterval(t); stream.getTracks().forEach(function (x) { x.stop(); }); if (r && r.state === 'recording') r.stop(); if (a) a.pause(); };
        if (!document.body.contains(b) || !b.offsetParent) { stopRec(); stopRec = null; return; }
        try { r = new MediaRecorder(stream); } catch (e) { stream.getTracks().forEach(function (t) { t.stop(); }); throw e; }
        r.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        r.onstop = function () {
          stream.getTracks().forEach(function (t) { t.stop(); });
          if (gone) { chunks = []; return; }
          var url = URL.createObjectURL(new Blob(chunks, { type: chunks[0] ? chunks[0].type : 'audio/webm' })); chunks = [];
          a = new Audio(url); b.textContent = '🔊 Listen to yourself';
          a.onended = function () { URL.revokeObjectURL(url); b.textContent = '🎙️ Say it and hear yourself'; b.disabled = false; };
          a.play().catch(function () { URL.revokeObjectURL(url); b.textContent = '🎙️ Say it and hear yourself'; b.disabled = false; });
        };
        try { r.start(); } catch (e) { stream.getTracks().forEach(function (t) { t.stop(); }); throw e; }
        b.textContent = '🔴 Speak now… ' + left;
        t = setInterval(function () { left--; if (left > 0) b.textContent = '🔴 Speak now… ' + left; else { clearInterval(t); r.stop(); } }, 1000);
      }).catch(function () { b.disabled = false; b.textContent = 'The microphone is not allowed on this device'; });
    };
  }

  /* ---------- spaced practice: words come back after 1, 2, 4 and 8 sessions ---------- */
  var GAPS = [1, 2, 4, 8, 16];
  function practiseWords(n, groups) {
    var m = M(), now = m.sessions, pool = nouns(groups || [0, 1, 2, 4, 5, 8, 9, 10]);
    var due = shuffle(pool.filter(function (w) { var r = m.words[w.en]; return r && r[1] <= now; }));
    var fresh = pool.filter(function (w) { return !m.words[w.en]; });
    var out = due.slice(0, Math.min(due.length, n - Math.min(2, fresh.length)));
    for (var i = 0; out.length < n && i < fresh.length; i++) out.push(fresh[i]);
    out = out.concat(shuffle(pool.filter(function (w) { return out.indexOf(w) < 0; }))).slice(0, n);
    return shuffle(out);
  }
  function mark(w, firstTry) { var m = M(), r = m.words[w.en] || [0, 0, 0, 0]; var box = firstTry ? Math.min(r[0] + 1, GAPS.length - 1) : 0; m.words[w.en] = [box, m.sessions + GAPS[box], (r[2] || 0) + 1, (r[3] || 0) + (firstTry ? 1 : 0)]; touchDay(); }

  /* ---------- small games, each made fresh each time ---------- */
  /* Hear and tap: the device says a word, the child taps its picture, then acts it out. */
  function gameHearTap(el, words, done) {
    begin(el);
    var i = 0, tries = 0;
    function round() {
      if (i >= words.length) return done();
      var w = words[i]; tries = 0;
      var opts = shuffle([w].concat(shuffle(nouns([0, 1, 2, 4, 5, 8, 9, 10]).filter(function (x) { return x !== w; })).slice(0, 2)));
      el.innerHTML = '<div class="card big" style="text-align:center"><div class="e">Listen, then tap the picture</div>' + readAloud(w[lang][1]) + '<div class="row center"><button type="button" class="primary big" id="g-hear">🔊 Hear it again</button></div></div>' +
        '<p id="msg" role="status"></p><div class="opts">' + opts.map(function (o) { return '<button type="button" data-en="' + esc(o.en) + '" aria-label="' + esc(o.en) + '">' + pic(o) + '</button>'; }).join('') + '</div>' +
        '<p class="soft" style="text-align:center">Word ' + (i + 1) + ' of ' + words.length + '</p>';
      $('g-hear').onclick = function () { sayNow(w[lang][0]); };
      Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function (b) {
        b.onclick = function () {
          if (b.dataset.en === w.en) {
            b.className = 'ok'; mark(w, tries === 0);
            $('msg').innerHTML = 'Yes! ' + esc(w[lang][1]) + ' is ' + esc(w.en) + '.' + (ACTS[w.en] ? '<br><span class="act">Now do it: ' + esc(ACTS[w.en]) + ' Say it as you go.</span>' : '');
            el.querySelectorAll('.opts button').forEach(function (x) { x.disabled = true; });
            sayNow(w[lang][0]); i++; later(round, 3200);
          } else { tries++; b.className = 'try'; b.disabled = true; $('msg').textContent = 'Nearly. Listen again.'; sayNow(w[lang][0], 0.7); }
        };
      });
      sayNow(w[lang][0]);
    }
    round();
  }
  /* How many? A random pile of one picture; the child counts and taps the number, then hears it said. */
  function gameHowMany(el, rounds, max, done) {
    begin(el);
    var i = 0, items = nouns([0, 1, 2]).filter(function (w) { return !w.esMass; });
    function round() {
      if (i >= rounds) return done();
      var n = 1 + rnd(max), w = pick(items), nw = NUMS[lang][n], hm = lang === 'es' && w.esArt === 'la' ? ['¿Cuántas hay?', 'KWAHN-tahs eye?'] : window.YA_HOWMANY[lang];
      var choices = [n]; while (choices.length < 3) { var c = Math.max(1, Math.min(max, n + rnd(5) - 2)); if (choices.indexOf(c) < 0) choices.push(c); }
      choices = shuffle(choices);
      var pile = ''; for (var k = 0; k < n; k++) pile += picSmall(w);
      el.innerHTML = '<div class="card" style="text-align:center"><div class="bigsay">' + esc(hm[1]) + '</div>' + (S.script ? '<div class="bigscript" lang="' + lang + '">' + esc(hm[0]) + '</div>' : '') + '<div class="e">How many? Count them, then tap the number.</div>' +
        '<div class="count" role="img" aria-label="' + n + ' ' + esc(w.en) + '">' + pile + '</div></div><p id="msg" role="status"></p>' +
        '<div class="opts">' + choices.map(function (c) { return '<button type="button" data-n="' + c + '">' + c + '</button>'; }).join('') + '</div>';
      Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function (b) {
        b.onclick = function () {
          if (+b.dataset.n === n) { b.className = 'ok'; el.querySelectorAll('.opts button').forEach(function (x) { x.disabled = true; }); $('msg').innerHTML = esc(nw[1]) + '! Say it with me.'; sayNow(nw[0], 0.75); tally('nums', n); i++; later(round, 2600); }
          else { b.className = 'try'; b.disabled = true; $('msg').textContent = 'Count again slowly, touching each one.'; }
        };
      });
      sayNow(hm[0]);
    }
    round();
  }
  /* Hear the number: the device says a number, the child taps the digit. */
  function gameHearNumber(el, rounds, max, done) {
    begin(el);
    var i = 0;
    function round() {
      if (i >= rounds) return done();
      var n = rnd(max + 1), choices = [n];
      while (choices.length < 3) { var c = rnd(max + 1); if (choices.indexOf(c) < 0) choices.push(c); }
      choices = shuffle(choices);
      el.innerHTML = '<div class="card" style="text-align:center"><div class="e">Listen, then tap the number you hear</div>' + readAloud(NUMS[lang][n][1]) + '<div class="row center"><button type="button" class="primary big" id="g-hear">🔊 Hear it again</button></div></div><p id="msg" role="status"></p>' +
        '<div class="opts">' + choices.map(function (c) { return '<button type="button" data-n="' + c + '">' + c + '</button>'; }).join('') + '</div>';
      $('g-hear').onclick = function () { sayNow(NUMS[lang][n][0]); };
      Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function (b) {
        b.onclick = function () {
          if (+b.dataset.n === n) { b.className = 'ok'; el.querySelectorAll('.opts button').forEach(function (x) { x.disabled = true; }); $('msg').textContent = 'Yes! ' + NUMS[lang][n][1] + ' is ' + n + '.'; tally('nums', n); i++; later(round, 2000); }
          else { b.className = 'try'; b.disabled = true; $('msg').textContent = 'Listen once more.'; sayNow(NUMS[lang][n][0], 0.65); }
        };
      });
      sayNow(NUMS[lang][n][0]);
    }
    round();
  }
  /* Which greeting? Hear a greeting, tap what it means. */
  function gameGreeting(el, rounds, done) {
    begin(el);
    var i = 0;
    function round() {
      if (i >= rounds) return done();
      var g = pick(GREET), opts = shuffle([g].concat(shuffle(GREET.filter(function (x) { return x !== g; })).slice(0, 2)));
      el.innerHTML = '<div class="card" style="text-align:center"><div class="e">Listen. What does it mean?</div>' + readAloud(g[lang][1]) + '<div class="row center"><button type="button" class="primary big" id="g-hear">🔊 Hear it again</button></div></div><p id="msg" role="status"></p>' +
        '<div class="opts">' + opts.map(function (o) { return '<button type="button" data-en="' + esc(o.en) + '"><span class="ico">' + o.icon + '</span><span class="e">' + esc(o.en) + '</span></button>'; }).join('') + '</div>';
      $('g-hear').onclick = function () { sayNow(g[lang][0]); };
      Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function (b) {
        b.onclick = function () {
          if (b.dataset.en === g.en) { b.className = 'ok'; el.querySelectorAll('.opts button').forEach(function (x) { x.disabled = true; }); $('msg').textContent = 'Yes! ' + g[lang][1] + ' means ' + g.en.toLowerCase() + '. Say it back!'; sayNow(g[lang][0]); tally('greet', g.en); i++; later(round, 2600); }
          else { b.className = 'try'; b.disabled = true; $('msg').textContent = 'Listen once more.'; sayNow(g[lang][0], 0.7); }
        };
      });
      sayNow(g[lang][0]);
    }
    round();
  }
  /* Same or different? Train the ear on a sound trap. */
  function gameSameDiff(el, clue, rounds, done) {
    begin(el);
    var i = 0, a = clue.ex[0], b = clue.ex[1];
    function round() {
      if (i >= rounds) return done();
      var same = Math.random() < 0.5, first = pick([a, b]), second = same ? first : (first === a ? b : a);
      el.innerHTML = '<div class="card" style="text-align:center"><div class="e">' + esc(clue.t) + ': listen to two words. Are they the same or different?</div>' + readAloud(first[1] + ', ' + second[1]) + '<div class="row center"><button type="button" class="primary big" id="g-hear">🔊 Hear them</button></div></div><p id="msg" role="status"></p>' +
        '<div class="opts" style="grid-template-columns:1fr 1fr"><button type="button" data-v="1">🟰<span class="e">Same</span></button><button type="button" data-v="0">↔️<span class="e">Different</span></button></div>';
      function play() { sayList([first[0], second[0]], 700); }
      $('g-hear').onclick = play;
      Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function (btn) {
        btn.onclick = function () {
          var ok = (btn.dataset.v === '1') === same;
          el.querySelectorAll('.opts button').forEach(function (x) { x.disabled = true; });
          btn.className = ok ? 'ok' : 'try';
          $('msg').textContent = (ok ? 'Good ears! ' : 'Tricky one! ') + (same ? 'Both were ' + first[1] + '.' : 'First ' + first[1] + ' (' + first[2] + '), then ' + second[1] + ' (' + second[2] + ').');
          i++; later(round, 2800);
        };
      });
      play();
    }
    round();
  }


  /* Do what I say: the device says an action, the child does it, the grown-up taps Done. */
  function gameActions(el, rounds, done) {
    begin(el);
    var list = shuffle(window.YA_ACTIONS).slice(0, rounds), i = 0;
    function round() {
      if (i >= list.length) return done();
      var a = list[i], t0 = Date.now();
      el.innerHTML = '<div class="card big" style="text-align:center"><div class="e">Listen and do it! (' + (i + 1) + ' of ' + list.length + ')</div>' + readAloud(a[lang][1]) + '<div class="ico" id="a-ico" style="filter:blur(10px)">' + a.emo + '</div>' +
        '<div id="a-say" hidden>' + shown(a[lang], a.en, true) + '</div><div class="row center"><button type="button" class="primary big" id="a-hear">🔊 Say it again</button><button type="button" id="a-show">Show me</button></div>' +
        '<div class="row center"><button type="button" class="big" id="a-done">✅ Done it</button></div><p class="soft">Grown-up: do it together the first time. Then let the child do it alone, and swap: the child says it, you do it.</p></div>';
      $('a-hear').onclick = function () { sayNow(a[lang][0]); };
      $('a-show').onclick = function () { $('a-ico').style.filter = ''; $('a-say').hidden = false; };
      $('a-done').onclick = function () { if (Date.now() - t0 < 500) return; tally('acts', a.en); i++; round(); };
      sayNow(a[lang][0]);
    }
    round();
  }
  var SAFE_TOUCH = ['nose', 'ear', 'mouth', 'foot', 'head', 'hair', 'finger', 'tummy', 'knee', 'face', 'back', 'shoulder', 'arm', 'book', 'chair', 'spoon', 'ball', 'door', 'bed', 'table', 'bag', 'pillow', 'blanket', 'towel', 'pencil', 'paper', 'box'];
  /* Things a grown-up can really hand to a child in the "Give me" sentence. */
  var SAFE_GIVE = ['book', 'spoon', 'ball', 'bag', 'pillow', 'blanket', 'towel', 'pencil', 'paper', 'box', 'water', 'milk', 'apple', 'banana', 'rice', 'bread', 'mango', 'orange', 'carrot', 'potato', 'watermelon', 'juice', 'butter', 'yogurt', 'cheese', 'lemon', 'pear', 'strawberry', 'cucumber'];
  var SAFE_BRING = SAFE_TOUCH.slice(13).filter(function (x) { return ['door', 'bed', 'table'].indexOf(x) < 0; });
  /* Touch it: a "touch the ___" sentence made from body words and things in the room. */
  function gameTouch(el, rounds, done) {
    begin(el);
    /* Only things that are safe for a small hand: nothing hot, electric, sharp or breakable, and not the eye. */
    var pool = WORDS.filter(function (w) { return w[lang] && SAFE_TOUCH.indexOf(w.en) >= 0 && !(lang === 'es' && !w.esArt); });
    var list = shuffle(pool).slice(0, rounds), i = 0;
    function round() {
      if (i >= list.length) return done();
      var w = list[i], s = window.YA_TOUCH[lang](w), t0 = Date.now();
      el.innerHTML = '<div class="card big" style="text-align:center"><div class="e">Listen, then touch it for real (' + (i + 1) + ' of ' + list.length + ')</div>' + readAloud(s[1]) + '<div id="tt-pic" style="filter:blur(12px)">' + pic(w) + '</div>' +
        '<div id="tt-say" hidden>' + shown([s[0], s[1]], s[2], true) + '</div><div class="row center"><button type="button" class="primary big" id="tt-hear">🔊 Say it again</button><button type="button" id="tt-show">Show me</button></div>' +
        '<div class="row center"><button type="button" class="big" id="tt-ok">✅ Touched it</button></div></div>';
      $('tt-hear').onclick = function () { sayNow(s[0]); };
      $('tt-show').onclick = function () { $('tt-pic').style.filter = ''; $('tt-say').hidden = false; };
      $('tt-ok').onclick = function () { if (Date.now() - t0 < 500) return; mark(w, $('tt-say').hidden); i++; round(); };
      sayNow(s[0]);
    }
    round();
  }
  /* Find two: hear two words, tap both pictures in the same order. Trains listening memory. */
  function gameFindTwo(el, rounds, groups, done) {
    begin(el);
    var i = 0;
    function round() {
      if (i >= rounds) return done();
      var pool = shuffle(nouns(groups || [0, 1, 2, 4, 9, 10])), a = pool[0], b = pool[1], opts = shuffle(pool.slice(0, 6)), got = 0, miss = false;
      el.innerHTML = '<div class="card" style="text-align:center"><div class="e">Listen to two words. Tap them in the same order. (' + (i + 1) + ' of ' + rounds + ')</div>' + readAloud(a[lang][1] + ', ' + b[lang][1]) + '<div class="row center"><button type="button" class="primary big" id="g-hear">🔊 Hear them again</button></div></div><p id="msg" role="status"></p>' +
        '<div class="opts">' + opts.map(function (o) { return '<button type="button" data-en="' + esc(o.en) + '" aria-label="' + esc(o.en) + '">' + pic(o) + '</button>'; }).join('') + '</div>';
      function play() { sayList([a[lang][0], b[lang][0]], 600); }
      $('g-hear').onclick = play;
      Array.prototype.forEach.call(el.querySelectorAll('.opts button'), function (btn) {
        btn.onclick = function () {
          var want = got === 0 ? a : b;
          if (btn.dataset.en === want.en) { btn.className = 'ok'; btn.disabled = true; mark(want, !miss); got++; miss = false;
            if (got === 2) { $('msg').textContent = 'Both found! ' + a[lang][1] + ' and ' + b[lang][1] + '.'; el.querySelectorAll('.opts button').forEach(function (x) { x.disabled = true; }); i++; later(round, 2200); } else $('msg').textContent = 'Yes! Now the second word.'; }
          else { miss = true; if (btn.dataset.en === b.en) { $('msg').textContent = 'That one comes second. Listen for the first word.'; } else { btn.className = 'try'; btn.disabled = true; $('msg').textContent = 'Listen again.'; } play(); }
        };
      });
      play();
    }
    round();
  }

  /* ---------- progress, kept on this device ---------- */
  function progress(full) {
    var m = M(), all = WORDS.filter(function (w) { return w[lang]; });
    var heard = all.filter(function (w) { return m.words[w.en]; }), learned = all.filter(function (w) { var r = m.words[w.en]; return r && r[0] >= 2; }), strong = all.filter(function (w) { var r = m.words[w.en]; return r && r[0] >= 4; });
    var greet = GREET.filter(function (g) { return m.greet[g.en]; }).length, nums = Object.keys(m.nums).length, acts = Object.keys(m.acts).length;
    function bar(n, t) { var pc = t ? Math.round(100 * n / t) : 0; return '<div style="background:var(--tint);border-radius:8px;height:12px;overflow:hidden"><div style="width:' + pc + '%;height:12px;background:var(--leaf)"></div></div>'; }
    var h = '<div class="card"><h3>Progress in ' + esc(L().name) + '</h3><div class="grid stats">' +
      [['📅', m.days.length, 'days practised'], ['☀️', m.sessions, 'sessions done'], ['🧠', learned.length, 'words remembered'], ['🌟', strong.length, 'words known well'], ['👋', greet + ' of ' + GREET.length, 'greetings'], ['🔢', nums + ' of 21', 'numbers'], ['🤸', acts + ' of ' + window.YA_ACTIONS.length, 'actions done'], ['💬', m.frames, 'sentences heard']]
        .map(function (x) { return '<div class="tile" style="min-height:0"><span class="ico">' + x[0] + '</span><span class="sayw">' + x[1] + '</span><span class="e">' + x[2] + '</span></div>'; }).join('') + '</div>' +
      '<p class="soft">Words heard: ' + heard.length + ' of ' + all.length + '.</p>' + bar(learned.length, all.length);
    if (full) {
      h += '<h3>By group</h3>' + GROUPS.map(function (g, gi) { var gw = all.filter(function (w) { return w.g === gi; }), gl = gw.filter(function (w) { var r = m.words[w.en]; return r && r[0] >= 2; }); return gw.length ? '<div style="margin:6px 0"><div class="e">' + esc(g) + ': ' + gl.length + ' of ' + gw.length + '</div>' + bar(gl.length, gw.length) + '</div>' : ''; }).join('');
      var hard = all.filter(function (w) { var r = m.words[w.en]; return r && r[2] >= 2 && r[3] / r[2] < 0.5; });
      if (hard.length) h += '<p class="soft">Words to practise more: ' + hard.slice(0, 12).map(function (w) { return esc(w[lang][1]) + ' (' + esc(w.en) + ')'; }).join(', ') + '.</p>';
    }
    if (learned.length) h += '<h3>Sticker book</h3><div class="stickers">' + learned.map(function (w) { return '<span title="' + esc(w.en) + '">' + picSmall(w) + '</span>'; }).join('') + '</div>';
    else h += '<p class="soft">Stickers appear here as words are remembered.</p>';
    return h + '<p class="soft">Saved on this device only. It is not sent anywhere.</p></div>';
  }

  /* ---------- cards ---------- */
  function warmCard() {
    var list = lang === 'es' ? WARM.es : lang === 'gu' ? WARM.gu : WARM.ind, w = pick(list);
    return { html: '<div class="card"><h3>Warm-up: ' + esc(w.t) + '</h3><p>' + esc(w.d) + '</p><div class="row">' + w.play.map(function (p, i) { return '<button type="button" class="wplay" data-i="' + i + '">🔊 ' + (S.script || lang === 'es' ? esc(p) : 'Sound ' + (i + 1)) + '</button>'; }).join('') + '<button type="button" class="primary" id="wall">Play all</button></div></div>',
      wire: function () { Array.prototype.forEach.call(document.querySelectorAll('.wplay'), function (b) { b.onclick = function () { sayNow(w.play[+b.dataset.i], 0.6); }; }); $('wall').onclick = function () { sayList(w.play, 500); }; } };
  }
  function greetCard(g, id) {
    return '<div class="card big" style="text-align:center"><div class="ico">' + g.icon + '</div>' + shown(g[lang], g.en, true) +
      '<div class="act">Use it every day: ' + esc(g.when) + '</div><div class="row center"><button type="button" class="primary" id="' + id + '-h">🔊 Listen</button>' + recButton(id + '-r') + '</div><p class="soft">Call and response: the grown-up says it, the child says it back, then swap.</p></div>';
  }
  function clueCard(c, id) {
    return '<div class="card"><h3>Sound clue: ' + esc(c.t) + '</h3><p>' + esc(c.d) + '</p><div class="row">' +
      c.ex.map(function (x, i) { return '<button type="button" id="' + id + '-' + i + '">🔊 ' + esc(x[1]) + ' <span class="e">(' + esc(x[2]) + ')</span>' + (S.script ? ' <span lang="' + lang + '">' + esc(x[0]) + '</span>' : '') + '</button>'; }).join('') + '</div></div>';
  }
  function wireClue(c, id) { c.ex.forEach(function (x, i) { var b = $(id + '-' + i); if (b) b.onclick = function () { sayNow(x[0], 0.65); }; }); }
  function frameSentence(f) {
    var pool = nouns(f.groups).filter(function (w) { return w.en !== 'sweets' && !(f.id === 'where' && w.en === 'hair'); });
    if (f.id === 'give') pool = pool.filter(function (w) { return SAFE_GIVE.indexOf(w.en) >= 0; });
    if (f.two) { var a = pick(pool), b = pick(pool.filter(function (x) { return x !== a; })); return { s: f[lang](a, b), pics: [a, b] }; }
    var w = pick(pool); return { s: f[lang](w), pics: [w] };
  }
  function frameCard(f, id) {
    var r = frameSentence(f);
    return { html: '<div class="card big" style="text-align:center"><div class="e">Sentence frame: ' + esc(f.en) + '</div><div class="row center">' + r.pics.map(pic).join('') + '</div>' + shown([r.s[0], r.s[1]], r.s[2], true) +
      '<div class="row center"><button type="button" class="primary" id="' + id + '-h">🔊 Listen</button><button type="button" id="' + id + '-n">Another one</button>' + recButton(id + '-r') + '</div>' +
      '<p class="soft">' + (f.id === 'give' ? 'Grown-up: put two real things on the table. When the child asks with the sentence, hand it over. If they ask for the wrong one, say "' + esc(window.YA_NOT[lang][1]) + '" (not that one) and smile.' : f.id === 'where' ? 'Grown-up: hide the real thing or point to a body part. Ask the question; the child points or fetches it.' : f.id === 'or' ? 'Grown-up: hold one in each hand and ask. The child answers with one word.' : 'Grown-up: hold up a real one and say the sentence together.') + '</p></div>', s: r.s };
  }

  /* ---------- Today: a 10-minute session that grows with the phase ---------- */
  var PHASES = [
    { n: 1, t: 'Sounds and greetings', w: 'Weeks 1 to 2', d: 'Get used to the music of the language. Silly sound warm-ups, a few sound clues, and greetings used at the same moment every day.' },
    { n: 2, t: 'Things and numbers', w: 'Weeks 3 to 5', d: 'Words for things the child can touch, 6 to 8 at a time, and numbers 0 to 20 used for counting real things.' },
    { n: 3, t: 'Little sentences', w: 'Weeks 6 to 9', d: 'Ready-made sentence frames: This is ___, Give me ___, Where is ___?, ___ or ___?, and Not that one.' },
    { n: 4, t: 'Every day, in play', w: 'Week 10 and after', d: 'A daily language window, shows and songs in the language, and role-play where the child is the shopkeeper or the teacher.' }
  ];
  function viewToday() {
    var el = $('v-today'), p = phase(), m = M();
    el.innerHTML = '<div class="card hero"><h2>Today\'s 10 minutes</h2><p>' + esc(L().name) + ' · Step ' + p + ': ' + esc(PHASES[p - 1].t) + '</p>' +
      '<p class="soft">Short and every day works better than long and once a week. Do it together: a grown-up and child side by side.</p>' +
      '<div class="row center"><button type="button" class="primary big" id="t-go">Start</button></div><p class="soft">Each day mixes different games, picked fresh.</p></div><div id="t-stage"></div><div id="t-prog">' + progress(false) + '</div>';
    $('t-go').onclick = function () { runSession(); };
  }
  /* Stop, Back to Today and the phone's back button all do the same thing. */
  function leaveSession() { if (nav && nav.is('session')) { history.back(); return; } begin(null); viewToday(); $('t-go').focus({ preventScroll: true }); }
  function runSession() {
    begin($('t-stage')); if (nav) nav.visit('session');
    var p = phase(), stage = $('t-stage'), steps = [], m = M();
    var gIdx = m.sessions % GREET.length;
    steps.push({ t: 'Warm-up', run: function (el, next) { var c = warmCard(); el.innerHTML = c.html + nextBtn(); c.wire(); wireNext(next); } });
    steps.push({ t: 'Greeting', run: function (el, next) {
      var g = GREET[gIdx], g2 = GREET[(gIdx + 1) % GREET.length];
      el.innerHTML = greetCard(g, 'sg1') + (p > 1 ? greetCard(g2, 'sg2') : '') + nextBtn();
      $('sg1-h').onclick = function () { sayNow(g[lang][0]); }; wireRec('sg1-r');
      if (p > 1) { $('sg2-h').onclick = function () { sayNow(g2[lang][0]); }; wireRec('sg2-r'); }
      sayNow(g[lang][0]); wireNext(next);
    } });
    /* The rest of today's session is picked at random from the games that fit this step, so no two days are the same. */
    var pool = [{ t: 'Which greeting?', run: function (el, next) { gameGreeting(el, 3, next); } }];
    var pc = CLUES[lang].filter(function (x) { return x.pair; });
    if (p <= 2 && pc.length) pool.push({ t: 'Same or different?', run: function (el, next) { gameSameDiff(el, pick(pc), 3, next); } });
    if (p === 1) { var c = pick(CLUES[lang]); pool.push({ t: 'Sound clue', run: function (el, next) { el.innerHTML = clueCard(c, 'sc') + nextBtn(); wireClue(c, 'sc'); wireNext(next); } }); }
    pool.push({ t: 'Do what I say', run: function (el, next) { gameActions(el, p === 1 ? 3 : 4, next); } });
    if (p >= 2) {
      pool.push({ t: 'Hear and tap', run: function (el, next) { gameHearTap(el, practiseWords(5), next); } });
      pool.push({ t: 'How many?', run: function (el, next) { gameHowMany(el, 3, m.sessions < 14 ? 10 : 20, next); } });
      pool.push({ t: 'Hear the number', run: function (el, next) { gameHearNumber(el, 3, m.sessions < 14 ? 10 : 20, next); } });
      pool.push({ t: 'Touch it', run: function (el, next) { gameTouch(el, 4, next); } });
      pool.push({ t: 'Find two', run: function (el, next) { gameFindTwo(el, 2, null, next); } });
    }
    var take = p === 1 ? 3 : 4, chosen = shuffle(pool).slice(0, take);
    if (p >= 2 && !chosen.some(function (x) { return x.t === 'Hear and tap'; })) chosen[0] = pool.filter(function (x) { return x.t === 'Hear and tap'; })[0];
    chosen.forEach(function (x) { steps.push(x); });
    if (p >= 3) {
      var fr = shuffle(FRAMES).slice(0, 2);
      steps.push({ t: 'Little sentences', run: function (el, next) {
        var a = frameCard(fr[0], 'f1'), b = frameCard(fr[1], 'f2'); el.innerHTML = a.html + b.html + nextBtn();
        wireFrame(fr[0], 'f1', a.s); wireFrame(fr[1], 'f2', b.s); sayNow(a.s[0]); M().frames += 2; touchDay(); wireNext(next);
      } });
    }
    if (p >= 4) steps.push({ t: 'Language window', run: function (el, next) { el.innerHTML = '<div class="card"><h3>Today\'s language window</h3><p>Pick one everyday moment, such as the car ride, brushing teeth or tidying up after dinner, and use only ' + esc(L().name) + ' greetings, words and sentences for those few minutes. Same moment every day.</p><p class="soft">Ideas: count the stairs, ask "' + esc(FRAMES[2][lang](pick(nouns([0])))[1]) + '", or play shop with snacks.</p></div>' + nextBtn(); wireNext(next); } });
    var i = 0;
    function show() {
      if (i >= steps.length) {
        m.sessions++; touchDay();
        stage.innerHTML = '<div class="card hero"><div style="font-size:2.6rem">🌟</div><h2>All done for today!</h2><p>Same time tomorrow. Use today\'s greeting for real, at least once, before bedtime.</p><div class="row center"><button type="button" class="primary" id="t-again">Back to Today</button></div></div>';
        $('t-again').onclick = leaveSession; return;
      }
      var dots = steps.map(function (s, k) { return '<span class="' + (k < i ? 'done' : k === i ? 'on' : '') + '" title="' + esc(s.t) + '"></span>'; }).join('');
      stage.innerHTML = '<div class="dots" aria-label="Step ' + (i + 1) + ' of ' + steps.length + '">' + dots + '</div><h2 style="text-align:center">' + esc(steps[i].t) + '</h2><div id="t-step"></div><div class="row between"><button type="button" id="t-stop">Stop for today</button></div>';
      $('t-stop').onclick = leaveSession;
      endAll(); steps[i].run($('t-step'), function () { i++; show(); try { $('t-stage').scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {} });
    }
    $('t-go').closest('.card').hidden = true; $('t-prog').hidden = true; show();
  }
  function nextBtn() { return '<div class="row center"><button type="button" class="primary big" id="t-next">Next</button></div>'; }
  function wireNext(next) { $('t-next').onclick = function () { try { speechSynthesis.cancel(); } catch (e) {} next(); }; }
  function wireFrame(f, id, s) {
    $(id + '-h').onclick = function () { sayNow(s[0]); M().frames++; touchDay(); };
    $(id + '-n').onclick = function () { var c = frameCard(f, id), box = $(id + '-h').closest('.card'), tmp = document.createElement('div'); tmp.innerHTML = c.html; box.replaceWith(tmp.firstChild); wireFrame(f, id, c.s); sayNow(c.s[0]); };
    wireRec(id + '-r');
  }

  /* ---------- Hello and sounds ---------- */
  function viewHello() {
    if (live && $('v-hello').contains(live)) begin(null);
    var el = $('v-hello');
    el.innerHTML = '<h2>Greetings</h2><p class="soft">Lock in one phrase per moment of the day. Tap to hear.</p><div class="grid">' +
      GREET.map(function (g, i) { return '<button type="button" class="tile" data-i="' + i + '"><span class="ico">' + g.icon + '</span>' + shown(g[lang], g.en) + '</button>'; }).join('') + '</div>' +
      '<div class="row"><button type="button" class="primary" id="h-game">Play: which greeting?</button></div><div id="h-stage"></div>' +
      '<h2>Sound clues</h2><p class="soft">Just the few sounds that English does not have. No alphabet to learn.</p><div id="h-clues"></div>' +
      '<h2>Warm-ups</h2><div id="h-warm"></div>';
    Array.prototype.forEach.call(el.querySelectorAll('.tile'), function (b) { b.onclick = function () { begin($('h-stage')); var g = GREET[+b.dataset.i]; $('h-stage').innerHTML = greetCard(g, 'hg'); $('hg-h').onclick = function () { sayNow(g[lang][0]); }; wireRec('hg-r'); sayNow(g[lang][0]); try { $('h-stage').scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }; });
    $('h-game').onclick = function () { gameGreeting($('h-stage'), 5, function () { $('h-stage').innerHTML = '<p class="card" style="text-align:center">Well done! 🌟</p>'; }); };
    $('h-clues').innerHTML = CLUES[lang].map(function (c, i) { return clueCard(c, 'hc' + i) + (c.pair ? '<div class="row"><button type="button" id="hcp' + i + '">Play: same or different?</button></div><div id="hcs' + i + '"></div>' : ''); }).join('');
    CLUES[lang].forEach(function (c, i) { wireClue(c, 'hc' + i); var b = $('hcp' + i); if (b) b.onclick = function () { gameSameDiff($('hcs' + i), c, 5, function () { $('hcs' + i).innerHTML = '<p class="card" style="text-align:center">Good ears! 👂</p>'; }); }; });
    var w = warmCard(); $('h-warm').innerHTML = w.html + '<div class="row"><button type="button" id="h-wnew">Another warm-up</button></div>'; w.wire(); $('h-wnew').onclick = viewHello;
  }

  /* ---------- Things and numbers ---------- */
  var grp = 0;
  function viewThings() {
    if (live && $('v-things').contains(live)) begin(null);
    var el = $('v-things'), gi = grp, list = WORDS.filter(function (w) { return w.g === gi && w[lang]; });
    el.innerHTML = '<h2>Things around you</h2><p class="soft">Pick a room or a group. Learn 6 to 8 at a time, with the real thing in your hand when you can.</p>' +
      '<div class="row">' + GROUPS.map(function (g, i) { return '<button type="button" class="gbtn" data-g="' + i + '" aria-pressed="' + (i === gi) + '">' + esc(g) + '</button>'; }).join('') + '</div>' +
      '<div class="row"><button type="button" class="primary" id="th-game">Play: hear and tap</button><button type="button" id="th-two">Play: find two</button><button type="button" id="th-touch">Play: touch it</button></div><div id="th-stage"></div><div class="grid">' +
      list.map(function (w) { return '<button type="button" class="tile" data-en="' + esc(w.en) + '">' + pic(w) + shown(w[lang], w.en) + '</button>'; }).join('') + '</div>' +
      '<h2>Numbers 0 to 20</h2><p class="soft">Count real things: stairs, grapes, toys. Ask "how many?" about small piles, not just counting in order.</p>' +
      '<div class="row"><button type="button" class="primary" id="n-count">Play: how many?</button><button type="button" id="n-hear">Play: hear the number</button><button type="button" id="n-chant">Counting chant</button></div><div id="n-stage"></div><div class="grid">' +
      NUMS[lang].map(function (x, n) { return '<button type="button" class="tile nb" data-n="' + n + '"><span class="ico" style="font-weight:800">' + n + '</span>' + shown(x, '') + '</button>'; }).join('') + '</div>';
    Array.prototype.forEach.call(el.querySelectorAll('.gbtn'), function (b) { b.onclick = function () { grp = +b.dataset.g; viewThings(); }; });
    Array.prototype.forEach.call(el.querySelectorAll('.tile[data-en]'), function (b) {
      b.onclick = function () { begin($('th-stage')); var w = WORDS.filter(function (x) { return x.en === b.dataset.en; })[0];
        $('th-stage').innerHTML = '<div class="card big" style="text-align:center">' + pic(w) + shown(w[lang], w.en, true) + (ACTS[w.en] ? '<div class="act">Act it out: ' + esc(ACTS[w.en]) + '</div>' : '') + '<div class="row center"><button type="button" class="primary" id="tw-h">🔊 Listen</button>' + recButton('tw-r') + '</div>' + (SAFE_BRING.indexOf(w.en) >= 0 ? '<p class="soft">Grown-up game: "Bring me the ___" or the Mystery bag (the child feels a real thing in a bag and names it).</p>' : '') + '</div>';
        $('tw-h').onclick = function () { sayNow(w[lang][0]); }; wireRec('tw-r'); sayNow(w[lang][0]); try { $('th-stage').scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} };
    });
    $('th-game').onclick = function () { gameHearTap($('th-stage'), practiseWords(5, hasPicGroup(gi) ? [gi] : null), function () { $('th-stage').innerHTML = '<p class="card" style="text-align:center">Well done! 🌟 Words you found hard will come back next time.</p>'; }); };
    $('th-two').onclick = function () { gameFindTwo($('th-stage'), 3, hasPicGroup(gi) && nouns([gi]).length >= 6 ? [gi] : null, function () { $('th-stage').innerHTML = '<p class="card" style="text-align:center">Super listening! 👂</p>'; }); };
    $('th-touch').onclick = function () { gameTouch($('th-stage'), 5, function () { $('th-stage').innerHTML = '<p class="card" style="text-align:center">Great touching! 🌟</p>'; }); };
    Array.prototype.forEach.call(el.querySelectorAll('.nb'), function (b) { b.onclick = function () { sayNow(NUMS[lang][+b.dataset.n][0], 0.75); }; });
    $('n-count').onclick = function () { gameHowMany($('n-stage'), 5, 10, function () { $('n-stage').innerHTML = '<p class="card" style="text-align:center">Great counting! 🌟</p>'; }); };
    $('n-hear').onclick = function () { gameHearNumber($('n-stage'), 5, 20, function () { $('n-stage').innerHTML = '<p class="card" style="text-align:center">Great listening! 👂</p>'; }); };
    $('n-chant').onclick = function () { chant(NUMS[lang].slice(1, 11).map(function (x) { return x[0]; })); };
  }
  function hasPicGroup(g) { return nouns([g]).length >= 3; }
  /* Counting chant: a clap beat with each number on the beat. Songs and rhythm help words stick. */
  function chant(words) {
    endAll();
    var ctx, i = 0, me = speech; try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
    function clap() { if (!ctx) return; var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 220; g.gain.setValueAtTime(0.25, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12); o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.13); }
    (function next() { if (me !== speech || i >= words.length) { if (ctx) ctx.close(); return; } clap(); say(words[i++], 0.85, function () { later(next, 250); }); })();
  }

  /* ---------- Talk: sentence frames ---------- */
  function viewTalk() {
    var el = $('v-talk'), not = window.YA_NOT[lang];
    el.innerHTML = '<h2>Little sentences</h2><p class="soft">Ready-made chunks: say the whole sentence and swap in a new word. No grammar rules to learn: the right form comes with the chunk.</p>' +
      FRAMES.map(function (f, i) { return '<div id="tk' + i + '"></div>'; }).join('') +
      '<h2>Action words</h2><p class="soft">Say it, do it, then swap: the child gives the orders.</p><div class="row"><button type="button" class="primary" id="tk-act">Play: do what I say</button></div><div id="tk-stage"></div><div class="grid">' +
      window.YA_ACTIONS.map(function (a, i) { return '<button type="button" class="tile ak" data-i="' + i + '"><span class="ico">' + a.emo + '</span>' + shown(a[lang], a.en) + '</button>'; }).join('') + '</div>' +
      '<div class="card big" style="text-align:center"><div class="e">Handy chunk: Not that one</div>' + shown(not, 'Not that one.', true) + '<div class="row center"><button type="button" class="primary" id="tk-not">🔊 Listen</button></div></div>';
    FRAMES.forEach(function (f, i) { var c = frameCard(f, 'tf' + i); $('tk' + i).innerHTML = c.html; wireFrame(f, 'tf' + i, c.s); });
    $('tk-not').onclick = function () { sayNow(not[0]); };
    $('tk-act').onclick = function () { gameActions($('tk-stage'), 5, function () { $('tk-stage').innerHTML = '<p class="card" style="text-align:center">Great moves! 🌟</p>'; }); };
    Array.prototype.forEach.call(el.querySelectorAll('.ak'), function (b) { b.onclick = function () { var a = window.YA_ACTIONS[+b.dataset.i]; sayNow(a[lang][0]); tally('acts', a.en); }; });
  }

  /* ---------- Grown-ups ---------- */
  function viewGrown() {
    var el = $('v-grown'), p = phase();
    el.innerHTML = '<h2>For grown-ups</h2>' + progress(true) +
      '<div class="card"><h3>How Akshar teaches</h3><ul class="list"><li><strong>Ears first.</strong> The child hears and says every word before seeing it written. Spelling is hidden unless you turn it on, so English reading habits do not change the sounds.</li><li><strong>Little and often.</strong> 10 minutes a day usually works better than one long weekend lesson.</li><li><strong>Do it together.</strong> Young children often learn better with a grown-up beside them than from a screen alone. Say the words, play the games, act things out.</li><li><strong>Actions, not translation.</strong> Most words have an action to do.</li><li><strong>Words come back.</strong> Words the child found hard come back in the next session; easy ones come back later.</li><li><strong>Chunks before rules.</strong> Sentences are learned whole, and the child swaps in new words.</li></ul></div>' +
      '<h3>The four steps</h3><p class="soft">Akshar moves to the next step by itself as sessions are done. You can choose a step yourself.</p><div class="phase">' +
      PHASES.map(function (x) { return '<button type="button" class="ph" data-p="' + x.n + '" aria-pressed="' + (x.n === p) + '"><strong>Step ' + x.n + ': ' + esc(x.t) + '</strong><span class="e">' + esc(x.w) + '</span><br><span class="e">' + esc(x.d) + '</span></button>'; }).join('') + '</div>' +
      '<div class="row"><button type="button" id="ph-auto" aria-pressed="' + !S.phase + '">Let Akshar choose the step</button></div>' +
      '<div class="card"><h3>Ideas for real life (step 4 and any time)</h3><ul class="list">' +
      '<li><strong>Language window:</strong> one daily moment (car ride, brushing teeth, tidying up) where you use only the new language.</li>' +
      '<li><strong>Bring me the ___:</strong> name a safe thing in the room; the child fetches it.</li>' +
      '<li><strong>Mystery bag:</strong> put a real, safe thing in a bag; the child feels it and names it.</li>' +
      '<li><strong>Shop:</strong> the child is the shopkeeper. Buy snacks with "Give me ___" and numbers.</li>' +
      '<li><strong>Child as teacher:</strong> let your child teach you a word. Get it a little wrong so they can fix it.</li>' +
      '<li><strong>Shows and songs:</strong> pick a cartoon your child already knows and switch the audio to the new language for 10 minutes. The story they know helps them understand.</li>' +
      '<li><strong>Family:</strong> ask grandparents and relatives to speak the language on calls.</li></ul></div>' +
      '<div class="card"><h3>About the words</h3><p class="soft">The words and sentences were written by AI agents and are not yet checked by a speaker of each language. If something sounds wrong to your family, please tell us: hello@yaanstep.com.</p></div>' +
      '<div class="card"><h3>Settings</h3>' +
      '<div class="row"><button type="button" id="st-script" aria-pressed="' + !!S.script + '">Show the written word</button><span class="e">Off by default. Turn it on for grown-ups who want to see the spelling.</span></div>' +
      '<div class="row"><button type="button" id="st-mic" aria-pressed="' + !!S.mic + '">Let the child record and hear themselves</button><span class="e">Uses the microphone. Each recording is 5 seconds, plays back once and is thrown away. Nothing is saved or sent.</span></div>' +
      '<div class="note" id="mic-ask" hidden><label>For grown-ups: what is <span id="mic-q"></span>? <input id="mic-a" type="number" inputmode="numeric" style="width:5em;min-height:44px;font:inherit;border:1px solid var(--line);border-radius:10px;padding:4px 8px"></label> <button type="button" id="mic-ok">Turn on</button> <span id="mic-no" role="status"></span></div><div class="row"><button type="button" id="st-reset">Start this language again</button><span class="e">Clears the sessions and practice words for ' + esc(L().name) + ' on this device.</span></div></div>';
    Array.prototype.forEach.call(el.querySelectorAll('.ph'), function (b) { b.onclick = function () { S.phase = +b.dataset.p; save('akshar-settings', S); viewGrown(); viewToday(); }; });
    $('ph-auto').onclick = function () { S.phase = 0; save('akshar-settings', S); viewGrown(); viewToday(); };
    $('st-script').onclick = function () { S.script = !S.script; save('akshar-settings', S); renderAll(); go('grown'); };
    $('st-mic').onclick = function () {
      if (S.mic) { S.mic = false; save('akshar-settings', S); renderAll(); go('grown'); $('st-mic').focus(); return; }
      /* a small sum, so a young child does not switch the microphone on by tapping */
      var a = 6 + rnd(4), b = 6 + rnd(4); $('mic-q').textContent = a + ' × ' + b; $('mic-a').value = ''; $('mic-no').textContent = ''; $('mic-ask').hidden = false; $('mic-a').focus();
      $('mic-ok').onclick = function () { if (+$('mic-a').value === a * b) { S.mic = true; save('akshar-settings', S); renderAll(); go('grown'); $('st-mic').focus(); } else $('mic-no').textContent = 'Not quite. Please try again.'; };
    };
    $('st-reset').onclick = function () { if (!this.dataset.sure) { this.dataset.sure = '1'; this.textContent = 'Tap again to clear all ' + L().name + ' progress'; return; } delete MEM[lang]; save('akshar-mem', MEM); renderAll(); go('grown'); };
  }

  /* ---------- tabs ---------- */
  var TABS = ['today', 'hello', 'things', 'talk', 'grown'];
  var nav = null;
  function go(t) {
    begin(null); if (nav) nav.visit(t);
    TABS.forEach(function (x) { $('v-' + x).hidden = x !== t; });
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar button'), function (b) { if (b.dataset.tab === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  Array.prototype.forEach.call(document.querySelectorAll('.tabbar button'), function (b) { b.onclick = function () { open(b.dataset.tab); }; });
  function open(t) { if (t === 'session') t = 'today'; ({ today: viewToday, hello: viewHello, things: viewThings, talk: viewTalk, grown: viewGrown })[t](); go(t); if (t === 'today' && document.activeElement === document.body) $('t-go').focus({ preventScroll: true }); }
  function renderAll() { viewToday(); viewHello(); viewThings(); viewTalk(); viewGrown(); voiceNote(); }

  $('fix').onclick = function () { $('fixbox').hidden = !$('fixbox').hidden; };
  var sel = $('lang');
  sel.innerHTML = LANGS.map(function (l) { return '<option value="' + l.id + '">' + l.name + ' (' + l.own + ')</option>'; }).join('');
  sel.value = lang;
  sel.onchange = function () { lang = sel.value; saveLang(); grp = 0; renderAll(); go('today'); };
  renderAll(); go('today'); loadVoices();
  if (window.YSBack) nav = window.YSBack.screens('today', open); setTimeout(function () { waited = true; voiceNote(); }, 2000);
  try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
})();
