/* Yaanstep Sprouts: photo-style pictures for the topics and the word pages (made with AI, 23 Dec 2026). Next version only.
   Loaded after the topic packs. A picture is assets/topic-photos/<topic>-<item>.webp. Drawings stay for the weekdays and the flags. */
(function () {
  'use strict';
  var T = window.YS_TOPICS || {}; if (!window.YSLevels || !window.YSLevels.on) return;
  var HAVE = {
    body: 'head eyes ears nose mouth teeth hair shoulders arms hands fingers tummy knees feet toes', family: 'mom dad baby brother sister grandma grandpa aunt uncle cousin friend',
    feelings: 'happy sad angry scared surprised tired calm excited worried proud shy', food: 'orange peas corn rice pasta cheese yogurt beans water',
    habitats: 'ocean pond forest desert jungle arctic grassland farm nest hive burrow cave', healthy: 'wash-hands brush-teeth drink-water sleep play-outside fruit-and-veggies take-bath cover-sneeze wear-helmet sun-hat screen-break stretch',
    jobs: 'doctor nurse teacher firefighter police-officer farmer chef builder mail-carrier vet dentist librarian bus-driver', opposites: 'big small hot cold up down full empty fast slow open closed day night wet dry happy sad tall short heavy light loud quiet',
    plants: 'seed roots stem flower fruit sprout cactus sunlight water soil air', seasons: 'spring summer fall winter morning afternoon evening night', vehicles: 'boat scooter tractor fire-truck ambulance police-car airplane hot-air-balloon'
  };
  Object.keys(HAVE).forEach(function (k) {
    var ids = HAVE[k].split(' '); if (!T[k]) return;
    T[k].items.forEach(function (it) {
      var word = (window.YS_WORD_PHOTOS || []).indexOf(it.name) > -1;
      if (ids.indexOf(it.id) > -1) { it.photo = 'assets/topic-photos/' + k + '-' + it.id + '.webp'; it.art = '<image href="' + it.photo + '" width="64" height="64" style="clip-path:inset(.6px round 8px)"/>'; }
      else if (word) { it.photo = 'word'; it.art = '<image href="assets/word-photos/' + it.name + '.webp" width="64" height="64" style="mix-blend-mode:multiply"/>'; }
      else return;
      it.vb = '0 0 64 64';
    });
  });
  /* The picture on each topic's card. */
  window.YS_TOPIC_COVERS = {}; 'body family healthy feelings jobs plants habitats seasons vehicles opposites space'.split(' ').forEach(function (k) { window.YS_TOPIC_COVERS[k] = 'assets/topic-photos/cover-' + k + '.webp'; });

  /* Photos that could both be right are never offered together: a photo of a head also shows eyes, a mom may be holding a baby. */
  var NEAR = {
    body: 'head:eyes ears nose mouth teeth hair shoulders|hair:ears shoulders|teeth:nose mouth|mouth:nose|shoulders:eyes ears nose mouth teeth arms hands fingers|arms:hands fingers|hands:fingers|tummy:hands fingers arms|feet:toes',
    family: 'baby:mom grandma grandpa dad aunt cousin sister|mom:aunt|dad:uncle|brother:sister cousin friend|sister:cousin friend|cousin:friend',
    feelings: 'scared:surprised worried sad|sad:worried shy|worried:angry|calm:tired shy|happy:excited proud calm|excited:proud|tired:shy',
    plants: 'leaf:tree sunlight sprout roots air sunflower flower stem water|tree:air sunlight fruit|sprout:soil stem roots seed water|soil:roots water seed|sunlight:air fruit|roots:stem water|stem:water|flower:sunflower fruit',
    seasons: 'spring:afternoon morning|summer:afternoon morning|afternoon:morning|morning:evening|winter:night|fall:evening', jobs: 'doctor:nurse dentist vet|nurse:vet dentist', habitats: 'forest:jungle nest|grassland:farm|jungle:nest',
    healthy: 'play-outside:sun-hat wear-helmet|sleep:stretch', opposites: 'big:heavy tall|small:light short slow|light:day|day:up night|up:light|happy:loud|quiet:night', vehicles: 'boat:ship', food: 'peas:beans|water:milk'
  };
  window.YS_TOPIC_NEAR = {};
  Object.keys(NEAR).forEach(function (k) {
    var N = window.YS_TOPIC_NEAR[k] = {}; function add(a, b) { (N[a] = N[a] || []).push(b); }
    NEAR[k].split('|').forEach(function (r) { var a = r.split(':')[0]; r.split(':')[1].split(' ').forEach(function (b) { add(a, b); add(b, a); }); });
  });

  var st = document.createElement('style');
  st.textContent = '#sky{margin:0 auto}.sky-btn.beside{overflow:visible}.sky-btn.beside .sky-name{position:absolute;left:calc(100% + 2px);top:50%;transform:translateY(-50%)}' +
    '.sky-btn.part.low{align-items:flex-end;padding:0 0 5px}#sky>svg{display:block;width:100%;height:100%}main #choices .tile .w>svg{width:100%;height:auto;max-width:150px}main #choices .tile{padding:8px}';
  if (document.getElementById('topic-list') && T.body) document.head.appendChild(st);

  /* Hints that described the old drawings. */
  function hint(k, ans, text) { ((T[k] || {}).questions || []).forEach(function (q) { if (q.ans.length === 1 && q.ans[0] === ans && /^Who looks/.test(q.q)) q.hint = text; }); }
  hint('feelings', 'proud', 'This proud face has a big smile, and she is showing us her painting.');
  hint('feelings', 'shy', 'A shy child may hide a little and peek out.');
  hint('feelings', 'worried', 'A worried face looks away, and the smile is gone.');
  hint('feelings', 'scared', 'A scared child may have wide eyes and hold a teddy bear tight.');

  /* My whole body: one child, first the face close up, then from head to feet. */
  var sc = T.body && T.body.scene;
  if (sc) {
    sc.vb = '0 0 320 893'; sc.ground = '#c5e0e8'; sc.back = '<image href="assets/topic-photos/body-scene.webp" width="320" height="893.5"/>';
    sc.small = 'One photo of a whole child. Tap a part to hear what it helps us do.'; sc.note = 'Real people come in many shapes, sizes and colors.';
    sc.label = 'A photo of a smiling child: first the face close up, then the whole child standing, in a yellow t-shirt, blue shorts and red shoes.';
    var AT = { hair: [100, 5, 120, 44], head: [108, 49, 104, 44], eyes: [108, 93, 104, 44], nose: [134, 137, 52, 32], mouth: [120, 169, 80, 44], ears: [60, 112, 46, 62], shoulders: [36, 243, 248, 50], arms: [72, 520, 48, 92], tummy: [122, 540, 84, 72], hands: [216, 616, 50, 56], knees: [116, 712, 90, 44], legs: [116, 758, 90, 46], feet: [110, 814, 110, 56] };
    sc.objects.forEach(function (o) { var a = AT[o.id]; o.art = ''; o.x = a[0]; o.y = a[1]; o.w = a[2]; o.h = a[3]; o.beside = ['eyes', 'nose', 'mouth', 'knees', 'legs', 'feet'].indexOf(o.id) > -1; o.low = o.id === 'hands'; });
  }
  if (sc) sc.fit = true;

  /* The other "See them all together" pictures (24 Dec 2026). at: x, y, width, height of each part. */
  function photoScene(k, vb, ground, words, at, low) {
    var s = T[k] && T[k].scene; if (!s) return;
    var wh = vb.split(' '); s.vb = vb; s.fit = true; s.ground = ground;
    s.back = '<image href="assets/topic-photos/' + k + '-scene.webp" width="' + wh[2] + '" height="' + wh[3] + '" preserveAspectRatio="none"/>';
    Object.keys(words).forEach(function (w) { s[w] = words[w]; });
    s.objects.forEach(function (o) { var a = at[o.id]; o.art = ''; o.x = a[0]; o.y = a[1]; o.w = a[2]; o.h = a[3]; o.low = !low || low.indexOf(o.id) > -1; });
  }
  photoScene('plants', '0 0 360 482', '', {
    label: 'A tomato plant with a yellow flower, a red tomato, green leaves and a thick stem above the ground, and white roots under the ground. The sun shines, rain falls from a cloud, grass bends in the wind, and a seed is sprouting in the soil.'
  }, { sunlight: [0, 0, 102, 104], water: [284, 0, 76, 134], air: [0, 188, 130, 100], flower: [156, 10, 52, 66], fruit: [209, 76, 75, 70], leaf: [197, 146, 163, 118], stem: [149, 146, 47, 142], roots: [76, 310, 190, 146], soil: [0, 300, 74, 182], seed: [272, 268, 62, 124] }, ['sunlight', 'air', 'fruit', 'leaf', 'roots', 'seed', 'flower', 'stem', 'water']);
  var homes = {}; 'ocean pond nest forest hive burrow farm grassland jungle cave desert arctic'.split(' ').forEach(function (h, i) { homes[h] = [(i % 3) * 160.5, Math.floor(i / 3) * 160.5, 158.5, 158.5]; });
  photoScene('habitats', '0 0 480 640', '', {
    small: 'Twelve animal homes in one picture. Tap one to hear who lives there.', hint: 'Look at each home. Who can you see?', note: 'These are photos of twelve different places. In real life, the desert and the icy Arctic are very far apart.',
    label: 'Twelve photos of animal homes: the ocean with a whale, a pond with a frog, a nest with eggs, a forest with a deer, a beehive with bees, a burrow with a rabbit, a farm with a cow, the grassland with zebras, the jungle with a monkey, a cave with bats, the desert with a camel, and the icy Arctic with a polar bear.'
  }, homes);
  var year = {}; ['spring', 'summer', 'fall', 'winter'].forEach(function (n, i) { var x = (i % 2) * 241, y = Math.floor(i / 2) * 334; year[n] = [x, y, 239, 190]; year[n + '-wear'] = [x, y + 192, 239, 138]; });
  photoScene('seasons', '0 0 480 664', '', {
    hint: 'Start with spring, then summer, fall and winter.',
    label: 'The same tree four times. Spring: pink blossoms. Summer: full of green leaves under a blue sky. Fall: orange leaves, some falling. Winter: bare branches with snow. Under each tree: an umbrella and rain boots, a sun hat and sunglasses, a sweater and fall leaves, and a warm hat and mittens.'
  }, year);
  if (T.seasons) T.seasons.scene.objects.forEach(function (o) { if (o.id === 'fall') o.compare = 'Leaves are falling from this tree onto the grass. Fall comes after summer.'; });
}());
