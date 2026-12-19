/* Yaanstep Diya: story text. Pictures carry no writing; all words live here, one entry per language.
   To add a language: add it to YD_LANGS and YD_UI, then add its text to every title and page below. */
window.YD_VERSION = '0.4.0';
window.YD_LANGS = { en: { name: 'English', voice: 'en' }, mr: { name: 'मराठी', voice: 'mr' }, gu: { name: 'ગુજરાતી', voice: 'gu' }, ne: { name: 'नेपाली', voice: 'ne' } };
window.YD_UI = {
  en: { read: 'Read to me', stop: 'Stop reading', back: 'Back', next: 'Next', first: 'Start again', nextch: 'Next chapter', page: 'Page {n} of {t}', chapter: 'Chapter', chapters: 'Chapters',
        settings: 'Settings', lang: 'Story language', done: 'Done', choose: 'Choose your language', chooseNote: 'You can change this later in Settings.',
        novoice: 'This device has no {l} voice. Please read the page aloud together.', noread: 'This device cannot read aloud. Please read the page together.' },
  mr: { read: 'वाचून दाखवा', stop: 'वाचन थांबवा', back: 'मागे', next: 'पुढे', first: 'पहिल्यापासून', nextch: 'पुढचा भाग', page: 'पान {n} / {t}', chapter: 'भाग', chapters: 'भाग',
        settings: 'सेटिंग्ज', lang: 'गोष्टीची भाषा', done: 'झाले', choose: 'तुमची भाषा निवडा', chooseNote: 'नंतर सेटिंग्जमध्ये भाषा बदलता येईल.',
        novoice: 'या उपकरणात {l} आवाज नाही. कृपया पान मोठ्याने वाचून दाखवा.', noread: 'हे उपकरण वाचून दाखवू शकत नाही. कृपया पान एकत्र वाचा.' },
  gu: { read: 'વાંચી સંભળાવો', stop: 'વાંચન બંધ કરો', back: 'પાછળ', next: 'આગળ', first: 'ફરી શરૂથી', nextch: 'આગળનો ભાગ', page: 'પાનું {n} / {t}', chapter: 'ભાગ', chapters: 'ભાગ',
        settings: 'સેટિંગ્સ', lang: 'વાર્તાની ભાષા', done: 'થઈ ગયું', choose: 'તમારી ભાષા પસંદ કરો', chooseNote: 'પછીથી સેટિંગ્સમાં ભાષા બદલી શકાશે.',
        novoice: 'આ ઉપકરણમાં {l} અવાજ નથી. કૃપા કરીને પાનું મોટેથી વાંચી સંભળાવો.', noread: 'આ ઉપકરણ વાંચી સંભળાવી શકતું નથી. કૃપા કરીને પાનું સાથે વાંચો.' },
  ne: { read: 'पढेर सुनाउनुहोस्', stop: 'पढ्न रोक्नुहोस्', back: 'पछाडि', next: 'अगाडि', first: 'सुरुदेखि', nextch: 'अर्को भाग', page: 'पाना {n} / {t}', chapter: 'भाग', chapters: 'भागहरू',
        settings: 'सेटिङ', lang: 'कथाको भाषा', done: 'भयो', choose: 'आफ्नो भाषा छान्नुहोस्', chooseNote: 'पछि सेटिङमा भाषा बदल्न सकिन्छ।',
        novoice: 'यो उपकरणमा {l} आवाज छैन। कृपया पाना ठूलो स्वरमा पढेर सुनाउनुहोस्।', noread: 'यो उपकरणले पढेर सुनाउन सक्दैन। कृपया पाना सँगै पढ्नुहोस्।' }
};
window.YD_STORY = {
  id: 'datta', dir: 'assets/diya/datta/',
  title: { en: 'Datta and His Twenty-Four Teachers', mr: 'दत्त आणि त्यांचे चोवीस गुरू', gu: 'દત્ત અને તેમના ચોવીસ ગુરુ', ne: 'दत्त र उनका चौबीस गुरु' },
  learnTitle: { en: 'What we learn', mr: 'आपण काय शिकलो', gu: 'આપણે શું શીખ્યા', ne: 'हामीले के सिक्यौँ' },
  wonderTitle: { en: 'The living wonder', mr: 'आजही जागती श्रद्धा', gu: 'આજે પણ જીવંત શ્રદ્ધા', ne: 'आज पनि जीवित आस्था' },
  chapters: [
   { title: { en: "Anasuya's Kind Heart", mr: 'अनसूयेचे प्रेमळ मन', gu: 'અનસૂયાનું પ્રેમાળ મન', ne: 'अनसूयाको दयालु मन' },
     pages: [
      { img: 'c1-p1.jpg', alt: 'Sage Atri and Anasuya stand outside a small hut in a green forest, near a stream and deer.', text: {
        en: 'Long, long ago, in a quiet green forest, lived a wise sage named Atri and his wife, Anasuya. Their home was a small hut beside a stream. They did not have many things, but they were happy.',
        mr: 'खूप खूप वर्षांपूर्वी, एका शांत हिरव्यागार जंगलात अत्री नावाचे एक ज्ञानी ऋषी आणि त्यांची पत्नी अनसूया राहत होते. ओढ्याकाठी त्यांची छोटीशी झोपडी होती. त्यांच्याकडे फार वस्तू नव्हत्या, पण ते आनंदी होते.',
        gu: 'બહુ બહુ વર્ષો પહેલાં, એક શાંત લીલાછમ જંગલમાં અત્રિ નામના એક જ્ઞાની ઋષિ અને તેમનાં પત્ની અનસૂયા રહેતાં હતાં. ઝરણા પાસે તેમની નાનકડી ઝૂંપડી હતી. તેમની પાસે બહુ વસ્તુઓ નહોતી, પણ તેઓ ખુશ હતાં.',
        ne: 'धेरै धेरै वर्ष पहिले, एउटा शान्त हरियो जङ्गलमा अत्रि नाम गरेका एक ज्ञानी ऋषि र उनकी पत्नी अनसूया बस्थे। खोलाको किनारमा उनीहरूको सानो झुपडी थियो। उनीहरूसँग धेरै सामान थिएन, तर उनीहरू खुसी थिए।' } },
      { img: 'c1-p2.jpg', alt: 'Anasuya serves food to tired travellers while Atri pours water for them.', text: {
        en: 'Anasuya had the kindest heart. When tired travellers came by, she gave them food and Atri gave them cool water. She shared with the deer and the birds too. No one ever left her door hungry.',
        mr: 'अनसूयेचे मन खूप प्रेमळ होते. थकलेले वाटसरू आले की ती त्यांना जेवू घालायची आणि अत्री ऋषी त्यांना थंड पाणी द्यायचे. ती हरणांना आणि पक्ष्यांनाही खाऊ घालायची. तिच्या दारातून कोणीही उपाशी परत जात नसे.',
        gu: 'અનસૂયાનું મન બહુ પ્રેમાળ હતું. થાકેલા મુસાફરો આવે ત્યારે તે તેમને જમાડતી અને અત્રિ ઋષિ તેમને ઠંડું પાણી આપતા. તે હરણ અને પક્ષીઓને પણ ખવડાવતી. તેના દરવાજેથી કોઈ ભૂખ્યું પાછું જતું નહોતું.',
        ne: 'अनसूयाको मन धेरै दयालु थियो। थाकेका यात्रीहरू आउँदा उनी खाना खुवाउँथिन् र अत्रि ऋषि चिसो पानी दिन्थे। उनी मृग र चराहरूलाई पनि खुवाउँथिन्। उनको ढोकाबाट कोही पनि भोकै फर्किँदैनथ्यो।' } },
      { img: 'c1-p3.jpg', alt: 'Three gods appear on a cloud above Atri and Anasuya, who fold their hands.', text: {
        en: 'Stories of her kindness travelled far, even up to the heavens. One day Brahma, Vishnu and Shiva came to see for themselves. They were so pleased that they smiled and gave Atri and Anasuya a blessing.',
        mr: 'तिच्या चांगुलपणाच्या गोष्टी दूरवर पसरल्या, अगदी स्वर्गापर्यंत पोहोचल्या. एके दिवशी ब्रह्मा, विष्णू आणि महेश स्वतः पाहायला आले. ते खूप प्रसन्न झाले आणि त्यांनी हसून अत्री आणि अनसूयेला आशीर्वाद दिला.',
        gu: 'તેની ભલાઈની વાતો દૂર દૂર સુધી ફેલાઈ, છેક સ્વર્ગ સુધી પહોંચી. એક દિવસ બ્રહ્મા, વિષ્ણુ અને મહેશ જાતે જોવા આવ્યા. તેઓ બહુ પ્રસન્ન થયા અને હસીને અત્રિ અને અનસૂયાને આશીર્વાદ આપ્યા.',
        ne: 'उनको भलाइका कुरा टाढा टाढासम्म फैलिए, स्वर्गसम्मै पुगे। एक दिन ब्रह्मा, विष्णु र महेश आफैँ हेर्न आए। उनीहरू धेरै प्रसन्न भए र मुस्कुराउँदै अत्रि र अनसूयालाई आशीर्वाद दिए।' } },
      { img: 'c1-p4.jpg', alt: 'Anasuya holds a smiling baby in the hut while Atri kneels beside them. Three small lights float above the baby.', text: {
        en: 'Soon a baby boy was born in the little hut. He carried the blessing of all three, Brahma, Vishnu and Shiva, together. His happy parents named him Datta, which means "given", because he was a gift.',
        mr: 'लवकरच त्या छोट्या झोपडीत एका बाळाचा जन्म झाला. त्याच्याकडे ब्रह्मा, विष्णू आणि महेश या तिघांचाही आशीर्वाद होता. आनंदी आई-बाबांनी त्याचे नाव दत्त ठेवले. दत्त म्हणजे "दिलेला", कारण तो एक देणगी होता.',
        gu: 'થોડા સમય પછી એ નાની ઝૂંપડીમાં એક બાળકનો જન્મ થયો. તેની પાસે બ્રહ્મા, વિષ્ણુ અને મહેશ, ત્રણેયના આશીર્વાદ હતા. ખુશ માતા-પિતાએ તેનું નામ દત્ત રાખ્યું. દત્ત એટલે "આપેલો", કારણ કે તે એક ભેટ હતો.',
        ne: 'केही समयपछि त्यो सानो झुपडीमा एउटा बालकको जन्म भयो। उनीसँग ब्रह्मा, विष्णु र महेश तीनै जनाको आशीर्वाद थियो। खुसी आमाबुबाले उनको नाम दत्त राखे। दत्त भनेको "दिइएको" हो, किनभने उनी एउटा उपहार थिए।' } },
      { img: 'c1-p5.jpg', alt: 'Datta, shown with three faces and six arms, stands under a tree with four dogs and a white cow.', text: {
        en: 'Datta grew up gentle and wise. People often picture him with three faces, to remember the three who blessed him. Four friendly dogs and a gentle cow stay close to him. In the next chapter, a king asks Datta a big question.',
        mr: 'दत्त मोठे झाले. ते प्रेमळ आणि ज्ञानी होते. आशीर्वाद देणाऱ्या तिघांची आठवण म्हणून लोक त्यांना तीन मुखांनी दाखवतात. चार प्रेमळ कुत्रे आणि एक शांत गाय नेहमी त्यांच्याजवळ असतात. पुढच्या भागात एक राजा दत्तांना एक मोठा प्रश्न विचारतो.',
        gu: 'દત્ત મોટા થયા. તેઓ પ્રેમાળ અને જ્ઞાની હતા. આશીર્વાદ આપનાર ત્રણેયની યાદમાં લોકો તેમને ત્રણ મુખ સાથે બતાવે છે. ચાર પ્રેમાળ કૂતરા અને એક શાંત ગાય હંમેશાં તેમની પાસે રહે છે. આગળના ભાગમાં એક રાજા દત્તને એક મોટો પ્રશ્ન પૂછે છે.',
        ne: 'दत्त ठूला भए। उनी दयालु र ज्ञानी थिए। आशीर्वाद दिने तीनै जनाको सम्झनामा मानिसहरू उनलाई तीन मुखसहित देखाउँछन्। चारवटा मायालु कुकुर र एउटा शान्त गाई सधैँ उनको नजिक हुन्छन्। अर्को भागमा एक राजाले दत्तलाई एउटा ठूलो प्रश्न सोध्छन्।' } }
     ],
     learn: { en: 'Kindness. Anasuya shared what she had with everyone who came to her door, people and animals alike. A kind heart is the greatest treasure a home can have.',
              mr: 'दयाळूपणा. अनसूयेने दारी आलेल्या प्रत्येकाला, माणसांना आणि प्राण्यांनाही, आपल्याकडचे वाटून दिले. प्रेमळ मन हाच घराचा सर्वात मोठा ठेवा आहे.',
              gu: 'દયા. અનસૂયાએ પોતાના દરવાજે આવેલા દરેકને, માણસોને અને પ્રાણીઓને પણ, પોતાની પાસે જે હતું તે વહેંચી આપ્યું. પ્રેમાળ મન એ જ ઘરનો સૌથી મોટો ખજાનો છે.',
              ne: 'दया। अनसूयाले आफ्नो ढोकामा आउने सबैलाई, मानिस र जनावर दुवैलाई, आफूसँग भएको कुरा बाँडिन्। दयालु मन नै घरको सबैभन्दा ठूलो धन हो।' },
     wonder: { en: 'Even today, many families remember Datta with love. People say that being kind to a hungry guest, a dog or a cow is a way of honouring him.',
               mr: 'आजही अनेक कुटुंबे दत्तांची प्रेमाने आठवण करतात. लोक म्हणतात, भुकेल्या पाहुण्याशी, कुत्र्याशी किंवा गायीशी प्रेमाने वागणे म्हणजेच दत्तांची सेवा.',
               gu: 'આજે પણ ઘણા પરિવારો દત્તને પ્રેમથી યાદ કરે છે. લોકો કહે છે કે ભૂખ્યા મહેમાન, કૂતરા કે ગાય સાથે પ્રેમથી વર્તવું એ જ દત્તની સેવા છે.',
               ne: 'आज पनि धेरै परिवारले दत्तलाई मायाले सम्झन्छन्। मानिसहरू भन्छन्, भोको पाहुना, कुकुर वा गाईसँग दयालु हुनु नै दत्तको सेवा हो।' } },
   { title: { en: "The King's Question", mr: 'राजाचा प्रश्न', gu: 'રાજાનો પ્રશ્ન', ne: 'राजाको प्रश्न' },
     pages: [
      { img: 'c2-p1.jpg', alt: 'A young king walks beside his white horse on a forest path, looking worried.', text: {
        en: 'King Yadu had a palace, horses and gold. But one morning, walking in the forest, he felt worried. "I have so much," he thought, "so why is my heart not at peace?"',
        mr: 'यदू राजाकडे राजवाडा, घोडे आणि सोने होते. पण एका सकाळी जंगलातून चालताना त्याला काळजी वाटू लागली. तो मनात म्हणाला, "माझ्याकडे इतके सगळे आहे, तरी माझे मन शांत का नाही?"',
        gu: 'યદુ રાજા પાસે મહેલ, ઘોડા અને સોનું હતું. પણ એક સવારે જંગલમાં ચાલતાં તેને ચિંતા થવા લાગી. તેણે મનમાં વિચાર્યું, "મારી પાસે આટલું બધું છે, તો પણ મારું મન શાંત કેમ નથી?"',
        ne: 'राजा यदुसँग दरबार, घोडा र सुन थियो। तर एक बिहान जङ्गलमा हिँड्दा उनलाई चिन्ता लाग्यो। उनले मनमनै सोचे, "मसँग यति धेरै छ, तैपनि मेरो मन किन शान्त छैन?"' } },
      { img: 'c2-p2.jpg', alt: 'Datta sits smiling under a large tree with four dogs and a white cow beside him.', text: {
        en: 'Under a big tree he saw someone sitting on the grass. It was Datta. He had no house and no treasure, only four dogs and a gentle cow beside him. Yet his smile was the happiest the king had ever seen.',
        mr: 'एका मोठ्या झाडाखाली त्याला कोणीतरी गवतावर बसलेले दिसले. ते दत्त होते. त्यांच्याकडे घर नव्हते, धन नव्हते. जवळ फक्त चार कुत्रे आणि एक शांत गाय होती. तरीही त्यांच्या चेहऱ्यावरचे हसू राजाने पाहिलेल्या सर्वांत आनंदी हसू होते.',
        gu: 'એક મોટા ઝાડ નીચે તેણે કોઈને ઘાસ પર બેઠેલા જોયા. તે દત્ત હતા. તેમની પાસે ઘર નહોતું, ધન નહોતું. પાસે ફક્ત ચાર કૂતરા અને એક શાંત ગાય હતી. તો પણ તેમનું સ્મિત રાજાએ જોયેલું સૌથી ખુશ સ્મિત હતું.',
        ne: 'एउटा ठूलो रूखमुनि उनले कोही घाँसमा बसिरहेको देखे। उनी दत्त थिए। उनीसँग घर थिएन, धन थिएन। साथमा चारवटा कुकुर र एउटा शान्त गाई मात्र थिए। तैपनि उनको मुस्कान राजाले देखेको सबैभन्दा खुसी मुस्कान थियो।' } },
      { img: 'c2-p3.jpg', alt: 'The king kneels with folded hands in front of Datta under the tree.', text: {
        en: 'The king folded his hands and knelt. "You own nothing, and still you are full of joy," he said. "Please tell me your secret. Who taught you to be so happy?"',
        mr: 'राजाने हात जोडले आणि गुडघे टेकले. तो म्हणाला, "तुमच्याकडे काहीच नाही, तरी तुम्ही इतके आनंदी आहात. कृपा करून तुमचे गुपित सांगा. इतके आनंदी राहायला तुम्हाला कोणी शिकवले?"',
        gu: 'રાજાએ હાથ જોડ્યા અને ઘૂંટણિયે બેઠો. તેણે કહ્યું, "તમારી પાસે કંઈ નથી, તો પણ તમે આટલા આનંદમાં છો. કૃપા કરીને તમારું રહસ્ય કહો. આટલા ખુશ રહેતાં તમને કોણે શીખવ્યું?"',
        ne: 'राजाले हात जोडे र घुँडा टेके। उनले भने, "तपाईंसँग केही छैन, तैपनि तपाईं यति आनन्दित हुनुहुन्छ। कृपया आफ्नो रहस्य बताउनुहोस्। यसरी खुसी रहन तपाईंलाई कसले सिकायो?"' } },
      { img: 'c2-p4.jpg', alt: 'Datta shows the king the hills, sky, sun, moon, stream, a bee, a pigeon, a deer and a fish.', text: {
        en: 'Datta laughed kindly. "I have twenty-four teachers," he said. "The earth, the wind and the sky. The sun, the moon and the river. The bee, the pigeon and the fish. Each one taught me something good."',
        mr: 'दत्त प्रेमाने हसले. ते म्हणाले, "माझे चोवीस गुरू आहेत. पृथ्वी, वारा आणि आकाश. सूर्य, चंद्र आणि नदी. मधमाशी, कबुतर आणि मासा. प्रत्येकाने मला काहीतरी चांगले शिकवले."',
        gu: 'દત્ત પ્રેમથી હસ્યા. તેમણે કહ્યું, "મારા ચોવીસ ગુરુ છે. પૃથ્વી, પવન અને આકાશ. સૂર્ય, ચંદ્ર અને નદી. મધમાખી, કબૂતર અને માછલી. દરેકે મને કંઈક સારું શીખવ્યું."',
        ne: 'दत्त मायाले हाँसे। उनले भने, "मेरा चौबीस गुरु छन्। पृथ्वी, हावा र आकाश। सूर्य, चन्द्रमा र नदी। मौरी, परेवा र माछा। हरेकले मलाई केही राम्रो कुरा सिकाए।"' } },
      { img: 'c2-p5.jpg', alt: 'The king sits on the grass like a student, his crown beside him, as Datta touches the ground.', text: {
        en: 'The king took off his crown and sat down like a student. "Please teach me too," he said. Datta touched the ground. "Let us begin with the earth," he said. That is our next chapter.',
        mr: 'राजाने आपला मुकुट काढून ठेवला आणि तो विद्यार्थ्यासारखा खाली बसला. तो म्हणाला, "मलाही शिकवा." दत्तांनी जमिनीला हात लावला. ते म्हणाले, "चला, पृथ्वीपासून सुरुवात करू." ती गोष्ट पुढच्या भागात.',
        gu: 'રાજાએ પોતાનો મુગટ ઉતારીને બાજુમાં મૂક્યો અને વિદ્યાર્થીની જેમ નીચે બેઠો. તેણે કહ્યું, "મને પણ શીખવો." દત્તે જમીનને હાથ અડાડ્યો. તેમણે કહ્યું, "ચાલો, પૃથ્વીથી શરૂઆત કરીએ." એ વાત આગળના ભાગમાં.',
        ne: 'राजाले आफ्नो मुकुट फुकालेर छेउमा राखे र विद्यार्थीजस्तै भुइँमा बसे। उनले भने, "मलाई पनि सिकाउनुहोस्।" दत्तले जमिन छोए। उनले भने, "आउनुहोस्, पृथ्वीबाट सुरु गरौँ।" त्यो कथा अर्को भागमा।' } }
     ],
     learn: { en: 'Gratitude for teachers. Datta learned from everything around him. Anyone and anything can be our teacher, if we watch and listen with care.',
              mr: 'गुरूंबद्दल कृतज्ञता. दत्त आजूबाजूच्या प्रत्येक गोष्टीकडून शिकले. नीट पाहिले आणि ऐकले तर कोणीही आणि काहीही आपला गुरू होऊ शकतो.',
              gu: 'ગુરુ પ્રત્યે કૃતજ્ઞતા. દત્ત આસપાસની દરેક વસ્તુ પાસેથી શીખ્યા. ધ્યાનથી જોઈએ અને સાંભળીએ તો કોઈ પણ અને કંઈ પણ આપણો ગુરુ બની શકે.',
              ne: 'गुरुप्रति कृतज्ञता। दत्तले आफ्नो वरिपरिका हरेक कुराबाट सिके। ध्यान दिएर हेरे र सुने जो कोही र जे पनि हाम्रो गुरु बन्न सक्छ।' },
     wonder: { en: 'People who follow Datta call him the teacher of teachers. Many families remember their own teachers with thanks on a day called Guru Purnima.',
               mr: 'दत्तांना मानणारे लोक त्यांना गुरूंचे गुरू म्हणतात. गुरुपौर्णिमेच्या दिवशी अनेक कुटुंबे आपल्या गुरूंची कृतज्ञतेने आठवण करतात.',
               gu: 'દત્તને માનનારા લોકો તેમને ગુરુઓના ગુરુ કહે છે. ગુરુપૂર્ણિમાના દિવસે ઘણા પરિવારો પોતાના ગુરુઓને આભાર સાથે યાદ કરે છે.',
               ne: 'दत्तलाई मान्ने मानिसहरू उनलाई गुरुहरूका गुरु भन्छन्। गुरु पूर्णिमाको दिन धेरै परिवारले आफ्ना गुरुहरूलाई कृतज्ञतासाथ सम्झन्छन्।' } }
  ]
};
