/* Yaanstep Akshar draft: first words. DRAFT word lists, not yet checked by a speaker of each language.
   Each entry: English, picture key, then [word in its own script, how to say it in English letters] per language. */
window.YA_LANGS = [
  { id: 'mr', name: 'Marathi', own: 'मराठी', voice: 'mr' },
  { id: 'gu', name: 'Gujarati', own: 'ગુજરાતી', voice: 'gu' },
  { id: 'hi', name: 'Hindi', own: 'हिन्दी', voice: 'hi' },
  { id: 'ne', name: 'Nepali', own: 'नेपाली', voice: 'ne' }
];
window.YA_GROUPS = ['At home', 'Food and drink', 'Animals', 'Family and me', 'Outside'];
window.YA_WORDS = [
  { en: 'water', pic: 'water', g: 1, mr: ['पाणी', 'paani'], gu: ['પાણી', 'paani'], hi: ['पानी', 'paani'], ne: ['पानी', 'paani'] },
  { en: 'milk', pic: 'milk', g: 1, mr: ['दूध', 'doodh'], gu: ['દૂધ', 'doodh'], hi: ['दूध', 'doodh'], ne: ['दूध', 'doodh'] },
  { en: 'apple', pic: 'apple', g: 1, mr: ['सफरचंद', 'safarchand'], gu: ['સફરજન', 'safarjan'], hi: ['सेब', 'seb'], ne: ['स्याउ', 'syaau'] },
  { en: 'banana', pic: 'banana', g: 1, mr: ['केळे', 'kele'], gu: ['કેળું', 'kelu'], hi: ['केला', 'kela'], ne: ['केरा', 'kera'] },
  { en: 'egg', pic: 'egg', g: 1, mr: ['अंडे', 'ande'], gu: ['ઈંડું', 'eendu'], hi: ['अंडा', 'anda'], ne: ['अण्डा', 'anda'] },
  { en: 'house', pic: 'house', g: 0, mr: ['घर', 'ghar'], gu: ['ઘર', 'ghar'], hi: ['घर', 'ghar'], ne: ['घर', 'ghar'] },
  { en: 'book', pic: 'book', g: 0, mr: ['पुस्तक', 'pustak'], gu: ['પુસ્તક', 'pustak'], hi: ['किताब', 'kitaab'], ne: ['किताब', 'kitaab'] },
  { en: 'chair', pic: 'chair', g: 0, mr: ['खुर्ची', 'khurchi'], gu: ['ખુરશી', 'khurshi'], hi: ['कुर्सी', 'kursi'], ne: ['कुर्सी', 'kursi'] },
  { en: 'spoon', pic: 'spoon', g: 0, mr: ['चमचा', 'chamcha'], gu: ['ચમચી', 'chamchi'], hi: ['चम्मच', 'chammach'], ne: ['चम्चा', 'chamcha'] },
  { en: 'ball', pic: 'ball', g: 0, mr: ['चेंडू', 'chendoo'], gu: ['દડો', 'dado'], hi: ['गेंद', 'gend'], ne: ['भकुन्डो', 'bhakundo'] },
  { en: 'car', pic: 'car', g: 0, mr: ['गाडी', 'gaadi'], gu: ['ગાડી', 'gaadi'], hi: ['गाड़ी', 'gaadi'], ne: ['गाडी', 'gaadi'] },
  { en: 'cat', pic: 'cat', g: 2, mr: ['मांजर', 'maanjar'], gu: ['બિલાડી', 'bilaadi'], hi: ['बिल्ली', 'billi'], ne: ['बिरालो', 'biraalo'] },
  { en: 'dog', pic: 'dog', g: 2, mr: ['कुत्रा', 'kutra'], gu: ['કૂતરો', 'kootro'], hi: ['कुत्ता', 'kutta'], ne: ['कुकुर', 'kukur'] },
  { en: 'cow', pic: 'cow', g: 2, mr: ['गाय', 'gaay'], gu: ['ગાય', 'gaay'], hi: ['गाय', 'gaay'], ne: ['गाई', 'gaai'] },
  { en: 'fish', pic: 'fish', g: 2, mr: ['मासा', 'maasa'], gu: ['માછલી', 'maachhli'], hi: ['मछली', 'machhli'], ne: ['माछा', 'maachha'] },
  { en: 'mother', pic: 'mother', g: 3, mr: ['आई', 'aai'], gu: ['મા', 'maa'], hi: ['माँ', 'maa'], ne: ['आमा', 'aamaa'] },
  { en: 'father', pic: 'father', g: 3, mr: ['बाबा', 'baaba'], gu: ['પપ્પા', 'pappa'], hi: ['पापा', 'paapa'], ne: ['बुबा', 'bubaa'] },
  { en: 'hand', pic: 'hand', g: 3, mr: ['हात', 'haat'], gu: ['હાથ', 'haath'], hi: ['हाथ', 'haath'], ne: ['हात', 'haat'] },
  { en: 'I', pic: '', g: 3, mr: ['मी', 'mee'], gu: ['હું', 'hun'], hi: ['मैं', 'main'], ne: ['म', 'ma'] },
  { en: 'you', pic: '', g: 3, mr: ['तू', 'too'], gu: ['તું', 'tun'], hi: ['तुम', 'tum'], ne: ['तिमी', 'timi'] },
  { en: 'we', pic: '', g: 3, mr: ['आम्ही', 'aamhi'], gu: ['અમે', 'ame'], hi: ['हम', 'ham'], ne: ['हामी', 'haami'] },
  { en: 'sun', pic: 'sun', g: 4, mr: ['सूर्य', 'soorya'], gu: ['સૂરજ', 'sooraj'], hi: ['सूरज', 'sooraj'], ne: ['सूर्य', 'soorya'] },
  { en: 'moon', pic: 'moon', g: 4, mr: ['चंद्र', 'chandra'], gu: ['ચંદ્ર', 'chandra'], hi: ['चाँद', 'chaand'], ne: ['जून', 'joon'] },
  { en: 'star', pic: 'star', g: 4, mr: ['तारा', 'taara'], gu: ['તારો', 'taaro'], hi: ['तारा', 'taara'], ne: ['तारा', 'taara'] },
  { en: 'tree', pic: 'tree', g: 4, mr: ['झाड', 'jhaad'], gu: ['ઝાડ', 'jhaad'], hi: ['पेड़', 'ped'], ne: ['रूख', 'rookh'] },
  { en: 'rain', pic: 'rain', g: 4, mr: ['पाऊस', 'paaoos'], gu: ['વરસાદ', 'varsaad'], hi: ['बारिश', 'baarish'], ne: ['वर्षा', 'barsha'] }
];
/* Five new simple drawings in the same 64 x 64 style as assets/pictures.js. */
window.YA_PICTURES = {
  water: '<path d="M18 14h28l-4 42a4 4 0 0 1-4 3H26a4 4 0 0 1-4-3z" fill="#eaf6fb" stroke="#7fb6d6" stroke-width="2.5"/><path d="M20.4 30h23.2l-2.3 25a3 3 0 0 1-3 2.6H25.7a3 3 0 0 1-3-2.6z" fill="#3a8fd6"/><path d="M27 36v12" stroke="#bfe0f5" stroke-width="2.5" stroke-linecap="round"/>',
  house: '<polygon points="32,8 6,30 58,30" fill="#c2410c"/><rect x="12" y="30" width="40" height="26" fill="#f6dfb5"/><rect x="27" y="38" width="10" height="18" fill="#8a5a33"/><rect x="16" y="35" width="8" height="8" fill="#7fb6d6"/><rect x="40" y="35" width="8" height="8" fill="#7fb6d6"/><circle cx="35" cy="48" r="1.2" fill="#f6dfb5"/>',
  mother: '<path d="M14 62c0-16 8-24 18-24s18 8 18 24z" fill="#c2185b"/><path d="M19 26c0-12 6-18 13-18s13 6 13 18c0 6-2 12-4 16H23c-2-4-4-10-4-16z" fill="#2b1d14"/><circle cx="32" cy="26" r="11" fill="#c98f62"/><circle cx="28" cy="25" r="1.5" fill="#17332c"/><circle cx="36" cy="25" r="1.5" fill="#17332c"/><path d="M28 30q4 3.5 8 0" stroke="#17332c" stroke-width="1.5" fill="none" stroke-linecap="round"/><circle cx="32" cy="19" r="1.3" fill="#c2185b"/>',
  father: '<path d="M12 62c0-16 9-24 20-24s20 8 20 24z" fill="#1f7a6d"/><circle cx="32" cy="24" r="12" fill="#c98f62"/><path d="M20 22c0-9 5-14 12-14s12 5 12 14c-3-5-8-7-12-7s-9 2-12 7z" fill="#2b1d14"/><circle cx="28" cy="24" r="1.5" fill="#17332c"/><circle cx="36" cy="24" r="1.5" fill="#17332c"/><path d="M27 30q5 2.5 10 0" stroke="#2b1d14" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
  hand: '<g fill="#c98f62"><rect x="18" y="12" width="6" height="26" rx="3"/><rect x="25.5" y="7" width="6" height="30" rx="3"/><rect x="33" y="9" width="6" height="28" rx="3"/><rect x="40.5" y="14" width="6" height="24" rx="3"/><path d="M18 32h28.5v12a14 14 0 0 1-28.5 0z"/><rect x="7" y="30" width="16" height="7" rx="3.5" transform="rotate(35 15 33)"/></g>'
};
