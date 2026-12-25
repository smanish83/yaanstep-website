/* Yaanstep Dhyan: mantras, meditations and calm sounds. 
   Mantra texts are traditional and public domain. Meanings are written by AI agents in plain words and have not yet been checked by a teacher of each tradition.
   The tanpura is a real recording from Freesound (CC0); the other music and nature sounds are made by Yaanstep from scratch. Mantra recordings come from Wikimedia Commons under free licences, credited on each mantra. */
window.DH_SOUNDS = {
  music: [
    { id: 'tanpura-real', name: 'Tanpura', icon: '🪕', note: 'A real tanpura, recorded live.' },
    { id: 'bowls', name: 'Singing bowls', icon: '🥣', note: 'A soft bowl rings every 12 seconds.' },
    { id: 'pad', name: 'Soft pad', icon: '🎹', note: 'Warm, slow chords at about 60 beats a minute.' }
  ],
  nature: [
    { id: 'rain', name: 'Rain', icon: '🌧️' }, { id: 'ocean', name: 'Ocean', icon: '🌊' }, { id: 'forest', name: 'Forest', icon: '🌳' },
    { id: 'thunder', name: 'Far-away thunder', icon: '⛈️' }, { id: 'fan', name: 'Fan', icon: '🌀' }
  ],
  gentle: [
    { id: 'steady', name: 'Steady hum', icon: '〰️', note: 'One low sound that never changes. Nothing sudden.' },
    { id: 'heartbeat', name: 'Slow heartbeat', icon: '🤍', note: 'A soft, low beat at 60 a minute.' },
    { id: 'fan', name: 'Soft fan', icon: '🌀', note: 'Even, low noise, like a fan in the next room.' },
    { id: 'rain', name: 'Light rain', icon: '🌧️', note: 'Steady rain with no thunder.' },
    { id: 'ocean', name: 'Slow waves', icon: '🌊', note: 'Waves that rise and fall about every 10 seconds.' }
  ]
};

