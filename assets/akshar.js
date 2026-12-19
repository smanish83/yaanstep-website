/* Yaanstep Akshar draft: word cards and a hear-and-tap game. Nothing is sent anywhere; only the chosen language is kept in this browser. */
(function () {
  'use strict';
  var VERSION = '0.1.0';
  var $ = function (id) { return document.getElementById(id); };
  var LANGS = window.YA_LANGS, WORDS = window.YA_WORDS, GROUPS = window.YA_GROUPS;
  var PICS = Object.assign({}, window.YS_PICTURES || {}, window.YA_PICTURES || {});
  var lang = 'mr', cur = 0, voices = [];
  try { var s = localStorage.getItem('akshar-lang'); if (s && LANGS.some(function (l) { return l.id === s; })) lang = s; } catch (e) {}
  $('ver').textContent = 'Yaanstep Akshar draft version ' + VERSION;

  function pic(w) { return w.pic && PICS[w.pic] ? '<svg viewBox="0 0 64 64" role="img" aria-label="' + w.en + '">' + PICS[w.pic] + '</svg>' : '<div class="nopic" aria-hidden="true">' + w.en + '</div>'; }
  function L() { return LANGS.filter(function (l) { return l.id === lang; })[0]; }
  function voiceFor() { var code = L().voice; return voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(code) === 0; })[0] || null; }
  function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } voiceNote(); }
  function voiceNote() { $('voicenote').textContent = voiceFor() ? '' : 'This device has no ' + L().name + ' voice. Read the word aloud from the English letters.'; }
  function say(w) { var v = voiceFor(); if (!v) return; try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(w[lang][0]); u.voice = v; u.lang = v.lang; u.rate = 0.8; speechSynthesis.speak(u); } catch (e) {} }

  function show(id) { ['home', 'card', 'game'].forEach(function (x) { $(x).hidden = x !== id; }); }
  function renderHome() {
    var html = '';
    GROUPS.forEach(function (g, gi) {
      html += '<h2>' + g + '</h2><div class="grid">';
      WORDS.forEach(function (w, i) { if (w.g === gi) html += '<button class="tile" data-i="' + i + '">' + pic(w) + '<span class="w" lang="' + lang + '">' + w[lang][0] + '</span><span class="p">' + w[lang][1] + '</span><span class="e">' + w.en + '</span></button>'; });
      html += '</div>';
    });
    $('groups').innerHTML = html;
    Array.prototype.forEach.call(document.querySelectorAll('.tile'), function (b) { b.onclick = function () { openCard(+b.dataset.i); }; });
  }
  function openCard(i) {
    cur = (i + WORDS.length) % WORDS.length; var w = WORDS[cur];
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

  var sel = $('lang');
  sel.innerHTML = LANGS.map(function (l) { return '<option value="' + l.id + '">' + l.name + ' (' + l.own + ')</option>'; }).join('');
  sel.value = lang;
  sel.onchange = function () { lang = sel.value; try { localStorage.setItem('akshar-lang', lang); } catch (e) {} voiceNote(); renderHome(); show('home'); };
  renderHome(); loadVoices();
  try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {}
})();
