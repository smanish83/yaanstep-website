/* Yaanstep Sprouts preview: photos for Find the difference (Manish, 24 Dec 2026: "use natural / real images").
   Used only when the preview is on. Photo-style cut-outs (AI-made pictures already used on other pages) are placed on a photo
   background, and the page makes every puzzle itself: it picks the things, their places, colors and sizes, then changes some.
   No finished puzzle is stored. find-difference.js keeps the game; this file only says what things look like. */
(function () {
  'use strict';
  if (!(window.YSLevels && window.YSLevels.on)) return;
  var DIR = 'assets/find-photos/', XL = 'preserveAspectRatio="';
  function rnd(n) { return Math.floor(Math.random() * n); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function img(file, low) { // cut-outs keep their own shape
    return '<image href="' + DIR + file + '.webp" width="64" height="64" ' + XL + 'xMidY' + (low ? 'Max' : 'Mid') + ' meet"/>'; }

  /* name: [the color of the plain file, the other colors that have a file] ; '' = one natural color, never changed */
  var THINGS = {
    apple: ['red', 'green'], bus: ['yellow', 'red', 'blue'], butterfly: ['blue', 'orange', 'purple'], button: ['blue', 'green', 'red'],
    car: ['red', 'blue', 'green'], drum: ['red', 'blue'], sunflower: ['yellow', 'pink'], teapot: ['blue', 'green', 'red'],
    telephone: ['red', 'blue'], truck: ['blue', 'green', 'red'], umbrella: ['red', 'blue', 'green']
  };
  'banana strawberry lemon peach pineapple pumpkin tomato carrot grapes watermelon broccoli cookie muffin mango ball camera guitar violin hat bag crown train motorcycle ladybug frog turtle crab octopus duck dog cat horse fox rabbit chick elephant kangaroo dinosaur tree chair leaf monkey clownfish goldfish pinwheel sailboat'.split(' ')
    .forEach(function (k) { THINGS[k] = ['']; });
  THINGS.yellowfish = ['']; THINGS.bluefish = [''];
  THINGS.balloon = ['red', 'blue', 'green', 'yellow'];
  var NAMES = { yellowfish: 'yellow fish', bluefish: 'blue fish', sunflower: 'flower', sailboat: 'toy boat', dinosaur: 'toy dinosaur' };
  var MANY = { strawberry: 'strawberries', cookie: 'cookies', peach: 'peaches', tomato: 'tomatoes', bus: 'buses', fox: 'foxes', octopus: 'octopuses', clownfish: 'clownfish', goldfish: 'goldfish', yellowfish: 'yellow fish', bluefish: 'blue fish', butterfly: 'butterflies', grapes: 'bunches of grapes', broccoli: 'pieces of broccoli', leaf: 'leaves', sunflower: 'flowers', sailboat: 'toy boats', dinosaur: 'toy dinosaurs' };
  var ONE = { grapes: 'bunch of grapes', broccoli: 'piece of broccoli' };
  function name(k) { return ONE[k] || NAMES[k] || k; }
  function many(k) { return MANY[k] || name(k) + 's'; }
  function file(k, color) { return k === 'balloon' ? 'balloon-' + color : !color || color === THINGS[k][0] ? k : k + '-' + color; }
  function an(s) { return (/^[aeiou]/.test(s) ? 'an ' : 'a ') + s; }

  /* ---------- Spot the differences ---------- */
  var FLOATS = ['butterfly', 'balloon', 'leaf', 'clownfish', 'goldfish', 'yellowfish', 'bluefish', 'octopus'];
  var KINDS = {};
  Object.keys(THINGS).forEach(function (k) {
    var up = FLOATS.indexOf(k) > -1;
    KINDS[k] = { colors: THINGS[k], name: name(k), draw: function (hex, color) {
      return (up ? '' : '<ellipse cx="32" cy="62.5" rx="25" ry="3.2" fill="#000" opacity=".22"/>') + img(file(k, color), !up);
    } };
  });
  var THEMES = {
    tank: { name: 'a fish tank', bg: 'bg-tank', top: ['clownfish', 'goldfish', 'yellowfish', 'bluefish'], low: ['turtle', 'crab', 'octopus', 'frog', 'sailboat', 'crown', 'ball'] },
    field: { name: 'a field', bg: 'bg-field', top: ['butterfly', 'balloon', 'leaf'], low: ['tree', 'dog', 'cat', 'horse', 'fox', 'rabbit', 'chick', 'duck', 'umbrella', 'ball', 'sunflower', 'pumpkin', 'elephant', 'kangaroo', 'chair', 'car'] },
    food: { name: 'a table with food', bg: 'bg-table', top: ['apple', 'strawberry', 'lemon', 'cookie', 'tomato'], low: ['banana', 'peach', 'pineapple', 'pumpkin', 'carrot', 'grapes', 'watermelon', 'broccoli', 'muffin', 'mango', 'teapot'] },
    toys: { name: 'a table with toys and things', bg: 'bg-table', top: ['button', 'hat', 'crown', 'pinwheel', 'camera'], low: ['ball', 'drum', 'car', 'bus', 'truck', 'train', 'guitar', 'violin', 'telephone', 'bag', 'sailboat', 'dinosaur', 'umbrella', 'motorcycle'] }
  };
  function scene(t) { return '<image href="' + DIR + THEMES[t].bg + '.webp" width="400" height="240" ' + XL + 'xMidYMid slice"/>'; }

  /* ---------- Odd one out ---------- */
  /* Which way each picture faces in its file: 1 right, -1 left. Only things with a clear front are here. */
  var FACE = { car: 1, bus: 1, truck: -1, train: -1, horse: 1, fox: -1, duck: -1, elephant: -1, kangaroo: -1, dinosaur: -1, frog: -1, turtle: 1, clownfish: -1, goldfish: -1, yellowfish: -1, bluefish: -1 };
  var UPSIDE = ['car', 'bus', 'truck', 'duck', 'teapot', 'chair', 'tree', 'hat', 'crown', 'pineapple', 'muffin', 'umbrella', 'horse', 'elephant', 'carrot'];
  var SMALL = ['apple', 'strawberry', 'lemon', 'peach', 'tomato', 'cookie', 'button', 'ladybug', 'pumpkin', 'crab', 'chick', 'balloon', 'butterfly', 'ball'];
  var GROUPS = [
    ['apple', 'banana', 'strawberry', 'lemon', 'peach', 'pineapple', 'grapes', 'mango', 'watermelon'], ['car', 'bus', 'truck', 'train', 'motorcycle'],
    ['dog', 'cat', 'horse', 'fox', 'rabbit', 'elephant', 'kangaroo', 'monkey'], ['clownfish', 'goldfish', 'yellowfish', 'bluefish'],
    ['guitar', 'violin', 'drum'], ['duck', 'chick', 'frog', 'turtle', 'crab', 'octopus'], ['pumpkin', 'carrot', 'tomato', 'broccoli']
  ];
  var TYPES = [['color', 'shape'], ['color', 'shape', 'size'], ['near', 'facing', 'upside'], ['facing', 'near', 'count'], ['count', 'order', 'facing'], ['order', 'count']];
  var NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
  function pickOf(a) { return a[rnd(a.length)]; }
  /** Red against green is hard to see for color-blind children, so a change never goes between them (the light green apple is fine). */
  function changeColor(k, from) {
    var l = THINGS[k].filter(function (c) { return c !== from; });
    if (k !== 'apple') l = l.filter(function (c) { return !(/^(red|green|orange)$/.test(c) && /^(red|green|orange)$/.test(from)); });
    return l.length ? pickOf(l) : null;
  }
  /** One picture: k thing, color, size, facing, up (false = upside down), n how many, k2 a second thing beside it. */
  function makeOdd(lv, n, mode) {
    lv = Math.max(1, Math.min(6, lv));
    mode = mode || pickOf(TYPES[lv - 1]);
    var all = Object.keys(THINGS), col = all.filter(function (k) { return THINGS[k].length > 1; }), g = null;
    var k = mode === 'color' ? pickOf(col) : mode === 'facing' ? pickOf(Object.keys(FACE)) : mode === 'upside' ? pickOf(UPSIDE) : mode === 'count' || mode === 'order' ? pickOf(SMALL) : pickOf(all);
    if (mode === 'near') { g = pickOf(GROUPS); k = pickOf(g); }
    var base = { kind: k, color: pickOf(THINGS[k]), size: mode === 'size' && rnd(2) ? 'small' : 'big', facing: FACE[k] || 0, up: true, n: 1 };
    if (mode === 'facing' && rnd(2)) base.facing = -base.facing;
    if (mode === 'count') base.n = lv > 4 ? 4 + rnd(3) : 2 + rnd(2);
    if (mode === 'order') { base.k2 = pickOf(SMALL.filter(function (x) { return x !== k; })); base.color2 = pickOf(THINGS[base.k2]); }
    var odd = JSON.parse(JSON.stringify(base)), why = '';
    if (mode === 'color') { odd.color = changeColor(k, base.color); why = 'This ' + name(k) + ' is ' + odd.color + '. The others are ' + base.color + '.'; }
    if (mode === 'shape' || mode === 'near') {
      var o = pickOf((g || all).filter(function (x) { return x !== k && !(/fish/.test(x) && /fish/.test(k) && !g); }));
      odd.kind = o; odd.color = pickOf(THINGS[o]); odd.facing = FACE[o] || 0;
      why = 'This one is ' + an(name(o)) + '. The others are ' + many(k) + '.';
    }
    if (mode === 'size') { odd.size = base.size === 'big' ? 'small' : 'big'; why = 'This ' + name(k) + ' is ' + odd.size + '. The others are ' + base.size + '.'; }
    if (mode === 'facing') { odd.facing = -base.facing; why = 'This ' + name(k) + ' faces ' + (odd.facing < 0 ? 'left' : 'right') + '. The others face ' + (base.facing < 0 ? 'left' : 'right') + '.'; }
    if (mode === 'upside') { odd.up = false; why = 'This ' + name(k) + ' is upside down. The others are the right way up.'; }
    if (mode === 'count') { odd.n = base.n + (rnd(2) || base.n < 3 ? 1 : -1); why = 'This picture has ' + NUM[odd.n] + ' ' + many(k) + '. The others have ' + NUM[base.n] + '.'; }
    if (mode === 'order') { odd.kind = base.k2; odd.color = base.color2; odd.k2 = base.kind; odd.color2 = base.color; why = 'Here the ' + name(odd.kind) + ' is on the left. In the others it is on the right.'; }
    var spot = rnd(n), items = [];
    for (var i = 0; i < n; i++) items.push({ id: String(i + 1), f: JSON.parse(JSON.stringify(i === spot ? odd : base)) });
    return { mode: mode, level: lv, items: items, ans: String(spot + 1), reason: why, kind: k };
  }
  var LAY = { 2: [[2, 18, 30], [32, 18, 30]], 3: [[17, 3, 29], [2, 33, 29], [33, 33, 29]], 4: [[2, 2, 29], [33, 2, 29], [2, 33, 29], [33, 33, 29]], 5: [[1, 1, 25], [38, 1, 25], [19.5, 19.5, 25], [1, 38, 25], [38, 38, 25]], 6: [[0, 9, 21], [21.5, 9, 21], [43, 9, 21], [0, 35, 21], [21.5, 35, 21], [43, 35, 21]], 7: [[0, 0, 20], [22, 0, 20], [44, 0, 20], [11, 22, 20], [33, 22, 20], [11, 44, 20], [33, 44, 20]] };
  function box(k, color, x, y, w) { return '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + w + '" viewBox="0 0 64 64">' + img(file(k, color)) + '</svg>'; }
  function oddArt(f) {
    if (f.k2) return box(f.kind, f.color, 1, 17, 30) + box(f.k2, f.color2, 33, 17, 30);
    if (f.n > 1) return LAY[f.n].map(function (p) { return box(f.kind, f.color, p[0], p[1], p[2]); }).join('');
    var a = img(file(f.kind, f.color)), flip = FACE[f.kind] && f.facing !== FACE[f.kind];
    if (flip) a = '<g transform="matrix(-1 0 0 1 64 0)">' + a + '</g>';
    if (!f.up) a = '<g transform="rotate(180 32 32)">' + a + '</g>';
    return f.size === 'small' ? '<g transform="translate(32 32) scale(.55) translate(-32 -32)">' + a + '</g>' : a;
  }
  function oddWords(f) {
    function w(k, c) { return (c ? c + ' ' : '') + name(k); }
    if (f.k2) return an(w(f.kind, f.color)) + ' on the left and ' + an(w(f.k2, f.color2)) + ' on the right';
    if (f.n > 1) return NUM[f.n] + ' ' + (f.color ? f.color + ' ' : '') + many(f.kind);
    return 'a ' + f.size + ' ' + w(f.kind, f.color) + (f.facing ? ' facing ' + (f.facing < 0 ? 'left' : 'right') : '') + (f.up ? '' : ', upside down');
  }

  /* ---------- the lesson pictures: the same words as before, with photos ---------- */
  function one(k, extra) { var f = { kind: k, color: THINGS[k][0], size: 'big', facing: FACE[k] || 0, up: true, n: 1 }; Object.keys(extra || {}).forEach(function (x) { f[x] = extra[x]; }); return f; }
  function P(kind, slot, color, size) { return { kind: kind, color: color || THINGS[kind][0], size: size || 'big', slot: slot }; }
  function row(list, ans, reason) { return { items: list.map(function (x, i) { return { id: String(i + 1), f: x }; }), ans: ans, reason: reason }; }
  var LEARN = [
    { spot: { theme: 'field', left: [P('butterfly', 1), P('tree', 6), P('umbrella', 13)], right: [P('butterfly', 1), P('tree', 6), P('umbrella', 13, 'blue')], diffs: [{ slots: [13], text: 'The umbrella is blue here, and red in the first picture.' }] } },
    { odd: row([one('clownfish', { facing: 1 }), one('clownfish', { facing: 1 }), one('clownfish'), one('clownfish', { facing: 1 })], '3', 'This fish faces left. The others face right.') },
    { text: 'Sometimes the change is small: one apple more, or two things that swapped places. Look slowly at each part of each picture.',
      odd: row([one('apple', { n: 3 }), one('apple', { n: 3 }), one('apple', { n: 3 }), one('apple', { n: 4 })], '4', 'This picture has four apples. The others have three.') },
    { spot: { theme: 'toys', left: [P('hat', 0), P('button', 3), P('car', 6), P('drum', 12)], right: [P('hat', 0), P('button', 3, '', 'small'), P('car', 6, 'blue'), P('ball', 14)],
      diffs: [{ slots: [6], text: 'The car is blue here, and red in the first picture.' }, { slots: [3], text: 'The button is small here.' }, { slots: [12], text: 'The drum is missing from this picture.' }, { slots: [14], text: 'There is a new ball in this picture.' }] } },
    { clue: { theme: 'food', parts: [P('apple', 2), P('banana', 6), P('teapot', 8)], label: 'A table with an apple, a banana and a teapot. A dashed outline appears around one place, as a clue.' } }
  ];
  document.documentElement.classList.add('ys-photos');
  window.YS_FIND_PHOTOS = { KINDS: KINDS, THEMES: THEMES, scene: scene, changeColor: changeColor, makeOdd: makeOdd, oddArt: oddArt, oddWords: oddWords, LEARN: LEARN, THINGS: THINGS, file: file };
})();
