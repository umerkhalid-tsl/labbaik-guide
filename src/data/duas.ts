export interface Dua {
  id: string;
  category: string;
  title_en: string;
  title_ur: string;
  arabic: string;
  translation_en: string;
  translation_ur: string;
  audio?: string;
}

export const duas: Dua[] = [
  // --- Category: Travel & Arrival ---
  {
    id: 'travel-dua',
    category: 'Travel',
    title_en: 'Dua for Traveling',
    title_ur: 'سفر کی دعا',
    arabic: 'سُبْحَانَ الَّذي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ',
    translation_en: 'Glory be to Him Who has brought this under our control, for we could not have done it by ourselves. And indeed, to our Lord we shall return.',
    translation_ur: 'پاک ہے وہ ذات جس نے اسے ہمارے قابو میں کر دیا ، حالانکہ ہم اسے ہرگز قابو میں نہ لا سکتے تھے ، اور یقیناً ہم اپنے رب کی طرف لوٹنے والے ہیں۔',
  },
  {
    id: 'entering-makkah',
    category: 'Travel',
    title_en: 'Entering Makkah',
    title_ur: 'مکہ مکرمہ میں داخل ہوتے وقت',
    arabic: 'اللَّهُمَّ اجْعَلْ لِي بِهَا قَرَارًا وَارْزُقْنِي فِيهَا رِزْقًا حَلَالًا',
    translation_en: 'O Allah, grant me a place of stay here and provide me with lawful sustenance.',
    translation_ur: 'اے اللہ! میرے لیے یہاں ٹھکانا بنا دے اور مجھے اس میں حلال رزق عطا فرما۔',
  },

  // --- Category: Ihram & Intention ---
  {
    id: 'talbiyah',
    category: 'Ihram',
    title_en: 'Talbiyah (The pilgrim anthem)',
    title_ur: 'تلبیہ',
    arabic: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِيكَ لَكَ',
    translation_en: 'I am at Your service, O Allah, I am at Your service. You have no partner. Surely all praise and blessings are Yours, and the kingdom.',
    translation_ur: 'میں حاضر ہوں اے اللہ میں حاضر ہوں، تیرا کوئی شریک نہیں میں حاضر ہوں، بیشک تمام تعریفیں اور تمام نعمتیں تیرے ہی لیے ہیں اور بادشاہی بھی، تیرا کوئی شریک نہیں۔',
  },
  {
    id: 'umrah-niyyah',
    category: 'Ihram',
    title_en: 'Niyyah for Umrah',
    title_ur: 'عمرہ کی نیت',
    arabic: 'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي',
    translation_en: 'O Allah, I intend to perform Umrah, so make it easy for me and accept it from me.',
    translation_ur: 'اے اللہ! میں عمرہ کی نیت کرتا ہوں، پس اسے میرے لیے آسان فرما اور اسے میری طرف سے قبول فرما۔',
  },
  {
    id: 'hajj-niyyah',
    category: 'Ihram',
    title_en: 'Niyyah for Hajj',
    title_ur: 'حج کی نیت',
    arabic: 'اللَّهُمَّ إِنِّي أُرِيدُ الْحَجَّ فَيَسِّرْهُ لِي وَتَقَبَّلْهُ مِنِّي',
    translation_en: 'O Allah, I intend to perform Hajj, so make it easy for me and accept it from me.',
    translation_ur: 'اے اللہ! میں حج کی نیت کرتا ہوں، پس اسے میرے لیے آسان فرما اور اسے میری طرف سے قبول فرما۔',
  },

  // --- Category: Masjid & Kaaba ---
  {
    id: 'entering-haram',
    category: 'Masjid',
    title_en: 'Entering Masjid al-Haram',
    title_ur: 'مسجد میں داخلہ',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    translation_en: 'O Allah, open for me the doors of Your mercy.',
    translation_ur: 'اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
  },
  {
    id: 'seeing-kaaba',
    category: 'Kaaba',
    title_en: 'Seeing the Kaaba',
    title_ur: 'خانہ کعبہ پر پہلی نظر',
    arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ فَحَيِّنَا رَبَّنَا بِالسَّلَامِ',
    translation_en: 'O Allah, You are Peace and from You is Peace, so greet us, our Lord, with Peace.',
    translation_ur: 'اے اللہ! تو ہی سلامتی والا ہے اور تیری ہی طرف سے سلامتی ملتی ہے، اے ہمارے رب! ہمیں سلامتی کے ساتھ زندہ رکھ۔',
  },

  // --- Category: Tawaf Rituals ---
  {
    id: 'tawaf-start',
    category: 'Tawaf',
    title_en: 'Starting Tawaf',
    title_ur: 'طواف کا آغاز',
    arabic: 'بِسْمِ اللَّهِ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',
    translation_en: 'In the name of Allah, Allah is the Greatest, and for Allah is all praise.',
    translation_ur: 'اللہ کے نام سے، اللہ سب سے بڑا ہے اور تمام تعریفیں اللہ کے لیے ہیں۔',
  },
  {
    id: 'tawaf-corner',
    category: 'Tawaf',
    title_en: 'Between Rukn Yamani & Hajr-e-Aswad',
    title_ur: 'رکنِ یمانی اور حجرِ اسود کے درمیان',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    translation_en: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.',
    translation_ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی بھلائی عطا فرما اور ہمیں آگ کے عذاب سے بچا۔',
  },
  {
    id: 'zamzam-dua',
    category: 'Rituals',
    title_en: 'After drinking Zamzam',
    title_ur: 'آبِ زمزم پینے کے بعد کی دعا',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا وَاسِعًا وَشِفَاءً مِنْ كُلِّ دَاءٍ',
    translation_en: 'O Allah, I ask You for beneficial knowledge, abundant provision, and a cure for every disease.',
    translation_ur: 'اے اللہ! میں تجھ سے نفع دینے والے علم، کشادہ رزق اور ہر بیماری سے شفا کا سوال کرتا ہوں۔',
  },

  // --- Category: Sa'i Rituals ---
  {
    id: 'sai-start',
    category: 'Sa\'i',
    title_en: 'Starting Sa\'i at Safa',
    title_ur: 'سعی کا آغاز (صفا پہاڑی)',
    arabic: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',
    translation_en: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah.',
    translation_ur: 'بیشک صفا اور مروہ اللہ کی نشانیوں میں سے ہیں۔',
  },
  {
    id: 'sai-green-lights',
    category: 'Sa\'i',
    title_en: 'Between Green Lights',
    title_ur: 'سبز روشنیوں کے درمیان',
    arabic: 'رَبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
    translation_en: 'My Lord, forgive and have mercy, for You are the Most Mighty and Most Generous.',
    translation_ur: 'اے میرے رب! بخش دے اور رحم فرما، بیشک تو ہی سب سے زیادہ عزت والا اور کرم والا ہے۔',
  },

  // --- Category: Hajj Peak ---
  {
    id: 'arafat-dua',
    category: 'Hajj',
    title_en: 'Day of Arafat',
    title_ur: 'عرفات کے دن کی دعا',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
    translation_en: 'There is no god but Allah alone, He has no partner. His is the sovereignty and His is the praise, and He is over all things competent.',
    translation_ur: 'اللہ کے سوا کوئی معبود نہیں وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور اسی کی تعریف، اور وہ ہر چیز پر قادر ہے۔',
  },

  // --- Category: Madina ---
  {
    id: 'masjid-nabawi-entry',
    category: 'Madina',
    title_en: 'Entering Masjid an-Nabawi',
    title_ur: 'مسجدِ نبوی میں داخلہ',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَسَلِّمْ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    translation_en: 'O Allah, send blessings and peace upon Muhammad. O Allah, open for me the doors of Your mercy.',
    translation_ur: 'اے اللہ! محمد (ﷺ) پر درود و سلام نازل فرما۔ اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔',
  },
  {
    id: 'salaam-prophet',
    category: 'Madina',
    title_en: 'Salaam to the Prophet (ﷺ)',
    title_ur: 'سرکارِ دو عالم ﷺ کی بارگاہ میں سلام',
    arabic: 'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ',
    translation_en: 'Peace be upon you, O Messenger of Allah.',
    translation_ur: 'سلام ہو آپ پر اے اللہ کے رسول (ﷺ)۔',
  },

  // --- Category: Fundamentals ---
  {
    id: 'kalima-tayyaba',
    category: 'Fundamentals',
    title_en: 'First Kalima (Tayyaba)',
    title_ur: 'پہلا کلمہ (طیب)',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ',
    translation_en: 'There is no god but Allah, Muhammad (ﷺ) is the messenger of Allah.',
    translation_ur: 'اللہ کے سوا کوئی معبود نہیں، محمد (ﷺ) اللہ کے رسول ہیں۔',
  },
  {
    id: 'kalima-shahadat',
    category: 'Fundamentals',
    title_en: 'Second Kalima (Shahadat)',
    title_ur: 'دوسرا کلمہ (شہادت)',
    arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    translation_en: 'I bear witness that there is no god but Allah, and I bear witness that Muhammad (ﷺ) is His servant and messenger.',
    translation_ur: 'میں گواہی دیتا ہوں کہ اللہ کے سوا کوئی معبود نہیں، اور میں گواہی دیتا ہوں کہ محمد (ﷺ) اس کے بندے اور رسول ہیں۔',
  },

  // --- Category: Sacrifice ---
  {
    id: 'qurbani-dua',
    category: 'Sacrifice',
    title_en: 'Dua for Sacrifice (Qurbani)',
    title_ur: 'قربانی کی دعا',
    arabic: 'إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ، إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
    translation_en: 'Verily, I have turned my face towards Him Who created the heavens and the earth, and I am not of the polytheists. Verily, my prayer, my sacrifice, my living, and my dying are for Allah, the Lord of the worlds.',
    translation_ur: 'بیشک میں نے اپنا رخ اس ذات کی طرف کیا جس نے آسمانوں اور زمین کو پیدا کیا اور میں مشرکوں میں سے نہیں۔ بیشک میری نماز، میری قربانی، میرا جینا اور میرا مرنا اللہ ہی کے لیے ہے جو تمام جہانوں کا پالنے والا ہے۔',
  }
];
