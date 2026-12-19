/* Yaanstep Diya: story text. Pictures carry no writing; all words live here, one entry per language. */
window.YD_VERSION = '0.2.1';
window.YD_LANGS = { en: { name: 'English', voice: 'en' }, mr: { name: 'मराठी', voice: 'mr' } };
window.YD_UI = {
  en: { read: 'Read to me', stop: 'Stop reading', back: 'Back', next: 'Next', first: 'Start again', page: 'Page {n} of {t}', chapter: 'Chapter', lang: 'Language',
        novoice: 'This device has no {l} voice. Please read the page aloud together.', noread: 'This device cannot read aloud. Please read the page together.' },
  mr: { read: 'वाचून दाखवा', stop: 'वाचन थांबवा', back: 'मागे', next: 'पुढे', first: 'पहिल्यापासून', page: 'पान {n} / {t}', chapter: 'भाग', lang: 'भाषा',
        novoice: 'या उपकरणात {l} आवाज नाही. कृपया पान मोठ्याने वाचून दाखवा.', noread: 'हे उपकरण वाचून दाखवू शकत नाही. कृपया पान एकत्र वाचा.' }
};
window.YD_STORY = {
  id: 'datta', chapter: 1, dir: 'assets/diya/datta/',
  title: { en: 'Datta and His Twenty-Four Teachers', mr: 'दत्त आणि त्यांचे चोवीस गुरू' },
  chapterTitle: { en: "Anasuya's Kind Heart", mr: 'अनसूयेचे प्रेमळ मन' },
  pages: [
    { img: 'c1-p1.jpg',
      alt: { en: 'Sage Atri and Anasuya stand outside a small hut in a green forest, near a stream and deer.', mr: 'हिरव्या जंगलात, ओढ्याजवळ एका छोट्या झोपडीसमोर अत्री ऋषी आणि अनसूया उभे आहेत.' },
      text: { en: 'Long, long ago, in a quiet green forest, lived a wise sage named Atri and his wife, Anasuya. Their home was a small hut beside a stream. They did not have many things, but they were happy.',
              mr: 'खूप खूप वर्षांपूर्वी, एका शांत हिरव्यागार जंगलात अत्री नावाचे एक ज्ञानी ऋषी आणि त्यांची पत्नी अनसूया राहत होते. ओढ्याकाठी त्यांची छोटीशी झोपडी होती. त्यांच्याकडे फार वस्तू नव्हत्या, पण ते आनंदी होते.' } },
    { img: 'c1-p2.jpg',
      alt: { en: 'Anasuya serves food to tired travellers while Atri pours water for them.', mr: 'अनसूया थकलेल्या वाटसरूंना जेवण वाढते आहे आणि अत्री ऋषी त्यांना पाणी देत आहेत.' },
      text: { en: 'Anasuya had the kindest heart. When tired travellers came by, she gave them food and Atri gave them cool water. She shared with the deer and the birds too. No one ever left her door hungry.',
              mr: 'अनसूयेचे मन खूप प्रेमळ होते. थकलेले वाटसरू आले की ती त्यांना जेवू घालायची आणि अत्री ऋषी त्यांना थंड पाणी द्यायचे. ती हरणांना आणि पक्ष्यांनाही खाऊ घालायची. तिच्या दारातून कोणीही उपाशी परत जात नसे.' } },
    { img: 'c1-p3.jpg',
      alt: { en: 'Three gods appear on a cloud above Atri and Anasuya, who fold their hands.', mr: 'ढगावर तीन देव प्रकट झाले आहेत आणि अत्री व अनसूया हात जोडून उभे आहेत.' },
      text: { en: 'Stories of her kindness travelled far, even up to the heavens. One day Brahma, Vishnu and Shiva came to see for themselves. They were so pleased that they smiled and gave Atri and Anasuya a blessing.',
              mr: 'तिच्या चांगुलपणाच्या गोष्टी दूरवर पसरल्या, अगदी स्वर्गापर्यंत पोहोचल्या. एके दिवशी ब्रह्मा, विष्णू आणि महेश स्वतः पाहायला आले. ते खूप प्रसन्न झाले आणि त्यांनी हसून अत्री आणि अनसूयेला आशीर्वाद दिला.' } },
    { img: 'c1-p4.jpg',
      alt: { en: 'Anasuya holds a smiling baby in the hut while Atri kneels beside them. Three small lights float above the baby.', mr: 'झोपडीत अनसूयेच्या मांडीवर हसरे बाळ आहे आणि अत्री ऋषी शेजारी बसले आहेत. बाळाच्या वर तीन छोटे प्रकाश आहेत.' },
      text: { en: 'Soon a baby boy was born in the little hut. He carried the blessing of all three, Brahma, Vishnu and Shiva, together. His happy parents named him Datta, which means "given", because he was a gift.',
              mr: 'लवकरच त्या छोट्या झोपडीत एका बाळाचा जन्म झाला. त्याच्याकडे ब्रह्मा, विष्णू आणि महेश या तिघांचाही आशीर्वाद होता. आनंदी आई-बाबांनी त्याचे नाव दत्त ठेवले. दत्त म्हणजे "दिलेला", कारण तो एक देणगी होता.' } },
    { img: 'c1-p5.jpg',
      alt: { en: 'Datta, shown with three faces and six arms, stands under a tree with four dogs and a white cow.', mr: 'तीन मुखे आणि सहा हात असलेले दत्त झाडाखाली उभे आहेत. त्यांच्याजवळ चार कुत्रे आणि एक पांढरी गाय आहे.' },
      text: { en: 'Datta grew up gentle and wise. People often picture him with three faces, to remember the three who blessed him. Four friendly dogs and a gentle cow stay close to him. In the next chapter, a king asks Datta a big question.',
              mr: 'दत्त मोठे झाले. ते प्रेमळ आणि ज्ञानी होते. आशीर्वाद देणाऱ्या तिघांची आठवण म्हणून लोक त्यांना तीन मुखांनी दाखवतात. चार प्रेमळ कुत्रे आणि एक शांत गाय नेहमी त्यांच्याजवळ असतात. पुढच्या भागात एक राजा दत्तांना एक मोठा प्रश्न विचारतो.' } }
  ],
  learn: { title: { en: 'What we learn', mr: 'आपण काय शिकलो' },
           text: { en: 'Kindness. Anasuya shared what she had with everyone who came to her door, people and animals alike. A kind heart is the greatest treasure a home can have.',
                   mr: 'दयाळूपणा. अनसूयेने दारी आलेल्या प्रत्येकाला, माणसांना आणि प्राण्यांनाही, आपल्याकडचे वाटून दिले. प्रेमळ मन हाच घराचा सर्वात मोठा ठेवा आहे.' } },
  wonder: { title: { en: 'The living wonder', mr: 'आजही जागती श्रद्धा' },
            text: { en: 'Even today, many families remember Datta with love. People say that being kind to a hungry guest, a dog or a cow is a way of honouring him.',
                    mr: 'आजही अनेक कुटुंबे दत्तांची प्रेमाने आठवण करतात. लोक म्हणतात, भुकेल्या पाहुण्याशी, कुत्र्याशी किंवा गायीशी प्रेमाने वागणे म्हणजेच दत्तांची सेवा.' } }
};