/* Mantras. lines: [script, transliteration, meaning]; words: [word, meaning]. voice: the device voice used to say it. */
window.DH_MANTRAS = [
  { id: 'om', name: 'Om', faith: 'Hindu, Jain and Buddhist', icon: '🕉️', voice: 'hi', audio: 'om-voice', reps: 108, credit: 'Sung by Rameshvar, from Wikimedia Commons, CC0 (free to use). Cut from his Gayatri recording and slowed down by Yaanstep.', creditUrl: 'https://commons.wikimedia.org/wiki/File:Gayatri_Mantra_as_it_is_2021_02_13_05_48_%2B.wav',
    lines: [['ॐ', 'Om (A-U-M)', 'The sacred sound. Many traditions say it holds the sound of the whole universe.']],
    words: [['A-U-M', 'Said as three sounds that melt together: a, u, then a hum on m.']],
    tip: 'Let the m hum through your lips and nose for as long as is comfortable. Breathe normally if you feel dizzy.' },
  { id: 'shivaya', name: 'Om Namah Shivaya', faith: 'Hindu', icon: '🔱', voice: 'hi', speak: 'ॐ नमः शिवाय', reps: 108,
    lines: [['ॐ नमः शिवाय', 'Om namaḥ śivāya', 'I bow to Shiva.']],
    words: [['Om', 'the sacred sound'], ['namaḥ', 'I bow, I honour'], ['śivāya', 'to Shiva, the kind and auspicious one']],
    tip: 'Five syllables after Om: na-ma-shi-vaa-ya.' },
  { id: 'ganesha', name: 'Om Gam Ganapataye Namah', faith: 'Hindu', icon: '🐘', voice: 'hi', speak: 'ॐ गं गणपतये नमः', reps: 108,
    lines: [['ॐ गं गणपतये नमः', 'Om gaṃ gaṇapataye namaḥ', 'I bow to Ganesha, who clears the way.']],
    words: [['gaṃ', 'the seed sound of Ganesha'], ['gaṇapataye', 'to Ganapati, Ganesha'], ['namaḥ', 'I bow']],
    tip: 'Often said before starting something new.' },
  { id: 'gayatri', name: 'Gayatri Mantra', faith: 'Hindu (Rig Veda 3.62.10)', icon: '☀️', voice: 'hi', audio: 'gayatri-voice', credit: 'Chanted by Rameshvar, from Wikimedia Commons, CC0 (free to use). Converted to MP3 by Yaanstep.', creditUrl: 'https://commons.wikimedia.org/wiki/File:Gayatri_Mantra_as_it_is_2021_02_13_05_48_%2B.wav', speak: 'ॐ भूर्भुवः स्वः। तत्सवितुर्वरेण्यं। भर्गो देवस्य धीमहि। धियो यो नः प्रचोदयात्॥', reps: 108,
    lines: [['ॐ भूर्भुवः स्वः', 'Om bhūr bhuvaḥ svaḥ', 'Om. Earth, sky and heaven.'],
      ['तत्सवितुर्वरेण्यं', 'tat savitur vareṇyaṃ', 'That wonderful light of the sun,'],
      ['भर्गो देवस्य धीमहि', 'bhargo devasya dhīmahi', 'the bright light of the divine, we think of it deeply.'],
      ['धियो यो नः प्रचोदयात्', 'dhiyo yo naḥ pracodayāt', 'May it light up and guide our minds.']],
    words: [['savitur', 'of the sun, the giver of life'], ['vareṇyaṃ', 'most worthy'], ['bhargo', 'shining light'], ['dhīmahi', 'we meditate on'], ['dhiyo', 'our minds, our thinking'], ['pracodayāt', 'may it inspire and guide']],
    tip: 'Some families learn this mantra from a teacher. Follow your own family tradition.' },
  { id: 'mrityunjaya', name: 'Mahamrityunjaya Mantra', faith: 'Hindu (Rig Veda 7.59.12)', icon: '🌙', voice: 'hi', audio: 'mrityunjaya-voice', credit: 'Chanted by Rameshvar, from Wikimedia Commons, Free Art License 1.3 (free to share and use, with credit). Converted to MP3 by Yaanstep.', creditUrl: 'https://commons.wikimedia.org/wiki/File:Mrityunjaya.ogg', speak: 'ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान् मृत्योर्मुक्षीय मामृतात्॥', reps: 108,
    lines: [['ॐ त्र्यम्बकं यजामहे', 'Om tryambakaṃ yajāmahe', 'We worship the three-eyed one, Shiva,'],
      ['सुगन्धिं पुष्टिवर्धनम्', 'sugandhiṃ puṣṭi-vardhanam', 'fragrant, who helps all life grow strong.'],
      ['उर्वारुकमिव बन्धनान्', 'urvārukam iva bandhanān', 'Like a ripe cucumber that comes free from its vine,'],
      ['मृत्योर्मुक्षीय मामृतात्', 'mṛtyor mukṣīya mā\'mṛtāt', 'may we be freed from death, and not from what lasts forever.']],
    words: [['tryambakaṃ', 'the three-eyed one'], ['sugandhiṃ', 'fragrant'], ['puṣṭi-vardhanam', 'who makes life grow'], ['urvārukam', 'a cucumber or melon'], ['bandhanāt', 'from its stem, from what holds it'], ['amṛtāt', 'from the deathless']],
    tip: 'Traditionally a prayer for well-being and courage; it is not medical care. The meaning speaks of death, so a grown-up may want to explain it to children.' },
  { id: 'shanti', name: 'Om Shanti', faith: 'Hindu', icon: '🕊️', voice: 'hi', speak: 'ॐ शान्तिः शान्तिः शान्तिः', reps: 27,
    lines: [['ॐ शान्तिः शान्तिः शान्तिः', 'Om śāntiḥ śāntiḥ śāntiḥ', 'Om. Peace, peace, peace.']],
    words: [['śāntiḥ', 'peace; said three times for peace in the body, in the mind and all around us']],
    tip: 'A gentle way to end any meditation.' },
  { id: 'harekrishna', name: 'Hare Krishna Maha Mantra', faith: 'Hindu', icon: '🪈', voice: 'hi', speak: 'हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। हरे राम हरे राम राम राम हरे हरे॥', reps: 108,
    lines: [['हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे', 'Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare', 'Calling with love to Krishna.'],
      ['हरे राम हरे राम राम राम हरे हरे', 'Hare Rāma Hare Rāma Rāma Rāma Hare Hare', 'Calling with love to Rama.']],
    words: [['Hare', 'a loving call to the divine'], ['Kṛṣṇa', 'Krishna'], ['Rāma', 'Rama']], tip: 'Often sung together, slowly at first, then faster.' },
  { id: 'navkar', name: 'Navkar Mantra', faith: 'Jain', icon: '🤍', voice: 'hi', speak: 'णमो अरिहंताणं। णमो सिद्धाणं। णमो आयरियाणं। णमो उवज्झायाणं। णमो लोए सव्व साहूणं।', reps: 108,
    lines: [['णमो अरिहंताणं', 'Ṇamo arihantāṇaṃ', 'I bow to the Arihants, who have conquered their inner enemies.'],
      ['णमो सिद्धाणं', 'Ṇamo siddhāṇaṃ', 'I bow to the Siddhas, the liberated souls.'],
      ['णमो आयरियाणं', 'Ṇamo āyariyāṇaṃ', 'I bow to the Acharyas, the spiritual leaders.'],
      ['णमो उवज्झायाणं', 'Ṇamo uvajjhāyāṇaṃ', 'I bow to the Upadhyayas, the teachers.'],
      ['णमो लोए सव्व साहूणं', 'Ṇamo loe savva sāhūṇaṃ', 'I bow to all the monks and nuns in the world.']],
    words: [['ṇamo', 'I bow']], tip: 'The most important Jain prayer. It honours good qualities, not any one person. These are the first five lines; many families also say four more.' },
  { id: 'mani', name: 'Om Mani Padme Hum', faith: 'Buddhist', icon: '🪷', voice: 'hi', speak: 'ॐ मणि पद्मे हूँ', reps: 108,
    lines: [['ॐ मणि पद्मे हूँ', 'Om maṇi padme hūṃ', 'The mantra of compassion, often explained as "the jewel in the lotus".']],
    words: [['maṇi', 'jewel'], ['padme', 'in the lotus'], ['hūṃ', 'a sacred closing sound']], tip: 'Loved in Tibetan Buddhism; often turned on prayer wheels.' },
  { id: 'metta', name: 'Loving-kindness (Metta)', faith: 'Buddhist', icon: '💛', voice: 'en', speak: 'May I be happy. May I be well. May I be safe. May I be peaceful. May all beings be happy.', reps: 5,
    lines: [['May I be happy.', '', ''], ['May I be well.', '', ''], ['May I be safe.', '', ''], ['May I be peaceful.', '', ''], ['May all beings be happy.', 'Sabbe sattā sukhitā hontu (Pali)', '']],
    words: [], tip: 'First wish it for yourself, then for someone you love, then for everyone.' },
  { id: 'waheguru', name: 'Waheguru Simran', faith: 'Sikh', icon: '🙏', voice: 'pa', fallback: 'hi', speak: 'ਵਾਹਿਗੁਰੂ', speakHi: 'वाहेगुरु', reps: 108,
    lines: [['ਵਾਹਿਗੁਰੂ', 'Vāhigurū', 'Wonderful Lord, the wonderful Guru who brings light.']],
    words: [['Vāh', 'wonderful'], ['Guru', 'the one who brings light and wisdom']], tip: 'Repeating the Name with each breath is called simran.' },
  { id: 'tasbih', name: 'Tasbih', faith: 'Muslim', icon: '📿', voice: 'ar', speak: 'سُبْحَانَ ٱللَّٰهِ', reps: 100,
    lines: [['سُبْحَانَ ٱللَّٰهِ', 'Subḥān Allāh', 'Glory be to God. (33 times)'], ['ٱلْحَمْدُ لِلَّٰهِ', 'Al-ḥamdu lillāh', 'All praise is for God. (33 times)'], ['ٱللَّٰهُ أَكْبَرُ', 'Allāhu akbar', 'God is greatest. (34 times)']],
    words: [], tip: 'Often said after prayer, counting on the fingers or on prayer beads.', seq: ['سُبْحَانَ ٱللَّٰهِ', 'ٱلْحَمْدُ لِلَّٰهِ', 'ٱللَّٰهُ أَكْبَرُ'], seqReps: [33, 33, 34] },
  { id: 'jesus', name: 'The Jesus Prayer', faith: 'Christian', icon: '✝️', voice: 'en', speak: 'Lord Jesus Christ, have mercy on me.', reps: 33,
    lines: [['Lord Jesus Christ, have mercy on me.', '', 'A short, old prayer said slowly with the breath.']], words: [], tip: 'Breathe in on "Lord Jesus Christ", breathe out on "have mercy on me".' },
  { id: 'calm', name: 'I am calm', faith: 'For everyone', icon: '🌿', voice: 'en', speak: 'I breathe in calm. I breathe out worry.', reps: 10,
    lines: [['I breathe in calm.', '', ''], ['I breathe out worry.', '', '']], words: [], tip: 'A simple everyday phrase, good for children too.' }
];

