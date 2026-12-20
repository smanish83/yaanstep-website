# Versions

Two numbers are kept in `src/version.json` and shown in page footers by `node build.mjs`:
- **Website version**: shown in the footer of every site page.
- **Product version** (Yaanstep Sprouts): shown in the footer of the product's page.

How the numbers change (major.minor.patch):
- **Major**: pages or a product removed, or the site restructured.
- **Minor**: a new page, game, story set or feature.
- **Patch**: fixes and wording changes.
A product version below 1.0.0 means early: designed by AI agents and not yet tested with children.

Every change to main that visitors can see raises one of the numbers and adds a line here, newest first.

## Website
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
- **0.1.0** (18 Dec 2026): first tracked version: maths games, reading steps, stories and sample lessons as on the site today.

## Yaanstep Akshar
- **0.2.0** (19 Dec 2026): 73 words (47 new) in eight groups, including body, colours and numbers. Home page shows one group at a time with tabs, so there is far less scrolling. "Surprise me" opens a random word. When the device has no voice for the language, a "How to fix the sound" button shows steps for Windows, Android and iPhone.
- **0.1.1** (18 Dec 2026): now a public early preview at `akshar.html` (the old draft link forwards to it).
- **0.1.0** (18 Dec 2026): hidden draft page `akshar-draft.html` (not linked, not indexed): 26 first words in Marathi, Gujarati, Hindi and Nepali with pictures, pronunciation in English letters, and a hear-and-tap game. Words not yet checked by a speaker. The version number is also written in `assets/akshar.js`.

## Yaanstep Diya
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
