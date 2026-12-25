/* Yaanstep Akshar 0.6.0: more words, action commands and "touch it" sentences.
   Each line: English | picture (emoji) | group | Spanish word/say/article(/m for mass) | Marathi word/say | Gujarati | Hindi | Nepali
   Written by AI agents; not yet checked by a speaker of each language. */
(function () {
  'use strict';
  var W = window;
  W.YA_GROUPS.push('Clothes', 'Toys and play');
  var LINES = [
    /* At home (0) */
    'window|🪟|0|ventana/behn-TAH-nah/la|खिडकी/khidki|બારી/baari|खिड़की/khidki|झ्याल/jhyaal',
    'bag|👜|0|bolsa/BOHL-sah/la|पिशवी/pishvi|થેલી/theli|थैला/thaila|झोला/jhola',
    'phone|📱|0|teléfono/teh-LEH-foh-noh/el|फोन/fon|ફોન/fon|फ़ोन/fon|फोन/fon',
    'clock|⏰|0|reloj/reh-LOH/el|घड्याळ/ghadyaal|ઘડિયાળ/ghadiyaal|घड़ी/ghadi|घडी/ghadi',
    'pillow|🛌|0|almohada/ahl-moh-AH-dah/la|उशी/ushi|ઓશીકું/oshiku|तकिया/takiya|सिरानी/siraani',
    'blanket||0|cobija/koh-BEE-hah/la|पांघरूण/paangharun|ધાબળો/dhaablo|कंबल/kambal|कम्बल/kambal',
    'bottle|🍼|0|botella/boh-TEH-yah/la|बाटली/baatli|બાટલી/baatli|बोतल/botal|बोतल/botal',
    'key|🔑|0|llave/YAH-beh/la|किल्ली/killi|ચાવી/chaavi|चाबी/chaabi|साँचो/saancho',
    'soap|🧼|0|jabón/hah-BOHN/el|साबण/saaban|સાબુ/saabu|साबुन/saabun|साबुन/saabun',
    'toothbrush|🪥|0|cepillo de dientes/seh-PEE-yoh deh DYEHN-tehs/el|टूथब्रश/toothbrush|ટૂથબ્રશ/toothbrush|टूथब्रश/toothbrush|ब्रस/bras',
    'towel|🧺|0|toalla/toh-AH-yah/la|टॉवेल/taavel|ટુવાલ/tuvaal|तौलिया/tauliya|तौलिया/tauliya',
    'comb|🪮|0|peine/PAY-neh/el|कंगवा/kangva|કાંસકો/kaansko|कंघी/kanghi|काइयो/kaaiyo',
    'mirror|🪞|0|espejo/ehs-PEH-hoh/el|आरसा/aarsa|અરીસો/areeso|शीशा/sheesha|ऐना/aina',
    'pencil|✏️|0|lápiz/LAH-pees/el|पेन्सिल/pensil|પેન્સિલ/pensil|पेंसिल/pensil|सिसाकलम/sisaakalam',
    'paper|📄|0|papel/pah-PEHL/el/m|कागद/kaagad|કાગળ/kaagal|कागज़/kaagaz|कागज/kaagaj',
    'bowl|🥣|0|tazón/tah-SOHN/el|वाटी/vaati|વાટકી/vaatki|कटोरी/katori|कचौरा/kachaura',
    'glass|🥛|0|vaso/BAH-soh/el|पेला/pela|ગ્લાસ/glaas|गिलास/gilaas|गिलास/gilaas',
    'umbrella|☂️|0|paraguas/pah-RAH-gwahs/el|छत्री/chhatri|છત્રી/chhatri|छाता/chhaata|छाता/chhaataa',
    'broom|🧹|0|escoba/ehs-KOH-bah/la|झाडू/jhaadu|સાવરણી/saavarni|झाड़ू/jhaadu|कुचो/kucho',
    'fan|🌀|0|ventilador/behn-tee-lah-DOHR/el|पंखा/pankha|પંખો/pankho|पंखा/pankha|पंखा/pankha',
    'television|📺|0|tele/TEH-leh/la|टीव्ही/tee-vee|ટીવી/tee-vee|टीवी/tee-vee|टिभी/tibhi',
    /* Food and drink (1) */
    'orange|🍊|1|naranja/nah-RAHN-hah/la|संत्रे/santre|નારંગી/naarangi|संतरा/santra|सुन्तला/suntala',
    'grape|🍇|1|uva/OO-bah/la|द्राक्ष/draaksh|દ્રાક્ષ/draaksh|अंगूर/angoor|अङ्गुर/angur',
    'tomato|🍅|1|tomate/toh-MAH-teh/el|टोमॅटो/tomato|ટામેટું/taametu|टमाटर/tamaatar|गोलभेडा/golbheda',
    'carrot|🥕|1|zanahoria/sah-nah-OH-ryah/la|गाजर/gaajar|ગાજર/gaajar|गाजर/gaajar|गाजर/gaajar',
    'potato|🥔|1|papa/PAH-pah/la|बटाटा/bataata|બટાકું/bataaku|आलू/aaloo|आलु/aalu',
    'onion|🧅|1|cebolla/seh-BOH-yah/la|कांदा/kaanda|ડુંગળી/dungli|प्याज़/pyaaz|प्याज/pyaaj',
    'corn|🌽|1|elote/eh-LOH-teh/el|मका/maka|મકાઈ/makaai|भुट्टा/bhutta|मकै/makai',
    'watermelon|🍉|1|sandía/sahn-DEE-ah/la|कलिंगड/kalingad|તરબૂચ/tarbooch|तरबूज़/tarbooz|तरबुजा/tarbuja',
    'pineapple|🍍|1|piña/PEE-nyah/la|अननस/ananas|અનાનસ/anaanas|अनानास/anaanaas|भुइँकटहर/bhuinkatahar',
    'juice|🧃|1|jugo/HOO-goh/el/m|रस/ras|રસ/ras|जूस/joos|जुस/jus',
    'cake|🎂|1|pastel/pahs-TEHL/el|केक/kek|કેક/kek|केक/kek|केक/kek',
    'ice cream|🍦|1|helado/eh-LAH-doh/el|आइसक्रीम/aaiskreem|આઇસક્રીમ/aaiskreem|आइसक्रीम/aaiskreem|आइसक्रिम/aaiskrim',
    'chocolate|🍫|1|chocolate/choh-koh-LAH-teh/el/m|चॉकलेट/chokalet|ચોકલેટ/chokalet|चॉकलेट/chokalet|चकलेट/chakalet',
    'honey|🍯|1|miel/myehl/la/m|मध/madh|મધ/madh|शहद/shahad|मह/mah',
    'butter|🧈|1|mantequilla/mahn-teh-KEE-yah/la/m|लोणी/loni|માખણ/maakhan|मक्खन/makkhan|नौनी/nauni',
    'yogurt||1|yogur/yoh-GOOR/el/m|दही/dahi|દહીં/dahin|दही/dahi|दही/dahi',
    'cheese|🧀|1|queso/KEH-soh/el/m|चीज/cheez|ચીઝ/cheez|चीज़/cheez|चिज/chij',
    'sweets|🍬|1|dulce/DOOL-seh/el|मिठाई/mithaai|મીઠાઈ/meethaai|मिठाई/mithaai|मिठाई/mithaai',
    'food|🍽️|1|comida/koh-MEE-dah/la/m|जेवण/jevan|જમવાનું/jamvaanu|खाना/khaana|खाना/khaanaa',
    /* Animals (2) */
    'lion|🦁|2|león/leh-OHN/el|सिंह/sinha|સિંહ/sinh|शेर/sher|सिंह/singha',
    'tiger|🐯|2|tigre/TEE-greh/el|वाघ/vaagh|વાઘ/vaagh|बाघ/baagh|बाघ/baagh',
    'bear|🐻|2|oso/OH-soh/el|अस्वल/asval|રીંછ/reenchh|भालू/bhaalu|भालु/bhaalu',
    'rabbit|🐰|2|conejo/koh-NEH-hoh/el|ससा/sasa|સસલું/saslu|खरगोश/khargosh|खरायो/kharaayo',
    'mouse|🐭|2|ratón/rah-TOHN/el|उंदीर/undeer|ઉંદર/undar|चूहा/chooha|मुसो/muso',
    'frog|🐸|2|rana/RAH-nah/la|बेडूक/beduk|દેડકો/dedko|मेंढक/mendhak|भ्यागुतो/bhyaaguto',
    'duck|🦆|2|pato/PAH-toh/el|बदक/badak|બતક/batak|बत्तख/battakh|हाँस/haans',
    'hen|🐔|2|gallina/gah-YEE-nah/la|कोंबडी/kombdi|મરઘી/marghi|मुर्गी/murgi|कुखुरा/kukhura',
    'sheep|🐑|2|oveja/oh-BEH-hah/la|मेंढी/mendhi|ઘેટું/ghetu|भेड़/bhed|भेडा/bheda',
    'snake|🐍|2|serpiente/sehr-PYEHN-teh/la|साप/saap|સાપ/saap|साँप/saanp|सर्प/sarpa',
    'butterfly|🦋|2|mariposa/mah-ree-POH-sah/la|फुलपाखरू/phulpaakharu|પતંગિયું/patangiyu|तितली/titli|पुतली/putali',
    'ant|🐜|2|hormiga/ohr-MEE-gah/la|मुंगी/mungi|કીડી/keedi|चींटी/cheenti|कमिला/kamilaa',
    'peacock|🦚|2|pavo real/PAH-boh reh-AHL/el|मोर/mor|મોર/mor|मोर/mor|मुजुर/mujur',
    'camel|🐫|2|camello/kah-MEH-yoh/el|उंट/unt|ઊંટ/oont|ऊँट/oont|ऊँट/oont',
    'giraffe|🦒|2|jirafa/hee-RAH-fah/la|जिराफ/jiraaf|જિરાફ/jiraaf|जिराफ़/jiraaf|जिराफ/jiraaph',
    'turtle|🐢|2|tortuga/tohr-TOO-gah/la|कासव/kaasav|કાચબો/kaachbo|कछुआ/kachhua|कछुवा/kachhuwa',
    'owl|🦉|2|búho/BOO-oh/el|घुबड/ghubad|ઘુવડ/ghuvad|उल्लू/ulloo|लाटोकोसेरो/laatokosero',
    'parrot|🦜|2|loro/LOH-roh/el|पोपट/popat|પોપટ/popat|तोता/tota|सुगा/suga',
    'crow|🐦‍⬛|2|cuervo/KWEHR-boh/el|कावळा/kaavla|કાગડો/kaagdo|कौआ/kauaa|काग/kaag',
    'donkey|🫏|2|burro/BOO-rroh/el|गाढव/gaadhav|ગધેડો/gadhedo|गधा/gadha|गधा/gadha',
    'squirrel|🐿️|2|ardilla/ahr-DEE-yah/la|खार/khaar|ખિસકોલી/khiskoli|गिलहरी/gilahari|लोखर्के/lokharke',
    'pig|🐷|2|cerdo/SEHR-doh/el|डुक्कर/dukkar|ડુક્કર/dukkar|सूअर/suar|सुँगुर/sungur',
    /* Family and me (3) */
    'baby|👶|3|bebé/beh-BEH/el|बाळ/baal|બાળક/baalak|बच्चा/bachcha|बच्चा/bachchaa',
    'boy|👦|3|niño/NEE-nyoh/el|मुलगा/mulga|છોકરો/chhokro|लड़का/ladka|केटा/keta',
    'girl|👧|3|niña/NEE-nyah/la|मुलगी/mulgi|છોકરી/chhokri|लड़की/ladki|केटी/keti',
    'teacher|🧑‍🏫|3|maestra/mah-EHS-trah/la|शिक्षक/shikshak|શિક્ષક/shikshak|शिक्षक/shikshak|शिक्षक/shikshak',
    'family|👨‍👩‍👧|3|familia/fah-MEE-lyah/la|कुटुंब/kutumb|પરિવાર/parivaar|परिवार/parivaar|परिवार/pariwaar',
    /* Outside (4) */
    'bus|🚌|4|autobús/ow-toh-BOOS/el|बस/bas|બસ/bas|बस/bas|बस/bas',
    'truck|🚚|4|camión/kah-MYOHN/el|ट्रक/trak|ટ્રક/trak|ट्रक/trak|ट्रक/trak',
    'train|🚆|4|tren/trehn/el|आगगाडी/aaggaadi|ટ્રેન/tren|रेलगाड़ी/relgaadi|रेल/rel',
    'airplane|✈️|4|avión/ah-BYOHN/el|विमान/vimaan|વિમાન/vimaan|हवाई जहाज़/havaai jahaaz|हवाईजहाज/havaaijahaaj',
    'bicycle|🚲|4|bicicleta/bee-see-KLEH-tah/la|सायकल/saaykal|સાયકલ/saaykal|साइकिल/saaikil|साइकल/saaikal',
    'mountain|⛰️|4|montaña/mohn-TAH-nyah/la|डोंगर/dongar|પર્વત/parvat|पहाड़/pahaad|पहाड/pahaad',
    'cloud|☁️|4|nube/NOO-beh/la|ढग/dhag|વાદળ/vaadal|बादल/baadal|बादल/baadal',
    'grass|🌱|4|pasto/PAHS-toh/el/m|गवत/gavat|ઘાસ/ghaas|घास/ghaas|घाँस/ghaans',
    'leaf|🍃|4|hoja/OH-hah/la|पान/paan|પાંદડું/paandadu|पत्ता/patta|पात/paat',
    'stone|🪨|4|piedra/PYEH-drah/la|दगड/dagad|પથ્થર/patthar|पत्थर/patthar|ढुङ्गा/dhunga',
    'sand|🏖️|4|arena/ah-REH-nah/la/m|वाळू/vaalu|રેતી/reti|रेत/ret|बालुवा/baaluwa',
    'sea|🌊|4|mar/mahr/el|समुद्र/samudra|દરિયો/dariyo|समुद्र/samudra|समुद्र/samudra',
    'fire|🔥|4|fuego/FWEH-goh/el/m|आग/aag|આગ/aag|आग/aag|आगो/aago',
    'shop|🏪|4|tienda/TYEHN-dah/la|दुकान/dukaan|દુકાન/dukaan|दुकान/dukaan|पसल/pasal',
    'garden|🏡|4|jardín/hahr-DEEN/el|बाग/baag|બગીચો/bageecho|बगीचा/bageecha|बगैँचा/bagainchaa',
    /* My body (5) */
    'hair|💇|5|pelo/PEH-loh/el|केस/kes|વાળ/vaal|बाल/baal|कपाल/kapaal',
    'tooth|🦷|5|diente/DYEHN-teh/el|दात/daat|દાંત/daant|दाँत/daant|दाँत/daant',
    'tongue|👅|5|lengua/LEHN-gwah/la|जीभ/jeebh|જીભ/jeebh|जीभ/jeebh|जिब्रो/jibro',
    'finger|☝️|5|dedo/DEH-doh/el|बोट/bot|આંગળી/aangli|उँगली/ungli|औँला/aunlaa',
    'tummy||5|panza/PAHN-sah/la|पोट/pot|પેટ/pet|पेट/pet|पेट/pet',
    'knee|🦵|5|rodilla/roh-DEE-yah/la|गुडघा/gudgha|ઘૂંટણ/ghoontan|घुटना/ghutna|घुँडा/ghundaa',
    'face|🙂|5|cara/KAH-rah/la|चेहरा/chehra|ચહેરો/chahero|चेहरा/chehra|अनुहार/anuhaar',
    'back||5|espalda/ehs-PAHL-dah/la|पाठ/paath|પીઠ/peeth|पीठ/peeth|ढाड/dhaad',
    'shoulder|🤷|5|hombro/OHM-broh/el|खांदा/khaanda|ખભો/khabho|कंधा/kandha|काँध/kaandh',
    /* Colours (6): no article in Spanish */
    'pink|🩷|6|rosa/ROH-sah/|गुलाबी/gulaabi|ગુલાબી/gulaabi|गुलाबी/gulaabi|गुलाबी/gulaabi',
    'orange colour|🟧|6|anaranjado/ah-nah-rahn-HAH-doh/|नारिंगी/naaringi|કેસરી/kesari|नारंगी/naarangi|सुन्तले/suntale',
    'purple|🟪|6|morado/moh-RAH-doh/|जांभळा/jaambhla|જાંબલી/jaambli|बैंगनी/baingani|बैजनी/baijani',
    'brown|🟫|6|café/kah-FEH/|तपकिरी/tapkiri|કથ્થઈ/katthai|भूरा/bhoora|खैरो/khairo',
    /* Clothes (8) */
    'shirt|👕|8|camisa/kah-MEE-sah/la|शर्ट/shart|શર્ટ/shart|कमीज़/kameez|कमिज/kamij',
    'trousers|👖|8|pantalón/pahn-tah-LOHN/el|पँट/pant|પેન્ટ/pent|पैंट/pant|पाइन्ट/paaint',
    'dress|👗|8|vestido/behs-TEE-doh/el|फ्रॉक/frok|ફ્રોક/frok|फ्रॉक/frok|फ्रक/phrak',
    'shoe|👟|8|zapato/sah-PAH-toh/el|बूट/boot|બૂટ/boot|जूता/joota|जुत्ता/jutta',
    'sock|🧦|8|calcetín/kahl-seh-TEEN/el|मोजा/moja|મોજું/moju|मोज़ा/moza|मोजा/moja',
    'cap|🧢|8|gorra/GOH-rrah/la|टोपी/topi|ટોપી/topi|टोपी/topi|टोपी/topi',
    'jacket|🧥|8|chamarra/chah-MAH-rrah/la|जाकीट/jaakeet|જેકેટ/jeket|जैकेट/jaiket|ज्याकेट/jyaaket',
    'glasses|👓|8|lentes/LEHN-tehs/|चष्मा/chashma|ચશ્માં/chashmaa|चश्मा/chashma|चस्मा/chasmaa',
    /* Toys and play (9) */
    'toy|🧸|9|juguete/hoo-GEH-teh/el|खेळणे/khelne|રમકડું/ramakdu|खिलौना/khilauna|खेलौना/khelauna',
    'doll|🪆|9|muñeca/moo-NYEH-kah/la|बाहुली/baahuli|ઢીંગલી/dhingli|गुड़िया/gudiya|गुडिया/gudiyaa',
    'kite|🪁|9|papalote/pah-pah-LOH-teh/el|पतंग/patang|પતંગ/patang|पतंग/patang|चङ्गा/changa',
    'balloon|🎈|9|globo/GLOH-boh/el|फुगा/fuga|ફુગ્ગો/fuggo|गुब्बारा/gubbaara|बेलुन/belun',
    'swing||9|columpio/koh-LOOM-pyoh/el|झोका/jhoka|હીંચકો/hinchko|झूला/jhoola|पिङ/ping',
    'drum|🥁|9|tambor/tahm-BOHR/el|ढोल/dhol|ઢોલ/dhol|ढोल/dhol|ढोल/dhol',
    'puzzle|🧩|9|rompecabezas/rohm-peh-kah-BEH-sahs/el|कोडे/kode|કોયડો/koydo|पहेली/paheli|पजल/pajal',
    'game|🎲|9|juego/HWEH-goh/el|खेळ/khel|રમત/ramat|खेल/khel|खेल/khel'
  ];
  var ACTS = W.YA_ACTS || {};
  Object.assign(ACTS, { fire: 'Wiggle your fingers like flames. Real fire is only for grown-ups.', candle: 'Hold up one finger and pretend to blow it out.',
    baby: 'Rock a pretend baby.', boy: 'Point to a boy in a picture.', girl: 'Point to a girl in a picture.', teacher: 'Pretend to write on a board.', family: 'Give your family a hug.',
    bus: 'Hold a big steering wheel and drive.', truck: 'Pull the horn: honk, honk!', train: 'Chug along: choo choo!', airplane: 'Stretch out your arms and fly.', bicycle: 'Pedal with your hands.', motorbike: 'Hold the handlebars: vroom!', rocket: 'Count down, 3, 2, 1, and jump up.',
    umbrella: 'Pretend to open an umbrella.', phone: 'Pretend to say hello on the phone.', key: 'Pretend to turn a key.', pillow: 'Rest your head on your hands.', toothbrush: 'Pretend to brush your teeth.', drum: 'Drum on your knees.', guitar: 'Strum a pretend guitar.', kite: 'Pretend to hold a kite string.', balloon: 'Puff your cheeks and blow up a balloon.', bell: 'Pretend to ring a bell.' });
  LINES.forEach(function (line) {
    var p = line.split('|'), es = p[3].split('/');
    var w = { en: p[0], emo: p[1], g: +p[2], es: [es[0], es[1]], esArt: es[2] || '', esMass: es[3] === 'm' };
    ['mr', 'gu', 'hi', 'ne'].forEach(function (k, i) { var x = p[4 + i].split('/'); w[k] = [x[0], x[1]]; });
    W.YA_WORDS.push(w);
    if (!ACTS[w.en]) ACTS[w.en] = w.g === 2 ? 'Move or make a sound like this animal.' : w.g === 5 ? 'Point to your ' + w.en + '.' : w.g === 6 ? 'Find something this colour near you.' : w.g === 8 ? 'Pretend to put it on.' : w.g === 1 ? 'Pretend to eat or drink it.' : 'Draw its shape in the air with your finger.';
  });

  /* Action words: the grown-up (or the device) says it, the child does it. Short, friendly command forms. */
  W.YA_ACTIONS = [
    ['Jump', '🦘', 'Salta/SAHL-tah', 'उडी मार/udi maar', 'કૂદ/kood', 'कूदो/koodo', 'उफ्र/uphra'],
    ['Run on the spot', '🏃', 'Corre/KOH-rreh', 'पळ/pal', 'દોડ/dod', 'दौड़ो/daudo', 'दौड/daud'],
    ['Sit down', '🪑', 'Siéntate/SYEHN-tah-teh', 'बस/bas', 'બેસ/bes', 'बैठो/baitho', 'बस/bas'],
    ['Get up', '🧍', 'Levántate/leh-BAHN-tah-teh', 'उठ/uth', 'ઊઠ/ooth', 'उठो/utho', 'उठ/uth'],
    ['Clap', '👏', 'Aplaude/ah-PLOW-deh', 'टाळ्या वाजव/taalya vaajav', 'તાળી પાડ/taali paad', 'ताली बजाओ/taali bajaao', 'ताली बजाऊ/taali bajaau'],
    ['Dance', '💃', 'Baila/BYE-lah', 'नाच/naach', 'નાચ/naach', 'नाचो/naacho', 'नाच/naach'],
    ['Sleep', '😴', 'Duerme/DWEHR-meh', 'झोप/jhop', 'સૂઈ જા/sooi jaa', 'सो जाओ/so jaao', 'सुत/sut'],
    ['Eat', '😋', 'Come/KOH-meh', 'खा/khaa', 'ખા/khaa', 'खाओ/khaao', 'खाऊ/khaau'],
    ['Drink', '🥤', 'Toma/TOH-mah', 'पी/pee', 'પી/pee', 'पियो/piyo', 'पिऊ/piu'],
    ['Walk', '🚶', 'Camina/kah-MEE-nah', 'चाल/chaal', 'ચાલ/chaal', 'चलो/chalo', 'हिँड/hind'],
    ['Sing', '🎤', 'Canta/KAHN-tah', 'गा/gaa', 'ગા/gaa', 'गाओ/gaao', 'गाऊ/gaau'],
    ['Look', '👀', 'Mira/MEE-rah', 'बघ/bagh', 'જો/jo', 'देखो/dekho', 'हेर/her'],
    ['Listen', '👂', 'Escucha/ehs-KOO-chah', 'ऐक/aik', 'સાંભળ/saambhal', 'सुनो/suno', 'सुन/sun'],
    ['Come here', '🫴', 'Ven/behn', 'इकडे ये/ikde ye', 'અહીં આવ/ahin aav', 'इधर आओ/idhar aao', 'यता आऊ/yataa aau'],
    ['Stop', '✋', 'Para/PAH-rah', 'थांब/thaamb', 'થોભ/thobh', 'रुको/ruko', 'रोकिऊ/rokiu']
  ].map(function (a) { var o = { en: a[0], emo: a[1] }; ['es', 'mr', 'gu', 'hi', 'ne'].forEach(function (k, i) { var x = a[2 + i].split('/'); o[k] = [x[0], x[1]]; }); return o; });

  /* "Touch it" sentences, made on the spot from body words and things in the room.
     Marathi and Gujarati use "Show the ___" (the noun does not change); the others say "Touch the ___". */
  W.YA_TOUCH = {
    es: function (w) { return ['Toca ' + (w.esArt ? w.esArt + ' ' : '') + w.es[0] + '.', 'TOH-kah ' + (w.esArt === 'el' ? 'ehl ' : w.esArt === 'la' ? 'lah ' : '') + w.es[1], 'Touch the ' + w.en + '.']; },
    mr: function (w) { return [w.mr[0] + ' दाखव.', w.mr[1] + ' daakhav', 'Show the ' + w.en + '.']; },
    gu: function (w) { return [w.gu[0] + ' બતાવ.', w.gu[1] + ' bataav', 'Show the ' + w.en + '.']; },
    hi: function (w) { return [w.hi[0] + ' छुओ।', w.hi[1] + ' chhuo', 'Touch the ' + w.en + '.']; },
    ne: function (w) { return [w.ne[0] + ' छोऊ।', w.ne[1] + ' chhou', 'Touch the ' + w.en + '.']; }
  };
})();
