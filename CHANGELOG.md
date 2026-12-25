# Versions

Every app has the same two things, and `node build.mjs` stops if they do not match:
- **A version** in `src/version.json`. The build writes it into the app's version line (the `APPVER` block at the bottom of its pages) and into its code.
- **A section here**, newest first. The build turns it into `whats-new.html`. Sections marked (preview) go to `whats-new-previews.html`, which is hidden.

To add an app: add it to `src/version.json`, add its section here, and put `<!--APPVER--><!--/APPVER-->` at the bottom of its pages.
The website has its own version, shown in the footer of every site page.

How the numbers change (major.minor.patch):
- **Major**: pages or a product removed, or the site restructured.
- **Minor**: a new page, game, story set or feature.
- **Patch**: fixes and wording changes.
A product version below 1.0.0 means early: designed by AI agents and not yet tested with children.

Every change to main that visitors can see raises one of the numbers and adds a line here, newest first.

## Website
- **4.4.0** (24 Dec 2026): Yaanstep Dhyan is open to everyone, from the home page and the menu. The home page and the For parents page describe the new Yaanstep Akshar. The privacy page explains what both apps keep in your browser, and the microphone setting in Akshar.
- **4.3.1** (24 Dec 2026): The visit counter is off on all the children's learning pages, until we have a way to ask a parent first. The privacy page says so. The company pages still count visits, without any age group.
- **4.3.0** (22 Dec 2026): The What's new page now shows every change, including the early website versions 1.x and 2.x, with links at the top to jump to the website or to each app. Yaanstep Diya and Yaanstep Akshar each link to their own section from the bottom of their page.
- **4.2.0** (20 Dec 2026): New "What's new" page, linked from the footer: every improvement to the website and each app by version number, without dates. The home page now says how many Yaanstep Diya stories and picture books are published; the number is counted from the published stories and rounded down.
- **4.1.2** (19 Dec 2026): The coming-soon "What if" product is now named Yaanstep Imagine If (name chosen by Manish); the "working name" note is removed.
- **4.1.1** (19 Dec 2026): The coming-soon mantra and meditation app is now named Yaanstep Dhyan (was the working name Yaanstep Naad), as Manish chose.
- **4.1.0** (19 Dec 2026): Home page shows two apps that are coming soon: Yaanstep Naad (mantras, chants and calm music) and Yaanstep Wonder ("What if?" questions). Both are working names.
- **4.0.0** (19 Dec 2026): New home page (design 1, "Picture cards", approved by Manish): a headline with one button, a picture card for each app, and three short points for parents. Headings use the Baloo 2 font, stored on this site. New "For parents" page. The menu no longer shows the Team page; the page is now "Who we are" and shows the two co-founders. The AI team section and the AI notes are hidden, not removed, by switches in assets/site-config.js (decided by Manish).
- **3.2.0** (18 Dec 2026): Yaanstep Diya and Yaanstep Akshar are open from the home page and the menu as early previews.
- **3.1.4** (18 Dec 2026): Team page: fuller introduction for Rusha Shrestha; the AI agent Lucas Bennett is now Project Coordinator.
- **3.1.3** (18 Dec 2026): Team page now shows two co-founders: Manish Sandbhor and Rusha Shrestha (Co-founder and Project Manager).
- **3.1.2** (18 Dec 2026): a small hidden thank-you note in the footer.
- **3.1.1** (18 Dec 2026): the reading app card now carries its working name, Yaanstep Akshar.
- **3.1.0** (18 Dec 2026): home page shows two products that are coming later: Yaanstep Diya (story books) and a reading app for Marathi, Gujarati, Hindi and Nepali.
- **3.0.0** (18 Dec 2026): Yaanstep Sprouts only. Removed the Habits and Teens pages, pricing, how-it-works and testers. Version numbers added to footers.
- **2.x** (22 Nov 2026): shared menu, products on the home page, four themes. Not tracked in detail.
- **1.x** (Nov 2026): first site. Not tracked in detail.

## Yaanstep Sprouts
- **0.2.7** (24 Dec 2026): A small hidden surprise on the Sprouts home page.
- **0.2.6** (24 Dec 2026): The phone's back button now goes one screen back inside the app: from a game, a book or a topic to its list, instead of leaving the page.
- **0.2.5** (24 Dec 2026): The visit counter is off on all the children's learning pages, until we have a way to ask a parent first.
- **0.2.4** (23 Dec 2026): behind-the-scenes work for the next version. Nothing changes on the pages you see today.
- **0.2.3** (23 Dec 2026): every page now shows its version at the bottom, with a link to the change log, laid out the same way as in the other Yaanstep apps.
- **0.2.2** (23 Dec 2026): the Sun, Moon, planets, rocket, astronaut and comet lessons now show photo-style pictures, made with AI. "Watch again" no longer appears where nothing moves. Drawing is quiet: buttons and colors are never read out, and a drawing step is read only when you tap "Hear it" or switch on "Read each step". Notes and credits moved to the bottom of every page, so there is less to scroll past on a phone.
- **0.2.1** (23 Dec 2026): every game on the Sprouts home now has a photo-style picture in place of the drawn icon, for example an abacus for Maths, Saturn for the planets, goldfish for slow things to watch and stacked stones for the calm corner. The pictures were made with AI, and the page says so.
- **0.2.0** (22 Dec 2026): Sprouts has a new look, the same as Yaanstep Diya. The home page has a "Today's game", subject filters, rows of games that fit your child's age, and a tab bar. Every game page uses the new colours and type. Points show only on pages with a game, so not on drawing, calm, stories or the read-aloud page. The old look is one tap away under Grown-ups, and the old home is kept at sprouts-classic.html.
- **0.1.0** (18 Dec 2026): first tracked version: maths games, reading steps, stories and sample lessons as on the site today.

