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

  /* ---------- Whole photos with small changes (Manish, 24 Dec 2026) ----------
     Each photo has a set of possible changes, saved as small pieces that lie exactly over it. The page picks which ones differ
     between the two pictures (how many, and big or small ones, by level), and changes some others in both, so one photo gives
     many puzzles. e: [id, thing, kind, color as it is, new color, piece x y w h, place to tap x y w h], on a 1024 square. */
  var WHOLE = {
    cat: { name: "a cat on a wooden floor", flip: true, e: [
      ["ribbon","ribbon on the hat","color","pink","blue",[650,798,237,134],[664,819,205,100]],
      ["ball","beach ball","new","","",[807,532,177,186],[822,546,135,149]],
      ["butterfly","butterfly on the wall","new","","",[125,205,130,103],[139,216,101,79]],
      ["chick","chick","new","","",[13,736,143,217],[26,750,103,183]],
      ["apple","apple","new","","",[425,869,116,136],[436,889,88,98]],
      ["ladybug","ladybug on the floor","new","","",[823,930,83,72],[835,940,53,47]]
    ] },
    shelf: { name: "a book shelf", flip: false, e: [
      ["pot","plant pot","color","orange","blue",[246,733,139,129],[260,746,111,105]],
      ["yellowbooks","group of books at the top left","color","yellow","purple",[411,336,101,218],[420,346,79,197]],
      ["redbooks","group of books at the top, in the middle","color","red","blue",[667,356,126,198],[681,367,101,176]],
      ["picture","picture on the wall","missing","","",[387,0,198,75],[405,0,136,58]],
      ["cat","cat on the cushion","new","","",[18,469,165,293],[35,494,120,245]],
      ["hat","hat on the shelf","new","","",[517,201,177,119],[532,213,137,89]],
      ["teapot","teapot on the shelf","new","","",[791,212,148,109],[808,226,110,75]],
      ["ball","beach ball","new","","",[493,858,144,150],[507,870,107,119]]
    ] },
    globe: { name: "a globe on a table", flip: false, e: [
      ["pot","plant pot","color","orange","blue",[686,674,176,172],[699,685,147,150]],
      ["sea","sea on the globe","color","blue","purple",[276,210,458,446],[313,252,393,357]],
      ["box","box under the books","color","red","blue",[25,811,138,213],[37,828,115,193]],
      ["apple","apple","new","","",[187,735,114,131],[199,754,81,95]],
      ["butterfly","butterfly","new","","",[587,96,127,102],[600,107,99,77]],
      ["ladybug","ladybug on the table","new","","",[868,818,93,79],[882,828,60,54]],
      ["pencil","drum on the table","new","","",[837,690,146,109],[855,701,104,80]]
    ] },
    train: { name: "a wooden train", flip: true, e: [
      ["engine","engine","color","red","blue",[117,430,318,389],[137,447,268,349]],
      ["w1","first wagon","color","yellow","blue",[376,376,178,261],[398,390,138,226]],
      ["w2","second wagon","color","green","pink",[461,308,194,197],[480,337,155,151]],
      ["w3","third wagon","color","blue","purple",[586,280,188,148],[608,299,154,113]],
      ["roof","roof of the last wagon","color","orange","blue",[738,220,199,89],[755,233,164,64]],
      ["chick","chick","new","","",[689,632,153,233],[711,648,104,198]],
      ["ball","beach ball","new","","",[76,180,157,168],[93,194,116,131]],
      ["leaf","leaf on the floor","new","","",[448,880,114,130],[462,898,79,96]]
    ] },
    blocks: { name: "a shape box and four blocks", flip: true, e: [
      ["red","round block","color","red","purple",[147,691,179,183],[160,705,153,155]],
      ["star","star block","color","yellow","pink",[336,676,187,199],[349,687,163,176]],
      ["square","square block","color","blue","red",[541,689,163,185],[556,701,135,160]],
      ["tri","triangle block","color","green","blue",[722,683,189,184],[735,700,162,153]],
      ["hole","round hole in the box","missing","","",[297,305,140,169],[319,326,89,120]],
      ["hole2","triangle hole at the top of the box","missing","","",[592,298,147,179],[622,320,90,128]],
      ["ladybug","ladybug on the box","new","","",[556,276,77,68],[566,286,48,43]],
      ["duck","duck","new","","",[826,455,179,174],[850,470,128,138]]
    ] },
    buttons: { name: "bowls and buttons", flip: false, e: [
      ["bA","big button at the top left","color","red","blue",[201,544,119,122],[213,556,94,96]],
      ["bC","button at the top, in the middle","missing","","",[420,535,130,142],[436,555,89,102]],
      ["bE","button near the right","color","yellow","purple",[640,591,115,113],[652,603,91,88]],
      ["bG","button at the far left","missing","","",[123,640,117,125],[135,653,89,98]],
      ["bN","button at the bottom, in the middle","color","red","yellow",[433,775,112,115],[444,787,89,90]],
      ["bP","button at the bottom right","color","yellow","blue",[661,762,105,107],[672,774,82,83]],
      ["bQ","button at the far right","missing","","",[809,649,108,119],[821,668,81,86]],
      ["bowl","buttons in the first bowl","color","red","purple",[116,224,216,214],[133,241,182,178]],
      ["bowl3","buttons in the last bowl","color","yellow","pink",[698,221,212,215],[715,237,179,181]],
      ["extra","ladybug","new","","",[258,885,95,83],[270,896,63,57]]
    ] },
    paint: { name: "paper, crayons and paint", flip: false, e: [
      ["p1","big paint pot at the top","color","red","purple",[785,238,135,135],[800,250,107,110]],
      ["p2","blue paint pot","color","blue","orange",[829,377,123,127],[841,389,98,101]],
      ["p3","paint pot at the bottom","color","brown","blue",[840,495,127,127],[852,507,102,102]],
      ["swirl","drawing on the paper","missing","","",[239,374,543,343],[260,398,478,298]],
      ["c1","first crayon in the box","color","red","blue",[221,0,56,147],[230,1,34,134]],
      ["c9","yellow crayon in the box","color","yellow","purple",[544,0,57,148],[554,1,37,133]],
      ["leaf","leaf on the paper","new","","",[145,743,141,159],[160,764,101,119]],
      ["ladybug","ladybug on the paper","new","","",[481,801,89,76],[493,810,58,52]]
    ] },
    abacus: { name: "an abacus and blocks", flip: true, e: [
      ["r1","top row of beads","color","yellow","purple",[376,192,453,74],[387,205,430,49]],
      ["r2","second row of beads","color","blue","pink",[374,263,441,71],[387,274,414,46]],
      ["r5","red row of beads","color","red","blue",[339,460,449,99],[353,474,421,69]],
      ["apple","apple","new","","",[87,721,178,207],[101,748,137,157]],
      ["butterfly","butterfly","new","","",[80,226,141,113],[94,238,111,87]],
      ["chick","chick","new","","",[329,771,153,235],[342,786,112,200]]
    ] },
    music: { name: "a xylophone and a drum on a rug", flip: true, e: [
      ["yellow","yellow bar","color","yellow","pink",[312,333,242,294],[331,350,206,258]],
      ["red","red bar","color","red","blue",[161,410,274,348],[181,428,230,308]],
      ["purple","purple bar","color","purple","green",[546,180,219,226],[564,197,181,189]],
      ["sticks","ends of the sticks","color","red","blue",[475,289,150,92],[487,301,125,66]],
      ["ball","beach ball","new","","",[50,85,196,205],[63,98,155,170]],
      ["car","toy car","new","","",[88,905,240,109],[103,916,195,74]],
      ["button","button on the drum","new","","",[642,621,101,107],[653,632,73,80]],
      ["duck","toy duck","new","","",[848,46,154,149],[869,58,110,119]]
    ] },
    fish: { name: "two goldfish in a tank", flip: false, e: [
      ["blue","blue fish","new","","",[546,154,187,95],[561,165,160,72]],
      ["yellow","yellow fish","new","","",[216,648,168,121],[228,660,138,96]],
      ["clown","striped fish","new","","",[251,127,158,97],[264,140,132,69]],
      ["crab","crab","new","","",[68,836,193,169],[86,848,149,134]],
      ["boat","toy boat","new","","",[541,767,168,189],[559,790,121,144]],
      ["leafcolor","leaf on the right","color","green","purple",[866,432,158,228],[878,450,143,192]]
    ] }
  };
  var bag = [], MANYTHINGS = /^(buttons|ends|group)/;
  function hit(a, b) { return a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3]; }
  function makeWhole(lv, want, key) {
    if (!key) { if (!bag.length) bag = shuffle(Object.keys(WHOLE)); key = bag.pop(); }
    var ph = WHOLE[key], flip = ph.flip && rnd(2) === 1;
    var all = ph.e.map(function (x) {
      var r = x[6].slice(), pad = Math.max(0, 118 - r[2]) / 2, pad2 = Math.max(0, 118 - r[3]) / 2; r = [r[0] - pad, r[1] - pad2, r[2] + 2 * pad, r[3] + 2 * pad2];
      if (flip) r[0] = 1024 - r[0] - r[2];
      r[0] = Math.max(4, Math.min(1020 - r[2], r[0])); r[1] = Math.max(4, Math.min(1020 - r[3], r[1]));
      return { id: x[0], thing: x[1], kind: x[2], a: x[3], b: x[4], p: x[5], r: r, left: false, right: false, size: x[6][2] * x[6][3] };
    });
    var bySize = all.slice().sort(function (a, b) { return b.size - a.size; });
    var pool = lv <= 2 ? bySize.slice(0, Math.ceil(all.length * .6)) : lv >= 5 ? shuffle(bySize.slice(Math.floor(all.length / 3))).concat(shuffle(bySize.slice(0, Math.floor(all.length / 3)))) : bySize;
    if (lv < 5) pool = shuffle(pool);
    var chosen = [];
    pool.concat(shuffle(bySize)).forEach(function (x) {
      if (chosen.length < want && chosen.indexOf(x) < 0 && !chosen.some(function (y) { return hit(x.r, y.r) || hit(x.p, y.p); })) chosen.push(x);
    });
    all.forEach(function (x) {
      if (chosen.indexOf(x) > -1) { x.left = rnd(3) === 0; x.right = !x.left; }
      else if (rnd(3) === 0 && !all.some(function (y) { return y !== x && hit(x.p, y.p); })) x.left = x.right = true; // the same in both
    });
    // Two changes that touch are never both used, so every place shows exactly what its words say.
    return { photo: key, name: ph.name, flip: flip, all: all, diffs: chosen.map(function (x, i) { x.did = 'd' + (i + 1); return { id: x.did, at: x, text: wholeText(x) }; }) };
  }
  function shows(x, on) { return x.kind === 'new' ? on : !on; }
  function wholeText(x) {
    var is = MANYTHINGS.test(x.thing) && x.thing.indexOf('group') ? ' are ' : ' is ';
    if (x.kind === 'color') return 'The ' + x.thing + is + (x.right ? x.b : x.a) + ' here, and ' + (x.left ? x.b : x.a) + ' in the first picture.';
    return shows(x, x.right) ? 'The ' + x.thing + ' is only in this picture.' : 'The ' + x.thing + ' is missing from this picture.';
  }
  function wholeState(x, on) { return x.kind === 'color' ? x.thing + ', ' + (on ? x.b : x.a) : shows(x, on) ? x.thing : 'nothing here'; }
  function wholePlace(x) { var cx = x.r[0] + x.r[2] / 2, cy = x.r[1] + x.r[3] / 2; return (cy < 342 ? 'Top' : cy < 683 ? 'Middle' : 'Bottom') + ' ' + (cx < 342 ? 'left' : cx < 683 ? 'center' : 'right'); }
  function wholeSvg(q, side) {
    var o = '<image href="' + DIR + 'whole/' + q.photo + '.webp" width="1024" height="1024"/>';
    q.all.forEach(function (x) { if (x[side]) o += '<image href="' + DIR + 'whole/' + q.photo + '-' + x.id + '.webp" x="' + x.p[0] + '" y="' + x.p[1] + '" width="' + x.p[2] + '" height="' + x.p[3] + '" preserveAspectRatio="none"/>'; });
    return (q.flip ? '<g transform="matrix(-1 0 0 1 1024 0)">' + o + '</g>' : o) + '<g class="rings"></g>';
  }
  function wholeRing(x) {
    var e = '<ellipse cx="' + (x.r[0] + x.r[2] / 2) + '" cy="' + (x.r[1] + x.r[3] / 2) + '" rx="' + (x.r[2] / 2 + 18) + '" ry="' + (x.r[3] / 2 + 18) + '" fill="none" stroke="';
    return e + '#12331a" stroke-width="22"/>' + e + '#4be35c" stroke-width="13"/>';
  }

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
  window.YS_FIND_PHOTOS = { KINDS: KINDS, THEMES: THEMES, scene: scene, changeColor: changeColor, makeOdd: makeOdd, oddArt: oddArt, oddWords: oddWords, LEARN: LEARN, WHOLE: WHOLE, makeWhole: makeWhole, wholeSvg: wholeSvg, wholeRing: wholeRing, wholeState: wholeState, wholePlace: wholePlace, THINGS: THINGS, file: file };
})();
