/* Yaanstep Akshar 0.7.0: 46 more everyday words, and a new group, Weather and sky (22 Dec 2026).
   Same line format as akshar-more.js: English | picture (emoji) | group | Spanish word/say/article(/m for mass) | Marathi word/say | Gujarati | Hindi | Nepali
   Written by AI agents; not yet checked by a speaker of each language. */
(function () {
  'use strict';
  var W = window;
  if (!W.YA_WORDS || !W.YA_GROUPS) return;
  W.YA_GROUPS.push('Weather and sky'); // group 10
  var LINES = [
    /* Food and drink (1) */
    'lemon|🍋|1|limón/lee-MOHN/el|लिंबू/limbu|લીંબુ/limbu|नींबू/neembu|कागती/kaagati',
    'coconut|🥥|1|coco/KOH-koh/el|नारळ/naaral|નાળિયેર/naariyer|नारियल/naariyal|नरिवल/nariwal',
    'strawberry|🍓|1|fresa/FREH-sah/la|स्ट्रॉबेरी/strawberry|સ્ટ્રોબેરી/strawberry|स्ट्रॉबेरी/strawberry|स्ट्रबेरी/strawberry',
    'pear|🍐|1|pera/PEH-rah/la|नासपती/naaspati|નાસપતી/naaspati|नाशपाती/naashpaati|नासपाती/naaspaati',
    'cucumber|🥒|1|pepino/peh-PEE-noh/el|काकडी/kaakdi|કાકડી/kaakdi|खीरा/kheera|काँक्रो/kaankro',
    'chilli|🌶️|1|chile/CHEE-leh/el|मिरची/mirchi|મરચું/marchu|मिर्च/mirch|खुर्सानी/khursaani',
    'soup|🍲|1|sopa/SOH-pah/la/m|सूप/soop|સૂપ/soop|सूप/soop|सुप/sup',
    'biscuit|🍪|1|galleta/gah-YEH-tah/la|बिस्किट/biskit|બિસ્કિટ/biskit|बिस्कुट/biskut|बिस्कुट/biskut',
    'peanut|🥜|1|cacahuate/kah-kah-WAH-teh/el|शेंगदाणा/shengdaana|મગફળી/magfali|मूँगफली/moongphali|बदाम/badaam',
    /* Animals (2) */
    'whale|🐋|2|ballena/bah-YEH-nah/la|देवमासा/devmaasa|વ્હેલ/vhel|व्हेल/vhel|ह्वेल/hvel',
    'dolphin|🐬|2|delfín/dehl-FEEN/el|डॉल्फिन/dolphin|ડોલ્ફિન/dolphin|डॉल्फ़िन/dolphin|डल्फिन/dalphin',
    'zebra|🦓|2|cebra/SEH-brah/la|झेब्रा/jhebra|ઝીબ્રા/zeebra|ज़ेबरा/zebra|जेब्रा/jebra',
    'fox|🦊|2|zorro/SOH-rroh/el|कोल्हा/kolha|લોંકડી/lonkdi|लोमड़ी/lomdi|फ्याउरो/phyauro',
    'wolf|🐺|2|lobo/LOH-boh/el|लांडगा/laandga|વરુ/varu|भेड़िया/bhediya|ब्वाँसो/bwaanso',
    'deer|🦌|2|venado/beh-NAH-doh/el|हरीण/harin|હરણ/haran|हिरण/hiran|मृग/mrig',
    'crab|🦀|2|cangrejo/kahn-GREH-hoh/el|खेकडा/khekda|કરચલો/karchalo|केकड़ा/kekda|गंगटो/gangato',
    'spider|🕷️|2|araña/ah-RAH-nyah/la|कोळी/koli|કરોળિયો/karoliyo|मकड़ी/makdi|माकुरो/maakuro',
    'snail|🐌|2|caracol/kah-rah-KOHL/el|गोगलगाय/gogalgaay|ગોકળગાય/gokalgaay|घोंघा/ghongha|शंखेकीरा/shankhekira',
    'penguin|🐧|2|pingüino/peen-GWEE-noh/el|पेंग्विन/penguin|પેંગ્વિન/penguin|पेंगुइन/penguin|पेंगुइन/penguin',
    'kangaroo|🦘|2|canguro/kahn-GOO-roh/el|कांगारू/kaangaaru|કાંગારુ/kaangaaru|कंगारू/kangaaru|कङ्गारु/kangaaru',
    'buffalo|🐃|2|búfalo/BOO-fah-loh/el|म्हैस/mhais|ભેંસ/bhens|भैंस/bhains|भैंसी/bhainsi',
    'mosquito|🦟|2|mosquito/mohs-KEE-toh/el|डास/daas|મચ્છર/machchhar|मच्छर/machchhar|लामखुट्टे/laamkhutte',
    /* My body (5) */
    'arm|💪|5|brazo/BRAH-soh/el|बाहू/baahu|બાવડું/baavdu|बाँह/baanh|पाखुरा/paakhura',
    'bone|🦴|5|hueso/WEH-soh/el|हाड/haad|હાડકું/haadku|हड्डी/haddi|हड्डी/haddi',
    /* Outside (4) */
    'bridge|🌉|4|puente/PWEHN-teh/el|पूल/pool|પુલ/pul|पुल/pul|पुल/pul',
    'hospital|🏥|4|hospital/ohs-pee-TAHL/el|दवाखाना/davaakhaana|દવાખાનું/davaakhaanu|अस्पताल/aspataal|अस्पताल/aspataal',
    'motorbike|🏍️|4|moto/MOH-toh/la|मोटरसायकल/motarsaayakal|મોટરસાઇકલ/motarsaaikal|मोटरसाइकिल/motarsaaikil|मोटरसाइकल/motarsaaikal',
    'rocket|🚀|4|cohete/koh-EH-teh/el|रॉकेट/raket|રૉકેટ/raket|रॉकेट/raket|रकेट/raket',
    /* Clothes (8) */
    'ring|💍|8|anillo/ah-NEE-yoh/el|अंगठी/angthi|વીંટી/veenti|अँगूठी/angoothi|औंठी/aunthi',
    'crown|👑|8|corona/koh-ROH-nah/la|मुकुट/mukut|મુગટ/mugat|मुकुट/mukut|मुकुट/mukut',
    /* At home (0) */
    'candle|🕯️|0|vela/BEH-lah/la|मेणबत्ती/menbatti|મીણબત્તી/meenbatti|मोमबत्ती/mombatti|मैनबत्ती/mainbatti',
    'bucket|🪣|0|cubeta/koo-BEH-tah/la|बादली/baadli|ડોલ/dol|बाल्टी/baalti|बाल्टिन/baaltin',
    'gift|🎁|0|regalo/reh-GAH-loh/el|भेट/bhet|ભેટ/bhet|तोहफ़ा/tohfa|उपहार/upahaar',
    'box|📦|0|caja/KAH-hah/la|खोका/khoka|ખોખું/khokhu|डिब्बा/dibba|बाकस/baakas',
    'light bulb|💡|0|foco/FOH-koh/el|बल्ब/balb|બલ્બ/balb|बल्ब/balb|बल्ब/balb',
    'computer|💻|0|computadora/kohm-poo-tah-DOH-rah/la|संगणक/sanganak|કમ્પ્યુટર/kampyutar|कंप्यूटर/kampyootar|कम्प्युटर/kampyutar',
    /* Toys and play (9) */
    'robot|🤖|9|robot/roh-BOHT/el|रोबोट/robot|રોબોટ/robot|रोबोट/robot|रोबोट/robot',
    'guitar|🎸|9|guitarra/gee-TAH-rrah/la|गिटार/gitaar|ગિટાર/gitaar|गिटार/gitaar|गितार/gitaar',
    'bell|🔔|9|campana/kahm-PAH-nah/la|घंटा/ghanta|ઘંટડી/ghantadi|घंटी/ghanti|घण्टी/ghanti',
    /* Weather and sky (10) */
    'snow|❄️|10|nieve/NYEH-beh/la/m|बर्फ/barph|બરફ/baraf|बर्फ़/barph|हिउँ/hiun',
    'wind|🌬️|10|viento/BYEHN-toh/el|वारा/vaara|પવન/pavan|हवा/hava|हावा/haawa',
    'rainbow|🌈|10|arcoíris/ahr-koh-EE-rees/el|इंद्रधनुष्य/indradhanushya|મેઘધનુષ્ય/meghdhanushya|इंद्रधनुष/indradhanush|इन्द्रेणी/indreni',
    'lightning|⚡|10|rayo/RAH-yoh/el|वीज/veej|વીજળી/veejli|बिजली/bijli|चट्याङ/chatyaang',
    'morning|🌅|10|mañana/mah-NYAH-nah/la|सकाळ/sakaal|સવાર/savaar|सुबह/subah|बिहान/bihaan',
    'night|🌃|10|noche/NOH-cheh/la|रात्र/raatra|રાત/raat|रात/raat|रात/raat',
    'day|🏙️|10|día/DEE-ah/el|दिवस/divas|દિવસ/divas|दिन/din|दिन/din'
  ];
  var ACTS = W.YA_ACTS || (W.YA_ACTS = {});
  ACTS.bone = 'Tap your arm: you can feel the bone inside.';
  ACTS.day = 'Stretch up high like the sun in the day.';
  ACTS.night = 'Close your eyes and pretend to sleep.';
  ACTS.morning = 'Stretch and yawn like you just woke up.';
  var have = {};
  W.YA_WORDS.forEach(function (w) { have[w.en] = true; });
  LINES.forEach(function (line) {
    var p = line.split('|'), es = p[3].split('/');
    if (have[p[0]]) return;
    var w = { en: p[0], emo: p[1], g: +p[2], es: [es[0], es[1]], esArt: es[2] || '', esMass: es[3] === 'm' };
    ['mr', 'gu', 'hi', 'ne'].forEach(function (k, i) { var x = p[4 + i].split('/'); w[k] = [x[0], x[1]]; });
    W.YA_WORDS.push(w);
    if (!ACTS[w.en]) ACTS[w.en] = w.g === 2 ? 'Move or make a sound like this animal.' : w.g === 5 ? 'Point to your ' + w.en + '.' : w.g === 8 ? 'Pretend to put it on.' : w.g === 1 ? 'Pretend to eat or drink it.' : w.g === 10 ? 'Show it with your hands and face.' : 'Draw its shape in the air with your finger.';
  });
}());