## Yaanstep Sprouts (preview)
- **0.3.6** (24 Dec 2026): Spot the differences now also uses ten whole photos with small changes in them, taking turns with the photo scenes. The page makes many versions of each photo, with more and smaller changes at higher levels.
- **0.3.5** (24 Dec 2026): Find the difference uses photo pictures: four photo scenes to compare, and photo cards in Odd one out. The page makes up each puzzle as you play. Every page says which pictures were made with AI.
- **0.3.4** (24 Dec 2026): second round of review fixes: more kinds of wrong words in fill the gap, fewer loose word pairs, no same fraction twice in a row, and the keyboard stays in place in "Fill the gap" and maths.
- **0.3.3** (24 Dec 2026): fixes from three independent AI reviews. Fill-the-gap questions have one right word. Loose opposites are gone. Maths levels mix their answers and get harder in the right order. A question comes back only after the others at that level. After 10 questions a clear "Stop here" button appears and is read aloud. The keyboard stays in place after Next and Back. The thermometer fits the screen. Long words are never broken in two.
- **0.3.2** (24 Dec 2026): "See them all together" is now a photo for plants, animal homes and seasons too, and fits a phone screen without sliding sideways.
- **0.3.1** (23 Dec 2026): "Learn about the world" now has photos for every topic except the flags and the days of the week: a whole child for My body, washing hands for Healthy habits, four friends for Family and friends, and about 120 more. "See them all together" for My body is a photo of a child. The round "?" button on topic pages is fixed, and each topic's card shows its own pictures.
- **0.3.0** (23 Dec 2026): the next version, on one page to try: sprouts-next.html. Game menus are picture cards that show the game by playing it, and the lesson is a round "?" button. Games no longer stop after 8 rounds: they go on until your child leaves, with a level your child can turn up or down, and no question twice in one sitting. Word games use photos (117 words) in place of drawings. Opposites has 41 picture pairs, and pizza, pie, cake, watermelon and chocolate are photos that the page cuts into parts. Phonogram games play the real sound of each letter box. The calm corner has balloons and bubbles to pop, with a sound. Slow things to watch are all photos with three speeds. Settings are in the bottom bar, notes are in one place, and a device set to less motion now says so and lets you choose.

## Yaanstep Akshar
- **0.8.1** (24 Dec 2026): The phone's back button now goes one screen back inside the app, for example from a practice session to Today, instead of leaving Akshar.
- **0.8.0** (24 Dec 2026): The new look is here for everyone. Akshar now starts with listening and speaking: a 10-minute session made fresh each day, greetings, sound clues, 230 words, numbers 0 to 20, little sentences, action games, and your progress kept on this device. Spanish joins Marathi, Gujarati, Hindi and Nepali. The "Meet the letters" section is gone, because letters are now used only as sound clues.
- **0.4.1** (23 Dec 2026): the version line at the bottom now has the same layout in every Yaanstep app.
- **0.4.0** (21 Dec 2026): 25 more words now have a picture (for example door, lamp, rice, roti, mango, elephant, brother, sister, grandmother, eye and foot), so 66 of 73 words have one and the hear-and-tap game can use them. The new pictures are free Twemoji drawings (CC BY 4.0), credited at the bottom of the page.
- **0.3.1** (21 Dec 2026): Meet the letters: the chosen letter and its word now show above the letter tiles, and the tiles are shorter, so a phone needs less scrolling.
- **0.3.0** (21 Dec 2026): new "Meet the letters" section: the 11 vowels of each language (Devanagari for Marathi, Hindi and Nepali; Gujarati script for Gujarati), each shown at the start of a simple word with its sound in English letters and a Hear it button. Reading only. Letters and example words are drafts, not yet checked by a speaker.
- **0.2.0** (19 Dec 2026): 73 words (47 new) in eight groups, including body, colours and numbers. Home page shows one group at a time with tabs, so there is far less scrolling. "Surprise me" opens a random word. When the device has no voice for the language, a "How to fix the sound" button shows steps for Windows, Android and iPhone.
- **0.1.1** (18 Dec 2026): now a public early preview at `akshar.html` (the old draft link forwards to it).
- **0.1.0** (18 Dec 2026): hidden draft page `akshar-draft.html` (not linked, not indexed): 26 first words in Marathi, Gujarati, Hindi and Nepali with pictures, pronunciation in English letters, and a hear-and-tap game. Words not yet checked by a speaker. The version number is also written in `assets/akshar.js`.

## Yaanstep Akshar (preview)
- **0.7.0** (22 Dec 2026): 46 more everyday words, 230 in all, in five languages, with a new Weather and sky group. The games also use the clothes, toys and weather words.
- **0.6.0** (22 Dec 2026): 184 words, games that are made fresh each time, your progress on this device, and a new look.
- **0.5.0** (22 Dec 2026): Spanish joins, and all five languages start with listening and speaking.

