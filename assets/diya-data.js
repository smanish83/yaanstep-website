/* Yaanstep Diya: library shelves, festival calendar and shared values. Names are [en, mr, gu, ne].
   Festival dates are for India, entered by hand from published calendars (see CHANGELOG); refresh this list every year. */
window.YD_ORDER = ['en','mr','gu','ne'];
window.YD_RELIGIONS = { hindu: ['Hindu','हिंदू','હિંદુ','हिन्दू'], buddhist: ['Buddhist','बौद्ध','બૌદ્ધ','बौद्ध'], christian: ['Christian','ख्रिस्ती','ખ્રિસ્તી','इसाई'], muslim: ['Muslim','मुस्लिम','મુસ્લિમ','मुस्लिम'], sikh: ['Sikh','शीख','શીખ','सिख'], jain: ['Jain','जैन','જૈન','जैन'], jewish: ['Jewish','ज्यू','યહૂદી','यहुदी'], parsi: ['Parsi (Zoroastrian)','पारशी','પારસી','पारसी'], bahai: ["Baha'i",'बहाई','બહાઈ','बहाई'] };
window.YD_SHELVES = [
 { name: ['The great epics','महाकाव्ये','મહાકાવ્યો','महाकाव्यहरू'], stories: [
   { k:'Ayodhya Lanka Rama Sita Hanuman Diwali Ramayana Lakshmana Bharata Dasharatha Kaikeyi Guha Ravana bridge squirrel promise sandals golden deer', r:'hindu', id:'rama', cover:'assets/diya/rama/c2-p7.jpg', n:['The Journey of Rama (Ramayan)','रामायण','રામાયણ','रामायण'] },
   { k:'Hastinapur Pandava Pandavas Kurukshetra Mahabharata Yudhishthira Bhima Arjuna Nakula Sahadeva Kunti Draupadi Drona Krishna Duryodhana bird eye sharing brothers forest pot crane', r:'hindu', id:'pandavas', cover:'assets/diya/pandavas/c1-p1.jpg', n:['The Five Brothers (Mahabharat)','महाभारत','મહાભારત','महाभारत'] },
   { k:'Krishna Arjuna Kurukshetra Gita Bhagavad Mahabharata chariot Sanjaya Vyasa calm mind duty kindness', r:'hindu', id:'gita', cover:'assets/diya/gita/c1-p2.jpg', n:["Krishna's Advice to Arjuna (Bhagavad Gita)",'भगवद्गीता','ભગવદ્ ગીતા','भगवद्गीता'] },
   { k:'Bhagavad Gita all 18 chapters Krishna Arjuna Kurukshetra Sanjaya atma karma yoga steady mind', r:'hindu', id:'gita18', cover:'assets/diya/gita18/c2-p1.jpg', n:["The Bhagavad Gita in 18 Chapters","१८ अध्यायांत भगवद्गीता","૧૮ અધ્યાયમાં ભગવદ્ ગીતા","१८ अध्यायमा भगवद्गीता"] },
   { k:"Ramayana Bala Kand childhood Rama birth Vishwamitra Sita swayamvar bow Janaka", r:'hindu', n:["Ramayan: Bala Kand (Rama's Childhood)", "रामायण: बालकांड", "રામાયણ: બાલકાંડ", "रामायण: बालकाण्ड"] },
   { k:"Ramayana Ayodhya Kand Dasharatha Kaikeyi exile Bharata sandals Guha", r:'hindu', n:["Ramayan: Ayodhya Kand (Leaving Ayodhya)", "रामायण: अयोध्याकांड", "રામાયણ: અયોધ્યાકાંડ", "रामायण: अयोध्याकाण्ड"] },
   { k:"Ramayana Aranya Kand forest Panchavati golden deer Jatayu Shabari", r:'hindu', n:["Ramayan: Aranya Kand (The Forest)", "रामायण: अरण्यकांड", "રામાયણ: અરણ્યકાંડ", "रामायण: अरण्यकाण्ड"] },
   { k:"Ramayana Kishkindha Kand Hanuman Sugriva friendship monkeys search", r:'hindu', n:["Ramayan: Kishkindha Kand (New Friends)", "रामायण: किष्किंधाकांड", "રામાયણ: કિષ્કિંધાકાંડ", "रामायण: किष्किन्धाकाण्ड"] },
   { k:"Ramayana Sundar Kand Sundara Hanuman leap ocean Lanka Sita ring Ashoka grove", r:'hindu', n:["Ramayan: Sundar Kand (Hanuman's Leap)", "रामायण: सुंदरकांड", "રામાયણ: સુંદરકાંડ", "रामायण: सुन्दरकाण्ड"] },
   { k:"Ramayana Yuddha Kand Lanka Kand bridge squirrel Vibhishana Sanjeevani return", r:'hindu', n:["Ramayan: Yuddha Kand (The Bridge to Lanka)", "रामायण: युद्धकांड", "રામાયણ: યુદ્ધકાંડ", "रामायण: युद्धकाण्ड"] },
   { k:"Ramayana Uttar Kand Uttara homecoming Ayodhya Diwali crowning Rama Rajya Lava Kusha", r:'hindu', n:["Ramayan: Uttar Kand (Home Again)", "रामायण: उत्तरकांड", "રામાયણ: ઉત્તરકાંડ", "रामायण: उत्तरकाण्ड"] } ] },
 { name: ['Gods and goddesses','देव आणि देवी','દેવ અને દેવી','देवी-देवता'], stories: [
   { k:'Ganpati Ganesh Chaturthi Kailash Shiva Parvati Maharashtra', r:'hindu', id:'ganesha', cover:'assets/diya/ganesha/c2-p5.jpg', n:['Ganesha','गणपती','ગણેશ','गणेश'] },
   { k:'Gokul Vrindavan Mathura Janmashtami butter', r:'hindu', id:'krishna', cover:'assets/diya/krishna/c2-p3.jpg', n:['Little Krishna','बाळकृष्ण','બાળકૃષ્ણ','बालकृष्ण'] },
   { k:'Maruti Bajrangbali Anjaneya Hanuman Jayanti', r:'hindu', id:'hanuman', cover:'assets/diya/hanuman/c2-p3.jpg', n:["Hanuman's Childhood",'बाल हनुमान','બાળ હનુમાન','बाल हनुमान'] },
   { k:'Holi Narasimha Vishnu', r:'hindu', id:'prahlad', cover:'assets/diya/prahlad/c1-p4.jpg', n:['Prahlad, the Fearless Child','भक्त प्रल्हाद','ભક્ત પ્રહલાદ','भक्त प्रह्लाद'] },
   { k:'pole star Vishnu', r:'hindu', id:'dhruva', cover:'assets/diya/dhruva/c4-p2.jpg', n:['Dhruva, the Steady Star','ध्रुव बाळ','ધ્રુવ','ध्रुव'] },
   { k:'Navratri Dussehra Dashain Nepal Bengal Gujarat garba', r:'hindu', id:'durga', cover:'assets/diya/durga/c2-p5.jpg', n:['Durga and the Nine Nights','दुर्गा आणि नवरात्र','દુર્ગા અને નવરાત્રી','दुर्गा र दशैँ'] },
   { k:'Vishnu Dashavatara Matsya Kurma Rama Krishna', r:'hindu', id:'avatars', cover:'assets/diya/avatars/c1-p5.jpg', n:['The Ten Avatars of Vishnu','विष्णूचे दशावतार','વિષ્ણુના દશાવતાર','विष्णुका दश अवतार'] },
   { k:'Dattatreya Datta Jayanti Maharashtra', r:'hindu', id:'datta', n:['Datta and His Twenty-Four Teachers','दत्त आणि त्यांचे चोवीस गुरू','દત્ત અને તેમના ચોવીસ ગુરુ','दत्त र उनका चौबीस गुरु'], cover:'assets/diya/datta/c1-p5.jpg' },
   { k:'Jejuri Pune Maharashtra Malhar Martand Bhairav Mani Malla turmeric bhandara Champa Shashthi', r:'hindu', id:'khandoba', cover:'assets/diya/khandoba/c4-p5.jpg', n:['Khandoba of Jejuri','जेजुरीचा खंडोबा','જેજુરીના ખંડોબા','जेजुरीका खण्डोबा'] },
   { k:'Tirupati Tirumala Venkateswara Andhra Pradesh', r:'hindu', id:'balaji', cover:'assets/diya/balaji/c6-p2.jpg', n:['Balaji of the Seven Hills','तिरुपती बालाजी','તિરુપતિ બાલાજી','तिरुपति बालाजी'] },
   { k:'Tuljapur Dharashiv Maharashtra Navratri Taleju Nepal', r:'hindu', id:'bhavani', cover:'assets/diya/bhavani/c2-p3.jpg', n:['Tulja Bhavani, the Mother Who Protects','तुळजाभवानी','તુળજા ભવાની','तुलजा भवानी'] },
   { k:'Janakpur Nepal Mithila Ramayan Janaki Janaka Rama bow Vivah Panchami Ayodhya', r:'hindu', id:'sita', cover:'assets/diya/sita/c2-p5.jpg', n:['Sita of Janakpur','जनकपूरची सीता','જનકપુરની સીતા','जनकपुरकी सीता'] } ] },
 { name: ['Saints and teachers','संत आणि गुरू','સંતો અને ગુરુ','सन्त र गुरु'], stories: [
   { k:'Pandharpur Vitthal Vithoba Wari Maharashtra', r:'hindu', id:'pundalik', cover:'assets/diya/pundalik/c2-p4.jpg', n:['Pundalik and the Brick','भक्त पुंडलिक','ભક્ત પુંડલિક','भक्त पुण्डलिक'] },
   { k:'Alandi Paithan Nevasa Maharashtra Mauli Wari Jnaneshwar', r:'hindu', id:'dnyaneshwar', cover:'assets/diya/dnyaneshwar/c3-p3.jpg', n:['Dnyaneshwar','संत ज्ञानेश्वर','સંત જ્ઞાનેશ્વર','सन्त ज्ञानेश्वर'] },
   { k:'Pandharpur Punjab Vitthal Maharashtra Gora Kumbhar potter unbaked pot Muktabai Dnyaneshwar Visoba Khechar Janabai Jani grinding stone mill', r:'hindu', id:'namdev', cover:'assets/diya/namdev/c2-p4.jpg', n:['Namdev','संत नामदेव','સંત નામદેવ','सन्त नामदेव'] },
   { k:'Junagadh Gujarat Dwarka Krishna', r:'hindu', id:'narsinh', cover:'assets/diya/narsinh/c2-p3.jpg', n:['Narsinh Mehta','नरसी मेहता','નરસિંહ મહેતા','नरसिंह मेहता'] },
   { k:'Rajasthan Mewar Krishna Meera Merta Chittor Vrindavan Dwarka songs bhajan', r:'hindu', id:'mirabai', cover:'assets/diya/mirabai/c2-p3.jpg', n:['Mirabai','संत मीराबाई','મીરાંબાઈ','मीराबाई'] },
   { k:'Dehu Pune Maharashtra Wari Vitthal', r:'hindu', id:'tukaram', cover:'assets/diya/tukaram/c2-p4.jpg', n:['Tukaram','संत तुकाराम','સંત તુકારામ','सन्त तुकाराम'] },
   { k:'Gujarat Chhapaiya Ayodhya Muktinath Loj Gadhada Sahajanand Nilkanth Ghanshyam Vachanamrut Gadhada Dada Khachar neem temples Ahmedabad Bhuj Vadtal Dholera Junagadh', r:'hindu', id:'swaminarayan', cover:'assets/diya/swaminarayan/c4-p2.jpg', n:['Swaminarayan: Ghanshyam and Nilkanth','स्वामिनारायण','સ્વામિનારાયણ','स्वामिनारायण'] },
   { k:'Virpur Gujarat Virbai sadavrat khichdi Jalaram Jayanti', r:'hindu', id:'jalaram', cover:'assets/diya/jalaram/c2-p3.jpg', n:['Jalaram Bapa','जलाराम बापा','જલારામ બાપા','जलाराम बापा'] },
   { k:'Shirdi Maharashtra Sai neem lamps shraddha saburi faith patience Chand Patil mare horse mango tree Das Ganu red sari maid girl happiness', r:'hindu', id:'saibaba', cover:'assets/diya/saibaba/c2-p4.jpg', n:['Sai Baba of Shirdi','शिर्डीचे साईबाबा','શિરડીના સાંઈબાબા','शिरडीका साईबाबा'] },
   { id:'neemkaroli', cover:'assets/diya/neemkaroli/c2-p5.jpg', k:'Neem Karoli Baba Neeb Karori Kainchi Dham Nainital Uttarakhand Hanuman Maharaj-ji train blanket feed everyone', r:'hindu', n:['Neem Karoli Baba','नीम करोली बाबा','નીમ કરોલી બાબા','नीम करोली बाबा'] },
   { k:'Lumbini Nepal Buddha Siddhartha Maya Kapilavastu swan Ashoka peace', r:'buddhist', id:'buddha', cover:'assets/diya/buddha/c2-p3.jpg', n:['The Buddha Is Born at Lumbini','लुंबिनीत बुद्धांचा जन्म','લુમ્બિનીમાં બુદ્ધનો જન્મ','लुम्बिनीमा बुद्धको जन्म'] } ] },
 { name: ['Temples and holy places','मंदिरे आणि तीर्थक्षेत्रे','મંદિરો અને તીર્થસ્થાનો','मन्दिर र तीर्थस्थल'], stories: [
   { id:'trimbakeshwar', cover:'assets/diya/trimbakeshwar/c5-p1.jpg', k:'Trimbakeshwar Trimbak Nashik Maharashtra Godavari Gautama Ahalya Brahmagiri Kushavarta Shiva jyotirlinga Kumbh river', r:'hindu', n:['Trimbakeshwar, Where the Godavari Begins','त्र्यंबकेश्वर','ત્ર્યંબકેશ્વર','त्र्यम्बकेश्वर'] },
   { id:'kamakhya', cover:'assets/diya/kamakhya/c4-p2.jpg', k:'Kamakhya Guwahati Assam Nilachal Brahmaputra Sati Shiva Daksha Naraka mother goddess blue hill', r:'hindu', n:['Kamakhya, Mother on the Blue Hill','कामाख्या','કામાખ્યા','कामाख्या'] },
   { id:'kasardevi', cover:'assets/diya/kasardevi/c1-p3.jpg', k:'Kasar Devi Almora Uttarakhand Kumaon Katyayani goddess Vivekananda cave quiet meditation Himalaya pine', r:'hindu', n:['Kasar Devi, the Quiet Hill','कसार देवी','કસાર દેવી','कसार देवी'] },
   { id:'pashupatinath', cover:'assets/diya/pashupatinath/c3-p2.jpg', k:'Pashupatinath Pashupati Kathmandu Nepal Shiva Parvati Bagmati deer cow Nandi pagoda Shivaratri animals', r:'hindu', n:['Pashupatinath, Lord of All Living Things','पशुपतिनाथ','પશુપતિનાથ','पशुपतिनाथ'] },
   { id:'muktinath', cover:'assets/diya/muktinath/c3-p1.jpg', k:'Muktinath Mustang Nepal Vishnu Kali Gandaki shaligram fossil 108 water spouts Jwala Mai flame Buddhist Chumig Gyatsa Himalaya', r:'hindu', n:['Muktinath, the Temple in the Mountains','मुक्तिनाथ','મુક્તિનાથ','मुक्तिनाथ'] },
   { k:'Jyotirlinga Shiva Somnath Mallikarjuna Mahakaleshwar Omkareshwar Kedarnath Bhimashankar Kashi Vishwanath Trimbakeshwar Vaidyanath Nageshwar Rameshwaram Grishneshwar twelve moon Chandra Srisailam jasmine Kartikeya', r:'hindu', id:'jyotirlinga', cover:'assets/diya/jyotirlinga/c1-p1.jpg', n:["The Twelve Jyotirlingas", "बारा ज्योतिर्लिंगे", "બાર જ્યોતિર્લિંગ", "बाह्र ज्योतिर्लिङ्ग"] } ] },
 { name: ['Stories of Jesus','येशूच्या गोष्टी','ઈસુની વાર્તાઓ','येशूका कथाहरू'], stories: [
   { k:'Christmas Jesus Mary Joseph Bethlehem Nazareth Bible nativity star shepherds wise men', r:'christian', id:'christmas', cover:'assets/diya/christmas/c2-p5.jpg', n:['The First Christmas','पहिला नाताळ','પહેલી નાતાલ','पहिलो क्रिसमस'] },
   { k:'Good Samaritan Jesus parable neighbour Jericho Jerusalem donkey inn kindness stranger Bible Luke', r:'christian', id:'samaritan', cover:'assets/diya/samaritan/c3-p2.jpg', n:['The Good Samaritan','दयाळू शोमरोनी','ભલો સમરૂની','दयालु सामरी'] },
   { k:'Lost Sheep Jesus parable shepherd hundred sheep lamb ninety-nine Bible Luke', r:'christian', id:'lostsheep', cover:'assets/diya/lostsheep/c2-p5.jpg', n:['The Lost Sheep','हरवलेलं मेंढरू','ખોવાયેલું ઘેટું','हराएको भेडा'] },
   { k:'Jesus loaves fishes five thousand boy sharing Bible Andrew Philip Galilee miracle baskets', r:'christian', id:'fiveloaves', cover:'assets/diya/fiveloaves/c1-p10.jpg', n:["The Boy with Five Loaves", "पाच भाकरींचा मुलगा", "પાંચ રોટલીવાળો છોકરો", "पाँच रोटी बोकेको केटो"] },
   { k:'Jesus parable prodigal son father forgiveness Bible Luke', r:'christian', id:'lostson', cover:'assets/diya/lostson/c2-p3.jpg', n:["The Son Who Came Home", "घरी परतलेला मुलगा", "ઘરે પાછો આવેલો દીકરો", "घर फर्केको छोरो"] } ] },
 { name: ['Stories from Islam','इस्लाममधल्या गोष्टी','ઇસ્લામની વાર્તાઓ','इस्लामका कथाहरू'], stories: [
   { k:'Islam Muslim Prophet Muhammad hadith thirsty dog well shoe camel garden Madinah Medina kindness animals mercy donkey', r:'muslim', id:'kindanimals', cover:'assets/diya/kindanimals/c1-p9.jpg', n:['Kindness to Animals','प्राण्यांवर दया','પ્રાણીઓ પર દયા','जनावरप्रति दया'] },
   { k:'Islam Muslim Ramadan Ramzan Eid al-Fitr fasting roza sehri suhoor iftar dates moon mosque Eidi sheer khurma sharing neighbours', r:'muslim', id:'ramadan', cover:'assets/diya/ramadan/c1-p1.jpg', n:['Ramadan and Eid','रमजान आणि ईद','રમઝાન અને ઈદ','रमजान र ईद'] },
   { k:'Islam Muslim Hajj Haj Makkah Mecca Kaaba Zamzam Hajar Safa Marwa Mina Arafat pilgrimage pilgrim white clothes equal journey', r:'muslim', id:'hajj', cover:'assets/diya/hajj/c2-p1.jpg', n:['The Journey to Makkah (Hajj)','मक्केची यात्रा (हज)','મક્કાની યાત્રા (હજ)','मक्काको यात्रा (हज)'] },
   { k:'Islam Muslim honesty trade market truthful merchant', r:'muslim', id:'honestmarket', cover:'assets/diya/honestmarket/c1-p10.jpg', n:["Honest in the Market", "बाजारातला प्रामाणिकपणा", "બજારમાં ઈમાનદારી", "बजारमा इमानदारी"] },
   { k:'Islam Muslim neighbour neighbours kindness sharing', r:'muslim', id:'neighbours', cover:'assets/diya/neighbours/c2-p6.jpg', n:["Good Neighbours", "चांगले शेजारी", "સારા પડોશી", "असल छिमेकी"] } ] },
 { name: ['Buddhist stories','बौद्ध गोष्टी','બૌદ્ધ વાર્તાઓ','बौद्ध कथाहरू'], stories: [
   { k:'Buddha Siddhartha palace four sights Bodh Gaya enlightenment Channa Kanthaka Yasodhara Rahula', r:'buddhist', id:'siddhartha', cover:'assets/diya/siddhartha/c2-p5.jpg', n:["Siddhartha Leaves the Palace", "सिद्धार्थ राजवाडा सोडतो", "સિદ્ધાર્થ મહેલ છોડે છે", "सिद्धार्थले दरबार छोड्छन्"] },
   { k:'Jataka tale Buddha banyan deer king kindness animals', r:'buddhist', id:'banyandeer', cover:'assets/diya/banyandeer/c1-p8.jpg', n:["The Banyan Deer (a Jataka tale)", "वटमृग (जातक कथा)", "વટમૃગ (જાતક કથા)", "न्यग्रोध मृग (जातक कथा)"] } ] },
 { name: ['Stories of the Sikh Gurus','शीख गुरूंच्या गोष्टी','શીખ ગુરુઓની વાર્તાઓ','सिख गुरुहरूका कथा'], stories: [
   { k:'Sikh Guru Nanak Sacha Sauda true bargain feeding hungry Punjab langar seva Nanaki', r:'sikh', id:'truebargain', cover:'assets/diya/truebargain/c1-p9.jpg', n:["Guru Nanak and the True Bargain", "गुरू नानक आणि खरा सौदा", "ગુરુ નાનક અને સાચો સોદો", "गुरु नानक र साँचो सौदा"] },
   { k:'Sikh langar free kitchen Golden Temple Amritsar seva equality Guru Amar Das Akbar Goindval pangat sangat', r:'sikh', id:'langar', cover:'assets/diya/langar/c1-p8.jpg', n:["The Langar: One Kitchen for Everyone", "लंगर: सगळ्यांसाठी एकच स्वयंपाकघर", "લંગર: સૌ માટે એક રસોડું", "लङ्गर: सबैका लागि एउटै भान्सा"] },
   { k:'Sikh Bhai Kanhaiya water wounded everyone seva Guru Gobind Singh', r:'sikh', id:'kanhaiya', cover:'assets/diya/kanhaiya/c1-p7.jpg', n:["Bhai Kanhaiya, Who Gave Water to All", "सगळ्यांना पाणी देणारे भाई कन्हैया", "સૌને પાણી પાનાર ભાઈ કન્હૈયા", "सबैलाई पानी दिने भाइ कन्हैया"] } ] },
 { name: ['Jain stories','जैन गोष्टी','જૈન વાર્તાઓ','जैन कथाहरू'], stories: [
   { k:'Jain Mahavira ahimsa non-violence kindness Vardhaman Mahavir Jayanti', r:'jain', n:["Mahavira and the Path of Kindness", "महावीर आणि दयेचा मार्ग", "મહાવીર અને દયાનો માર્ગ", "महावीर र दयाको बाटो"] },
   { k:'Jain Meghkumar elephant rabbit forest fire compassion', r:'jain', n:["The Elephant Who Sheltered a Rabbit", "सशाला आसरा देणारा हत्ती", "સસલાને આશરો આપનાર હાથી", "खरायोलाई ओत दिने हात्ती"] } ] },
 { name: ['Jewish stories','ज्यू गोष्टी','યહૂદી વાર્તાઓ','यहुदी कथाहरू'], stories: [
   { k:'Jewish Judaism Hanukkah festival of lights menorah oil eight days', r:'jewish', n:["Hanukkah, the Festival of Lights", "हनुक्का, दिव्यांचा सण", "હનુક્કા, દીવાઓનો તહેવાર", "हनुक्का, बत्तीहरूको चाड"] },
   { k:'Jewish Judaism Ruth Naomi loyalty kindness harvest', r:'jewish', n:["Ruth and Naomi", "रूथ आणि नाओमी", "રૂથ અને નાઓમી", "रूथ र नाओमी"] } ] },
 { name: ['Parsi stories','पारशी गोष्टी','પારસી વાર્તાઓ','पारसी कथाहरू'], stories: [
   { k:'Parsi Zoroastrian Sanjan Gujarat milk sugar Jadi Rana welcome', r:'parsi', n:["The Bowl of Milk and Sugar", "दूध आणि साखरेचा कटोरा", "દૂધ અને સાકરનો વાટકો", "दूध र चिनीको कचौरा"] } ] },
 { name: ["Baha'i stories",'बहाई गोष्टी','બહાઈ વાર્તાઓ','बहाई कथाहरू'], stories: [
   { k:"Baha'i Bahai unity one garden many flowers Lotus Temple Delhi", r:'bahai', n:["One Garden, Many Flowers", "एक बाग, अनेक फुलं", "એક બાગ, અનેક ફૂલો", "एउटै बगैँचा, धेरै फूल"] } ] }
];
window.YD_FESTIVALS = [
 { d:'2026-12-23', r:'hindu', story:'datta', n:['Datta Jayanti','दत्त जयंती','દત્ત જયંતી','दत्त जयन्ती'], b:['Families remember the birth of Datta.','या दिवशी दत्तांच्या जन्माची आठवण केली जाते.','આ દિવસે દત્તના જન્મને યાદ કરવામાં આવે છે.','यस दिन दत्तको जन्मको सम्झना गरिन्छ।'] },
 { d:'2026-12-25', r:'christian', story:'christmas', n:['Christmas','नाताळ','નાતાલ','क्रिसमस'], b:['Christians celebrate the birth of Jesus.','ख्रिस्ती लोक येशूच्या जन्माचा उत्सव साजरा करतात.','ખ્રિસ્તી લોકો ઈસુના જન્મનો ઉત્સવ ઉજવે છે.','इसाईहरू येशूको जन्मको उत्सव मनाउँछन्।'] },
 { d:'2027-01-15', r:'hindu', n:['Makar Sankranti (Uttarayan)','मकर संक्रांत','મકરસંક્રાંતિ (ઉત્તરાયણ)','माघे संक्रान्ति'], b:['The sun begins its journey north. People fly kites and share sesame sweets.','सूर्याचा उत्तरेकडे प्रवास सुरू होतो. लोक तिळगूळ वाटतात आणि पतंग उडवतात.','સૂર્ય ઉત્તર તરફ જવા લાગે છે. લોકો પતંગ ચગાવે છે અને તલની મીઠાઈ વહેંચે છે.','सूर्य उत्तरतिर लाग्न थाल्छ। मानिसहरू तिलको लड्डु खान्छन्।'] },
 { d:'2027-03-06', r:'hindu', n:['Maha Shivaratri','महाशिवरात्री','મહાશિવરાત્રી','महाशिवरात्रि'], b:['A night of prayer to Shiva.','भगवान शंकराच्या पूजेची रात्र.','ભગવાન શિવની પૂજાની રાત.','भगवान शिवको पूजा गर्ने रात।'] },
 { d:'2027-03-22', r:'hindu', story:'prahlad', n:['Holi','होळी','હોળી','होली'], b:['The festival of colours. It remembers how the child Prahlad was kept safe.','रंगांचा सण. बाळ प्रल्हाद सुरक्षित राहिला याची आठवण.','રંગોનો તહેવાર. બાળ પ્રહલાદ સલામત રહ્યો તેની યાદ.','रङहरूको चाड। बालक प्रह्लाद सुरक्षित रहेको सम्झना।'] },
 { d:'2027-03-28', r:'christian', n:['Easter','ईस्टर','ઈસ્ટર','इस्टर'], b:['Christians celebrate Jesus rising to new life.','ख्रिस्ती लोक येशूच्या पुनरुत्थानाचा उत्सव साजरा करतात.','ખ્રિસ્તી લોકો ઈસુના પુનરુત્થાનનો ઉત્સવ ઉજવે છે.','इसाईहरू येशूको पुनरुत्थानको उत्सव मनाउँछन्।'] },
 { d:'2027-04-07', r:'hindu', n:['Gudi Padwa','गुढीपाडवा','ગુડી પડવો','गुढी पाडवा'], b:['Marathi new year. Families raise a gudi outside the home.','मराठी नववर्ष. घरोघरी गुढी उभारतात.','મરાઠી નવું વર્ષ. ઘરે ઘરે ગુડી ઊભી કરાય છે.','मराठी नयाँ वर्ष। घरघरमा गुढी ठड्याइन्छ।'] },
 { d:'2027-04-15', r:'hindu', n:['Ram Navami','रामनवमी','રામનવમી','रामनवमी'], b:['The birthday of Rama.','श्रीरामाचा जन्मदिवस.','શ્રીરામનો જન્મદિવસ.','श्रीरामको जन्मदिन।'] },
 { d:'2027-04-20', r:'hindu', story:'hanuman', n:['Hanuman Jayanti','हनुमान जयंती','હનુમાન જયંતી','हनुमान जयन्ती'], b:['The birthday of Hanuman.','हनुमानाचा जन्मदिवस.','હનુમાનનો જન્મદિવસ.','हनुमानको जन्मदिन।'] },
 { d:'2027-05-20', r:'buddhist', story:'buddha', n:['Buddha Purnima','बुद्ध पौर्णिमा','બુદ્ધ પૂર્ણિમા','बुद्ध जयन्ती'], b:['Buddhists remember the birth of the Buddha at Lumbini.','लुंबिनी येथे झालेल्या बुद्धांच्या जन्माची आठवण.','લુમ્બિનીમાં થયેલા બુદ્ધના જન્મની યાદ.','लुम्बिनीमा भएको बुद्धको जन्मको सम्झना।'] },
 { d:'2027-08-17', r:'hindu', n:['Raksha Bandhan','रक्षाबंधन','રક્ષાબંધન','रक्षाबन्धन (जनै पूर्णिमा)'], b:['Brothers and sisters promise to care for each other.','भाऊ-बहीण एकमेकांची काळजी घेण्याचे वचन देतात.','ભાઈ-બહેન એકબીજાની સંભાળ રાખવાનું વચન આપે છે.','दाजुभाइ र दिदीबहिनी एकअर्काको ख्याल राख्ने वाचा गर्छन्।'] },
 { d:'2027-08-24', d2:'2027-08-25', r:'hindu', story:'krishna', n:['Janmashtami','गोकुळाष्टमी','જન્માષ્ટમી','कृष्ण जन्माष्टमी'], b:['The birthday of Krishna.','श्रीकृष्णाचा जन्मदिवस.','શ્રીકૃષ્ણનો જન્મદિવસ.','श्रीकृष्णको जन्मदिन।'] },
 { d:'2027-09-04', r:'hindu', story:'ganesha', n:['Ganesh Chaturthi','गणेश चतुर्थी','ગણેશ ચતુર્થી','गणेश चतुर्थी'], b:['Families welcome Ganesha into their homes.','घरोघरी गणपती बाप्पाचे स्वागत होते.','ઘરે ઘરે ગણેશજીનું સ્વાગત થાય છે.','घरघरमा गणेशको स्वागत गरिन्छ।'] },
 { d:'2027-09-30', r:'hindu', story:'durga', n:['Navratri begins','नवरात्र सुरू','નવરાત્રી શરૂ','नवरात्र (दशैँ) सुरु'], b:['Nine nights for Goddess Durga, with prayer and garba.','दुर्गादेवीच्या नऊ रात्री सुरू होतात.','મા દુર્ગાની નવ રાત શરૂ થાય છે, ગરબા સાથે.','दुर्गा भवानीका नौ रात सुरु हुन्छन्।'] },
 { d:'2027-10-09', r:'hindu', story:'durga', n:['Dussehra (Dashain)','दसरा','દશેરા','विजया दशमी'], b:['The tenth day: goodness wins, and elders give their blessings.','दहावा दिवस: चांगुलपणाचा विजय.','દસમો દિવસ: સારાપણાનો વિજય.','दशौँ दिन: असलको जित। ठूलाबडाले टीका र आशीर्वाद दिन्छन्।'] },
 { d:'2027-10-29', r:'hindu', n:['Diwali (Tihar)','दिवाळी (लक्ष्मीपूजन)','દિવાળી','तिहार (लक्ष्मी पूजा)'], b:['The festival of lights. People light lamps to remember Rama coming home.','दिव्यांचा सण. श्रीराम अयोध्येला परत आले त्याची आठवण.','દીવાઓનો તહેવાર. શ્રીરામ અયોધ્યા પાછા આવ્યા તેની યાદ.','बत्तीहरूको चाड। घरघरमा दियो बालिन्छ।'] }
];
window.YD_VALUES = [
 { n:['Kindness to people and animals','माणसे आणि प्राण्यांवर दया','માણસો અને પ્રાણીઓ પર દયા','मानिस र जनावरप्रति दया'], story:'datta', ch:0 },
 { n:['Honesty','प्रामाणिकपणा','પ્રામાણિકતા','इमानदारी'], story:'krishna', ch:1 },
 { n:['Treat others as you want to be treated','इतरांशी तसे वागा, जसे त्यांनी तुमच्याशी वागावे असे वाटते','બીજા સાથે એવું વર્તો, જેવું તમને તમારા માટે ગમે','अरूसँग त्यस्तै व्यवहार गर, जस्तो आफूलाई मन पर्छ'] },
 { n:['Helping and sharing','मदत करणे आणि वाटून घेणे','મદદ કરવી અને વહેંચવું','सहयोग गर्नु र बाँड्नु'], story:'datta', ch:3 },
 { n:['Respect for parents, teachers and elders','आई-वडील, गुरू आणि मोठ्यांचा आदर','માતા-પિતા, ગુરુ અને વડીલોનો આદર','आमाबुबा, गुरु र ठूलाबडाको आदर'] },
 { n:['Gratitude','कृतज्ञता','કૃતજ્ઞતા','कृतज्ञता'], story:'datta', ch:1 },
 { n:['Forgiveness','क्षमा','ક્ષમા','क्षमा'], story:'ganesha', ch:1 },
 { n:['Courage to do the right thing','योग्य ते करण्याचे धैर्य','સાચું કરવાની હિંમત','सही काम गर्ने साहस'], story:'krishna', ch:0 },
 { n:['Patience and self-control','संयम आणि धीर','ધીરજ અને સંયમ','धैर्य र संयम'], story:'datta', ch:2 },
 { n:['Care for nature','निसर्गाची काळजी','કુદરતની સંભાળ','प्रकृतिको हेरचाह'], story:'datta', ch:9 }
];
window.YD_UI2 = {
 en: { home:'Home', stories:'Stories', calendar:'Festival calendar', values:'Good values', coming:'Coming later', readnow:'Read', cont:'Continue reading', all:'All', religion:'Show stories and festivals of', locale:'en',
       calnote:'Dates are for India and can differ by a day where you live. Checked against published calendars on 18 Dec 2026.', openstory:'Open the story', valuesIntro:'Many traditions teach these. Each one will link to stories as they are added.',
       downloads:'Downloads', download:'Download stories to read offline', downloaded:'Downloaded. The stories can now open without internet.', remove:'Remove downloads', removed:'Downloads removed.', dlfail:'Download did not work on this device.',
       morech:'More chapters are coming.', laterRel:'Christian stories, and then stories from other religions, will be added after these.', timeline:'The story so far', today:'Next' },
 mr: { home:'मुख्य पान', stories:'गोष्टी', calendar:'सण-दिनदर्शिका', values:'चांगले संस्कार', coming:'लवकरच', readnow:'वाचा', cont:'पुढे वाचा', all:'सर्व', religion:'कोणत्या धर्माच्या गोष्टी आणि सण दाखवायचे', locale:'mr-IN',
       calnote:'तारखा भारतासाठी आहेत. तुमच्या ठिकाणी एक दिवस पुढे-मागे असू शकतो.', openstory:'गोष्ट उघडा', valuesIntro:'अनेक परंपरा हेच शिकवतात. गोष्टी वाढतील तशा त्या इथे जोडल्या जातील.',
       downloads:'डाउनलोड', download:'गोष्टी ऑफलाइन वाचण्यासाठी डाउनलोड करा', downloaded:'डाउनलोड झाले. आता गोष्टी इंटरनेटशिवाय उघडतील.', remove:'डाउनलोड काढा', removed:'डाउनलोड काढले.', dlfail:'या उपकरणावर डाउनलोड झाले नाही.',
       morech:'आणखी भाग लवकरच येतील.', laterRel:'ख्रिस्ती आणि नंतर इतर धर्मांच्या गोष्टी यानंतर येतील.', timeline:'गोष्टीचा प्रवास', today:'पुढचा' },
 gu: { home:'મુખ્ય પાનું', stories:'વાર્તાઓ', calendar:'તહેવાર કેલેન્ડર', values:'સારા સંસ્કાર', coming:'ટૂંક સમયમાં', readnow:'વાંચો', cont:'આગળ વાંચો', all:'બધા', religion:'કયા ધર્મની વાર્તાઓ અને તહેવારો બતાવવા', locale:'gu-IN',
       calnote:'તારીખો ભારત માટે છે. તમારા સ્થળે એક દિવસ આગળ-પાછળ હોઈ શકે.', openstory:'વાર્તા ખોલો', valuesIntro:'ઘણી પરંપરાઓ આ જ શીખવે છે. વાર્તાઓ ઉમેરાશે તેમ અહીં જોડાશે.',
       downloads:'ડાઉનલોડ', download:'વાર્તાઓ ઑફલાઇન વાંચવા ડાઉનલોડ કરો', downloaded:'ડાઉનલોડ થઈ ગયું. હવે વાર્તાઓ ઇન્ટરનેટ વગર ખૂલશે.', remove:'ડાઉનલોડ દૂર કરો', removed:'ડાઉનલોડ દૂર કર્યાં.', dlfail:'આ ઉપકરણ પર ડાઉનલોડ ન થયું.',
       morech:'વધુ ભાગ ટૂંક સમયમાં આવશે.', laterRel:'ખ્રિસ્તી અને પછી બીજા ધર્મોની વાર્તાઓ આ પછી આવશે.', timeline:'વાર્તાની સફર', today:'આગામી' },
 ne: { home:'गृहपृष्ठ', stories:'कथाहरू', calendar:'चाडपर्व पात्रो', values:'असल संस्कार', coming:'चाँडै आउँदैछ', readnow:'पढ्नुहोस्', cont:'पढ्न जारी राख्नुहोस्', all:'सबै', religion:'कुन धर्मका कथा र चाडपर्व देखाउने', locale:'ne-NP',
       calnote:'मितिहरू भारतका लागि हुन्। तपाईंको ठाउँमा एक दिन अघि-पछि हुन सक्छ।', openstory:'कथा खोल्नुहोस्', valuesIntro:'धेरै परम्पराले यही सिकाउँछन्। कथाहरू थपिँदै जाँदा यहाँ जोडिनेछन्।',
       downloads:'डाउनलोड', download:'कथाहरू अफलाइन पढ्न डाउनलोड गर्नुहोस्', downloaded:'डाउनलोड भयो। अब कथाहरू इन्टरनेट बिना खुल्छन्।', remove:'डाउनलोड हटाउनुहोस्', removed:'डाउनलोड हटाइयो।', dlfail:'यो उपकरणमा डाउनलोड भएन।',
       morech:'थप भागहरू चाँडै आउनेछन्।', laterRel:'इसाई र त्यसपछि अन्य धर्मका कथाहरू यसपछि आउनेछन्।', timeline:'कथाको यात्रा', today:'अर्को' }
};
