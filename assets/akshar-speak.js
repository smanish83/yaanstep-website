/* Yaanstep Akshar, listen-and-speak first (version 0.5.0).
   Data for: Spanish words, greetings, numbers 0 to 20, sentence frames, sound clues, warm-ups and actions.
   Early lists written by AI agents. Not yet checked by a speaker of each language.
   "say" hints use English-friendly letters; capital letters show the loud part of a Spanish word. */
(function () {
  'use strict';
  var W = window;

  /* Spanish joins the four Indian languages. Latin American Spanish, the kind most heard in Texas. */
  W.YA_LANGS.unshift({ id: 'es', name: 'Spanish', own: 'Español', voice: 'es', prefer: ['es-MX', 'es-US', 'es-419'] });

  /* Spanish words: [word, say, article]. Article "el"/"la" for things; "" for names, colours and numbers; m = mass noun (no "un/una"). */
  var ES = {
    water: ['agua', 'AH-gwah', 'el', 'm'], milk: ['leche', 'LEH-cheh', 'la', 'm'], apple: ['manzana', 'mahn-SAH-nah', 'la'],
    banana: ['plátano', 'PLAH-tah-noh', 'el'], egg: ['huevo', 'WEH-boh', 'el'], house: ['casa', 'KAH-sah', 'la'],
    book: ['libro', 'LEE-broh', 'el'], chair: ['silla', 'SEE-yah', 'la'], spoon: ['cuchara', 'koo-CHAH-rah', 'la'],
    ball: ['pelota', 'peh-LOH-tah', 'la'], car: ['carro', 'KAH-rroh', 'el'], cat: ['gato', 'GAH-toh', 'el'],
    dog: ['perro', 'PEH-rroh', 'el'], cow: ['vaca', 'BAH-kah', 'la'], fish: ['pez', 'pehs', 'el'],
    mother: ['mamá', 'mah-MAH', ''], father: ['papá', 'pah-PAH', ''], hand: ['mano', 'MAH-noh', 'la'],
    I: ['yo', 'yoh', ''], you: ['tú', 'too', ''], we: ['nosotros', 'noh-SOH-trohs', ''],
    sun: ['sol', 'sohl', 'el'], moon: ['luna', 'LOO-nah', 'la'], star: ['estrella', 'ehs-TREH-yah', 'la'],
    tree: ['árbol', 'AHR-bohl', 'el'], rain: ['lluvia', 'YOO-byah', 'la', 'm'], door: ['puerta', 'PWEHR-tah', 'la'],
    bed: ['cama', 'KAH-mah', 'la'], table: ['mesa', 'MEH-sah', 'la'], plate: ['plato', 'PLAH-toh', 'el'],
    cup: ['taza', 'TAH-sah', 'la'], lamp: ['lámpara', 'LAHM-pah-rah', 'la'], rice: ['arroz', 'ah-RROHS', 'el', 'm'],
    bread: ['pan', 'pahn', 'el', 'm'], mango: ['mango', 'MAHN-goh', 'el'], salt: ['sal', 'sahl', 'la', 'm'],
    sugar: ['azúcar', 'ah-SOO-kahr', 'el', 'm'], tea: ['té', 'teh', 'el', 'm'], bird: ['pájaro', 'PAH-hah-roh', 'el'],
    horse: ['caballo', 'kah-BAH-yoh', 'el'], elephant: ['elefante', 'eh-leh-FAHN-teh', 'el'], monkey: ['mono', 'MOH-noh', 'el'],
    goat: ['cabra', 'KAH-brah', 'la'], bee: ['abeja', 'ah-BEH-hah', 'la'], brother: ['hermano', 'ehr-MAH-noh', 'el'],
    sister: ['hermana', 'ehr-MAH-nah', 'la'], grandmother: ['abuela', 'ah-BWEH-lah', 'la'], grandfather: ['abuelo', 'ah-BWEH-loh', 'el'],
    friend: ['amigo', 'ah-MEE-goh', 'el'], name: ['nombre', 'NOHM-breh', 'el'], flower: ['flor', 'flohr', 'la'],
    road: ['calle', 'KAH-yeh', 'la'], school: ['escuela', 'ehs-KWEH-lah', 'la'], river: ['río', 'REE-oh', 'el'],
    sky: ['cielo', 'SYEH-loh', 'el'], boat: ['barco', 'BAHR-koh', 'el'], eye: ['ojo', 'OH-hoh', 'el'],
    nose: ['nariz', 'nah-REES', 'la'], ear: ['oreja', 'oh-REH-hah', 'la'], mouth: ['boca', 'BOH-kah', 'la'],
    foot: ['pie', 'pyeh', 'el'], head: ['cabeza', 'kah-BEH-sah', 'la'],
    red: ['rojo', 'ROH-hoh', ''], blue: ['azul', 'ah-SOOL', ''], yellow: ['amarillo', 'ah-mah-REE-yoh', ''],
    green: ['verde', 'BEHR-deh', ''], white: ['blanco', 'BLAHN-koh', ''], black: ['negro', 'NEH-groh', ''],
    one: ['uno', 'OO-noh', ''], two: ['dos', 'dohs', ''], three: ['tres', 'trehs', ''], four: ['cuatro', 'KWAH-troh', ''], five: ['cinco', 'SEEN-koh', '']
  };
  W.YA_WORDS.forEach(function (w) { var e = ES[w.en]; if (e) { w.es = [e[0], e[1]]; w.esArt = e[2]; w.esMass = e[3] === 'm'; } });

  /* A small action for each word: acting a word out helps children remember it. */
  W.YA_ACTS = {
    water: 'Pretend to drink a glass of water.', milk: 'Pretend to pour milk and sip it.', apple: 'Pretend to take a big crunchy bite.',
    banana: 'Pretend to peel a banana.', egg: 'Pretend to crack an egg.', house: 'Make a roof over your head with your hands.',
    book: 'Open your hands like a book.', chair: 'Pretend to sit down on a chair.', spoon: 'Pretend to eat with a spoon.',
    ball: 'Pretend to throw a ball.', car: 'Hold a steering wheel and drive.', cat: 'Make cat whiskers with your fingers.',
    dog: 'Pant like a happy dog.', cow: 'Make two horns with your fingers.', fish: 'Swim your hand like a fish.',
    mother: 'Give a big hug.', father: 'Give a high five.', hand: 'Wave your hand.', I: 'Point to yourself.',
    you: 'Point to your grown-up.', we: 'Point to both of you.', sun: 'Make a big circle above your head.',
    moon: 'Make a thin moon shape with your hands.', star: 'Open and close your fingers like a twinkling star.',
    tree: 'Stand tall with your arms up like branches.', rain: 'Wiggle your fingers down like rain.', door: 'Pretend to knock on a door.',
    bed: 'Rest your head on your hands like a pillow.', table: 'Pat a table top.', plate: 'Draw a circle in the air.',
    cup: 'Hold a cup and blow on it.', lamp: 'Switch a lamp on with one finger.', rice: 'Pretend to eat rice.',
    bread: 'Pretend to tear bread.', mango: 'Pretend to eat a juicy mango.', salt: 'Pretend to sprinkle salt.',
    sugar: 'Pretend to stir sugar in.', tea: 'Pretend to sip hot tea.', bird: 'Flap your arms like wings.',
    horse: 'Gallop on the spot.', elephant: 'Swing your arm like a trunk.', monkey: 'Scratch your head like a monkey.',
    goat: 'Make a little bleat.', bee: 'Buzz and fly your finger around.', brother: 'Point to a boy you know.',
    sister: 'Point to a girl you know.', grandmother: 'Pretend to wave to Grandma on a video call.', grandfather: 'Pretend to walk with a walking stick.',
    friend: 'Hold hands with your grown-up.', name: 'Point to yourself and smile.', flower: 'Pretend to smell a flower.',
    road: 'Walk on the spot.', school: 'Put on a pretend backpack.', river: 'Move your arm like flowing water.',
    sky: 'Look up and point to the sky.', boat: 'Pretend to row a boat.', eye: 'Point to your eye.', nose: 'Touch your nose.',
    ear: 'Touch your ear.', mouth: 'Point to your mouth.', foot: 'Stamp your foot.', head: 'Pat your head.',
    red: 'Find something red near you.', blue: 'Find something blue near you.', yellow: 'Find something yellow near you.',
    green: 'Find something green near you.', white: 'Find something white near you.', black: 'Find something black near you.',
    one: 'Hold up one finger.', two: 'Hold up two fingers.', three: 'Hold up three fingers.', four: 'Hold up four fingers.', five: 'Hold up five fingers.'
  };

  /* Greetings: the same phrase at the same moment every day. [word, say] per language. */
  W.YA_GREET = [
    { en: 'Hello', icon: '👋', when: 'When you walk into a room or see each other.',
      es: ['Hola', 'OH-lah'], mr: ['नमस्कार', 'namaskaar'], gu: ['નમસ્તે', 'namaste'], hi: ['नमस्ते', 'namaste'], ne: ['नमस्ते', 'namaste'] },
    { en: 'Goodbye', icon: '🚪', when: 'When someone leaves the house.',
      es: ['Adiós', 'ah-DYOHS'], mr: ['पुन्हा भेटू', 'punha bhetoo'], gu: ['આવજો', 'aavjo'], hi: ['फिर मिलेंगे', 'phir milenge'], ne: ['फेरि भेटौँला', 'pheri bhetaunla'] },
    { en: 'Good morning', icon: '🌅', when: 'The first thing after waking up.',
      es: ['Buenos días', 'BWEH-nohs DEE-ahs'], mr: ['शुभ सकाळ', 'shubh sakaal'], gu: ['સુપ્રભાત', 'suprabhaat'], hi: ['सुप्रभात', 'suprabhaat'], ne: ['शुभ प्रभात', 'shubha prabhaat'] },
    { en: 'Good night', icon: '🌙', when: 'At bedtime, every night.',
      es: ['Buenas noches', 'BWEH-nahs NOH-chehs'], mr: ['शुभ रात्री', 'shubh raatri'], gu: ['શુભ રાત્રિ', 'shubh raatri'], hi: ['शुभ रात्रि', 'shubh raatri'], ne: ['शुभ रात्रि', 'shubha raatri'] },
    { en: 'Please', icon: '🤲', when: 'When asking for a snack or a toy.',
      es: ['Por favor', 'pohr fah-BOHR'], mr: ['कृपया', 'krupaya'], gu: ['મહેરબાની કરીને', 'meherbaani karine'], hi: ['कृपया', 'kripya'], ne: ['कृपया', 'kripaya'] },
    { en: 'Thank you', icon: '🙏', when: 'When someone hands you something.',
      es: ['Gracias', 'GRAH-syahs'], mr: ['धन्यवाद', 'dhanyavaad'], gu: ['આભાર', 'aabhaar'], hi: ['धन्यवाद', 'dhanyavaad'], ne: ['धन्यवाद', 'dhanyabaad'] },
    { en: 'Yes', icon: '👍', when: 'When answering a question.',
      es: ['Sí', 'see'], mr: ['हो', 'ho'], gu: ['હા', 'haa'], hi: ['हाँ', 'haan'], ne: ['हो', 'ho'] },
    { en: 'No', icon: '✋', when: 'When answering a question.',
      es: ['No', 'noh'], mr: ['नाही', 'naahi'], gu: ['ના', 'naa'], hi: ['नहीं', 'nahin'], ne: ['होइन', 'hoina'] }
  ];

  /* Numbers 0 to 20: [word, say]. */
  function N(list) { return list.split('|').map(function (x) { var p = x.split('/'); return [p[0], p[1]]; }); }
  W.YA_NUMBERS = {
    es: N('cero/SEH-roh|uno/OO-noh|dos/dohs|tres/trehs|cuatro/KWAH-troh|cinco/SEEN-koh|seis/says|siete/SYEH-teh|ocho/OH-choh|nueve/NWEH-beh|diez/dyehs|once/OHN-seh|doce/DOH-seh|trece/TREH-seh|catorce/kah-TOHR-seh|quince/KEEN-seh|dieciséis/dyeh-see-SAYS|diecisiete/dyeh-see-SYEH-teh|dieciocho/dyeh-SYOH-choh|diecinueve/dyeh-see-NWEH-beh|veinte/BAYN-teh'),
    mr: N('शून्य/shoonya|एक/ek|दोन/don|तीन/teen|चार/chaar|पाच/paach|सहा/saha|सात/saat|आठ/aath|नऊ/nau|दहा/daha|अकरा/akra|बारा/baara|तेरा/tera|चौदा/chauda|पंधरा/pandhra|सोळा/sola|सतरा/satra|अठरा/athra|एकोणीस/ekonees|वीस/vees'),
    gu: N('શૂન્ય/shoonya|એક/ek|બે/be|ત્રણ/tran|ચાર/chaar|પાંચ/paanch|છ/chha|સાત/saat|આઠ/aath|નવ/nav|દસ/das|અગિયાર/agiyaar|બાર/baar|તેર/ter|ચૌદ/chaud|પંદર/pandar|સોળ/sol|સત્તર/sattar|અઢાર/adhaar|ઓગણીસ/ognees|વીસ/vees'),
    hi: N('शून्य/shoonya|एक/ek|दो/do|तीन/teen|चार/chaar|पाँच/paanch|छह/chhah|सात/saat|आठ/aath|नौ/nau|दस/das|ग्यारह/gyaarah|बारह/baarah|तेरह/terah|चौदह/chaudah|पंद्रह/pandrah|सोलह/solah|सत्रह/satrah|अठारह/athaarah|उन्नीस/unnees|बीस/bees'),
    ne: N('शून्य/shunya|एक/ek|दुई/dui|तीन/teen|चार/chaar|पाँच/paanch|छ/chha|सात/saat|आठ/aath|नौ/nau|दश/das|एघार/eghaar|बाह्र/baahra|तेह्र/tehra|चौध/chaudha|पन्ध्र/pandhra|सोह्र/sohra|सत्र/satra|अठार/athaara|उन्नाइस/unnaais|बीस/bees')
  };
  W.YA_HOWMANY = { es: ['¿Cuántos hay?', 'KWAHN-tohs eye?'], mr: ['किती आहेत?', 'kiti aahet?'], gu: ['ગણ!', 'gan!'], hi: ['गिनो!', 'gino!'], ne: ['कति छन्?', 'kati chhan?'] };

  /* Sentence frames: ready-made chunks. Each returns [sentence, say, English] for a word (or two words). */
  function esDef(w) { return w.esArt ? w.esArt + ' ' : ''; }
  function esDefSay(w) { return w.esArt ? (w.esArt === 'el' ? 'ehl ' : 'lah ') : ''; }
  function esIndef(w) { return w.esMass || !w.esArt ? '' : (w.esArt === 'el' ? 'un ' : 'una '); }
  function esIndefSay(w) { return w.esMass || !w.esArt ? '' : (w.esArt === 'el' ? 'oon ' : 'OO-nah '); }
  function a(w) { return w.esMass || ['soap', 'corn', 'sweets', 'rice', 'chocolate'].indexOf(w.en) >= 0 ? '' : (/^[aeiou]/i.test(w.en) ? 'an ' : 'a '); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  W.YA_FRAMES = [
    { id: 'this', en: 'This is ___', groups: [0, 1, 2],
      es: function (w) { return ['Esto es ' + esIndef(w) + w.es[0] + '.', 'EHS-toh ehs ' + esIndefSay(w) + w.es[1], 'This is ' + a(w) + w.en + '.']; },
      mr: function (w) { return ['हे बघ, ' + w.mr[0] + '!', 'he bagh, ' + w.mr[1] + '!', 'Look, ' + a(w) + w.en + '!']; },
      gu: function (w) { return ['આ ' + w.gu[0] + ' છે.', 'aa ' + w.gu[1] + ' chhe', 'This is ' + a(w) + w.en + '.']; },
      hi: function (w) { return ['यह ' + w.hi[0] + ' है।', 'yeh ' + w.hi[1] + ' hai', 'This is ' + a(w) + w.en + '.']; },
      ne: function (w) { return ['यो ' + w.ne[0] + ' हो।', 'yo ' + w.ne[1] + ' ho', 'This is ' + a(w) + w.en + '.']; } },
    { id: 'give', en: 'Give me ___', groups: [0, 1],
      es: function (w) { return ['Dame ' + (w.esMass ? '' : esDef(w)) + w.es[0] + ', por favor.', 'DAH-meh ' + (w.esMass ? '' : esDefSay(w)) + w.es[1] + ', pohr fah-BOHR', 'Give me the ' + w.en + ', please.']; },
      mr: function (w) { return ['मला ' + w.mr[0] + ' दे.', 'mala ' + w.mr[1] + ' de', 'Give me the ' + w.en + '.']; },
      gu: function (w) { return ['મને ' + w.gu[0] + ' આપ.', 'mane ' + w.gu[1] + ' aap', 'Give me the ' + w.en + '.']; },
      hi: function (w) { return ['मुझे ' + w.hi[0] + ' दो।', 'mujhe ' + w.hi[1] + ' do', 'Give me the ' + w.en + '.']; },
      ne: function (w) { return ['मलाई ' + w.ne[0] + ' देऊ।', 'malaai ' + w.ne[1] + ' deu', 'Give me the ' + w.en + '.']; } },
    { id: 'where', en: 'Where is ___?', groups: [0, 2, 5],
      es: function (w) { return ['¿Dónde está ' + esDef(w) + w.es[0] + '?', 'DOHN-deh ehs-TAH ' + esDefSay(w) + w.es[1] + '?', 'Where is the ' + w.en + '?']; },
      mr: function (w) { return [w.mr[0] + ' कुठे आहे?', w.mr[1] + ' kuthe aahe?', 'Where is the ' + w.en + '?']; },
      gu: function (w) { return [w.gu[0] + ' ક્યાં છે?', w.gu[1] + ' kyaan chhe?', 'Where is the ' + w.en + '?']; },
      hi: function (w) { return [w.hi[0] + ' कहाँ है?', w.hi[1] + ' kahaan hai?', 'Where is the ' + w.en + '?']; },
      ne: function (w) { return [w.ne[0] + ' कहाँ छ?', w.ne[1] + ' kahaan chha?', 'Where is the ' + w.en + '?']; } },
    { id: 'or', en: '___ or ___?', groups: [1], two: true,
      es: function (a, b) { return ['¿' + cap(a.es[0]) + ' o ' + b.es[0] + '?', a.es[1] + ' oh ' + b.es[1] + '?', cap(a.en) + ' or ' + b.en + '?']; },
      mr: function (a, b) { return [a.mr[0] + ' की ' + b.mr[0] + '?', a.mr[1] + ' ki ' + b.mr[1] + '?', cap(a.en) + ' or ' + b.en + '?']; },
      gu: function (a, b) { return [a.gu[0] + ' કે ' + b.gu[0] + '?', a.gu[1] + ' ke ' + b.gu[1] + '?', cap(a.en) + ' or ' + b.en + '?']; },
      hi: function (a, b) { return [a.hi[0] + ' या ' + b.hi[0] + '?', a.hi[1] + ' yaa ' + b.hi[1] + '?', cap(a.en) + ' or ' + b.en + '?']; },
      ne: function (a, b) { return [a.ne[0] + ' कि ' + b.ne[0] + '?', a.ne[1] + ' ki ' + b.ne[1] + '?', cap(a.en) + ' or ' + b.en + '?']; } }
  ];
  /* "Not that one": a fixed chunk, said whole. */
  W.YA_NOT = { es: ['Ese no.', 'EH-seh noh'], mr: ['ते नाही.', 'te naahi'], gu: ['એ નહીં.', 'e nahin'], hi: ['वो नहीं।', 'vo nahin'], ne: ['त्यो होइन।', 'tyo hoina'] };

  /* Sound clues: only the few sounds that trip up English speakers. Not an alphabet lesson. */
  var IND_SOFT = 'Put your tongue right on the back of your top teeth. It is softer than an English t or d.';
  var IND_HARD = 'Curl the tip of your tongue back and tap the roof of your mouth. It sounds a bit like an American t, but harder.';
  var IND_PUFF = 'Some sounds come with a puff of air. Hold your hand in front of your mouth: you feel the air on kh, gh and ph, but not on k, g and p.';
  W.YA_CLUES = {
    es: [
      { t: 'Two kinds of R', d: 'One r in the middle of a word is a quick tap, like the tt in "butter" said fast. A double rr is a long rolled sound, like a purring motor.', ex: [['pero', 'PEH-roh', 'but'], ['perro', 'PEH-rroh', 'dog']], pair: true },
      { t: 'J sounds like a breathy H', d: 'The Spanish j is like an h with a little scratch in the throat.', ex: [['jugo', 'HOO-goh', 'juice'], ['ojo', 'OH-hoh', 'eye']] },
      { t: 'H is silent', d: 'Spanish never says the h. Just skip it.', ex: [['hola', 'OH-lah', 'hello'], ['huevo', 'WEH-boh', 'egg']] },
      { t: 'Ñ is like the ny in canyon', d: 'An n with a wave on top makes a soft ny sound.', ex: [['niño', 'NEE-nyoh', 'child'], ['año', 'AH-nyoh', 'year']] },
      { t: 'Short, clean vowels', d: 'A, e, i, o, u are always short and never slide. Mesa is MEH-sah, not MAY-suh.', ex: [['mesa', 'MEH-sah', 'table'], ['uno', 'OO-noh', 'one']] }
    ],
    hi: [
      { t: 'Soft t and d', d: IND_SOFT, ex: [['तीन', 'teen', 'three'], ['दाल', 'daal', 'lentils']] },
      { t: 'Hard T and D', d: IND_HARD + ' Listen: daal (lentils) and Daal (branch) are different words.', ex: [['दाल', 'daal', 'lentils'], ['डाल', 'Daal', 'branch']], pair: true },
      { t: 'A puff of air', d: IND_PUFF, ex: [['पल', 'pal', 'moment'], ['फल', 'phal', 'fruit']], pair: true },
      { t: 'Sounds through the nose', d: 'The little moon on top of a letter means the sound goes through your nose, like humming.', ex: [['हाँ', 'haan', 'yes'], ['पाँच', 'paanch', 'five']] }
    ],
    mr: [
      { t: 'Soft t and d', d: IND_SOFT, ex: [['तीन', 'teen', 'three'], ['दार', 'daar', 'door']] },
      { t: 'Hard T and D', d: IND_HARD, ex: [['टोपी', 'Topi', 'cap'], ['डोळा', 'Dola', 'eye']] },
      { t: 'A puff of air', d: IND_PUFF, ex: [['घर', 'ghar', 'house'], ['फूल', 'phool', 'flower']] },
      { t: 'The curled L', d: 'Marathi has a second L: curl your tongue back and say l. It is in kele (banana) and Dola (eye).', ex: [['केळे', 'kele', 'banana'], ['डोळा', 'Dola', 'eye']] }
    ],
    gu: [
      { t: 'Soft t and d', d: IND_SOFT, ex: [['ત્રણ', 'tran', 'three'], ['દસ', 'das', 'ten']] },
      { t: 'Hard T and D', d: IND_HARD, ex: [['ટામેટું', 'Taametu', 'tomato'], ['દડો', 'daDo', 'ball']] },
      { t: 'A puff of air', d: IND_PUFF, ex: [['ઘર', 'ghar', 'house'], ['ફૂલ', 'phool', 'flower']] },
      { t: 'The curled L', d: 'Gujarati has a second L: curl your tongue back and say l. It is in kelu (banana).', ex: [['કેળું', 'kelu', 'banana'], ['સોળ', 'sol', 'sixteen']] }
    ],
    ne: [
      { t: 'Soft t and d', d: IND_SOFT, ex: [['तीन', 'teen', 'three'], ['दश', 'das', 'ten']] },
      { t: 'Hard T and D', d: IND_HARD, ex: [['टोपी', 'Topi', 'cap'], ['डुङ्गा', 'Dunga', 'boat']] },
      { t: 'A puff of air', d: IND_PUFF, ex: [['घर', 'ghar', 'house'], ['फूल', 'phool', 'flower']] },
      { t: 'V often sounds like B', d: 'In Nepali, the letter written as v is often said like b. Thank you sounds like dhanyabaad.', ex: [['धन्यवाद', 'dhanyabaad', 'thank you']] }
    ]
  };

  /* Warm-ups: two minutes of silly mouth games. The device says each sound; the child copies it in a funny voice. */
  W.YA_WARM = {
    es: [
      { t: 'Motor mouth', d: 'Say each word like a racing car. Make the rr roll and buzz.', play: ['perro', 'carro', 'arroz'] },
      { t: 'Robot vowels', d: 'Say the five vowels like a robot: short and sharp.', play: ['a', 'e', 'i', 'o', 'u'] },
      { t: 'Dragon breath', d: 'Make the j scratchy, like a sleepy dragon.', play: ['jugo', 'ajo', 'ojo'] }
    ],
    ind: [
      { t: 'Puff test', d: 'Hold a hand in front of your mouth. One sound makes a puff of air, the other does not.', play: ['क', 'ख', 'प', 'फ'] },
      { t: 'Tongue curl', d: 'First the tongue touches the teeth, then it curls back like a monster.', play: ['त', 'ट', 'द', 'ड'] },
      { t: 'Nose hum', d: 'Say it plain, then hum it through your nose like a bee.', play: ['आ', 'आँ', 'हा', 'हाँ'] }
    ],
    gu: [
      { t: 'Puff test', d: 'Hold a hand in front of your mouth. One sound makes a puff of air, the other does not.', play: ['ક', 'ખ', 'પ', 'ફ'] },
      { t: 'Tongue curl', d: 'First the tongue touches the teeth, then it curls back like a monster.', play: ['ત', 'ટ', 'દ', 'ડ'] },
      { t: 'Nose hum', d: 'Say it plain, then hum it through your nose like a bee.', play: ['આ', 'આં', 'હા', 'હાં'] }
    ]
  };
})();
