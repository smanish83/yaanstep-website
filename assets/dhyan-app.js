/* Yaanstep Dhyan: mantras, meditation and calm sounds.
   Music, nature sounds and the Om voice are audio files, so they keep playing when the screen locks and work offline once saved.
   Other mantras use this device's own voice, which a web page cannot keep going with the screen locked; the native app will.
   Favourites, settings and a session log are kept in this browser only. Nothing is sent anywhere. Free for everyone. */
(function () {
  'use strict';
  var VERSION = '0.5.0';
  var $ = function (id) { return document.getElementById(id); };
  var SOUNDS = window.DH_SOUNDS, MANTRAS = window.DH_MANTRAS, MEDS = window.DH_MEDITATIONS;
  function load(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null || typeof v !== typeof d || Array.isArray(v) !== Array.isArray(d) ? d : v; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var S = load('dhyan-settings', { gentle: false, keepOn: true, musicVol: 0.5, natureVol: 0.4, voiceVol: 1 });
  if (!S.mlang) S.mlang = 'en';
  var LANGS = window.DH_MEAN_LANGS || [['en', 'English']];
  /* The meaning of one line in the chosen language; English when there is no translation. */
  function meanOf(m, i, l) {
    var t = S.mlang !== 'en' && window.DH_MEAN && window.DH_MEAN[S.mlang] && window.DH_MEAN[S.mlang][m.id];
    return t && t[i] ? t[i] : l[2];
  }
  function langSelect(id) {
    return '<label class="mlang">Meaning in <select id="' + id + '">' + LANGS.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === S.mlang ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select></label>';
  }
  function aiNote() { return S.mlang === 'en' ? '' : '<p class="soft">Meanings in this language are AI translations, not yet checked by a native speaker.</p>'; }
  var FAV = load('dhyan-fav', []), LOG = load('dhyan-log', []).filter(function (l) { return l && l.d; });
  function localTime() { var d = new Date(), z = function (n) { return ('0' + n).slice(-2); }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cap(v) { return S.gentle ? Math.min(v, 0.5) : v; }
  function src(id) { return 'assets/dhyan/' + id + '.mp3'; }

  /* ---------- audio engine: three layers ---------- */
  var music = new Audio(), nature = new Audio(), voice = new Audio(), chime = new Audio(src('chime'));
  music.loop = true; nature.loop = true; music.preload = 'none'; nature.preload = 'none';
  /* one fade per sound, and starting or stopping a sound always ends its old fade first */
  function endFade(el) { if (el._fade) { clearInterval(el._fade); el._fade = null; el.volume = el._v0; } }
  function setLayer(el, id, vol) { endFade(el); if (!id) { el.pause(); el.removeAttribute('src'); el.dataset.id = ''; return; } if (el.dataset.id !== id) { el.src = src(id); el.dataset.id = id; } el.volume = cap(vol); el.play().catch(function () {}); }
  function fadeOut(el, ms) { endFade(el); if (el.paused) return; el._v0 = el.volume; var t0 = Date.now(); el._fade = setInterval(function () { var k = Math.min(1, (Date.now() - t0) / ms); el.volume = el._v0 * (1 - k); if (k >= 1) { el.pause(); endFade(el); } }, 100); }
  function ring() { try { chime.currentTime = 0; chime.volume = cap(0.7); chime.play(); } catch (e) {} }
  var voices = [];
  function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) {} }
  function voiceFor(code) { return voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(code) === 0; })[0] || null; }
  function speak(text, code, rate, done) {
    var v = voiceFor(code); if (!v) { if (done) setTimeout(done, 1500); return false; }
    try { var u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate || 0.8; u.volume = cap(S.voiceVol); u.onend = function () { if (done) done(); }; u.onerror = function () { if (done) setTimeout(done, 500); }; speechSynthesis.speak(u); return true; } catch (e) { if (done) done(); return false; }
  }
  var wake = null;
  function keepOn(on) { try { if (on && S.keepOn && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (w) { wake = w; }).catch(function () {}); else if (!on && wake) { wake.release(); wake = null; } } catch (e) {} }
  function media(title, artist) {
    if (!('mediaSession' in navigator)) return;
    try { navigator.mediaSession.metadata = new MediaMetadata({ title: title, artist: artist || 'Yaanstep Dhyan', artwork: [{ src: 'assets/logo-mark.svg', sizes: '512x512', type: 'image/svg+xml' }] });
      navigator.mediaSession.setActionHandler('pause', function () { stopAll(); }); navigator.mediaSession.setActionHandler('stop', function () { stopAll(); }); } catch (e) {}
  }

  /* ---------- the player ---------- */
  var run = null; /* { kind, item, count, target, endAt, timer } */
  function stopAll(quiet) {
    var r = run; run = null;
    if (r && r.timer) clearInterval(r.timer); try { speechSynthesis.cancel(); } catch (e) {}
    voice.pause(); voice.onended = null;
    if (!quiet) { fadeOut(music, 3000); fadeOut(nature, 3000); } else { endFade(music); endFade(nature); music.pause(); nature.pause(); }
    if (r && (r.count || Date.now() - r.started > 10000 || !quiet)) { LOG.unshift({ d: localTime(), n: r.item.name, c: r.count || 0, m: Math.round((Date.now() - r.started) / 60000) }); LOG = LOG.slice(0, 200); save('dhyan-log', LOG); }
    keepOn(false); renderPlayerState();
    if (r && r.kind === 'sound') renderSounds();
  }
  function mixerHtml(defMusic) {
    function opts(list, sel) { return '<option value="">None</option>' + list.map(function (s) { return '<option value="' + s.id + '"' + (s.id === sel ? ' selected' : '') + '>' + s.icon + ' ' + esc(s.name) + '</option>'; }).join(''); }
    var all = SOUNDS.music.concat(SOUNDS.gentle.filter(function (g) { return g.id === 'steady' || g.id === 'heartbeat'; }));
    return '<div class="mixer"><label>Music <select id="mx-music">' + opts(all, defMusic) + '</select></label><input type="range" id="mx-mv" min="0" max="1" step="0.05" value="' + S.musicVol + '" aria-label="Music volume">' +
      '<label>Nature <select id="mx-nature">' + opts(SOUNDS.nature, '') + '</select></label><input type="range" id="mx-nv" min="0" max="1" step="0.05" value="' + S.natureVol + '" aria-label="Nature volume">' +
      '<label class="row"><span>Voice</span></label><input type="range" id="mx-vv" min="0" max="1" step="0.05" value="' + S.voiceVol + '" aria-label="Voice volume"></div>';
  }
  function wireMixer() {
    $('mx-music').onchange = function () { if (run) setLayer(music, this.value, S.musicVol); };
    $('mx-nature').onchange = function () { if (run) setLayer(nature, this.value, S.natureVol); };
    $('mx-mv').oninput = function () { S.musicVol = +this.value; endFade(music); music.volume = cap(S.musicVol); save('dhyan-settings', S); };
    $('mx-nv').oninput = function () { S.natureVol = +this.value; endFade(nature); nature.volume = cap(S.natureVol); save('dhyan-settings', S); };
    $('mx-vv').oninput = function () { S.voiceVol = +this.value; voice.volume = cap(S.voiceVol); save('dhyan-settings', S); };
  }

  function linesHtml(m) {
    return m.lines.map(function (l, i) { var mn = meanOf(m, i, l); return '<div class="line" data-i="' + i + '"><div class="scr" dir="auto">' + esc(l[0]) + '</div>' + (l[1] ? '<div class="tr">' + esc(l[1]) + '</div>' : '') + (mn ? '<div class="mean" dir="auto">' + esc(mn) + '</div>' : '') + '</div>'; }).join('');
  }
  var NO_MUSIC = ['tasbih', 'jesus', 'waheguru', 'navkar', 'metta', 'calm'];
  function openMantra(m) {
    stopAll(true);
    var isFav = FAV.indexOf(m.id) >= 0, voiceOk = m.audio || voiceFor(m.voice) || (m.fallback && voiceFor(m.fallback));
    $('player').innerHTML = '<div class="row between"><button type="button" id="p-back">← Back</button><button type="button" id="p-fav" aria-pressed="' + isFav + '">' + (isFav ? '★ Saved' : '☆ Save') + '</button></div>' +
      '<div class="pcard"><div class="big">' + m.icon + '</div><h2>' + esc(m.name) + '</h2><p class="soft">' + esc(m.faith) + '</p>' +
      '<div class="ringwrap"><svg viewBox="0 0 120 120" class="ring"><circle cx="60" cy="60" r="52" class="track"/><circle cx="60" cy="60" r="52" class="prog" id="p-ring"/></svg><div class="ringtxt"><div id="p-count">0</div><div class="soft" id="p-of">of ' + m.reps + '</div></div></div>' +
      langSelect('p-lang') + '<div class="lines" id="p-lines">' + linesHtml(m) + '</div><div id="p-ai">' + aiNote() + '</div>' +
      (m.words.length ? '<details><summary>Word by word</summary><ul class="list">' + m.words.map(function (w) { return '<li><strong>' + esc(w[0]) + '</strong>: ' + esc(w[1]) + '</li>'; }).join('') + '</ul></details>' : '') +
      '<p class="tip">💡 ' + esc(m.tip) + '</p>' + (m.credit ? '<p class="soft">🎙️ ' + esc(m.credit) + ' <a href="' + m.creditUrl + '" style="color:inherit" target="_blank" rel="noopener">Source</a></p>' : '') + '</div>' +
      '<div class="card"><h3>How long</h3><div class="row"><label>Repeat <select id="p-mode"><option value="once">Once</option><option value="count" selected>Count</option><option value="time">For a time</option><option value="both">Count or time, whichever first</option></select></label>' +
      '<label id="p-cl">Times <input type="number" id="p-n" min="1" max="1008" value="' + m.reps + '"></label><label id="p-tl" hidden>Minutes <input type="number" id="p-min" min="1" max="120" value="10"></label></div>' +
      '<div class="row"><button type="button" class="seg" id="p-voice" aria-pressed="true">🗣️ With voice</button><button type="button" class="seg" id="p-self" aria-pressed="false">📿 I will chant (tap to count)</button></div>' +
      /* the voice comes first: music is there to add, never on by itself */ mixerHtml('') +
      (voiceOk ? '' : '<p class="note">This device has no voice for this language. Choose "I will chant", or listen to the music while you chant.</p>') +
      (m.audio ? '' : '<p class="soft">On the web, the spoken voice may stop if the screen locks; the music keeps going. "Keep the screen on" is turned on while playing. We hope to add that in a phone app later.</p>') + '</div>' +
      '<div class="row center"><button type="button" class="primary big" id="p-go">▶ Start</button><button type="button" class="big" id="p-stop" hidden>■ Stop</button></div>' +
      '<div class="row center"><button type="button" class="bead" id="p-bead" hidden>Tap each time</button></div>';
    show('player'); setRing(0, m.reps);
    $('p-lang').onchange = function () { S.mlang = this.value; save('dhyan-settings', S); $('p-lines').innerHTML = linesHtml(m); $('p-ai').innerHTML = aiNote(); };
    $('p-back').onclick = leavePlayer;
    $('p-fav').onclick = function () { var i = FAV.indexOf(m.id); if (i >= 0) FAV.splice(i, 1); else FAV.push(m.id); save('dhyan-fav', FAV); var on = FAV.indexOf(m.id) >= 0; this.setAttribute('aria-pressed', on); this.textContent = on ? '★ Saved' : '☆ Save'; };
    $('p-mode').onchange = function () { $('p-cl').hidden = this.value === 'time' || this.value === 'once'; $('p-tl').hidden = this.value === 'count' || this.value === 'once'; };
    var self = false;
    $('p-voice').onclick = function () { self = false; this.setAttribute('aria-pressed', 'true'); $('p-self').setAttribute('aria-pressed', 'false'); };
    $('p-self').onclick = function () { self = true; this.setAttribute('aria-pressed', 'true'); $('p-voice').setAttribute('aria-pressed', 'false'); };
    wireMixer();
    $('p-go').onclick = function () { startMantra(m, self); };
    $('p-stop').onclick = function () { stopAll(); };
  }
  function setRing(done, target) { var c = 2 * Math.PI * 52, k = target ? Math.min(1, done / target) : 0; var r = $('p-ring'); if (r) { r.style.strokeDasharray = c; r.style.strokeDashoffset = c * (1 - k); } var n = $('p-count'); if (n) n.textContent = done; }
  function highlight(i) { Array.prototype.forEach.call(document.querySelectorAll('#p-lines .line'), function (l) { l.classList.toggle('on', +l.dataset.i === i); }); }
  function startMantra(m, self) {
    var mode = $('p-mode').value, n = Math.min(1008, Math.max(1, Math.round(+$('p-n').value) || m.reps)), mins = Math.min(120, Math.max(1, Math.round(+$('p-min').value) || 10));
    $('p-n').value = n; $('p-min').value = mins;
    var target = mode === 'once' ? 1 : (mode === 'count' || mode === 'both') ? n : 0, endAt = (mode === 'time' || mode === 'both') ? Date.now() + mins * 60000 : 0;
    run = { kind: 'mantra', item: m, count: 0, target: target, endAt: endAt, started: Date.now() };
    var me = run;
    $('p-of').textContent = target ? 'of ' + target : (mins + ' min');
    setLayer(music, $('mx-music').value, S.musicVol); setLayer(nature, $('mx-nature').value, S.natureVol);
    media(m.name, m.faith); keepOn(true); renderPlayerState(); setRing(0, target);
    run.timer = setInterval(function () { if (run !== me || me.done) return; if (run.endAt && Date.now() >= run.endAt) finish(); else if (!run.target && run.endAt) setRingTime(); }, 1000);
    function setRingTime() { var c = 2 * Math.PI * 52, k = 1 - (run.endAt - Date.now()) / (mins * 60000); var r = $('p-ring'); if (r) { r.style.strokeDasharray = c; r.style.strokeDashoffset = c * (1 - k); } }
    function tick() { if (run !== me || me.done) return; run.count++; setRing(run.count, run.target); if (self) { bead(); highlight(m.seq ? seqIndex(run.count) : 0); } if (run.count % 27 === 0 && navigator.vibrate) navigator.vibrate(40); if (run.target && run.count >= run.target) return finish(); next(); }
    function bead() { $('p-bead').textContent = run.count ? run.count + (run.target ? ' of ' + run.target : '') : 'Tap each time'; }
    function finish() { if (me.done) return; me.done = true; ring(); var r0 = run; setTimeout(function () { if (run === r0) stopAll(); }, 800); }
    if (self) { bead(); $('p-bead').hidden = false; $('p-bead').focus({ preventScroll: true }); try { $('p-bead').scrollIntoView({ block: 'center' }); } catch (e) {} $('p-bead').onclick = tick; highlight(0); return; }
    var li = 0;
    function next() {
      if (run !== me || me.done) return;
      if (m.audio) { voice.src = src(m.audio); voice.volume = cap(S.voiceVol); voice.onended = function () { setTimeout(tick, 600); }; voice.play().catch(function () {}); highlight(0); return; }
      var text = m.seq ? m.seq[seqIndex(run.count)] : m.speak, code = voiceFor(m.voice) ? m.voice : (m.fallback || m.voice);
      if (code === 'hi' && m.speakHi) text = m.speakHi;
      highlight(m.seq ? seqIndex(run.count) : li); li = (li + 1) % m.lines.length;
      if (!speak(text, code, 0.75, function () { setTimeout(tick, 700); })) { /* no voice: still count at a calm pace */ }
    }
    function seqIndex(c) { var t = 0; for (var i = 0; i < m.seqReps.length; i++) { t += m.seqReps[i]; if (c < t) return i; } return m.seqReps.length - 1; }
    next();
  }
  function renderPlayerState() { var go = $('p-go'), st = $('p-stop'); if (go) go.hidden = !!run; if (st) st.hidden = !run; var b = $('p-bead'); if (b && !run) b.hidden = true; var m = $('m-go'), ms = $('m-stop'); if (m) m.hidden = !!run; if (ms) ms.hidden = !run; nowBar(); }
  /* Whatever is playing can always be stopped, from any tab. */
  function nowBar() { var on = run && (run.kind === 'sound' ? lastView !== 'sounds' : lastView !== 'player'); $('now').hidden = !on; if (on) { $('now-t').textContent = 'Playing: ' + run.item.name; $('now-open').onclick = function () { show(run && run.kind === 'sound' ? 'sounds' : 'player'); }; $('now-stop').onclick = function () { stopAll(); if (lastView === 'saved') renderSaved(); }; } }

  /* ---------- guided meditation ---------- */
  function openMeditation(md) {
    stopAll(true);
    $('player').innerHTML = '<div class="row between"><button type="button" id="p-back">← Back</button></div><div class="pcard"><div class="big">' + md.icon + '</div><h2>' + esc(md.name) + '</h2><p class="soft">About ' + md.mins + ' minutes</p>' +
      (md.breathe ? '<div class="breath" id="m-breath"><div class="ball" id="m-ball"></div><div class="soft" id="m-bt">Ready</div></div>' : '') +
      '<p class="stepnow" id="m-step">' + esc(md.steps[0][1]) + '</p><p class="soft" id="m-left"></p></div><div class="card">' + mixerHtml(md.music) +
      (md.mantraStep ? '<label class="row">Mantra for step 4 <select id="m-mantra">' + MANTRAS.map(function (m) { return '<option value="' + m.id + '">' + esc(m.name) + '</option>'; }).join('') + '</select></label>' : '') + '</div>' +
      '<div class="row center"><button type="button" class="primary big" id="m-go">▶ Start</button><button type="button" class="big" id="m-stop" hidden>■ Stop</button></div>';
    show('player'); wireMixer();
    if (md.mantraStep) $('m-mantra').onchange = function () { if (NO_MUSIC.indexOf(this.value) >= 0) { $('mx-music').value = ''; $('mx-music').onchange(); } };
    $('p-back').onclick = leavePlayer;
    $('m-stop').onclick = function () { stopAll(); };
    $('m-go').onclick = function () {
      var me = run = { kind: 'med', item: md, started: Date.now() }; setLayer(music, $('mx-music').value, S.musicVol); setLayer(nature, $('mx-nature').value, S.natureVol);
      media(md.name); keepOn(true); renderPlayerState();
      var si = 0, stepEnd = 0, total = md.steps.reduce(function (a, s) { return a + s[0]; }, 0), t0 = Date.now(), mm = md.mantraStep ? MANTRAS.filter(function (x) { return x.id === $('m-mantra').value; })[0] : null;
      function startStep() {
        var s = md.steps[si]; $('m-step').textContent = s[1]; stepEnd = Date.now() + s[0] * 1000; if (si) ring();
        if (!md.silentVoice) speak(s[1], 'en', 0.85, function () { if (run === me && mm && si === 2) speak(mm.speak || mm.name, mm.voice, 0.75); });
      }
      startStep();
      var bt = 0, phase = 'in';
      run.timer = setInterval(function () {
        if (run !== me || me.done) return;
        var left = Math.max(0, Math.round((total * 1000 - (Date.now() - t0)) / 1000)); $('m-left').textContent = Math.floor(left / 60) + ':' + ('0' + left % 60).slice(-2) + ' left';
        if (md.breathe) { bt++; var lim = phase === 'in' ? md.breathe[0] : md.breathe[1]; if (bt >= lim) { bt = 0; phase = phase === 'in' ? 'out' : 'in'; } var ball = $('m-ball'); if (ball) { ball.style.transitionDuration = (phase === 'in' ? md.breathe[0] : md.breathe[1]) + 's'; ball.style.transform = 'scale(' + (phase === 'in' ? 1 : 0.45) + ')'; } $('m-bt').textContent = phase === 'in' ? 'Breathe in…' : 'Breathe out…'; }
        if (Date.now() >= stepEnd) { si++; if (si >= md.steps.length) { me.done = true; ring(); var r0 = run; setTimeout(function () { if (run === r0) stopAll(); }, 1500); return; } startStep(); }
      }, 1000);
    };
  }

  /* ---------- sounds only ---------- */
  var stopAfter = 30;
  function playSound(s, group) {
    stopAll(true);
    run = { kind: 'sound', id: s.id, item: { name: s.name }, started: Date.now() };
    var isNature = SOUNDS.nature.some(function (x) { return x.id === s.id; }) && group !== 'gentle';
    if (isNature) setLayer(nature, s.id, S.natureVol); else setLayer(music, s.id, group === 'gentle' ? Math.min(S.musicVol, 0.4) : S.musicVol);
    media(s.name); renderSounds(s.id); nowBar();
    var me = run; run.timer = setInterval(function () { var mins = stopAfter; if (mins && run === me && Date.now() - run.started >= mins * 60000) stopAll(); }, 5000);
  }

  /* ---------- views ---------- */
  var lastTab = 'mantras', lastView = 'mantras';
  function renderMantras() {
    var faiths = []; MANTRAS.forEach(function (m) { var f = m.faith.split(' (')[0]; if (faiths.indexOf(f) < 0) faiths.push(f); });
    $('v-mantras').innerHTML = '<h2>Mantras and prayers</h2><p class="soft">Listen once, repeat a set number of times (like 108 on a mala), or for a set time. Each has its words and meaning.</p>' +
      '<div class="grid">' + MANTRAS.map(function (m) { return '<button type="button" class="tile" data-id="' + m.id + '"><span class="ico">' + m.icon + '</span><strong>' + esc(m.name) + '</strong><span class="soft">' + esc(m.faith) + '</span></button>'; }).join('') + '</div>';
    Array.prototype.forEach.call(document.querySelectorAll('#v-mantras .tile'), function (b) { b.onclick = function () { openMantra(MANTRAS.filter(function (m) { return m.id === b.dataset.id; })[0]); }; });
  }
  function renderMeditate() {
    $('v-meditate').innerHTML = '<h2>Meditate</h2><p class="soft">Short guided sessions. The device voice reads each step; a soft chime marks the next one.</p><div class="grid">' +
      MEDS.map(function (m) { return '<button type="button" class="tile" data-id="' + m.id + '"><span class="ico">' + m.icon + '</span><strong>' + esc(m.name) + '</strong><span class="soft">' + m.mins + ' min</span></button>'; }).join('') + '</div>' +
      '<div class="card"><h3>How to meditate, in 5 steps</h3><ol class="list"><li><strong>Settle:</strong> sit tall, soften your jaw and shoulders, three slow breaths out.</li><li><strong>Anchor:</strong> notice the breath at your nose, or your weight on the seat.</li><li><strong>Introduce:</strong> listen to the mantra once and read its meaning.</li><li><strong>Repeat:</strong> say it slowly. When the mind wanders, come back gently. No judging.</li><li><strong>Close:</strong> a soft chime, two quiet breaths, read the meaning once more.</li></ol></div>';
    Array.prototype.forEach.call(document.querySelectorAll('#v-meditate .tile'), function (b) { b.onclick = function () { openMeditation(MEDS.filter(function (m) { return m.id === b.dataset.id; })[0]); }; });
  }
  function renderSounds(playing) {
    function tiles(list, group) { return '<div class="grid">' + list.map(function (s) { return '<button type="button" class="tile snd' + (s.id === playing && run && run.kind === 'sound' ? ' on' : '') + '" data-id="' + s.id + '" data-g="' + group + '"><span class="ico">' + s.icon + '</span><strong>' + esc(s.name) + '</strong>' + (s.note ? '<span class="soft">' + esc(s.note) + '</span>' : '') + '</button>'; }).join('') + '</div>'; }
    $('v-sounds').innerHTML = '<h2>Calm music and sounds</h2><div class="row"><label>Stop after <select id="s-timer">' + [[0, 'Never'], [10, '10 min'], [20, '20 min'], [30, '30 min'], [60, '1 hour']].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === stopAfter ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label><button type="button" id="s-stop"' + (run && run.kind === 'sound' ? '' : ' hidden') + '>■ Stop</button></div>' +
      '<h3>Music</h3>' + tiles(SOUNDS.music, 'music') + '<h3>Nature</h3>' + tiles(SOUNDS.nature, 'nature') +
      '<h3>Gentle sounds for sensitive ears</h3><p class="soft">For children (and grown-ups) who find sounds too much: slow, steady and predictable, with nothing sudden. Some children like slow, repeating sounds; others do not. Try one for a few minutes, watch how your child responds, keep the volume low and keep the device away from the pillow. This is not therapy.</p>' + tiles(SOUNDS.gentle, 'gentle');
    Array.prototype.forEach.call(document.querySelectorAll('#v-sounds .snd'), function (b) { b.onclick = function () { var g = b.dataset.g, s = SOUNDS[g].filter(function (x) { return x.id === b.dataset.id; })[0]; if (run && run.kind === 'sound' && b.classList.contains('on')) stopAll(); else playSound(s, g); }; });
    $('s-stop').onclick = function () { stopAll(); };
    $('s-timer').onchange = function () { stopAfter = +this.value; };
  }
  function renderSaved() {
    var favs = MANTRAS.filter(function (m) { return FAV.indexOf(m.id) >= 0; });
    $('v-saved').innerHTML = '<h2>Saved and history</h2>' + (favs.length ? '<div class="grid">' + favs.map(function (m) { return '<button type="button" class="tile" data-id="' + m.id + '"><span class="ico">' + m.icon + '</span><strong>' + esc(m.name) + '</strong></button>'; }).join('') + '</div>' : '<p class="soft">Tap ☆ Save on any mantra to keep it here.</p>') +
      '<h3>Recent sessions</h3>' + (LOG.length ? '<ul class="list">' + LOG.slice(0, 20).map(function (l) { return '<li>' + esc(l.d) + ': ' + esc(l.n) + (l.c ? ', ' + l.c + ' times' : '') + ', ' + l.m + ' min</li>'; }).join('') + '</ul>' : '<p class="soft">Your sessions will appear here. No streaks, no pressure.</p>') +
      '<div class="card"><h3>Settings</h3><div class="row">' + langSelect('st-lang') + '</div><div class="row"><button type="button" id="st-gentle" aria-pressed="' + !!S.gentle + '">🤍 Gentle volume (on iPhone and iPad, use the volume buttons)</button></div><div class="row"><button type="button" id="st-keep" aria-pressed="' + !!S.keepOn + '">💡 Keep the screen on while a spoken mantra plays</button></div>' +
      '<div class="row"><button type="button" id="st-offline">⬇️ Save everything for offline use</button><span class="soft" id="st-off-msg"></span></div></div>' +
      '<div class="card"><h3>About Yaanstep Dhyan</h3><p>Free for everyone. No sign-in, no ads, no streaks. Favourites and history stay on this device.</p><p class="soft">The tanpura is a real recording from Freesound; the other music and nature sounds were made by Yaanstep from scratch. The Om, Gayatri and Mahamrityunjaya recordings come from Wikimedia Commons under free licences (credited on each mantra). Other mantras use your device\'s own voice for now. Mantra meanings were written by AI agents and have not yet been checked by a teacher of each tradition.</p></div>' +
      '<div class="card" id="credits"><h3>Credits and sources</h3>' +
      '<p><strong>Mantra recordings</strong></p><ul>' + MANTRAS.filter(function (m) { return m.credit; }).map(function (m) { return '<li>' + esc(m.name) + ': ' + esc(m.credit) + ' <a href="' + m.creditUrl + '" target="_blank" rel="noopener">Source</a></li>'; }).join('') + '</ul>' +
      '<p><strong>Mantra words</strong></p><p class="soft">The mantra texts are traditional prayers from Hindu, Jain, Buddhist, Sikh, Muslim and Christian practice, shared freely for centuries. Where a mantra comes from a known scripture, its source is named on the mantra (for example Rig Veda 7.59.12).</p>' +
      '<p><strong>Music, nature and gentle sounds</strong></p><p class="soft">Tanpura: played by a real instrument, recorded by sankalp, from Freesound, CC0 (free to use). Cut and looped by Yaanstep. <a href="https://freesound.org/people/sankalp/sounds/153262/" target="_blank" rel="noopener">Source</a></p><p class="soft">Singing bowls, soft pad, rain, ocean, forest, thunder, fan, steady hum and heartbeat were made from scratch by Yaanstep with computer code.</p>' +
      '<p><strong>Other mantras</strong></p><p class="soft">Mantras without a recording are read aloud by your own device\'s voice.</p>' +
      '<p><strong>Meanings in Hindi, Marathi, Gujarati, Nepali and Spanish</strong></p><p class="soft">AI translations of the English meanings, made by Yaanstep\'s AI agents and not yet checked by a native speaker.</p>' +
      '<p><strong>Meditation scripts and meanings</strong></p><p class="soft">Written by Yaanstep\'s AI agents and not yet checked by a teacher of each tradition. This app is for calm and practice; it is not therapy.</p>' +
      '<p class="soft">Is your work here and the credit wrong, or would you like it removed? Email hello@yaanstep.com and we will fix it.</p></div>';
    Array.prototype.forEach.call(document.querySelectorAll('#v-saved .tile'), function (b) { b.onclick = function () { openMantra(MANTRAS.filter(function (m) { return m.id === b.dataset.id; })[0]); }; });
    $('st-lang').onchange = function () { S.mlang = this.value; save('dhyan-settings', S); };
    $('st-gentle').onclick = function () { S.gentle = !S.gentle; save('dhyan-settings', S); renderSaved(); };
    $('st-keep').onclick = function () { S.keepOn = !S.keepOn; save('dhyan-settings', S); renderSaved(); };
    $('st-offline').onclick = function () {
      var msg = $('st-off-msg'); if (!('serviceWorker' in navigator)) { msg.textContent = 'This browser cannot save for offline use.'; return; }
      msg.textContent = 'Saving…';
      navigator.serviceWorker.onmessage = function (e) { msg.textContent = e.data === 'cached' ? 'Saved. The music and recordings are ready offline. Spoken mantras need a voice installed on this device.' : 'That did not finish. Check the internet and try again.'; };
      navigator.serviceWorker.getRegistration('dhyan.html').then(function (g) { if (g && g.active) g.active.postMessage('cache-all'); else msg.textContent = 'Not ready yet. Reload the page once, then try again.'; });
    };
  }
  var TABS = ['mantras', 'meditate', 'sounds', 'saved'];
  var nav = null, DRAW = { mantras: renderMantras, meditate: renderMeditate, sounds: function () { renderSounds(run && run.id); }, saved: renderSaved };
  /* the phone's back button: leaving the player stops it, like the Back button on the page */
  function restore(t) { if (lastView === 'player') stopAll(); if (DRAW[t]) DRAW[t](); show(t); }
  function leavePlayer() { if (nav && nav.is('player')) { history.back(); return; } stopAll(); show(lastTab); }
  function show(t) {
    if (nav) nav.visit(t);
    TABS.concat(['player']).forEach(function (x) { $('v-' + x).hidden = x !== t; });
    if (t !== 'player') lastTab = t; lastView = t; nowBar();
    Array.prototype.forEach.call(document.querySelectorAll('.tabbar button'), function (b) { if (b.dataset.tab === t) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    try { window.scrollTo(0, 0); } catch (e) {}
  }
  Array.prototype.forEach.call(document.querySelectorAll('.tabbar button'), function (b) { b.onclick = function () { var t = b.dataset.tab; DRAW[t](); show(t); }; });
  /* When a view is redrawn, keep the keyboard focus on the same button, or move it to the new screen's first button. */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button'); if (!b || (document.body.contains(b) && b.offsetParent) || (document.activeElement !== document.body && document.activeElement.offsetParent)) return;
    var sel = b.id === 'p-go' ? '#p-stop' : b.id === 'p-stop' ? '#p-go' : b.id === 'm-go' ? '#m-stop' : b.id === 'm-stop' ? '#m-go' : b.id && b.id !== 'p-back' ? '#' + b.id : b.dataset.g ? '[data-g="' + b.dataset.g + '"][data-id="' + b.dataset.id + '"]' : '';
    var n = (sel && document.querySelector(sel)); if (!n || !n.offsetParent) n = document.querySelector('main section:not([hidden]) button'); if (n) n.focus({ preventScroll: true });
  });
  renderMantras(); renderMeditate(); renderSounds(); renderSaved(); show('mantras'); loadVoices();
  if (window.YSBack) nav = window.YSBack.screens('mantras', restore);
  try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
  if ('serviceWorker' in navigator) { try {
    /* for this page only; an older preview registered it for the whole site, which got in the way of Diya's offline copy */
    navigator.serviceWorker.getRegistrations().then(function (l) { l.forEach(function (g) { var w = g.active || g.waiting || g.installing; if (w && /dhyan-sw\.js/.test(w.scriptURL) && !/dhyan\.html$/.test(g.scope)) g.unregister(); }); });
    navigator.serviceWorker.register('dhyan-sw.js', { scope: './dhyan.html' });
  } catch (e) {} }
})();