## Yaanstep Diya
- **0.167.1** (24 Dec 2026): The phone's back button now goes one screen back inside the app: it closes an open window, such as Settings or the chapter list, before it leaves the page.
- **0.167.0** (24 Dec 2026): Stories are complete now. A chapter used to stop halfway and go on in the next one; in 38 stories those chapters are joined, so one chapter tells one whole story (Ganesha's first chapter is now the little guard and the elephant head together). Lines such as "in the next chapter" and "that story comes another day" are gone from the joined stories. "What we learn" is left out where the last page already says it. Your saved place and links you shared before still open the right page.
- **0.166.1** (23 Dec 2026): the version shown at the bottom is right again (it still said 0.164.0), and the version line now has the same layout in every Yaanstep app.
- **0.166.0** (23 Dec 2026): on a festival day, the Diya home page opens with a "Today" card for it: the picture from its story, a short line, "Learn about it" and "Open the story". When more than one festival falls on the same day, each gets its own card. Today it shows Datta Jayanti. It uses the date on your own device.
- **0.165.0** (22 Dec 2026): Diya: a new app icon (a glowing clay diya on teal), in the page header and as the browser and home-screen icon. The "← Yaanstep" link now sits on its own line at the top left, the same as in the other Yaanstep apps. On the Places page, the coloured name band now fills the whole card, with no white gap under short names.
- **0.164.0** (22 Dec 2026): Diya: new Jain story, Paryushan and Michhami Dukkadam, in 2 chapters (English): Eight Days of Looking Inside and Michhami Dukkadam.
- **0.163.0** (22 Dec 2026): Diya: new Jain story, Parshvanath and the Two Snakes, in 2 chapters (English): Prince Parshva Saves the Snakes and The Storm and the Hooded Shelter.
- **0.162.0** (22 Dec 2026): Diya: new Islam story, Eid al-Adha: Sharing in Three, in 2 chapters (English): Ibrahim's Trust and Eid Day. No prophet is drawn.
- **0.161.0** (22 Dec 2026): Diya: new Islam story, The Spider and the Dove, in 2 chapters (English): Leaving Makkah at Night and The Cave of Thawr. The Prophet and Abu Bakr are never drawn.
- **0.160.0** (22 Dec 2026): Diya: Ramayan, Uttar Kand chapter 3, Lava and Kusha Sing the Ramayan. The Uttar Kand book is complete, and so is the whole Ramayan.
- **0.159.0** (22 Dec 2026): Ramayan: Uttar Kand begins with chapters 1 and 2, Rama Rules with Care and Valmiki's Ashram and the Twins (English first).
- **0.158.0** (22 Dec 2026): Ramayan: Yuddha Kand complete with chapters 5 and 6, Light Wins and Home to Ayodhya (English first).
- **0.157.0** (22 Dec 2026): Ramayan, Yuddha Kand: chapters 3 and 4, Angada's Message and The Mountain of Herbs (English first).
- **0.156.0** (22 Dec 2026): Ramayan: Yuddha Kand begins with chapters 1 and 2, Vibhishana Chooses Right and The Bridge and the Squirrel (English first).
- **0.155.0** (22 Dec 2026): Ramayan: Sundar Kand complete with chapters 4 and 5, The Burning Tail and Good News for Rama (English first).
- **0.154.0** (22 Dec 2026): Ramayan, Sundar Kand: chapters 2 and 3, Searching Lanka and Sita in the Ashoka Grove (English first).
- **0.153.0** (22 Dec 2026): Ramayan: Kishkindha Kand complete with chapter 4, Hanuman Remembers His Strength; Sundar Kand begins with chapter 1, The Great Leap (English first).
- **0.152.0** (22 Dec 2026): Ramayan, Kishkindha Kand: chapters 2 and 3, Sugriva's Promise and The Monkey Army Gathers (English first).
- **0.151.0** (22 Dec 2026): Ramayan: Aranya Kand complete with chapter 5, Shabari's Berries; Kishkindha Kand begins with chapter 1, Meeting Hanuman (English first).
- **0.150.0** (22 Dec 2026): Ramayan, Aranya Kand: chapters 3 and 4, The Golden Deer and Brave Jatayu (English first).
- **0.149.0** (22 Dec 2026): Ramayan: Aranya Kand begins with chapters 1 and 2, Forest Friends and Sages and Panchavati (English first).
- **0.148.0** (22 Dec 2026): Ramayan: Ayodhya Kand complete with chapter 6, Bharata and the Sandals (English first).
- **0.147.0** (22 Dec 2026): Places: five more world holy places added (Triveni Sangam in Prayagraj, Mount Kailash, the Church of the Nativity in Bethlehem, the Sanctuary of Lourdes, and Al-Aqsa Mosque in Jerusalem).
- **0.146.0** (22 Dec 2026): Ramayan, Ayodhya Kand: chapters 4 and 5, Guha the Boatman and The King's Sorrow (English first).
- **0.145.0** (22 Dec 2026): Ramayan, Ayodhya Kand: chapters 2 and 3, Kaikeyi's Two Wishes and Leaving Home (English first).
- **0.144.0** (22 Dec 2026): Ramayan: Bala Kand complete with chapter 5, Four Weddings and a Proud Sage; Ayodhya Kand begins with A Crown for Rama (English first)
- **0.143.0** (22 Dec 2026): Ramayan: Bala Kand chapters 3 and 4: Lessons on the Road and The Great Bow of Mithila (English first)
- **0.142.0** (22 Dec 2026): Ramayan: Bala Kand begins: Four Princes Are Born and The Sage Asks for Help (English first). Coming-later stories now open from one button
- **0.141.0** (22 Dec 2026): Places: the synagogue card now has a real photo, of the Paradesi Synagogue in Kochi
- **0.140.0** (22 Dec 2026): New stories can now arrive in English first; until a translation is ready, the English text is shown in every language
- **0.139.0** (22 Dec 2026): Coming soon: a new shelf of Christian saints, from Mary and Joseph to St. Francis, St. Nicholas and Mother Teresa
- **0.138.0** (22 Dec 2026): Coming soon: stories of 25 more saints and teachers, the twelve jyotirlingas one by one, Ambabai of Kolhapur, Shani Shingnapur and Jagannath of Puri
- **0.137.0** (22 Dec 2026): Places: 14 more holy places in India: Ambabai in Kolhapur, Shani Shingnapur, Ganagapur and Narsobawadi of Shri Nrusimha Saraswati, Jagannath Puri, and all twelve jyotirlingas now listed
- **0.136.0** (21 Dec 2026): Shri Sai Satcharitra is now complete: all 48 chapters, ending with old friends, a precious coconut and the lamp that keeps shining
- **0.135.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 45 and 46 (the coconut and the blessing; the sandals, the flags and the restless mind)
- **0.134.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 43 and 44 (Shama's journey and the two goats; the snake and the frog)
- **0.133.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 41 and 42 (the broken brick; faith and the shining dream)
- **0.132.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 39 and 40 (the picture and the rags; the lamp still burns)
- **0.131.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 37 and 38 (the meaning of each word; the guest who came unrecognised)
- **0.130.0** (21 Dec 2026): Places tab redesign: a Faiths and an Around the world view, picture tiles that open a pop-up, region and faith filters for the world list, 14 more temples from Nepal, Gujarat and South India (47 places in all), and real photos of 8 places of worship with credits from Wikimedia Commons.
- **0.129.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 35 and 36 (the Chavadi procession; Baba's kitchen)
- **0.128.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 33 and 34 (came to test, stayed to love; stories that were theirs)
- **0.127.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 31 and 32 (the gift of udi; trust and care)
- **0.126.0** (21 Dec 2026): Places tab: new "Famous places around the world" list of 33 well-known temples, churches, mosques, gurdwaras, Jain temples, Buddhist sites, synagogues, fire temples and Baha'i houses of worship, each with a short description in all four languages and a link to see it on Google Maps. The faith filter in Settings also works on this list.
- **0.125.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 29 and 30 (peace near Baba; the kind trader's bread)
- **0.124.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 27 and 28 (trust, not the stars; the promise kept)
- **0.123.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 25 and 26 (gifts from Baba's hands; sparrows on a golden thread)
- **0.122.0** (21 Dec 2026): New "Places" tab: what a Hindu temple, church, mosque, gurdwara, Buddhist temple and stupa, Jain derasar, synagogue, Parsi fire temple and Baha'i House of Worship look like outside and inside, what people do there, and how to be a respectful visitor, with a picture of each, in all four languages. The faith filter in Settings also works on this tab.
- **0.121.0** (21 Dec 2026): Festival calendar: every festival now has a "Learn about it" button that opens a pop-up in the colour of its faith, with short answers to why and how people celebrate it, what they say to each other and what it means, and the names of traditional songs. Nine festivals added: Saphala, Ashadhi and Kartiki Ekadashi, Losar, the start of Ramadan, Passover, Khordad Sal, Samvatsari and Rosh Hashanah, so every faith now has at least two festivals.
- **0.120.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 23 and 24 (half a loaf and four mangoes; remember your own teacher)
- **0.119.1** (21 Dec 2026): The Life of Jesus is no longer in the library. Christmas, Good Friday and Easter stay in the calendar without a story button.
- **0.119.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 21 and 22 (the onion and the ready heart; Baba's jokes and the chickpeas in the sleeve)
- **0.118.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 19 and 20 (nine gifts of devotion; God lives in every creature)
- **0.117.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 17 and 18 (two coins of faith and patience; the girl who sang while she worked)
- **0.116.0** (21 Dec 2026): Diya festival calendar now covers every faith shelf (Eid al-Fitr 10 Mar, Naw-Ruz 21 Mar, Good Friday 26 Mar, Vaisakhi 14 Apr, Mahavir Jayanti 18 Apr, Ridvan 21 Apr, Eid al-Adha 17 May, Parsi New Year 15 Aug, Guru Nanak Jayanti 14 Nov, Hanukkah from the evening of 24 Dec, Christmas 25 Dec 2027), and festivals open the right chapter of their story. Dates checked on 21 Dec 2026 against the India central government 2027 holiday list (as listed on sarkarijobs.com), officeholidays.com, drikpanchang.com, bahai.ca and hebcal.com; Eid dates depend on the moon. Good values now link to 2 to 4 stories from different faiths. The note about later religions is updated.
- **0.115.1** (21 Dec 2026): Diya home: the story-for-today and continue-reading cards and the search box now use the full width on large screens, instead of stopping short.
- **0.115.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 15 and 16 (simple hearts, sweet tea and two sisters; the man in a hurry for God)
- **0.114.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 13 and 14 (Baba heals the sick; Ruttonji's wish and the gift of giving)
- **0.113.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 11 and 12 (the patient pilgrim and the storm; Baba knows what is best)
- **0.112.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 9 and 10 (Baba is in every creature; the plank bed and the humble saint)
- **0.111.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 7 and 8 (Baba saves a child; a precious life and a simple meal)
- **0.110.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 5 and 6 (how Baba came to Shirdi; the Ram Navami festival)
- **0.109.0** (21 Dec 2026): Shri Sai Satcharitra: chapters 3 and 4 (Baba blesses the book; the young saint under the neem tree)
- **0.108.0** (21 Dec 2026): Diya: new book Shri Sai Satcharitra (checked against Gunaji's English translation), chapters 1-2
- **0.107.0** (21 Dec 2026): Diya: The Life of Jesus chapters 29-30 (Easter Morning, The Road to Emmaus and Going Home to Heaven); book complete, 30 chapters
- **0.106.0** (21 Dec 2026): Diya: The Life of Jesus chapters 27-28 (A Quiet Night in the Garden, Good Friday told gently)
- **0.105.0** (21 Dec 2026): Diya: The Life of Jesus chapters 25-26 (Palm Sunday, The Last Supper and Washing Feet)
- **0.104.0** (21 Dec 2026): Diya: The Life of Jesus chapters 23-24 (Lazarus, The Widow's Two Small Coins)
- **0.103.0** (21 Dec 2026): Diya: The Life of Jesus chapters 21-22 (Zacchaeus, Blind Bartimaeus)
- **0.102.0** (21 Dec 2026): Diya: The Life of Jesus chapters 19-20 (Martha and Mary, Let the Children Come to Me)
- **0.101.0** (21 Dec 2026): Diya: The Life of Jesus chapters 17-18 (The Good Samaritan, The Lost Sheep and the Lost Son)
- **0.100.0** (21 Dec 2026): Diya: The Life of Jesus chapters 15-16 (Five Loaves and Two Fish, Walking on the Water)
- **0.99.0** (20 Dec 2026): Diya: The Life of Jesus chapters 13-14 (Calming the Storm, Jairus's Little Daughter)
- **0.98.0** (20 Dec 2026): The Life of Jesus: chapters 11 and 12 added (The Sermon on the Mount; The Friends Who Opened the Roof). 12 of 30 chapters done.
- **0.97.0** (20 Dec 2026): The Life of Jesus: chapters 9 and 10 added (Fishers of People; Water into Wine at Cana). 10 of 30 chapters done.
- **0.96.0** (20 Dec 2026): The Life of Jesus: chapters 7 and 8 added (John at the River: Jesus Is Baptised; Forty Days in the Desert). 8 of 30 chapters done.
- **0.95.0** (20 Dec 2026): The Life of Jesus: chapters 5 and 6 added (A Long Journey to Egypt, and Home to Nazareth; The Boy Jesus in the Temple). 6 of 30 chapters done.
- **0.94.0** (20 Dec 2026): The Life of Jesus: chapters 3 and 4 added (Shepherds and the Wise Men's Star; Simeon and Anna in the Temple). 4 of 30 chapters done.
- **0.93.0** (20 Dec 2026): New book begun: The Life of Jesus (chapters 1 and 2 of 30): Mary's Good News, and The Baby in the Manger.
- **0.92.0** (20 Dec 2026): New story: One Garden, Many Flowers (Baha'i), 2 chapters: Flowers of One Garden, and Gardeners Together with a children's class, service and a neighbourhood garden.
- **0.91.0** (20 Dec 2026): New story: The Bowl of Milk and Sugar (Parsi, told as a tradition from the Qissa-i Sanjan), 2 chapters: Sugar in the Milk, and Good Thoughts, Good Words, Good Deeds with Navroz.
- **0.90.0** (20 Dec 2026): New story: Ruth and Naomi (Jewish, from the Book of Ruth), 2 chapters: Where You Go, I Will Go, and Kindness in the Barley Fields.
- **0.89.0** (20 Dec 2026): New story: Hanukkah, the Festival of Lights (Jewish), 2 chapters: The Little Jar of Oil, and Eight Nights of Light with the hanukkiah, latkes, dreidel, tzedakah and sharing lights with neighbours.
- **0.88.0** (20 Dec 2026): New story: Mahavira and the Path of Kindness (Jain), 2 chapters: Prince Vardhaman, and the Path of Kindness with ahimsa, truth, sharing, the six men and the elephant, and Micchami Dukkadam.
- **0.87.0** (20 Dec 2026): New story: The Elephant Who Sheltered a Rabbit (Jain), Mahavira tells young monk Megh about his past life as a great elephant who kept his foot raised for three days to save a rabbit, 2 chapters of 10 pages in four languages.
- **0.86.0** (20 Dec 2026): New story: Good Neighbours, Imran's family shares soup, Diwali lamps and Eid sweets with their Hindu and Christian neighbours (Islamic teaching on neighbours), 2 chapters of 10 pages in four languages.
- **0.85.0** (20 Dec 2026): New story: Honest in the Market, a boy at his grandfather's fruit stall learns the Islamic teaching about the heap of wet grain, 2 chapters of 10 pages in four languages (the Prophet is never drawn).
- **0.84.0** (20 Dec 2026): New story: The Son Who Came Home, the story Jesus told about a father's welcome (Bible, Luke 15), 2 chapters of 10 pages in four languages.
- **0.83.0** (20 Dec 2026): Bhagavad Gita in 18 Chapters is complete: chapters 17 (What We Choose Each Day) and 18 (Brave and Free) added, 10 pages each, all 18 chapters now in four languages.
- **0.82.0** (20 Dec 2026): Bhagavad Gita in 18 Chapters: chapters 15 (The Upside-Down Tree) and 16 (Two Kinds of Qualities) added, 10 pages each.
- **0.81.0** (20 Dec 2026): Bhagavad Gita in 18 Chapters: chapters 13 (The Field and the Knower) and 14 (Three Kinds of Mood) added, 10 pages each.
- **0.80.0** (20 Dec 2026): Bhagavad Gita in 18 Chapters: chapters 11 (Everything in One) and 12 (The Way of Love) added, 10 pages each.
- **0.79.0** (20 Dec 2026): The Bhagavad Gita in 18 Chapters: chapters 9 (The Gift of a Leaf) and 10 (Sparks of Wonder) added, 20 pictures, four languages.
- **0.78.0** (20 Dec 2026): The Bhagavad Gita in 18 Chapters: chapters 7 (One Thread Through Everything) and 8 (The Light That Never Ends) added, 20 pictures, four languages.
- **0.77.0** (20 Dec 2026): The Bhagavad Gita in 18 Chapters: chapters 5 (Like a Lotus Leaf) and 6 (Your Own Best Friend) added, 20 pictures, four languages.
- **0.76.0** (20 Dec 2026): The Bhagavad Gita in 18 Chapters: chapters 3 (The Way of Action) and 4 (The Lamp of Knowing) added, 20 pictures, four languages.
- **0.75.0** (20 Dec 2026): New comic started: The Bhagavad Gita in 18 Chapters, one picture-book chapter per Gita chapter (chapters 1 Arjuna's Sorrow and 2 The Light That Never Fades so far), 20 pictures, four languages. The 6-chapter Gita book is unchanged.
- **0.74.0** (20 Dec 2026): New Sikh story: Bhai Kanhaiya, Who Gave Water to All, in 2 chapters (water for both sides at Anandpur, and the Guru's blessing), 20 pictures, four languages. Guru Gobind Singh is shown only from behind; no battle scenes.
- **0.73.0** (20 Dec 2026): New Buddhist story: The Banyan Deer, a Jataka tale in 2 chapters (the golden deer king who took a mother doe's place, and the king's promise to every creature), 20 pictures, four languages. The Buddha is not drawn as a person.
- **0.72.0** (20 Dec 2026): Twelve Jyotirlingas complete: chapters 11 Rameshwaram (Sita's sand linga and Hanuman's linga from Kailash) and 12 Grishneshwar (Ghushma, who forgave), 20 new pictures, four languages.
- **0.71.0** (20 Dec 2026): Twelve Jyotirlingas: chapters 9 and 10 added, Vaidyanath (Ravana and the linga that would not move) and Nageshwar (Supriya's prayer in the cave), 20 new pictures, four languages.
- **0.70.0** (20 Dec 2026): Second Sikh story in Diya: The Langar, One Kitchen for Everyone, in two picture books. The emperor Akbar comes to meet Guru Amar Das and is asked, like everyone else, to sit on the floor and eat in the langar first.
- **0.69.0** (20 Dec 2026): Coming later on the epics shelf: the seven parts of the Ramayan, from Bala Kand and Ayodhya Kand to Sundar Kand and Uttar Kand.
- **0.68.0** (20 Dec 2026): Two more shrines in The Twelve Jyotirlingas: Kashi Vishwanath, the city of light on the Ganga, with the story of the endless pillar of light, and a short chapter on Trimbakeshwar, where the river Godavari is born.
- **0.67.0** (20 Dec 2026): New story of Jesus in Diya: The Boy with Five Loaves, in two picture books. A boy gives his small lunch of five loaves and two fish, and a whole hillside of hungry people is fed, with twelve baskets left over.
- **0.66.0** (20 Dec 2026): Two more shrines in The Twelve Jyotirlingas: Kedarnath, where five brothers climb the Himalaya to say sorry and find Shiva hiding as a bull, and Bhimashankar, where a quiet king and queen stand up to a bully and a river begins.
- **0.65.0** (20 Dec 2026): New Buddhist story in Diya: Siddhartha Leaves the Palace, in two picture books. The prince sees old age, illness, a farewell and a peaceful seeker, and rides out at night to look for an answer that will help everyone.
- **0.64.0** (20 Dec 2026): Two more shrines in The Twelve Jyotirlingas: Mahakaleshwar, where a village boy who was sent away from the palace prays for the whole city, and Omkareshwar, where a proud mountain learns to stop comparing himself with others.
- **0.63.0** (20 Dec 2026): First Sikh story in Diya: Guru Nanak and the True Bargain, in two picture books. Young Nanak spends his father's twenty silver coins on feeding hungry people, and the shared meal called langar grows from it. Also fixed: the chapter title page no longer covers the picture or cuts off the line under it; the title now sits below the picture.
- **0.62.0** (20 Dec 2026): New series in Diya: The Twelve Jyotirlingas, one shrine in each chapter. The first two are here: Somnath, where the Moon got his light back by the sea, and Mallikarjuna, where a mother and father travelled far to sit near their son. Ten more shrines will follow.
- **0.61.0** (20 Dec 2026): What shall we read today? now offers a story you have not opened yet, chosen at random, with every tradition given the same chance. A story you are in the middle of keeps a smaller Continue reading card below it.
- **0.60.0** (20 Dec 2026): Coming later: placeholders for stories on the way from more traditions (Buddhist, Sikh, Jain, Jewish, Parsi and Baha'i shelves, more stories of Jesus and from Islam, and The Twelve Jyotirlingas). All traditions are treated equally.
- **0.60.0** (20 Dec 2026): Namdev: two new picture books of ten pages each, The Unbaked Pot and Jani's Grinding Song (the story of Janabai).
- **0.59.0** (20 Dec 2026): Every chapter now opens with a title page, like the cover of a comic in a series: the story name, the chapter number and the chapter name over a picture from that chapter. Read to me reads the title page aloud too.
- **0.58.0** (20 Dec 2026): Sai Baba of Shirdi: two new picture books of ten pages each, The Lost Mare and The Song of the Red Sari.
- **0.57.0** (20 Dec 2026): New story on the Stories from Islam shelf, The Journey to Makkah (Hajj): two picture books of ten pages each, Nana and Nani Get Ready and Around the Kaaba.
- **0.56.0** (20 Dec 2026): New story on the Stories from Islam shelf, Ramadan and Eid: two picture books of ten pages each, The Month of Ramadan and Eid Morning, told through a family today.
- **0.55.0** (20 Dec 2026): New shelf, Stories from Islam, with its first story, Kindness to Animals: two picture books of ten pages each, The Thirsty Dog and The Camel in the Garden. Pictures show only ordinary people, animals and places.
- **0.54.0** (20 Dec 2026): Ghanshyam and Nilkanth: two new picture books of ten pages each, The Talks under the Neem Tree (the Vachanamrut) and Stone by Stone (the six temples).
- **0.53.0** (20 Dec 2026): New story, The Five Brothers (Mahabharat): two picture books of ten pages each, Five Brothers and One Teacher, and Staying Together. No battle is shown.
- **0.52.0** (20 Dec 2026): New story, complete: The Journey of Rama, from the Ramayana (2 chapters of 10 pages each, 20 pictures): the prince who kept a promise, and friends who built a bridge. The first story with longer, comic-book chapters. No fighting is shown or described.
- **0.51.0** (20 Dec 2026): New story, complete: The Lost Sheep (3 chapters, 15 pictures): one hundred sheep, the search, and home on his shoulders. On the Stories of Jesus shelf.
- **0.50.0** (20 Dec 2026): New story, complete: The Good Samaritan (4 chapters, 20 pictures): who is my neighbour, the road to Jericho, the stranger who stopped, and go and do the same. On the Stories of Jesus shelf. Told gently; nobody is shown being hurt.
- **0.49.0** (20 Dec 2026): New story, complete: Krishna's Advice to Arjuna, from the Bhagavad Gita (6 chapters, 30 pictures): the chariot in the middle, do your work with care, the quiet mind, the same light in everyone, the great vision, and Arjuna stands up. Told as a talk between two friends; no fighting is shown or described.
- **0.48.1** (20 Dec 2026): Read aloud sounds calmer: natural pitch in every language (Marathi, Gujarati and Nepali were raised slightly before), a little less slowing, and a longer breath between sentences. The voice itself still comes from the device.
- **0.48.0** (20 Dec 2026): Settings on Android phones and tablets now has a short guide, "Make the voice sound better": five steps to choose the Google speech engine and install a voice for the story language, in all four languages. The voice comes from the phone, so each family does this once on their own device.
- **0.47.0** (20 Dec 2026): New story, complete: Kamakhya, Mother on the Blue Hill (4 chapters, 20 pictures): Sati and Shiva, Shiva's sorrow, the unfinished stairs, and the temple today. All five stories on the Temples and holy places shelf are now open. Also fixed the Marathi title of chapter 1 of Kasar Devi (pine, not deodar).
- **0.46.0** (20 Dec 2026): New story, complete: Kasar Devi, the Quiet Hill (4 chapters, 20 pictures): the hill among the pines, the goddess appears, the monk in the cave, and visitors from everywhere. On the Temples and holy places shelf. Painted pages only.
- **0.45.0** (20 Dec 2026): New story, complete: Muktinath, the Temple in the Mountains (4 chapters, 20 pictures): the long road up, the stones in the river, water and fire, and one temple, two faiths. On the Temples and holy places shelf. Painted pages only.
- **0.44.0** (20 Dec 2026): New story, complete: Pashupatinath, Lord of All Living Things (4 chapters, 20 pictures): the deer in the forest, the cow and the hidden light, the golden roof, and the night of Shiva. On the Temples and holy places shelf. Painted pages only.
- **0.43.0** (19 Dec 2026): New story, complete: Trimbakeshwar, Where the Godavari Begins (5 chapters, 25 pictures): the pillar of light, the dry years, Gautama's prayer, the river arrives, and three in one. The first story on the Temples and holy places shelf. Painted pages only; real photographs of the place are not added yet.
- **0.42.0** (19 Dec 2026): New story, complete: Neem Karoli Baba (4 chapters, 20 pictures): the train that would not move, feed everyone, the friend of Hanuman, and the temple in the valley at Kainchi Dham. Opens from Saints and teachers. Drawn as an invented storybook figure, not a likeness.
- **0.41.0** (19 Dec 2026): Sai Baba of Shirdi: four more chapters (now 9 chapters, 45 pictures): The Grinding Stone, The Visitor in a Hurry, Friends with Fur and Feathers, and The Handful of Ash. Also, on iPhone and iPad, Read to me is now offered in English only; in Marathi, Gujarati and Nepali the button is greyed out there with a message, and the story text still shows.
- **0.40.0** (19 Dec 2026): When a device has no voice for the chosen story language (for example Gujarati on an iPhone or iPad), the Read to me button is now greyed out, tapping it says read aloud is not available in that language on this device yet and that we are working on it, and Settings lists the languages this device cannot read aloud. The story text still shows in every language. Not tested on a real iPhone.
- **0.39.0** (19 Dec 2026): Read to me on iPhone and iPad (Safari): speech now starts straight from the tap, is not cancelled first, works even before the phone has listed its voices, and uses the Hindi voice for Marathi and Nepali, which iPhones do not have. Not yet confirmed on a real iPhone. Neem Karoli Baba added to "Coming later".
- **0.38.0** (19 Dec 2026): New story, complete: The Buddha Is Born at Lumbini (5 chapters, 25 pictures): Queen Maya's dream, the garden of Lumbini, the wise man's words, the kind prince and the swan, and Lumbini today. A Buddhist story; told as Buddhists tell it. Opens from Saints and teachers and from Buddha Purnima in the calendar; search finds it by Lumbini, Siddhartha or swan.
- **0.37.0** (19 Dec 2026): New story, complete: Sita of Janakpur (4 chapters, 20 pictures): the baby in the field, the girl who moved the bow, the wedding at Janakpur, and Sita's choice. Opens from Gods and goddesses; search finds it by Janakpur, Nepal, Janaki or Mithila.
- **0.36.0** (19 Dec 2026): Read to me now stays on: the button turns into a Stop button, and when you go to the next or previous page that page is read too, until you press Stop or leave the story. New Share button on the story page: it shares a link that opens that story (and chapter), for example diya.html?story=krishna. The address bar now shows the story you are in.
- **0.35.0** (19 Dec 2026): New story, complete: Khandoba of Jejuri (5 chapters, 25 pictures): trouble on the mountain, the sages ask for help, the rider bright as the sun, Mani says sorry, and the hill of Jejuri with its turmeric festival. No battle is shown. Opens from Gods and goddesses; search finds it by Jejuri, Malhar or turmeric.
- **0.34.0** (19 Dec 2026): New story, complete: Swaminarayan: Ghanshyam and Nilkanth (8 chapters, 40 pictures): the boy from Chhapaiya, lessons in Ayodhya, leaving home at eleven, Muktinath in the snow, forests and rivers, five questions, the village of Loj, and helping everyone. Told "as his followers tell it". Opens from Saints and teachers; search finds it by Nilkanth, Muktinath or Loj.
- **0.33.0** (19 Dec 2026): New story, complete: Sai Baba of Shirdi (5 chapters, 25 pictures): the young stranger under the neem tree, lamps lit with water, one kitchen for all, two coins (faith and patience), and loved by all. Miracles are told as "tradition says" or "people tell". Opens from Saints and teachers; search finds it by Shirdi, neem or lamps.
- **0.32.0** (19 Dec 2026): New story, complete: Mirabai (4 chapters, 20 pictures): the little statue, the princess who sang with ordinary people, brave and gentle, and the road to Dwarka. Hardship is told gently; miracles are told as "people tell". Opens from Saints and teachers; search finds it by Meera, Merta, Chittor or Dwarka.
- **0.31.0** (19 Dec 2026): New story, complete: Jalaram Bapa (5 chapters, 25 pictures): the boy who fed travellers, the open kitchen with Virbai, the grain that did not run out, the staff and the bag, and the kitchen in Virpur today. Miracles are told as "people tell". Opens from Saints and teachers; search finds it by Virpur, Virbai or khichdi.
- **0.30.0** (19 Dec 2026): New story, complete: The First Christmas, 4 chapters (A Message for Mary, The Road to Bethlehem, The Shepherds, The Star and the Wise Men), in English, Marathi, Gujarati and Nepali. First story on the new shelf "Stories of Jesus"; linked from Christmas in the festival calendar.
- **0.29.0** (19 Dec 2026): New look (design A, "Bookshelf", approved by Manish). Home: a big Continue card, a search box for stories and places, shelves that swipe sideways, icon tabs at the bottom. Story page: picture on top, words below, page-turn and "Read to me" buttons always at the bottom; swipe or arrow keys also turn the page; the phone's Back button returns to the home page; a tick marks finished stories. Wide screens show the picture beside the words. Headings use the Baloo 2 font, stored on this site. The "Stories from Nepal" shelf is removed; its stories now sit under gods, saints and temples and can be found by searching "Nepal". The AI notes are hidden by a switch in assets/site-config.js (decided by Manish).
- **0.28.0** (19 Dec 2026): English reading voice: the app now picks the device's most natural English voice (Indian English first, for the names in these stories), reads at a calmer natural speed with a short breath between sentences, and Settings has a new "Reading voice" choice with a Listen button, for every language.
- **0.27.0** (19 Dec 2026): New story, complete: Narsinh Mehta, 5 chapters (The Boy Who Loved to Sing, Everyone Is Welcome, The Daughter's Gift, The Promise Note, A Good Person), in English, Marathi, Gujarati and Nepali.
- **0.26.0** (19 Dec 2026): New story, complete: Tukaram, 4 chapters (The Shopkeeper Who Gave, The Hill and the Songs, The Notebooks in the River, Songs That Walk), in English, Marathi, Gujarati and Nepali.
- **0.25.0** (19 Dec 2026): New story, complete: Namdev, 3 chapters (Milk for Vitthal, The Dog and the Roti, Songs on the Road), in English, Marathi, Gujarati and Nepali.
- **0.24.0** (19 Dec 2026): New story, complete: Dnyaneshwar, 4 chapters (Four Children, The Buffalo Speaks, The Wall That Moved, A Book for Everyone), in English, Marathi, Gujarati and Nepali.
- **0.23.0** (19 Dec 2026): New story, complete: Pundalik and the Brick, 4 chapters (A Son Changes, The Visitor at the Door, Vithoba on the Brick, The Wari), in English, Marathi, Gujarati and Nepali. First story on the saints shelf.
- **0.22.0** (19 Dec 2026): New story, complete: Tulja Bhavani, the Mother Who Protects, 4 chapters (Anubhuti's Prayer, The Mother Arrives, The Hill of Tuljapur, A King's Blessing), in English, Marathi, Gujarati and Nepali. Shivaji Maharaj is named with respect and not drawn.
- **0.21.0** (19 Dec 2026): New story, complete: Balaji of the Seven Hills, 6 chapters (Vishnu Comes to the Hills, The Cow and the Anthill, Mother Vakula, Princess Padmavati, Kubera's Loan, The Seven Hills), in English, Marathi, Gujarati and Nepali.
- **0.20.0** (19 Dec 2026): The Ten Avatars of Vishnu: chapters 6 to 8 added (Parashurama, Rama, Krishna), in English, Marathi, Gujarati and Nepali. Chapter 8 reuses four Little Krishna pictures. Chapters 9 and 10 are on hold.
- **0.19.0** (19 Dec 2026): New story: The Ten Avatars of Vishnu, chapters 1 to 5 (The Fish, The Tortoise, The Boar, The Man-Lion, The Little Brahmin), in English, Marathi, Gujarati and Nepali. Chapter 4 reuses pictures from the Prahlad story.
- **0.18.0** (19 Dec 2026): New story, complete: Durga and the Nine Nights, 4 chapters (The Buffalo King, Light from Everyone, Nine Nights, The Festival), in English, Marathi, Gujarati and Nepali. Navratri and Dussehra (Dashain) in the calendar link to it.
- **0.17.0** (19 Dec 2026): New story, complete: Dhruva, the Steady Star, 4 chapters (A Place on Father's Lap, Mother's Advice, In the Forest, The Pole Star), in English, Marathi, Gujarati and Nepali.
- **0.16.0** (19 Dec 2026): New story, complete: Prahlad, the Fearless Child, 4 chapters (The Proud King, A Boy Who Would Not Stop Praying, The Fire That Did Not Burn, The Pillar), in English, Marathi, Gujarati and Nepali. Holi in the calendar links to it.
- **0.15.0** (19 Dec 2026): Hanuman's Childhood is complete: chapters 3 to 5 added (Gifts from the Gods, The Forgotten Strength, The Sun as Teacher), in English, Marathi, Gujarati and Nepali.
- **0.14.0** (19 Dec 2026): New story: Hanuman's Childhood, chapters 1 and 2 (The Son of the Wind, The Sun That Looked Like a Mango), in English, Marathi, Gujarati and Nepali.
- **0.13.0** (19 Dec 2026): Ganesha's Wisdom is complete: chapters 3 to 5 added (The Race Around the World, The Moon That Laughed, The Broken Tusk), in English, Marathi, Gujarati and Nepali.
- **0.12.0** (19 Dec 2026): a third story opens: Ganesha, chapters 1 (Parvati's Little Guard) and 2 (The Elephant Head), ten pictures, four languages. Ganesh Chaturthi in the calendar links to it.
- **0.11.0** (19 Dec 2026): the Little Krishna story is complete: chapters 5 (The Hill Like an Umbrella) and 6 (Sudama's Handful of Rice), ten pictures, four languages. Six chapters, thirty pictures in the story.
- **0.10.0** (19 Dec 2026): Little Krishna chapters 3 (The World in a Small Mouth) and 4 (The Snake in the River), ten pictures, four languages.
- **0.9.0** (19 Dec 2026): a second story opens: Little Krishna, chapters 1 (A Baby Crosses the River) and 2 (The Butter Thief), ten pictures, four languages. Janmashtami in the calendar links to it.
- **0.8.1** (19 Dec 2026): the app can now hold more than one story; each story remembers its own last page. No visible change yet.
- **0.8.0** (19 Dec 2026): the Datta story is complete: chapters 8 (The Child and the Girl with Bangles), 9 (The Arrow Maker, the Spider and the Wasp) and 10 (Everything Can Teach), fifteen new pictures, four languages. Ten chapters, fifty pictures in the story.
- **0.7.0** (19 Dec 2026): chapters 6 (The Bee and the Honey Gatherer) and 7 (The Moth, the Deer and the Fish) of the Datta story, ten new pictures, four languages.
- **0.6.0** (19 Dec 2026): chapters 4 (Water, Fire, Moon and Sun) and 5 (The Python and the Ocean) of the Datta story, ten new pictures, four languages.
- **0.5.0** (19 Dec 2026): chapter 3 of the Datta story, "Earth, Wind and Sky", with five new pictures, in four languages.
- **0.4.0** (19 Dec 2026): opens on a home page instead of a story. Story shelves in order (epics, gods and goddesses, saints and teachers, temples and holy places, Nepal), with stories not yet written marked "Coming later". Festival calendar from Dec 2026 to Oct 2027 with a religion filter and a link to the story; dates for India from published calendars (freepanchang.org, calendarlabs.com, astrolal.com, prokerala.com), sources differ by a day on Holi and Janmashtami. Good values list. Settings: language, religion, downloads for offline reading (not yet tested on a device).
- **0.3.0** (18 Dec 2026): now a public early preview at `diya.html`. Chapter 2 (The King's Question) added. Gujarati and Nepali added. Language is chosen once on first visit and changed in Settings. Chapter list; remembers the last chapter and page.
- **0.2.1** (18 Dec 2026): fix: the language box could show empty when a browser kept the older script; scripts now load fresh with each version.
- **0.2.0** (18 Dec 2026): the draft can be read in Marathi as well as English (language choice is remembered); read-aloud now picks a softer voice where the device has one and reads a little slower. Marathi text not yet checked by a Marathi reader.
- **0.1.0** (18 Dec 2026): first hidden draft, `diya-draft.html` (not linked, not indexed): chapter 1 of the Datta story, five AI-generated pictures, read-aloud in English, back and next, remembers the last page, with "What we learn" and "The living wonder" pages. Not source-checked, not reviewed, not tested with children.

## Yaanstep Dhyan
- **0.5.0** (24 Dec 2026): The tanpura is back, and this time it is a real one: a recording from Freesound, free to use and credited in the app. Choose it under Music while a mantra plays, or on the Sounds page.
- **0.4.0** (24 Dec 2026): A new Om: one clear voice with almost no background noise. The Gayatri mantra is now a real recorded voice too. The computer-made tanpura is gone until we have a real one, and no music starts by itself under a mantra. The phone's back button now goes one screen back inside the app, instead of leaving Dhyan.
- **0.3.0** (24 Dec 2026): Open to everyone. 14 mantras and prayers from several faiths with their words and meanings, five short meditations, and calm music and nature sounds. The list of recent sessions now shows your local time.

## Yaanstep Dhyan (preview)
- **0.2.0** (22 Dec 2026): read each mantra's meaning in English, Hindi, Marathi, Gujarati, Nepali or Spanish. The translations were made with AI.
- **0.1.2** (22 Dec 2026): a Credits and sources page.
- **0.1.1** (22 Dec 2026): real recordings of Om and Mahamrityunjaya from Wikimedia Commons, and a new look.
- **0.1.0** (22 Dec 2026): first preview: 14 mantras and prayers, 5 meditations, and music and nature sounds.