/* Guided meditations: steps of [seconds, words said and shown]. The device voice reads them; a chime marks each step. */
window.DH_MEDITATIONS = [
  { id: 'five', name: 'Mantra meditation in 5 steps', icon: '🧘', mins: 8, music: 'bowls', mantraStep: true,
    steps: [[45, 'Settle. Sit comfortably with your back tall. Let your jaw and shoulders soften. Take three slow breaths out.'],
      [60, 'Anchor. Notice the air moving at your nose, or the weight of your body on the seat.'],
      [30, 'Introduce. Listen to your mantra once, and read its meaning.'],
      [300, 'Repeat. Say the mantra slowly, in your mind or out loud. When your mind wanders, come back gently to the next sound. No need to judge.'],
      [30, 'Close. Sit in silence for two breaths. Read the meaning once more, then open your eyes slowly.']] },
  { id: 'balloon', name: 'Balloon breathing (for children)', icon: '🎈', mins: 3, music: 'pad', breathe: [4, 6],
    steps: [[20, 'Sit or lie down. Put one hand on your tummy.'], [140, 'Breathe in slowly and fill your tummy like a balloon. Breathe out slowly and let the balloon go small. Follow the circle.'], [20, 'Well done. Notice how your body feels now.']] },
  { id: 'body', name: 'Short body scan', icon: '🌊', mins: 4, music: 'ocean',
    steps: [[30, 'Lie down or sit comfortably. Close your eyes if you like.'], [40, 'Notice your feet and legs. Let them feel heavy and warm.'], [40, 'Notice your tummy and chest rising and falling.'], [40, 'Notice your hands, arms and shoulders. Let them soften.'], [40, 'Notice your face. Relax your forehead and your jaw.'], [40, 'Feel your whole body resting. Breathe slowly.']] },
  { id: 'sleep', name: 'Sleepy time wind-down', icon: '🌙', mins: 5, music: 'rain', breathe: [4, 6],
    steps: [[30, 'Snuggle into bed. Let your body sink into the mattress.'], [90, 'Breathe in slowly. Breathe out even more slowly. Follow the circle.'], [60, 'Think of a calm, happy place. What can you see there?'], [120, 'Keep breathing slowly. You can stay here as long as you like.']] },
  { id: 'gentle', name: 'Quiet minute (gentle, no voice)', icon: '🤍', mins: 2, music: 'steady', breathe: [4, 6], silentVoice: true,
    steps: [[120, 'Watch the circle. Breathe in as it grows, out as it shrinks.']] }
];
