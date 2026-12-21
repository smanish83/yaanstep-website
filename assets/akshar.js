/* Yaanstep Akshar draft: word cards and a hear-and-tap game. Nothing is sent anywhere; only the chosen language is kept in this browser. */
(function () {
  'use strict';
  var VERSION='0.4.0';
  var $ = function (id) { return document.getElementById(id); };
  var LANGS = window.YA_LANGS, WORDS = window.YA_WORDS, GROUPS = window.YA_GROUPS;
  var PICS = Object.assign({}, window.YS_PICTURES || {}, window.YA_PICTURES || {});
  var lang = 'mr', cur = 0, voices = [], grp = 0;
  try { var s = localStorage.getItem('akshar-lang'); if (s && LANGS.some(function (l) { return l.id === s; })) lang = s; } catch (e) {}
  $('ver').textContent = 'Yaanstep Akshar version ' + VERSION;

  function pic(w) { return w.pic && PICS[w.pic] ? '<svg viewBox="0 0 64 64" role="img" aria-label="' + w.en + '">' + PICS[w.pic] + '</svg>' : '<div class="nopic" aria-hidden="true">' + w.en + '</div>'; }
  function L() { return LANGS.filter(function (l) { return l.id === lang; })[0]; }
  function voiceFor() { var code = L().voice; return voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(code) === 0; })[0] || null; }
  function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } voiceNote(); }
  function voiceNote() { var ok = !!voiceFor(); $('voicenote').textContent = ok ? '' : 'This device has no ' + L().name + ' voice yet.'; $('fix').hidden = ok; if (ok) $('fixbox').hidden = true; else $('fixlang').textContent = L().name; }
  function say(w) { var v = voiceFor(); if (!v) return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(w[lang][0]); u.voice = v; u.lang = v.lang; u.rate = 0.8; speechSynthesis.speak(u); } catch (e) {} }

  function show(id) { ['home', 'card', 'game', 'lettersec'].forEach(function (x) { $(x).hidden = x !== id; }); }
  function renderHome() {
    var tabs = '';
    GROUPS.forEach(function (g, gi) { var n = WORDS.filter(function (w) { return w.g === gi; }).length; tabs += '<button data-g="' + gi + '" aria-pressed="' + (gi === grp) + '">' + g + ' <span class="e">' + n + '</span></button>'; });
    $('gtabs').innerHTML = tabs;
    Array.prototype.forEach.call($('gtabs').children, function (b) { b.onclick = function () { grp = +b.dataset.g; renderHome(); }; });
    var html = '<div class="grid">';
    WORDS.forEach(function (w, i) { if (w.g === grp) html += '<button class="tile" data-i="' + i + '">' + pic(w) + '<span class="w" lang="' + lang + '">' + w[lang][0] + '</span><span class="p">' + w[lang][1] + '</span><span class="e">' + w.en + '</span></button>'; });
    $('groups').innerHTML = html + '</div>';
    Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (b) { b.onclick = function () { openCard(+b.dataset.i); }; });
  }
  $('fix').onclick = function () { $('fixbox').hidden = !$('fixbox').hidden; };
  $('surprise').onclick = function () { openCard(Math.floor(Math.random() * WORDS.length)); };
  function openCard(i) {
    cur = (i + WORDS.length) % WORDS.length; var w = WORDS[cur]; grp = w.g;
    $('cpic').innerHTML = pic(w); $('cw').textContent = w[lang][0]; $('cw').lang = lang; $('cp').textContent = w[lang][1]; $('ce').textContent = w.en;
    show('card'); say(w);
  }
  $('hear').onclick = function () { say(WORDS[cur]); };
  $('next').onclick = function () { openCard(cur + 1); };
  $('prev').onclick = function () { openCard(cur - 1); };
  $('all').onclick = function () { show('home'); };

  /* Game: only words that have a picture. Five rounds, three choices, a kind hint on a miss, nothing lost. */
  var pool = [], round = 0, target = null, ROUNDS = 5;
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function startGame() { pool = shuffle(WORDS.filter(function (w) { return w.pic && PICS[w.pic]; }).slice()).slice(0, ROUNDS); round = 0; show('game'); nextRound(); }
  function nextRound() {
    if (round >= pool.length) { $('gw').textContent = ''; $('gp').textContent = ''; $('opts').innerHTML = ''; $('msg').textContent = 'Well done. You read ' + pool.length + ' words.'; $('gcount').textContent = ''; setTimeout(function () { show('home'); }, 2200); return; }
    target = pool[round]; $('msg').textContent = ''; $('gcount').textContent = 'Word ' + (round + 1) + ' of ' + pool.length;
    $('gw').textContent = target[lang][0]; $('gw').lang = lang; $('gp').textContent = target[lang][1];
    var others = shuffle(WORDS.filter(function (w) { return w.pic && PICS[w.pic] && w !== target; }).slice()).slice(0, 2);
    var opts = shuffle([target].concat(others));
    $('opts').innerHTML = opts.map(function (w, i) { return '<button data-en="' + w.en + '" aria-label="' + w.en + '">' + pic(w) + '</button>'; }).join('');
    Array.prototype.forEach.call($('opts').children, function (b) {
      b.onclick = function () {
        if (b.dataset.en === target.en) { b.className = 'ok'; $('msg').textContent = 'Yes! ' + target[lang][0] + ' is ' + target.en + '.'; round++; setTimeout(nextRound, 1400); }
        else { b.className = 'try'; b.disabled = true; $('msg').textContent = 'Nearly. Listen again: ' + target[lang][1] + '.'; say(target); }
      };
    });
    say(target);
  }
  $('play').onclick = startGame; $('ghear').onclick = function () { if (target) say(target); }; $('gexit').onclick = function () { try { speechSynthesis.cancel(); } catch (e) {} show('home'); };


  /* Meet the letters: vowels, each at the start of a simple word. Reading only. */
  var lcur = 0;
  function VOW() { return (window.YA_VOWELS || {})[lang] || []; }
  function sayText(t) { var v = voiceFor(); if (!v) return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = 0.7; speechSynthesis.speak(u); } catch (e) {} }
  function renderLetters() {
    $('lgrid').innerHTML = VOW().map(function (x, i) { return '<button class="tile lt" data-i="' + i + '" aria-label="' + x[1] + ', as in ' + x[4] + '"><span class="w" lang="' + lang + '">' + x[0] + '</span><span class="p">' + x[1] + '</span></button>'; }).join('');
    Array.prototype.forEach.call($('lgrid').children, function (b) { b.onclick = function () { openLetter(+b.dataset.i); }; });
  }
  function openLetter(i) {
    var V = VOW(); if (!V.length) return; lcur = (i + V.length) % V.length; var x = V[lcur];
    $('lbig').hidden = false; $('lletter').textContent = x[0]; $('lletter').lang = lang; $('lsound').textContent = x[1];
    $('lword').innerHTML = '<span class="hl">' + x[2].slice(0, x[0].length) + '</span>' + x[2].slice(x[0].length); $('lword').lang = lang;
    $('lsay').textContent = x[3]; $('lmean').textContent = x[4];
    sayText(x[0] + ', ' + x[2]);
    try { $('lbig').scrollIntoView({ block: 'start', behavior: 'smooth' }); } catch (e) {}
  }
  $('letters').onclick = function () { renderLetters(); $('lbig').hidden = true; show('lettersec'); };
  $('lhear').onclick = function () { var x = VOW()[lcur]; if (x) sayText(x[0] + ', ' + x[2]); };
  $('lnext').onclick = function () { openLetter(lcur + 1); };
  $('lprev').onclick = function () { openLetter(lcur - 1); };
  $('lback').onclick = function () { show('home'); };

  var sel = $('lang');
  sel.innerHTML = LANGS.map(function (l) { return '<option value="' + l.id + '">' + l.name + ' (' + l.own + ')</option>'; }).join('');
  sel.value = lang;
  sel.onchange = function () { lang = sel.value; try { localStorage.setItem('akshar-lang', lang); } catch (e) {} voiceNote(); renderHome(); renderLetters(); $('lbig').hidden = true; show('home'); };
  renderHome(); loadVoices();
  try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
})();
