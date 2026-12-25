/* Yaanstep Diya: story text. Pictures carry no writing; all words live here, one entry per language.
   To add a language: add it to YD_LANGS and YD_UI, then add its text to every title and page below. */
window.YD_VERSION = '0.167.0';
window.YD_LANGS = { en: { name: 'English', voice: 'en' }, mr: { name: 'मराठी', voice: 'mr' }, gu: { name: 'ગુજરાતી', voice: 'gu' }, ne: { name: 'नेपाली', voice: 'ne' } };
window.YD_UI = {
  en: { read: 'Read to me', stop: 'Stop reading', back: 'Back', next: 'Next', first: 'Start again', nextch: 'Next chapter', page: 'Page {n} of {t}', chapter: 'Chapter', chapters: 'Chapters',
        settings: 'Settings', lang: 'Story language', done: 'Done', choose: 'Choose your language', chooseNote: 'You can change this later in Settings.',
        novoice: 'Read aloud is not available in {l} on this device yet. We are working on it. Until then, please read the story together.', noread: 'This device cannot read aloud. Please read the page together.' },
  mr: { read: 'वाचून दाखवा', stop: 'वाचन थांबवा', back: 'मागे', next: 'पुढे', first: 'पहिल्यापासून', nextch: 'पुढचा भाग', page: 'पान {n} / {t}', chapter: 'भाग', chapters: 'भाग',
        settings: 'सेटिंग्ज', lang: 'गोष्टीची भाषा', done: 'झाले', choose: 'तुमची भाषा निवडा', chooseNote: 'नंतर सेटिंग्जमध्ये भाषा बदलता येईल.',
        novoice: 'या उपकरणावर {l} भाषेत वाचून दाखवणे अजून उपलब्ध नाही. आम्ही त्यावर काम करत आहोत. तोपर्यंत गोष्ट एकत्र वाचा.', noread: 'हे उपकरण वाचून दाखवू शकत नाही. कृपया पान एकत्र वाचा.' },
  gu: { read: 'વાંચી સંભળાવો', stop: 'વાંચન બંધ કરો', back: 'પાછળ', next: 'આગળ', first: 'ફરી શરૂથી', nextch: 'આગળનો ભાગ', page: 'પાનું {n} / {t}', chapter: 'ભાગ', chapters: 'ભાગ',
        settings: 'સેટિંગ્સ', lang: 'વાર્તાની ભાષા', done: 'થઈ ગયું', choose: 'તમારી ભાષા પસંદ કરો', chooseNote: 'પછીથી સેટિંગ્સમાં ભાષા બદલી શકાશે.',
        novoice: 'આ ઉપકરણ પર {l} ભાષામાં વાંચી સંભળાવવાની સુવિધા હજી ઉપલબ્ધ નથી. અમે તેના પર કામ કરી રહ્યા છીએ. ત્યાં સુધી વાર્તા સાથે મળીને વાંચો.', noread: 'આ ઉપકરણ વાંચી સંભળાવી શકતું નથી. કૃપા કરીને પાનું સાથે વાંચો.' },
  ne: { read: 'पढेर सुनाउनुहोस्', stop: 'पढ्न रोक्नुहोस्', back: 'पछाडि', next: 'अगाडि', first: 'सुरुदेखि', nextch: 'अर्को भाग', page: 'पाना {n} / {t}', chapter: 'भाग', chapters: 'भागहरू',
        settings: 'सेटिङ', lang: 'कथाको भाषा', done: 'भयो', choose: 'आफ्नो भाषा छान्नुहोस्', chooseNote: 'पछि सेटिङमा भाषा बदल्न सकिन्छ।',
        novoice: 'यो उपकरणमा {l} भाषामा पढेर सुनाउने सुविधा अहिले उपलब्ध छैन। हामी यसमा काम गर्दैछौं। त्यतिन्जेल कथा सँगै पढ्नुहोस्।', noread: 'यो उपकरणले पढेर सुनाउन सक्दैन। कृपया पाना सँगै पढ्नुहोस्।' }
};
window.YD_STORY = {
  id: 'datta', complete: true, dir: 'assets/diya/datta/',
  title: { en: 'Datta and His Twenty-Four Teachers', mr: 'दत्त आणि त्यांचे चोवीस गुरू', gu: 'દત્ત અને તેમના ચોવીસ ગુરુ', ne: 'दत्त र उनका चौबीस गुरु' },
  learnTitle: { en: 'What we learn', mr: 'आपण काय शिकलो', gu: 'આપણે શું શીખ્યા', ne: 'हामीले के सिक्यौँ' },
  wonderTitle: { en: 'The living wonder', mr: 'आजही जागती श्रद्धा', gu: 'આજે પણ જીવંત શ્રદ્ધા', ne: 'आज पनि जीवित आस्था' },
  was: [[0,0,5],[1,0,5],[1,5,5],[1,10,5],[2,0,5],[2,5,5],[2,10,5],[3,0,5],[3,5,5],[3,10,5]],
  chapters: [
 {
  "title": {
   "en": "Anasuya's Kind Heart",
   "mr": "अनसूयेचे प्रेमळ मन",
   "gu": "અનસૂયાનું પ્રેમાળ મન",
   "ne": "अनसूयाको दयालु मन"
  },
  "pages": [
   {
    "img": "c1-p1.jpg",
    "alt": "Sage Atri and Anasuya stand outside a small hut in a green forest, near a stream and deer.",
    "text": {
     "en": "Long, long ago, in a quiet green forest, lived a wise sage named Atri and his wife, Anasuya. Their home was a small hut beside a stream. They did not have many things, but they were happy.",
     "mr": "खूप खूप वर्षांपूर्वी, एका शांत हिरव्यागार जंगलात अत्री नावाचे एक ज्ञानी ऋषी आणि त्यांची पत्नी अनसूया राहत होते. ओढ्याकाठी त्यांची छोटीशी झोपडी होती. त्यांच्याकडे फार वस्तू नव्हत्या, पण ते आनंदी होते.",
     "gu": "બહુ બહુ વર્ષો પહેલાં, એક શાંત લીલાછમ જંગલમાં અત્રિ નામના એક જ્ઞાની ઋષિ અને તેમનાં પત્ની અનસૂયા રહેતાં હતાં. ઝરણા પાસે તેમની નાનકડી ઝૂંપડી હતી. તેમની પાસે બહુ વસ્તુઓ નહોતી, પણ તેઓ ખુશ હતાં.",
     "ne": "धेरै धेरै वर्ष पहिले, एउटा शान्त हरियो जङ्गलमा अत्रि नाम गरेका एक ज्ञानी ऋषि र उनकी पत्नी अनसूया बस्थे। खोलाको किनारमा उनीहरूको सानो झुपडी थियो। उनीहरूसँग धेरै सामान थिएन, तर उनीहरू खुसी थिए।"
    }
   },
   {
    "img": "c1-p2.jpg",
    "alt": "Anasuya serves food to tired travellers while Atri pours water for them.",
    "text": {
     "en": "Anasuya had the kindest heart. When tired travellers came by, she gave them food and Atri gave them cool water. She shared with the deer and the birds too. No one ever left her door hungry.",
     "mr": "अनसूयेचे मन खूप प्रेमळ होते. थकलेले वाटसरू आले की ती त्यांना जेवू घालायची आणि अत्री ऋषी त्यांना थंड पाणी द्यायचे. ती हरणांना आणि पक्ष्यांनाही खाऊ घालायची. तिच्या दारातून कोणीही उपाशी परत जात नसे.",
     "gu": "અનસૂયાનું મન બહુ પ્રેમાળ હતું. થાકેલા મુસાફરો આવે ત્યારે તે તેમને જમાડતી અને અત્રિ ઋષિ તેમને ઠંડું પાણી આપતા. તે હરણ અને પક્ષીઓને પણ ખવડાવતી. તેના દરવાજેથી કોઈ ભૂખ્યું પાછું જતું નહોતું.",
     "ne": "अनसूयाको मन धेरै दयालु थियो। थाकेका यात्रीहरू आउँदा उनी खाना खुवाउँथिन् र अत्रि ऋषि चिसो पानी दिन्थे। उनी मृग र चराहरूलाई पनि खुवाउँथिन्। उनको ढोकाबाट कोही पनि भोकै फर्किँदैनथ्यो।"
    }
   },
   {
    "img": "c1-p3.jpg",
    "alt": "Three gods appear on a cloud above Atri and Anasuya, who fold their hands.",
    "text": {
     "en": "Stories of her kindness travelled far, even up to the heavens. One day Brahma, Vishnu and Shiva came to see for themselves. They were so pleased that they smiled and gave Atri and Anasuya a blessing.",
     "mr": "तिच्या चांगुलपणाच्या गोष्टी दूरवर पसरल्या, अगदी स्वर्गापर्यंत पोहोचल्या. एके दिवशी ब्रह्मा, विष्णू आणि महेश स्वतः पाहायला आले. ते खूप प्रसन्न झाले आणि त्यांनी हसून अत्री आणि अनसूयेला आशीर्वाद दिला.",
     "gu": "તેની ભલાઈની વાતો દૂર દૂર સુધી ફેલાઈ, છેક સ્વર્ગ સુધી પહોંચી. એક દિવસ બ્રહ્મા, વિષ્ણુ અને મહેશ જાતે જોવા આવ્યા. તેઓ બહુ પ્રસન્ન થયા અને હસીને અત્રિ અને અનસૂયાને આશીર્વાદ આપ્યા.",
     "ne": "उनको भलाइका कुरा टाढा टाढासम्म फैलिए, स्वर्गसम्मै पुगे। एक दिन ब्रह्मा, विष्णु र महेश आफैँ हेर्न आए। उनीहरू धेरै प्रसन्न भए र मुस्कुराउँदै अत्रि र अनसूयालाई आशीर्वाद दिए।"
    }
   },
   {
    "img": "c1-p4.jpg",
    "alt": "Anasuya holds a smiling baby in the hut while Atri kneels beside them. Three small lights float above the baby.",
    "text": {
     "en": "Soon a baby boy was born in the little hut. He carried the blessing of all three, Brahma, Vishnu and Shiva, together. His happy parents named him Datta, which means \"given\", because he was a gift.",
     "mr": "लवकरच त्या छोट्या झोपडीत एका बाळाचा जन्म झाला. त्याच्याकडे ब्रह्मा, विष्णू आणि महेश या तिघांचाही आशीर्वाद होता. आनंदी आई-बाबांनी त्याचे नाव दत्त ठेवले. दत्त म्हणजे \"दिलेला\", कारण तो एक देणगी होता.",
     "gu": "થોડા સમય પછી એ નાની ઝૂંપડીમાં એક બાળકનો જન્મ થયો. તેની પાસે બ્રહ્મા, વિષ્ણુ અને મહેશ, ત્રણેયના આશીર્વાદ હતા. ખુશ માતા-પિતાએ તેનું નામ દત્ત રાખ્યું. દત્ત એટલે \"આપેલો\", કારણ કે તે એક ભેટ હતો.",
     "ne": "केही समयपछि त्यो सानो झुपडीमा एउटा बालकको जन्म भयो। उनीसँग ब्रह्मा, विष्णु र महेश तीनै जनाको आशीर्वाद थियो। खुसी आमाबुबाले उनको नाम दत्त राखे। दत्त भनेको \"दिइएको\" हो, किनभने उनी एउटा उपहार थिए।"
    }
   },
   {
    "img": "c1-p5.jpg",
    "alt": "Datta, shown with three faces and six arms, stands under a tree with four dogs and a white cow.",
    "text": {
     "en": "Datta grew up gentle and wise. People often picture him with three faces, to remember the three who blessed him. Four friendly dogs and a gentle cow stay close to him.",
     "mr": "दत्त मोठे झाले. ते प्रेमळ आणि ज्ञानी होते. आशीर्वाद देणाऱ्या तिघांची आठवण म्हणून लोक त्यांना तीन मुखांनी दाखवतात. चार प्रेमळ कुत्रे आणि एक शांत गाय नेहमी त्यांच्याजवळ असतात.",
     "gu": "દત્ત મોટા થયા. તેઓ પ્રેમાળ અને જ્ઞાની હતા. આશીર્વાદ આપનાર ત્રણેયની યાદમાં લોકો તેમને ત્રણ મુખ સાથે બતાવે છે. ચાર પ્રેમાળ કૂતરા અને એક શાંત ગાય હંમેશાં તેમની પાસે રહે છે.",
     "ne": "दत्त ठूला भए। उनी दयालु र ज्ञानी थिए। आशीर्वाद दिने तीनै जनाको सम्झनामा मानिसहरू उनलाई तीन मुखसहित देखाउँछन्। चारवटा मायालु कुकुर र एउटा शान्त गाई सधैँ उनको नजिक हुन्छन्।"
    }
   }
  ],
  "learn": {
   "en": "Kindness. Anasuya shared what she had with everyone who came to her door, people and animals alike. A kind heart is the greatest treasure a home can have.",
   "mr": "दयाळूपणा. अनसूयेने दारी आलेल्या प्रत्येकाला, माणसांना आणि प्राण्यांनाही, आपल्याकडचे वाटून दिले. प्रेमळ मन हाच घराचा सर्वात मोठा ठेवा आहे.",
   "gu": "દયા. અનસૂયાએ પોતાના દરવાજે આવેલા દરેકને, માણસોને અને પ્રાણીઓને પણ, પોતાની પાસે જે હતું તે વહેંચી આપ્યું. પ્રેમાળ મન એ જ ઘરનો સૌથી મોટો ખજાનો છે.",
   "ne": "दया। अनसूयाले आफ्नो ढोकामा आउने सबैलाई, मानिस र जनावर दुवैलाई, आफूसँग भएको कुरा बाँडिन्। दयालु मन नै घरको सबैभन्दा ठूलो धन हो।"
  },
  "wonder": {
   "en": "Even today, many families remember Datta with love. People say that being kind to a hungry guest, a dog or a cow is a way of honouring him.",
   "mr": "आजही अनेक कुटुंबे दत्तांची प्रेमाने आठवण करतात. लोक म्हणतात, भुकेल्या पाहुण्याशी, कुत्र्याशी किंवा गायीशी प्रेमाने वागणे म्हणजेच दत्तांची सेवा.",
   "gu": "આજે પણ ઘણા પરિવારો દત્તને પ્રેમથી યાદ કરે છે. લોકો કહે છે કે ભૂખ્યા મહેમાન, કૂતરા કે ગાય સાથે પ્રેમથી વર્તવું એ જ દત્તની સેવા છે.",
   "ne": "आज पनि धेरै परिवारले दत्तलाई मायाले सम्झन्छन्। मानिसहरू भन्छन्, भोको पाहुना, कुकुर वा गाईसँग दयालु हुनु नै दत्तको सेवा हो।"
  }
 },
 {
  "title": {
   "en": "The King's Question",
   "mr": "राजाचा प्रश्न",
   "gu": "રાજાનો પ્રશ્ન",
   "ne": "राजाको प्रश्न"
  },
  "pages": [
   {
    "img": "c2-p1.jpg",
    "alt": "A young king walks beside his white horse on a forest path, looking worried.",
    "text": {
     "en": "King Yadu had a palace, horses and gold. But one morning, walking in the forest, he felt worried. \"I have so much,\" he thought, \"so why is my heart not at peace?\"",
     "mr": "यदू राजाकडे राजवाडा, घोडे आणि सोने होते. पण एका सकाळी जंगलातून चालताना त्याला काळजी वाटू लागली. तो मनात म्हणाला, \"माझ्याकडे इतके सगळे आहे, तरी माझे मन शांत का नाही?\"",
     "gu": "યદુ રાજા પાસે મહેલ, ઘોડા અને સોનું હતું. પણ એક સવારે જંગલમાં ચાલતાં તેને ચિંતા થવા લાગી. તેણે મનમાં વિચાર્યું, \"મારી પાસે આટલું બધું છે, તો પણ મારું મન શાંત કેમ નથી?\"",
     "ne": "राजा यदुसँग दरबार, घोडा र सुन थियो। तर एक बिहान जङ्गलमा हिँड्दा उनलाई चिन्ता लाग्यो। उनले मनमनै सोचे, \"मसँग यति धेरै छ, तैपनि मेरो मन किन शान्त छैन?\""
    }
   },
   {
    "img": "c2-p2.jpg",
    "alt": "Datta sits smiling under a large tree with four dogs and a white cow beside him.",
    "text": {
     "en": "Under a big tree he saw someone sitting on the grass. It was Datta. He had no house and no treasure, only four dogs and a gentle cow beside him. Yet his smile was the happiest the king had ever seen.",
     "mr": "एका मोठ्या झाडाखाली त्याला कोणीतरी गवतावर बसलेले दिसले. ते दत्त होते. त्यांच्याकडे घर नव्हते, धन नव्हते. जवळ फक्त चार कुत्रे आणि एक शांत गाय होती. तरीही त्यांच्या चेहऱ्यावरचे हसू राजाने पाहिलेल्या सर्वांत आनंदी हसू होते.",
     "gu": "એક મોટા ઝાડ નીચે તેણે કોઈને ઘાસ પર બેઠેલા જોયા. તે દત્ત હતા. તેમની પાસે ઘર નહોતું, ધન નહોતું. પાસે ફક્ત ચાર કૂતરા અને એક શાંત ગાય હતી. તો પણ તેમનું સ્મિત રાજાએ જોયેલું સૌથી ખુશ સ્મિત હતું.",
     "ne": "एउटा ठूलो रूखमुनि उनले कोही घाँसमा बसिरहेको देखे। उनी दत्त थिए। उनीसँग घर थिएन, धन थिएन। साथमा चारवटा कुकुर र एउटा शान्त गाई मात्र थिए। तैपनि उनको मुस्कान राजाले देखेको सबैभन्दा खुसी मुस्कान थियो।"
    }
   },
   {
    "img": "c2-p3.jpg",
    "alt": "The king kneels with folded hands in front of Datta under the tree.",
    "text": {
     "en": "The king folded his hands and knelt. \"You own nothing, and still you are full of joy,\" he said. \"Please tell me your secret. Who taught you to be so happy?\"",
     "mr": "राजाने हात जोडले आणि गुडघे टेकले. तो म्हणाला, \"तुमच्याकडे काहीच नाही, तरी तुम्ही इतके आनंदी आहात. कृपा करून तुमचे गुपित सांगा. इतके आनंदी राहायला तुम्हाला कोणी शिकवले?\"",
     "gu": "રાજાએ હાથ જોડ્યા અને ઘૂંટણિયે બેઠો. તેણે કહ્યું, \"તમારી પાસે કંઈ નથી, તો પણ તમે આટલા આનંદમાં છો. કૃપા કરીને તમારું રહસ્ય કહો. આટલા ખુશ રહેતાં તમને કોણે શીખવ્યું?\"",
     "ne": "राजाले हात जोडे र घुँडा टेके। उनले भने, \"तपाईंसँग केही छैन, तैपनि तपाईं यति आनन्दित हुनुहुन्छ। कृपया आफ्नो रहस्य बताउनुहोस्। यसरी खुसी रहन तपाईंलाई कसले सिकायो?\""
    }
   },
   {
    "img": "c2-p4.jpg",
    "alt": "Datta shows the king the hills, sky, sun, moon, stream, a bee, a pigeon, a deer and a fish.",
    "text": {
     "en": "Datta laughed kindly. \"I have twenty-four teachers,\" he said. \"The earth, the wind and the sky. The sun, the moon and the river. The bee, the pigeon and the fish. Each one taught me something good.\"",
     "mr": "दत्त प्रेमाने हसले. ते म्हणाले, \"माझे चोवीस गुरू आहेत. पृथ्वी, वारा आणि आकाश. सूर्य, चंद्र आणि नदी. मधमाशी, कबुतर आणि मासा. प्रत्येकाने मला काहीतरी चांगले शिकवले.\"",
     "gu": "દત્ત પ્રેમથી હસ્યા. તેમણે કહ્યું, \"મારા ચોવીસ ગુરુ છે. પૃથ્વી, પવન અને આકાશ. સૂર્ય, ચંદ્ર અને નદી. મધમાખી, કબૂતર અને માછલી. દરેકે મને કંઈક સારું શીખવ્યું.\"",
     "ne": "दत्त मायाले हाँसे। उनले भने, \"मेरा चौबीस गुरु छन्। पृथ्वी, हावा र आकाश। सूर्य, चन्द्रमा र नदी। मौरी, परेवा र माछा। हरेकले मलाई केही राम्रो कुरा सिकाए।\""
    }
   },
   {
    "img": "c2-p5.jpg",
    "alt": "The king sits on the grass like a student, his crown beside him, as Datta touches the ground.",
    "text": {
     "en": "The king took off his crown and sat down like a student. \"Please teach me too,\" he said. Datta touched the ground. \"Let us begin with the earth,\" he said.",
     "mr": "राजाने आपला मुकुट काढून ठेवला आणि तो विद्यार्थ्यासारखा खाली बसला. तो म्हणाला, \"मलाही शिकवा.\" दत्तांनी जमिनीला हात लावला. ते म्हणाले, \"चला, पृथ्वीपासून सुरुवात करू.\"",
     "gu": "રાજાએ પોતાનો મુગટ ઉતારીને બાજુમાં મૂક્યો અને વિદ્યાર્થીની જેમ નીચે બેઠો. તેણે કહ્યું, \"મને પણ શીખવો.\" દત્તે જમીનને હાથ અડાડ્યો. તેમણે કહ્યું, \"ચાલો, પૃથ્વીથી શરૂઆત કરીએ.\"",
     "ne": "राजाले आफ्नो मुकुट फुकालेर छेउमा राखे र विद्यार्थीजस्तै भुइँमा बसे। उनले भने, \"मलाई पनि सिकाउनुहोस्।\" दत्तले जमिन छोए। उनले भने, \"आउनुहोस्, पृथ्वीबाट सुरु गरौँ।\""
    }
   },
   {
    "img": "c3-p1.jpg",
    "alt": "Datta rests a hand on the ground beside the king, while a farmer ploughs and children play in a field.",
    "text": {
     "en": "Datta put his hand on the ground. \"My first teacher is the earth,\" he said. \"People dig her and walk on her and run on her all day. She never gets angry. She keeps holding everyone up.\"",
     "mr": "दत्तांनी जमिनीवर हात ठेवला. ते म्हणाले, \"माझा पहिला गुरू म्हणजे पृथ्वी. लोक तिला खणतात, तिच्यावर चालतात, दिवसभर धावतात. तरी ती कधी रागावत नाही. ती सगळ्यांना सांभाळून धरते.\"",
     "gu": "દત્તે જમીન પર હાથ મૂક્યો. તેમણે કહ્યું, \"મારી પહેલી ગુરુ પૃથ્વી છે. લોકો તેને ખોદે છે, તેના પર ચાલે છે, આખો દિવસ દોડે છે. છતાં તે કદી ગુસ્સે થતી નથી. તે બધાને સંભાળી રાખે છે.\"",
     "ne": "दत्तले जमिनमा हात राखे। उनले भने, \"मेरो पहिलो गुरु पृथ्वी हो। मानिसहरू उसलाई खन्छन्, उसमाथि हिँड्छन्, दिनभर दौडन्छन्। तैपनि ऊ कहिल्यै रिसाउँदिन। उसले सबैलाई सम्हालेर राख्छे।\""
    }
   },
   {
    "img": "c3-p2.jpg",
    "alt": "A big tree gives shade and fruit to a traveller and children, and a stream from the hills gives water to a woman and a deer.",
    "text": {
     "en": "\"Look at the mountain and the tree,\" said Datta. \"The tree gives shade and fruit. The mountain gives water. They give to everyone and ask for nothing back.\"",
     "mr": "दत्त म्हणाले, \"डोंगर आणि झाड पाहा. झाड सावली आणि फळे देते. डोंगर पाणी देतो. ते सगळ्यांना देतात आणि बदल्यात काहीच मागत नाहीत.\"",
     "gu": "દત્તે કહ્યું, \"પર્વત અને ઝાડને જુઓ. ઝાડ છાંયો અને ફળ આપે છે. પર્વત પાણી આપે છે. તેઓ બધાને આપે છે અને બદલામાં કંઈ માગતા નથી.\"",
     "ne": "दत्तले भने, \"पहाड र रूखलाई हेर। रूखले छाया र फल दिन्छ। पहाडले पानी दिन्छ। उनीहरू सबैलाई दिन्छन् र बदलामा केही माग्दैनन्।\""
    }
   },
   {
    "img": "c3-p3.jpg",
    "alt": "The king holds out his hand to feel the wind on a flowery hill, with Datta beside him and petals blowing past.",
    "text": {
     "en": "A soft wind blew across the hill. \"The wind is my teacher too,\" said Datta. \"It touches flowers and dust, sweet smells and bad ones. But it keeps nothing and stays free.\"",
     "mr": "टेकडीवरून मंद वारा वाहू लागला. दत्त म्हणाले, \"वारा पण माझा गुरू आहे. तो फुलांना आणि धुळीला, सुगंधाला आणि दुर्गंधालाही स्पर्श करतो. पण तो काहीच धरून ठेवत नाही. तो मोकळा राहतो.\"",
     "gu": "ટેકરી પર મંદ પવન વાયો. દત્તે કહ્યું, \"પવન પણ મારો ગુરુ છે. તે ફૂલોને અને ધૂળને, સુગંધને અને દુર્ગંધને પણ અડે છે. પણ તે કશું પકડી રાખતો નથી. તે મુક્ત રહે છે.\"",
     "ne": "डाँडामा मन्द हावा चल्यो। दत्तले भने, \"हावा पनि मेरो गुरु हो। उसले फूल र धुलो, सुगन्ध र दुर्गन्ध सबैलाई छुन्छ। तर उसले केही समातेर राख्दैन। ऊ स्वतन्त्र रहन्छ।\""
    }
   },
   {
    "img": "c3-p4.jpg",
    "alt": "The king and Datta sit on a hill looking up at a wide blue sky with clouds, birds and a rainbow.",
    "text": {
     "en": "Then they looked up. \"The sky is so wide,\" said Datta. \"Clouds come and go, birds fly, storms pass. The sky has room for all of them and stays clear. A good heart is wide like the sky.\"",
     "mr": "मग त्यांनी वर पाहिले. दत्त म्हणाले, \"आकाश किती विशाल आहे! ढग येतात आणि जातात, पक्षी उडतात, वादळे निघून जातात. आकाशात सगळ्यांसाठी जागा असते आणि ते स्वच्छच राहते. चांगले मन आकाशासारखे विशाल असते.\"",
     "gu": "પછી તેમણે ઉપર જોયું. દત્તે કહ્યું, \"આકાશ કેટલું વિશાળ છે! વાદળો આવે અને જાય, પક્ષીઓ ઊડે, તોફાન પસાર થઈ જાય. આકાશમાં બધા માટે જગ્યા છે અને તે ચોખ્ખું જ રહે છે. સારું મન આકાશ જેવું વિશાળ હોય છે.\"",
     "ne": "त्यसपछि उनीहरूले माथि हेरे। दत्तले भने, \"आकाश कति फराकिलो छ! बादल आउँछन् र जान्छन्, चराहरू उड्छन्, आँधी बितेर जान्छ। आकाशमा सबैका लागि ठाउँ छ र ऊ सफा नै रहन्छ। असल मन आकाशजस्तै फराकिलो हुन्छ।\""
    }
   },
   {
    "img": "c3-p5.jpg",
    "alt": "In the evening a puppy tugs the king's shawl and he laughs and pats it, while Datta smiles.",
    "text": {
     "en": "That evening a puppy pulled at the king's shawl. The king did not get cross. He laughed and patted the puppy. \"I am learning from the earth,\" he said. Datta smiled.",
     "mr": "त्या संध्याकाळी एका पिल्लाने राजाची शाल ओढली. राजा रागावला नाही. तो हसला आणि त्याने पिल्लाला कुरवाळले. तो म्हणाला, \"मी पृथ्वीकडून शिकतो आहे.\" दत्त हसले.",
     "gu": "તે સાંજે એક ગલૂડિયાએ રાજાની શાલ ખેંચી. રાજા ગુસ્સે ન થયો. તે હસ્યો અને ગલૂડિયાને પંપાળ્યું. તેણે કહ્યું, \"હું પૃથ્વી પાસેથી શીખી રહ્યો છું.\" દત્ત હસ્યા.",
     "ne": "त्यो साँझ एउटा छाउराले राजाको पछ्यौरा तान्यो। राजा रिसाएनन्। उनी हाँसे र छाउरालाई सुमसुम्याए। उनले भने, \"म पृथ्वीबाट सिक्दैछु।\" दत्त मुस्कुराए।"
    }
   },
   {
    "img": "c4-p1.jpg",
    "alt": "Datta lifts clear water from a stream in his hands while the king watches.",
    "text": {
     "en": "Datta lifted clear water in his hands. \"Water is my teacher,\" he said. \"It is gentle and sweet. Whatever it touches becomes clean. Kind words do the same.\"",
     "mr": "दत्तांनी ओंजळीत स्वच्छ पाणी घेतले. ते म्हणाले, \"पाणी माझा गुरू आहे. ते कोमल आणि गोड असते. ज्याला ते स्पर्श करते ते स्वच्छ होते. गोड बोलणेही तसेच असते.\"",
     "gu": "દત્તે ખોબામાં ચોખ્ખું પાણી લીધું. તેમણે કહ્યું, \"પાણી મારો ગુરુ છે. તે કોમળ અને મીઠું હોય છે. તે જેને અડે તે ચોખ્ખું થઈ જાય છે. મીઠી વાણી પણ એવી જ હોય છે.\"",
     "ne": "दत्तले अञ्जुलीमा सफा पानी लिए। उनले भने, \"पानी मेरो गुरु हो। ऊ कोमल र मीठो हुन्छ। उसले जसलाई छुन्छ त्यो सफा हुन्छ। मीठो बोली पनि त्यस्तै हुन्छ।\""
    }
   },
   {
    "img": "c4-p2.jpg",
    "alt": "Datta, the king and a village family sit around a small fire at dusk.",
    "text": {
     "en": "At dusk they sat by a small fire. \"Fire gives light and warmth to everyone who comes near,\" said Datta. \"It does not ask who you are. Be bright like that.\"",
     "mr": "संध्याकाळी ते एका छोट्या शेकोटीजवळ बसले. दत्त म्हणाले, \"अग्नी जवळ येणाऱ्या प्रत्येकाला प्रकाश आणि ऊब देतो. तो कोण आहेस असे विचारत नाही. तुम्हीही तसेच तेजस्वी व्हा.\"",
     "gu": "સાંજે તેઓ એક નાના તાપણા પાસે બેઠા. દત્તે કહ્યું, \"અગ્નિ પાસે આવનાર દરેકને પ્રકાશ અને હૂંફ આપે છે. તે પૂછતો નથી કે તમે કોણ છો. તમે પણ એવા તેજસ્વી બનો.\"",
     "ne": "साँझमा उनीहरू सानो आगोको छेउमा बसे। दत्तले भने, \"आगोले नजिक आउने सबैलाई उज्यालो र न्यानो दिन्छ। उसले तिमी को हौ भनेर सोध्दैन। तिमी पनि त्यस्तै उज्यालो बन।\""
    }
   },
   {
    "img": "c4-p3.jpg",
    "alt": "The king points at the moon, shown in its changing shapes above a lake at night.",
    "text": {
     "en": "Night came. \"Look at the moon,\" said Datta. \"Some nights it looks thin and some nights round. But it is always the same moon. We grow and change too, and inside we are still ourselves.\"",
     "mr": "रात्र झाली. दत्त म्हणाले, \"चंद्राकडे पाहा. कधी तो बारीक दिसतो, कधी गोल. पण चंद्र तोच असतो. आपणही वाढतो, बदलतो, पण आतून आपण तेच असतो.\"",
     "gu": "રાત પડી. દત્તે કહ્યું, \"ચંદ્રને જુઓ. ક્યારેક તે પાતળો દેખાય છે, ક્યારેક ગોળ. પણ ચંદ્ર તો એ જ રહે છે. આપણે પણ મોટા થઈએ, બદલાઈએ, પણ અંદરથી આપણે એ જ રહીએ છીએ.\"",
     "ne": "रात भयो। दत्तले भने, \"चन्द्रमालाई हेर। कहिले ऊ मसिनो देखिन्छ, कहिले गोलो। तर चन्द्रमा उही हो। हामी पनि बढ्छौँ, बदलिन्छौँ, तर भित्रबाट हामी उही रहन्छौँ।\""
    }
   },
   {
    "img": "c4-p4.jpg",
    "alt": "The sun draws mist up from a lake into clouds, and rain falls on a farmer's green field.",
    "text": {
     "en": "In the morning the sun rose. \"The sun takes water up from the lake,\" said Datta, \"and gives it all back as rain. Whatever we receive, we should share.\"",
     "mr": "सकाळी सूर्य उगवला. दत्त म्हणाले, \"सूर्य तळ्यातले पाणी वर घेतो आणि ते सगळे पावसाच्या रूपाने परत देतो. आपल्याला जे मिळते ते आपण वाटून घ्यावे.\"",
     "gu": "સવારે સૂર્ય ઊગ્યો. દત્તે કહ્યું, \"સૂર્ય તળાવનું પાણી ઉપર લે છે અને તે બધું વરસાદ રૂપે પાછું આપે છે. આપણને જે મળે તે આપણે વહેંચવું જોઈએ.\"",
     "ne": "बिहान सूर्य उदायो। दत्तले भने, \"सूर्यले तालको पानी माथि लैजान्छ र त्यो सबै वर्षाको रूपमा फिर्ता दिन्छ। हामीले जे पाउँछौँ, त्यो बाँड्नुपर्छ।\""
    }
   },
   {
    "img": "c4-p5.jpg",
    "alt": "The king hands fruit to village children while the dogs drink from a bowl of water.",
    "text": {
     "en": "The king looked at his basket of fruit. He gave fruit to the village children and water to the dogs. \"Now I am like the sun,\" he laughed.",
     "mr": "राजाने आपल्या फळांच्या टोपलीकडे पाहिले. त्याने गावातल्या मुलांना फळे दिली आणि कुत्र्यांना पाणी दिले. तो हसून म्हणाला, \"आता मी सूर्यासारखा झालो.\"",
     "gu": "રાજાએ પોતાની ફળોની ટોપલી તરફ જોયું. તેણે ગામનાં બાળકોને ફળ આપ્યાં અને કૂતરાઓને પાણી આપ્યું. તે હસીને બોલ્યો, \"હવે હું સૂર્ય જેવો થયો.\"",
     "ne": "राजाले आफ्नो फलको डालोतिर हेरे। उनले गाउँका केटाकेटीलाई फल दिए र कुकुरहरूलाई पानी दिए। उनले हाँस्दै भने, \"अब म सूर्यजस्तै भएँ।\""
    }
   }
  ],
  "learn": {
   "en": "Sharing. Water, fire and the sun give to everyone. When we share what we have, there is enough for all.",
   "mr": "वाटून घेणे. पाणी, अग्नी आणि सूर्य सगळ्यांना देतात. आपल्याकडचे वाटून घेतले की सगळ्यांना पुरते.",
   "gu": "વહેંચવું. પાણી, અગ્નિ અને સૂર્ય બધાને આપે છે. આપણી પાસે જે છે તે વહેંચીએ તો બધાને પૂરતું મળે.",
   "ne": "बाँड्नु। पानी, आगो र सूर्यले सबैलाई दिन्छन्। आफूसँग भएको कुरा बाँड्दा सबैलाई पुग्छ।"
  },
  "wonder": {
   "en": "In many homes a small lamp is lit every evening, and many people greet the rising sun each morning with folded hands.",
   "mr": "अनेक घरांत रोज संध्याकाळी दिवा लावतात आणि अनेक लोक सकाळी उगवत्या सूर्याला हात जोडून नमस्कार करतात.",
   "gu": "ઘણાં ઘરોમાં રોજ સાંજે દીવો પ્રગટાવાય છે અને ઘણા લોકો સવારે ઊગતા સૂર્યને હાથ જોડીને નમન કરે છે.",
   "ne": "धेरै घरमा हरेक साँझ दियो बालिन्छ र धेरै मानिसहरू बिहान उदाउँदो सूर्यलाई हात जोडेर नमस्कार गर्छन्।"
  }
 },
 {
  "title": {
   "en": "The Bee and the Honey Gatherer",
   "mr": "मधमाशी आणि मध साठवणारा",
   "gu": "મધમાખી અને મધ સંઘરનાર",
   "ne": "मौरी र मह थुपार्ने मान्छे"
  },
  "pages": [
   {
    "img": "c5-p1.jpg",
    "alt": "Datta and the king look at a big sleepy python coiled on a warm rock.",
    "text": {
     "en": "On a warm rock lay a big sleepy python. \"This is my teacher too,\" said Datta. The king was surprised. \"He does not rush about,\" said Datta. \"He rests and is happy with what comes to him.\"",
     "mr": "एका उबदार खडकावर एक मोठा, झोपाळू अजगर पडला होता. दत्त म्हणाले, \"हाही माझा गुरू आहे.\" राजाला आश्चर्य वाटले. दत्त म्हणाले, \"तो धावपळ करत नाही. तो शांत राहतो आणि जे मिळेल त्यात समाधानी असतो.\"",
     "gu": "એક હૂંફાળા પથ્થર પર એક મોટો, ઊંઘણશી અજગર પડ્યો હતો. દત્તે કહ્યું, \"આ પણ મારો ગુરુ છે.\" રાજાને નવાઈ લાગી. દત્તે કહ્યું, \"તે દોડાદોડી કરતો નથી. તે શાંત રહે છે અને જે મળે તેમાં ખુશ રહે છે.\"",
     "ne": "एउटा न्यानो ढुङ्गामाथि एउटा ठूलो, निद्रालु अजिङ्गर सुतिरहेको थियो। दत्तले भने, \"यो पनि मेरो गुरु हो।\" राजा छक्क परे। दत्तले भने, \"ऊ हतार गर्दैन। ऊ शान्त बस्छ र जे आउँछ त्यसैमा खुसी हुन्छ।\""
    }
   },
   {
    "img": "c5-p2.jpg",
    "alt": "Three monkeys squabble over armfuls of fruit while the python rests happily with a butterfly on its head.",
    "text": {
     "en": "Nearby, three monkeys grabbed more and more fruit. They dropped it, quarrelled and looked worried. The python had one fruit beside him and a butterfly on his head. He was smiling.",
     "mr": "जवळच तीन माकडे जास्त जास्त फळे गोळा करत होती. फळे पडत होती, ती भांडत होती आणि काळजीत दिसत होती. अजगराजवळ एकच फळ होते आणि डोक्यावर एक फुलपाखरू बसले होते. तो हसत होता.",
     "gu": "પાસે જ ત્રણ વાંદરા વધુ ને વધુ ફળ ભેગાં કરતા હતા. ફળ પડી જતાં, તેઓ ઝઘડતા અને ચિંતામાં દેખાતા. અજગર પાસે એક જ ફળ હતું અને માથા પર એક પતંગિયું બેઠું હતું. તે હસતો હતો.",
     "ne": "नजिकै तीनवटा बाँदर झन् झन् धेरै फल बटुल्दै थिए। फल खस्थे, उनीहरू झगडा गर्थे र चिन्तित देखिन्थे। अजिङ्गरको छेउमा एउटै फल थियो र टाउकोमा एउटा पुतली बसेको थियो। ऊ मुस्कुराइरहेको थियो।"
    }
   },
   {
    "img": "c5-p3.jpg",
    "alt": "Datta and the king stand on a beach looking at a wide calm ocean.",
    "text": {
     "en": "Then they walked to the sea. \"The ocean is my teacher,\" said Datta. \"It is deep and calm. Nobody can see all that is inside it, and it never shows off.\"",
     "mr": "मग ते समुद्राकडे गेले. दत्त म्हणाले, \"समुद्र माझा गुरू आहे. तो खोल आणि शांत आहे. त्याच्या आत काय काय आहे हे कोणालाच पूर्ण दिसत नाही, तरी तो कधी बढाई मारत नाही.\"",
     "gu": "પછી તેઓ દરિયા તરફ ગયા. દત્તે કહ્યું, \"સમુદ્ર મારો ગુરુ છે. તે ઊંડો અને શાંત છે. તેની અંદર શું શું છે તે કોઈને પૂરું દેખાતું નથી, છતાં તે કદી બડાઈ મારતો નથી.\"",
     "ne": "त्यसपछि उनीहरू समुद्रतिर गए। दत्तले भने, \"समुद्र मेरो गुरु हो। ऊ गहिरो र शान्त छ। उसको भित्र के के छ भनेर कसैले पूरा देख्दैन, तैपनि ऊ कहिल्यै घमण्ड गर्दैन।\""
    }
   },
   {
    "img": "c5-p4.jpg",
    "alt": "Seen from above, full rivers on one side and a thin river on the other flow into a calm blue sea.",
    "text": {
     "en": "\"In the rains, rivers rush into the ocean. It does not overflow. In the dry season the rivers are thin. It does not shrink. Be steady like that, in happy days and in hard days.\"",
     "mr": "\"पावसाळ्यात नद्या वेगाने समुद्रात येतात. तरी तो ओसंडत नाही. उन्हाळ्यात नद्या बारीक होतात. तरी तो आटत नाही. आनंदाच्या दिवसांत आणि कठीण दिवसांतही असेच स्थिर राहा.\"",
     "gu": "\"ચોમાસામાં નદીઓ ધસમસતી સમુદ્રમાં આવે છે. છતાં તે છલકાતો નથી. ઉનાળામાં નદીઓ પાતળી થઈ જાય છે. છતાં તે સુકાતો નથી. સુખના દિવસોમાં અને કઠણ દિવસોમાં પણ આવા સ્થિર રહો.\"",
     "ne": "\"वर्षामा नदीहरू वेगले समुद्रमा आउँछन्। तैपनि ऊ पोखिँदैन। सुक्खा याममा नदीहरू साना हुन्छन्। तैपनि ऊ सुक्दैन। खुसीका दिनमा र गाह्रा दिनमा पनि यस्तै स्थिर रहनू।\""
    }
   },
   {
    "img": "c5-p5.jpg",
    "alt": "The king eats a simple meal from a leaf plate beside Datta at sunset, looking content.",
    "text": {
     "en": "That evening the king ate a simple meal of rice and fruit on a leaf. \"In my palace I had fifty dishes and still wanted more,\" he said. \"Today this is enough.\"",
     "mr": "त्या संध्याकाळी राजाने पानावर भात आणि फळांचे साधे जेवण घेतले. तो म्हणाला, \"राजवाड्यात माझ्यासमोर पन्नास पदार्थ असायचे, तरी मला आणखी हवे असायचे. आज एवढे पुरेसे आहे.\"",
     "gu": "તે સાંજે રાજાએ પાન પર ભાત અને ફળનું સાદું ભોજન લીધું. તેણે કહ્યું, \"મહેલમાં મારી સામે પચાસ વાનગીઓ હોય, છતાં મને વધુ જોઈતું. આજે આટલું પૂરતું છે.\"",
     "ne": "त्यो साँझ राजाले पातमा भात र फलको सादा खाना खाए। उनले भने, \"दरबारमा मेरो अगाडि पचास परिकार हुन्थे, तैपनि मलाई अझ चाहिन्थ्यो। आज यति नै पुग्छ।\""
    }
   },
   {
    "img": "c6-p1.jpg",
    "alt": "Datta and the king crouch in a flower garden watching a little bee.",
    "text": {
     "en": "In a garden a little bee flew from flower to flower. \"Watch her,\" said Datta. \"She takes one small sip from each flower and then moves on.\"",
     "mr": "एका बागेत एक छोटी मधमाशी फुलाफुलावर फिरत होती. दत्त म्हणाले, \"तिच्याकडे पाहा. ती प्रत्येक फुलातून थोडासाच मध घेते आणि पुढे जाते.\"",
     "gu": "એક બગીચામાં એક નાની મધમાખી ફૂલે ફૂલે ફરતી હતી. દત્તે કહ્યું, \"તેને જુઓ. તે દરેક ફૂલમાંથી થોડોક જ રસ લે છે અને આગળ વધે છે.\"",
     "ne": "एउटा बगैँचामा एउटा सानो मौरी फूलफूलमा उड्दै थियो। दत्तले भने, \"उसलाई हेर। उसले हरेक फूलबाट अलिकति मात्र रस लिन्छ र अगाडि बढ्छ।\""
    }
   },
   {
    "img": "c6-p2.jpg",
    "alt": "A smiling bee hovers by a big flower in a meadow of bright, unharmed flowers.",
    "text": {
     "en": "\"Not one flower is hurt,\" said Datta. \"Every flower stays bright and beautiful. The bee takes only what she needs. That is how to live gently.\"",
     "mr": "दत्त म्हणाले, \"एकाही फुलाला इजा होत नाही. प्रत्येक फूल तसेच टवटवीत राहते. मधमाशी गरजेपुरतेच घेते. हळुवारपणे जगणे म्हणजे हेच.\"",
     "gu": "દત્તે કહ્યું, \"એક પણ ફૂલને ઈજા થતી નથી. દરેક ફૂલ એવું જ તાજું રહે છે. મધમાખી જરૂર જેટલું જ લે છે. હળવાશથી જીવવું એ આ જ છે.\"",
     "ne": "दत्तले भने, \"एउटा पनि फूललाई चोट लाग्दैन। हरेक फूल उस्तै ताजा रहन्छ। मौरीले आफूलाई चाहिने जति मात्र लिन्छ। नरम भएर बाँच्नु भनेको यही हो।\""
    }
   },
   {
    "img": "c6-p3.jpg",
    "alt": "A worried man hugs a pot in a hut stacked with honey pots while two children look in at the door.",
    "text": {
     "en": "\"Now hear about a man who loved honey,\" said Datta. \"He filled his hut with pots and pots of it. He never ate it and never shared it. He only sat and guarded it.\"",
     "mr": "दत्त म्हणाले, \"आता मध आवडणाऱ्या एका माणसाची गोष्ट ऐका. त्याने आपली झोपडी मधाच्या घागरींनी भरून टाकली. तो मध खातही नसे आणि कोणाला देतही नसे. तो फक्त राखण करत बसे.\"",
     "gu": "દત્તે કહ્યું, \"હવે મધ ગમતા એક માણસની વાત સાંભળો. તેણે પોતાની ઝૂંપડી મધના ઘડાઓથી ભરી દીધી. તે મધ ખાતો પણ નહીં અને કોઈને આપતો પણ નહીં. તે બસ ચોકી કરતો બેસી રહેતો.\"",
     "ne": "दत्तले भने, \"अब मह मन पराउने एक जना मान्छेको कथा सुन। उसले आफ्नो झुपडी महका घैँटाले भरिदियो। ऊ मह खाँदैनथ्यो र कसैलाई दिँदैनथ्यो पनि। ऊ केवल पहरा दिएर बस्थ्यो।\""
    }
   },
   {
    "img": "c6-p4.jpg",
    "alt": "Honey spills from a cracked pot, ants march in and a monkey runs off with a pot while the man holds his head.",
    "text": {
     "en": "One day ants found the honey. A pot cracked and spilled. A monkey ran away with another. \"Oh!\" cried the man. \"If only I had shared it.\" What we keep too tightly, we often lose.",
     "mr": "एके दिवशी मुंग्यांना मध सापडला. एक घागर फुटली आणि मध सांडला. एक माकड दुसरी घागर घेऊन पळाले. तो माणूस म्हणाला, \"अरेरे! मी वाटून दिला असता तर किती बरे झाले असते.\" जे आपण फार घट्ट धरून ठेवतो ते बहुधा हातचे जाते.",
     "gu": "એક દિવસ કીડીઓને મધ મળી ગયું. એક ઘડો ફૂટ્યો અને મધ ઢોળાયું. એક વાંદરો બીજો ઘડો લઈને ભાગ્યો. તે માણસ બોલ્યો, \"અરેરે! મેં વહેંચ્યું હોત તો કેવું સારું થાત.\" જે આપણે બહુ કસીને પકડી રાખીએ છીએ તે ઘણી વાર હાથમાંથી જતું રહે છે.",
     "ne": "एक दिन कमिलाहरूले मह भेट्टाए। एउटा घैँटो फुट्यो र मह पोखियो। एउटा बाँदर अर्को घैँटो लिएर भाग्यो। त्यो मान्छेले भन्यो, \"हरे! मैले बाँडेको भए कति राम्रो हुन्थ्यो।\" जुन कुरा हामी धेरै कसेर समात्छौँ, त्यो प्रायः हातबाट जान्छ।"
    }
   },
   {
    "img": "c6-p5.jpg",
    "alt": "The king holds up one mango under a tree full of fruit, with parrots, a squirrel and children nearby.",
    "text": {
     "en": "The king picked one ripe mango and left the rest on the tree for the birds, the squirrel and the children. \"One is enough for me,\" he said.",
     "mr": "राजाने एकच पिकलेला आंबा तोडला आणि बाकीचे पक्ष्यांसाठी, खारीसाठी आणि मुलांसाठी झाडावरच ठेवले. तो म्हणाला, \"मला एक पुरेसा आहे.\"",
     "gu": "રાજાએ એક જ પાકી કેરી તોડી અને બાકીની પક્ષીઓ, ખિસકોલી અને બાળકો માટે ઝાડ પર જ રહેવા દીધી. તેણે કહ્યું, \"મારા માટે એક પૂરતી છે.\"",
     "ne": "राजाले एउटा मात्र पाकेको आँप टिपे र बाँकी चरा, लोखर्के र केटाकेटीका लागि रूखमै छोडे। उनले भने, \"मलाई एउटै पुग्छ।\""
    }
   },
   {
    "img": "c7-p1.jpg",
    "alt": "At night Datta gently guides a small moth away from a lamp flame while the king watches.",
    "text": {
     "en": "At night a little moth saw the lamp. \"So bright! So pretty!\" It flew closer and closer and forgot that fire is hot. Datta gently guided it away with his hand.",
     "mr": "रात्री एका छोट्या पतंगाने दिवा पाहिला. \"किती तेजस्वी! किती सुंदर!\" तो जवळ जवळ जाऊ लागला आणि आग गरम असते हे विसरला. दत्तांनी हाताने त्याला हळूच दूर केले.",
     "gu": "રાત્રે એક નાના ફૂદાએ દીવો જોયો. \"કેટલો તેજસ્વી! કેટલો સુંદર!\" તે નજીક ને નજીક જવા લાગ્યું અને ભૂલી ગયું કે આગ ગરમ હોય છે. દત્તે હાથથી તેને હળવેથી દૂર કર્યું.",
     "ne": "राति एउटा सानो पुतलीले दियो देख्यो। \"कति उज्यालो! कति राम्रो!\" ऊ नजिक नजिक जान थाल्यो र आगो तातो हुन्छ भन्ने बिर्स्यो। दत्तले हातले उसलाई बिस्तारै टाढा लगे।"
    }
   },
   {
    "img": "c7-p2.jpg",
    "alt": "A young deer follows ribbons of music with half-closed eyes toward a net on the ground, as a bird calls a warning.",
    "text": {
     "en": "\"Once a deer heard sweet music,\" said Datta. \"It followed the tune with its eyes half closed and did not see the net in front of it. A little bird called out just in time.\"",
     "mr": "दत्त म्हणाले, \"एकदा एका हरणाने गोड संगीत ऐकले. ते डोळे मिटून त्या सुरामागे चालू लागले आणि समोरचे जाळे त्याला दिसलेच नाही. एका छोट्या पक्ष्याने अगदी वेळेवर हाक मारली.\"",
     "gu": "દત્તે કહ્યું, \"એક વાર એક હરણે મીઠું સંગીત સાંભળ્યું. તે અર્ધી આંખો મીંચીને સૂરની પાછળ ચાલવા લાગ્યું અને સામેની જાળ તેને દેખાઈ જ નહીં. એક નાના પક્ષીએ બરાબર સમયસર બૂમ પાડી.\"",
     "ne": "दत्तले भने, \"एक पटक एउटा मृगले मीठो सङ्गीत सुन्यो। ऊ आधा आँखा चिम्लेर धुनको पछि लाग्यो र अगाडिको जाल देखेन। एउटा सानो चराले ठीक समयमा कराएर सचेत गरायो।\""
    }
   },
   {
    "img": "c7-p3.jpg",
    "alt": "Under water, an orange fish stares at a crumb on a line while a blue fish pulls it back.",
    "text": {
     "en": "\"And a fish saw a tasty crumb in the water. It wanted it so much that it did not see the line. Its friend pulled it back by the fin.\"",
     "mr": "\"आणि एका माशाला पाण्यात एक चविष्ट घास दिसला. तो त्याला इतका हवा होता की त्याला दोरी दिसलीच नाही. त्याच्या मित्राने त्याला पंख धरून मागे ओढले.\"",
     "gu": "\"અને એક માછલીએ પાણીમાં એક સ્વાદિષ્ટ ટુકડો જોયો. તેને તે એટલો જોઈતો હતો કે તેને દોરી દેખાઈ જ નહીં. તેના મિત્રે પાંખ પકડીને તેને પાછી ખેંચી.\"",
     "ne": "\"अनि एउटा माछाले पानीमा एउटा स्वादिलो टुक्रा देख्यो। उसलाई त्यो यति धेरै चाहियो कि उसले डोरी देखेन। उसको साथीले पखेटा समातेर उसलाई पछाडि तान्यो।\""
    }
   },
   {
    "img": "c7-p4.jpg",
    "alt": "Datta teaches the king by the stream, with the deer, the moth and the fish all safe nearby.",
    "text": {
     "en": "\"The moth loved what it saw. The deer loved what it heard. The fish loved what it tasted,\" said Datta. \"Good things are fine. But stop and think first, and you will stay safe.\"",
     "mr": "दत्त म्हणाले, \"पतंगाला जे दिसले ते आवडले. हरणाला जे ऐकू आले ते आवडले. माशाला चव आवडली. चांगल्या गोष्टी आवडणे ठीक आहे. पण आधी थांबा आणि विचार करा, म्हणजे तुम्ही सुरक्षित राहाल.\"",
     "gu": "દત્તે કહ્યું, \"ફૂદાને જે દેખાયું તે ગમ્યું. હરણને જે સંભળાયું તે ગમ્યું. માછલીને સ્વાદ ગમ્યો. સારી વસ્તુઓ ગમે તે ઠીક છે. પણ પહેલાં થોભો અને વિચારો, તો તમે સલામત રહેશો.\"",
     "ne": "दत्तले भने, \"पुतलीले देखेको कुरा मन परायो। मृगले सुनेको कुरा मन परायो। माछाले स्वाद मन परायो। राम्रा कुरा मन पराउनु ठीकै हो। तर पहिले रोकिएर सोच, अनि तिमी सुरक्षित रहनेछौ।\""
    }
   },
   {
    "img": "c7-p5.jpg",
    "alt": "A woman offers the king a plate piled with sweets and he takes just one, with children laughing beside them.",
    "text": {
     "en": "A kind woman offered the king a plate full of sweets. He took one and smiled. \"One is enough. Thank you.\" The children laughed.",
     "mr": "एका प्रेमळ बाईने राजासमोर लाडवांनी भरलेले ताट धरले. राजाने एकच लाडू घेतला आणि हसला. \"एक पुरे. धन्यवाद.\" मुले हसली.",
     "gu": "એક પ્રેમાળ બહેને રાજા સામે લાડુથી ભરેલી થાળી ધરી. રાજાએ એક જ લાડુ લીધો અને હસ્યો. \"એક બસ છે. આભાર.\" બાળકો હસ્યાં.",
     "ne": "एक जना दयालु महिलाले राजालाई लड्डुले भरिएको थाल दिइन्। राजाले एउटा मात्र लड्डु लिए र मुस्कुराए। \"एउटै पुग्छ। धन्यवाद।\" केटाकेटीहरू हाँसे।"
    }
   }
  ],
  "learn": {
   "en": "Self-control. When we want something very much, we stop and think first. Then we choose well.",
   "mr": "संयम. एखादी गोष्ट खूप हवीशी वाटली की आधी थांबून विचार करावा. मग योग्य निवड करता येते.",
   "gu": "સંયમ. કોઈ વસ્તુ બહુ જોઈતી હોય ત્યારે પહેલાં થોભીને વિચારીએ. પછી સાચી પસંદગી કરી શકાય.",
   "ne": "संयम। कुनै कुरा धेरै चाहिँदा पहिले रोकिएर सोचौँ। अनि सही छनोट गर्न सकिन्छ।"
  },
  "wonder": {
   "en": "On some days of the year many families choose to eat very simply, to practise saying \"this is enough\".",
   "mr": "वर्षातल्या काही दिवशी अनेक कुटुंबे मुद्दाम साधे जेवतात, \"एवढे पुरे\" म्हणायची सवय लागावी म्हणून.",
   "gu": "વર્ષના કેટલાક દિવસોએ ઘણા પરિવારો જાણીજોઈને સાદું જમે છે, \"આટલું બસ\" કહેવાની ટેવ પાડવા.",
   "ne": "वर्षका केही दिन धेरै परिवारले जानीजानी सादा खाना खान्छन्, \"यति पुग्छ\" भन्ने बानी बसाल्न।"
  }
 },
 {
  "title": {
   "en": "Everything Can Teach",
   "mr": "प्रत्येक गोष्ट शिकवते",
   "gu": "દરેક વસ્તુ શીખવે છે",
   "ne": "हरेक कुराले सिकाउँछ"
  },
  "pages": [
   {
    "img": "c8-p1.jpg",
    "alt": "A toddler sits on the grass laughing at butterflies while Datta and the king watch.",
    "text": {
     "en": "Near the village a little child sat on the grass, laughing at butterflies. \"This child is my teacher too,\" said Datta. \"No worries, no pride. Just joy.\"",
     "mr": "गावाजवळ एक लहान मूल गवतावर बसून फुलपाखरांकडे पाहून खिदळत होते. दत्त म्हणाले, \"हे बाळ पण माझा गुरू आहे. ना काळजी, ना गर्व. फक्त आनंद.\"",
     "gu": "ગામ પાસે એક નાનું બાળક ઘાસ પર બેસીને પતંગિયાં જોઈ ખડખડાટ હસતું હતું. દત્તે કહ્યું, \"આ બાળક પણ મારો ગુરુ છે. ન ચિંતા, ન અભિમાન. બસ આનંદ.\"",
     "ne": "गाउँ नजिकै एउटा सानो बच्चा घाँसमा बसेर पुतली हेर्दै खित्का छोड्दै थियो। दत्तले भने, \"यो बच्चा पनि मेरो गुरु हो। न चिन्ता, न घमण्ड। केवल आनन्द।\""
    }
   },
   {
    "img": "c8-p2.jpg",
    "alt": "The happy child holds up a pebble and a leaf, with a puppy beside them.",
    "text": {
     "en": "The child had no toys. A smooth pebble and a green leaf were treasure enough. \"We do not need many things to be happy,\" said Datta.",
     "mr": "त्या बाळाकडे खेळणी नव्हती. एक गुळगुळीत दगड आणि एक हिरवे पान हाच त्याचा खजिना होता. दत्त म्हणाले, \"आनंदी राहायला खूप वस्तू लागत नाहीत.\"",
     "gu": "તે બાળક પાસે રમકડાં નહોતાં. એક લીસો પથ્થર અને એક લીલું પાન એ જ તેનો ખજાનો હતો. દત્તે કહ્યું, \"ખુશ રહેવા માટે ઘણી વસ્તુઓની જરૂર નથી.\"",
     "ne": "त्यो बच्चासँग खेलौना थिएन। एउटा चिल्लो ढुङ्गा र एउटा हरियो पात नै उसको खजाना थियो। दत्तले भने, \"खुसी हुन धेरै सामान चाहिँदैन।\""
    }
   },
   {
    "img": "c8-p3.jpg",
    "alt": "A girl pounding rice looks at her jingling bangles as her baby brother wakes in his cradle.",
    "text": {
     "en": "\"Once a girl was pounding rice while her baby brother slept,\" said Datta. \"Her many bangles went clink, clink, clink, and the baby woke up.\"",
     "mr": "दत्त म्हणाले, \"एकदा एक मुलगी भात कांडत होती आणि तिचा छोटा भाऊ झोपला होता. तिच्या हातातल्या खूप बांगड्या किणकिण वाजू लागल्या आणि बाळ जागे झाले.\"",
     "gu": "દત્તે કહ્યું, \"એક વાર એક છોકરી ડાંગર ખાંડતી હતી અને તેનો નાનો ભાઈ સૂતો હતો. તેના હાથની ઘણી બંગડીઓ ખણખણ વાગવા લાગી અને બાળક જાગી ગયું.\"",
     "ne": "दत्तले भने, \"एक पटक एउटी केटी धान कुट्दै थिई र उसको सानो भाइ सुतिरहेको थियो। उसका हातका धेरै चुराहरू छिनछिन बज्न थाले र बच्चा ब्यूँझियो।\""
    }
   },
   {
    "img": "c8-p4.jpg",
    "alt": "The girl has put her bangles in a pile and works quietly while the baby sleeps.",
    "text": {
     "en": "\"So she took the bangles off, one by one, until only one was left on each wrist. Now there was no sound at all. One bangle alone makes no noise. Sometimes it is good to be quiet and on our own.\"",
     "mr": "\"मग तिने एकेक बांगडी काढली. शेवटी प्रत्येक हातात एकच बांगडी राहिली. आता अजिबात आवाज येत नव्हता. एकटी बांगडी वाजत नाही. कधी कधी शांत आणि एकटे राहणे चांगले असते.\"",
     "gu": "\"એટલે તેણે એક એક કરીને બંગડીઓ કાઢી નાખી. છેવટે દરેક હાથમાં એક જ બંગડી રહી. હવે જરાય અવાજ નહોતો. એકલી બંગડી વાગતી નથી. ક્યારેક શાંત અને એકલા રહેવું સારું હોય છે.\"",
     "ne": "\"त्यसैले उसले एक एक गरेर चुरा फुकाली। अन्तमा हरेक हातमा एउटा मात्र चुरा रह्यो। अब कुनै आवाज थिएन। एउटै चुरा बज्दैन। कहिलेकाहीँ शान्त र एक्लै बस्नु राम्रो हुन्छ।\""
    }
   },
   {
    "img": "c8-p5.jpg",
    "alt": "At dawn the king sits alone with closed eyes on a rock by the stream.",
    "text": {
     "en": "Early next morning the king sat alone by the stream with his eyes closed. No drums, no crowds, no palace bells. He had never felt so peaceful.",
     "mr": "दुसऱ्या दिवशी पहाटे राजा डोळे मिटून ओढ्याकाठी एकटाच बसला. ना नगारे, ना गर्दी, ना राजवाड्याच्या घंटा. इतके शांत त्याला कधीच वाटले नव्हते.",
     "gu": "બીજા દિવસે વહેલી સવારે રાજા આંખો મીંચીને ઝરણા પાસે એકલો બેઠો. ન નગારાં, ન ભીડ, ન મહેલના ઘંટ. આટલી શાંતિ તેને ક્યારેય લાગી નહોતી.",
     "ne": "भोलिपल्ट बिहानै राजा आँखा चिम्लेर खोलाको छेउमा एक्लै बसे। न नगरा, न भीड, न दरबारका घण्टी। उनलाई यति शान्ति कहिल्यै महसुस भएको थिएन।"
    }
   },
   {
    "img": "c9-p1.jpg",
    "alt": "An arrow maker checks an arrow closely while a parade with an elephant and drummers passes behind him.",
    "text": {
     "en": "\"An arrow maker was making one arrow perfectly straight,\" said Datta. \"The king's parade went past with drums and an elephant. He did not even look up. That is full attention.\"",
     "mr": "दत्त म्हणाले, \"एक बाण बनवणारा एक बाण अगदी सरळ करत होता. राजाची मिरवणूक नगारे आणि हत्ती घेऊन समोरून गेली. त्याने वर पाहिलेसुद्धा नाही. याला म्हणतात पूर्ण लक्ष.\"",
     "gu": "દત્તે કહ્યું, \"એક તીર બનાવનાર એક તીરને બરાબર સીધું કરતો હતો. રાજાની સવારી નગારાં અને હાથી સાથે સામેથી પસાર થઈ. તેણે ઊંચું પણ જોયું નહીં. આને કહેવાય પૂરું ધ્યાન.\"",
     "ne": "दत्तले भने, \"एक जना बाण बनाउने मान्छे एउटा बाणलाई एकदम सीधा बनाउँदै थियो। राजाको जुलुस नगरा र हात्तीसहित अगाडिबाट गयो। उसले माथि हेरेन पनि। यसैलाई भनिन्छ पूरा ध्यान।\""
    }
   },
   {
    "img": "c9-p2.jpg",
    "alt": "Datta shows the king a spider's web sparkling in the morning light.",
    "text": {
     "en": "In the morning a spider spun a shining web. \"She makes it all from inside herself,\" said Datta. \"She needs nothing from anyone.\"",
     "mr": "सकाळी एका कोळ्याने चमकदार जाळे विणले. दत्त म्हणाले, \"ते सगळे तो स्वतःच्या आतून तयार करतो. त्याला कोणाकडून काही लागत नाही.\"",
     "gu": "સવારે એક કરોળિયાએ ચમકતું જાળું ગૂંથ્યું. દત્તે કહ્યું, \"તે આખું જાળું પોતાની અંદરથી જ બનાવે છે. તેને કોઈની પાસેથી કશું જોઈતું નથી.\"",
     "ne": "बिहान एउटा माकुराले चम्किलो जालो बुन्यो। दत्तले भने, \"उसले यो सबै आफ्नै भित्रबाट बनाउँछ। उसलाई कसैबाट केही चाहिँदैन।\""
    }
   },
   {
    "img": "c9-p3.jpg",
    "alt": "At sunset a small spider rolls its web back into a little ball.",
    "text": {
     "en": "In the evening the spider gathered her web back in, thread by thread. \"She makes, she enjoys, and then she tidies up,\" said Datta. \"Nothing is wasted.\"",
     "mr": "संध्याकाळी कोळ्याने आपले जाळे धाग्याधाग्याने परत गुंडाळून घेतले. दत्त म्हणाले, \"तो बनवतो, वापरतो आणि मग आवरून ठेवतो. काहीच वाया जात नाही.\"",
     "gu": "સાંજે કરોળિયાએ પોતાનું જાળું તાંતણે તાંતણે પાછું સમેટી લીધું. દત્તે કહ્યું, \"તે બનાવે છે, વાપરે છે અને પછી સમેટી લે છે. કશું નકામું જતું નથી.\"",
     "ne": "साँझमा माकुराले आफ्नो जालो धागो धागो गरेर फेरि बटुल्यो। दत्तले भने, \"उसले बनाउँछ, प्रयोग गर्छ र अनि मिलाएर राख्छ। केही पनि खेर जाँदैन।\""
    }
   },
   {
    "img": "c9-p4.jpg",
    "alt": "A little green grub in a mud nest looks up at a wasp and dreams of having wings.",
    "text": {
     "en": "\"People say that a little grub in a wasp's nest watches the wasp all day long, and one day it has wings too,\" said Datta. \"We grow to be like what we think about. So think about good things.\"",
     "mr": "दत्त म्हणाले, \"लोक सांगतात की गांधीलमाशीच्या घरट्यातली छोटी अळी दिवसभर तिच्याकडेच पाहत राहते आणि एक दिवस तिलाही पंख येतात. आपण ज्याचा विचार करतो तसेच होतो. म्हणून चांगल्या गोष्टींचा विचार करा.\"",
     "gu": "દત્તે કહ્યું, \"લોકો કહે છે કે ભમરીના દરમાં રહેલી નાની ઇયળ આખો દિવસ ભમરીને જ જોયા કરે છે અને એક દિવસ તેને પણ પાંખો આવે છે. આપણે જેનો વિચાર કરીએ તેવા જ બનીએ છીએ. એટલે સારી વાતોનો વિચાર કરો.\"",
     "ne": "दत्तले भने, \"मानिसहरू भन्छन्, बारुलाको गुँडभित्रको सानो झुसिल्कीराले दिनभर बारुलालाई नै हेरिरहन्छ र एक दिन उसको पनि पखेटा आउँछ। हामी जे सोच्छौँ, त्यस्तै बन्छौँ। त्यसैले राम्रा कुरा सोच।\""
    }
   },
   {
    "img": "c9-p5.jpg",
    "alt": "The king carefully balances a stack of stones while puppies play beside him and Datta watches.",
    "text": {
     "en": "The king balanced one stone on another. The puppies barked and a bird flew by, and still he kept his eyes on the stones. Five stones stood tall. \"I did it!\"",
     "mr": "राजा एकावर एक दगड रचू लागला. पिल्ले भुंकली, एक पक्षी उडून गेला, तरी त्याने दगडांवरून नजर हलवली नाही. पाच दगड उंच उभे राहिले. \"जमले!\"",
     "gu": "રાજા એક પર એક પથ્થર ગોઠવવા લાગ્યો. ગલૂડિયાં ભસ્યાં, એક પક્ષી ઊડી ગયું, છતાં તેણે પથ્થર પરથી નજર હટાવી નહીં. પાંચ પથ્થર ઊંચા ઊભા રહ્યા. \"થઈ ગયું!\"",
     "ne": "राजाले एकमाथि अर्को ढुङ्गा राख्न थाले। छाउराहरू भुके, एउटा चरा उडेर गयो, तैपनि उनले ढुङ्गाबाट आँखा हटाएनन्। पाँचवटा ढुङ्गा अग्लो भएर उभिए। \"भयो!\""
    }
   },
   {
    "img": "c10-p1.jpg",
    "alt": "Datta joins his hands in thanks, surrounded by the deer, python, pigeon, fish, child, dogs and cow.",
    "text": {
     "en": "Datta joined his hands. \"Thank you, earth and sky. Thank you, bee and python, deer and fish, moon and sun. Thank you, little child.\" He thanked every one of his teachers.",
     "mr": "दत्तांनी हात जोडले. \"पृथ्वी आणि आकाशा, तुमचे आभार. मधमाशी आणि अजगरा, हरणा आणि माशा, चंद्रा आणि सूर्या, तुमचे आभार. छोट्या बाळा, तुझेही आभार.\" त्यांनी आपल्या प्रत्येक गुरूचे आभार मानले.",
     "gu": "દત્તે હાથ જોડ્યા. \"પૃથ્વી અને આકાશ, તમારો આભાર. મધમાખી અને અજગર, હરણ અને માછલી, ચંદ્ર અને સૂર્ય, તમારો આભાર. નાના બાળક, તારો પણ આભાર.\" તેમણે પોતાના દરેક ગુરુનો આભાર માન્યો.",
     "ne": "दत्तले हात जोडे। \"पृथ्वी र आकाश, तिमीहरूलाई धन्यवाद। मौरी र अजिङ्गर, मृग र माछा, चन्द्रमा र सूर्य, तिमीहरूलाई धन्यवाद। सानो बच्चा, तिमीलाई पनि धन्यवाद।\" उनले आफ्ना हरेक गुरुलाई धन्यवाद दिए।"
    }
   },
   {
    "img": "c10-p2.jpg",
    "alt": "The king kneels with folded hands before Datta, who raises a hand in blessing; the white horse waits.",
    "text": {
     "en": "The king bowed low. \"And thank you, Datta. I came here worried. I am going home happy.\" Datta blessed him. \"The teachers are everywhere,\" he said. \"Keep watching and listening.\"",
     "mr": "राजाने वाकून नमस्कार केला. \"आणि दत्ता, तुमचेही आभार. मी इथे काळजीत आलो होतो. आता आनंदाने घरी जात आहे.\" दत्तांनी त्याला आशीर्वाद दिला. ते म्हणाले, \"गुरू सगळीकडे आहेत. पाहत राहा आणि ऐकत राहा.\"",
     "gu": "રાજાએ નમીને પ્રણામ કર્યા. \"અને દત્ત, તમારો પણ આભાર. હું અહીં ચિંતામાં આવ્યો હતો. હવે ખુશ થઈને ઘરે જાઉં છું.\" દત્તે તેને આશીર્વાદ આપ્યા. તેમણે કહ્યું, \"ગુરુ બધે જ છે. જોતા રહો અને સાંભળતા રહો.\"",
     "ne": "राजाले झुकेर प्रणाम गरे। \"अनि दत्त, तपाईंलाई पनि धन्यवाद। म यहाँ चिन्ता लिएर आएको थिएँ। अब खुसी भएर घर जाँदैछु।\" दत्तले उनलाई आशीर्वाद दिए। उनले भने, \"गुरु जताततै छन्। हेर्दै र सुन्दै गर।\""
    }
   },
   {
    "img": "c10-p3.jpg",
    "alt": "The king rides his white horse through the city gate, waving, as people welcome him with flowers.",
    "text": {
     "en": "King Yadu rode home. The people saw at once that something had changed. His face was calm and his smile was kind.",
     "mr": "यदू राजा घोड्यावरून घरी परतला. काहीतरी बदलले आहे हे लोकांना लगेच दिसले. त्याचा चेहरा शांत होता आणि त्याचे हसू प्रेमळ होते.",
     "gu": "યદુ રાજા ઘોડા પર ઘરે પાછો ફર્યો. કંઈક બદલાયું છે તે લોકોને તરત દેખાયું. તેનો ચહેરો શાંત હતો અને તેનું સ્મિત પ્રેમાળ હતું.",
     "ne": "राजा यदु घोडा चढेर घर फर्के। केही बदलिएको छ भनेर मानिसहरूले तुरुन्तै थाहा पाए। उनको अनुहार शान्त थियो र मुस्कान दयालु थियो।"
    }
   },
   {
    "img": "c10-p4.jpg",
    "alt": "The king plants a young tree with children while food is shared with townspeople behind them.",
    "text": {
     "en": "From that day the king shared his food, planted trees with the children and set out water for the birds. He was patient like the earth and giving like the sun.",
     "mr": "त्या दिवसापासून राजा आपले अन्न वाटू लागला, मुलांबरोबर झाडे लावू लागला आणि पक्ष्यांसाठी पाणी ठेवू लागला. तो पृथ्वीसारखा सहनशील आणि सूर्यासारखा दानशूर झाला.",
     "gu": "તે દિવસથી રાજા પોતાનું અન્ન વહેંચવા લાગ્યો, બાળકો સાથે ઝાડ વાવવા લાગ્યો અને પક્ષીઓ માટે પાણી મૂકવા લાગ્યો. તે પૃથ્વી જેવો ધીરજવાન અને સૂર્ય જેવો દાતા બન્યો.",
     "ne": "त्यस दिनदेखि राजाले आफ्नो खाना बाँड्न थाले, केटाकेटीसँग रूख रोप्न थाले र चराहरूका लागि पानी राख्न थाले। उनी पृथ्वीजस्तै धैर्यवान् र सूर्यजस्तै दानी बने।"
    }
   },
   {
    "img": "c10-p5.jpg",
    "alt": "Datta walks along a path toward the sunrise with his four dogs and white cow.",
    "text": {
     "en": "And Datta walked on toward the sunrise with his four dogs and his gentle cow, still learning from everything he met. You can learn that way too. Look around. Who taught you something today?",
     "mr": "आणि दत्त आपले चार कुत्रे आणि शांत गाय घेऊन उगवत्या सूर्याकडे पुढे चालू लागले. भेटणाऱ्या प्रत्येक गोष्टीकडून ते अजूनही शिकत होते. तुम्हीही तसेच शिकू शकता. आजूबाजूला पाहा. आज तुम्हाला कोणी काय शिकवले?",
     "gu": "અને દત્ત પોતાના ચાર કૂતરા અને શાંત ગાય સાથે ઊગતા સૂર્ય તરફ આગળ ચાલ્યા. જે મળે તે દરેક પાસેથી તેઓ હજી પણ શીખતા હતા. તમે પણ એમ શીખી શકો. આસપાસ જુઓ. આજે તમને કોણે શું શીખવ્યું?",
     "ne": "अनि दत्त आफ्ना चारवटा कुकुर र शान्त गाई लिएर उदाउँदो सूर्यतिर अगाडि बढे। भेटिने हरेक कुराबाट उनी अझै सिक्दै थिए। तिमी पनि त्यसरी सिक्न सक्छौ। वरिपरि हेर। आज तिमीलाई कसले के सिकायो?"
    }
   }
  ],
  "learn": {
   "en": "Care for nature, and keep learning. The whole world is a school for anyone who watches and listens with a thankful heart.",
   "mr": "निसर्गाची काळजी घ्या आणि शिकत राहा. जो कृतज्ञ मनाने पाहतो आणि ऐकतो त्याच्यासाठी सारे जग एक शाळा आहे.",
   "gu": "કુદરતની સંભાળ રાખો અને શીખતા રહો. જે આભારી મનથી જુએ અને સાંભળે તેના માટે આખી દુનિયા એક શાળા છે.",
   "ne": "प्रकृतिको हेरचाह गर र सिक्दै गर। कृतज्ञ मनले हेर्ने र सुन्नेका लागि सारा संसार एउटा विद्यालय हो।"
  },
  "wonder": {
   "en": "Every year on Datta Jayanti, the full-moon day of the month of Margashirsha, families remember Datta and the many teachers in their own lives.",
   "mr": "दरवर्षी मार्गशीर्ष पौर्णिमेला, दत्त जयंतीच्या दिवशी, कुटुंबे दत्तांची आणि आपल्या आयुष्यातल्या अनेक गुरूंची आठवण करतात.",
   "gu": "દર વર્ષે માગશર પૂનમે, દત્ત જયંતીના દિવસે, પરિવારો દત્તને અને પોતાના જીવનના અનેક ગુરુઓને યાદ કરે છે.",
   "ne": "हरेक वर्ष मार्गशीर्ष पूर्णिमामा, दत्त जयन्तीको दिन, परिवारहरूले दत्त र आफ्नो जीवनका धेरै गुरुहरूलाई सम्झन्छन्।"
  }
 }
]
};
window.YD_STORIES = { datta: window.YD_STORY };
