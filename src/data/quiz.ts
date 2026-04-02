export interface Question {
  id: string;
  moduleId: string;
  text_en: string;
  text_ur: string;
  options_en: string[];
  options_ur: string[];
  correctIndex: number;
  explanation_en: string;
  explanation_ur: string;
}

export const quizzes: Question[] = [
  // --- Quiz 1: Umrah Basics & Ihram ---
  {
    id: 'u1-q1',
    moduleId: 'umrah-basics',
    text_en: 'What is the Miqat for pilgrims coming from Pakistan?',
    text_ur: 'پاکستان سے آنے والے زائرین کے لیے میقات کونسی ہے؟',
    options_en: ['Dhul Hulaifah', 'Juhfah', 'Yalamlam', 'Dhat Irq'],
    options_ur: ['ذوالحلیفہ', 'جحفہ', 'یلملم', 'ذات عرق'],
    correctIndex: 2,
    explanation_en: 'Yalamlam is the designated Miqat for those coming from Pakistan, India, and Yemen.',
    explanation_ur: 'یلملم پاکستان، انڈیا اور یمن سے آنے والوں کے لیے میقات ہے۔'
  },
  {
    id: 'u1-q2',
    moduleId: 'umrah-basics',
    text_en: 'What are the two Sunnah Rakahs prayed for before making the Niyaah of Ihram?',
    text_ur: 'احرام کی نیت سے پہلے کونسی دو رکعت پڑھنا سنت ہے؟',
    options_en: ['Tahiyatul Masjid', 'Nawafil-e-Ihram', 'Tahajjud', 'Ishraq'],
    options_ur: ['تحیتہ المسجد', 'نفلِ احرام', 'تہجد', 'اشراق'],
    correctIndex: 1,
    explanation_en: 'It is sunnah to pray 2 Rakah Nawafil before making the intention for Hajj or Umrah.',
    explanation_ur: 'حج یا عمرہ کی نیت کرنے سے پہلے دو رکعت نفل پڑھنا سنت ہے۔'
  },
  {
    id: 'u1-q3',
    moduleId: 'umrah-basics',
    text_en: 'Is it allowed to use scented soap while in the state of Ihram?',
    text_ur: 'کیا احرام کی حالت میں خوشبودار صابن استعمال کرنا جائز ہے؟',
    options_en: ['Yes, always', 'No, it is prohibited', 'Only in Makkah', 'Only if it is organic'],
    options_ur: ['جی ہاں، ہمیشہ', 'نہیں، یہ ممنوع ہے', 'صرف مکہ میں', 'صرف اگر وہ آرگینک ہو'],
    correctIndex: 1,
    explanation_en: 'Using scent or scented items like soap is prohibited in Ihram.',
    explanation_ur: 'احرام میں خوشبو یا خوشبودار اشیاء جیسے صابن کا استعمال ممنوع ہے۔'
  },
  {
    id: 'u1-q4',
    moduleId: 'umrah-basics',
    text_en: 'Which shoulder should be left uncovered during Tawaf (for men)?',
    text_ur: 'طواف کے دوران (مردوں کے لیے) کونسا کندھا کھلا ہونا چاہیے؟',
    options_en: ['Left shoulder', 'Both shoulders', 'Right shoulder', 'None'],
    options_ur: ['بایاں کندھا', 'دونوں کندھے', 'داہنا کندھا', 'کوئی نہیں'],
    correctIndex: 2,
    explanation_en: 'Uncovering the right shoulder is called Idtiba, which is sunnah during specific Tawafs.',
    explanation_ur: 'داہنا کندھا کھلا رکھنے کو اضطباع کہتے ہیں، جو کہ مخصوص طوافوں میں سنت ہے۔'
  },
  {
    id: 'u1-q5',
    moduleId: 'umrah-basics',
    text_en: 'How many circuits are made around the Kaaba during Tawaf?',
    text_ur: 'طواف کے دوران خانہ کعبہ کے کتنے چکر لگائے جاتے ہیں؟',
    options_en: ['5', '7', '9', '11'],
    options_ur: ['5', '7', '9', '11'],
    correctIndex: 1,
    explanation_en: 'Tawaf consists of exactly seven rounds around the Holy Kaaba.',
    explanation_ur: 'طواف خانہ کعبہ کے گرد سات چکروں پر مشتمل ہوتا ہے۔'
  },
  {
    id: 'u1-q6',
    moduleId: 'umrah-basics',
    text_en: 'Where does the first round of Sa\'i begin?',
    text_ur: 'سعی کا پہلا چکر کہاں سے شروع ہوتا ہے؟',
    options_en: ['Marwa hill', 'Safa hill', 'Maqam Ibrahim', 'Black Stone'],
    options_ur: ['مروہ پہاڑی', 'صفا پہاڑی', 'مقامِ ابراہیم', 'حجرِ اسود'],
    correctIndex: 1,
    explanation_en: 'The ritual of Sa\'i always begins at the hill of Safa.',
    explanation_ur: 'سعی کا آغاز ہمیشہ صفا پہاڑی سے ہوتا ہے۔'
  },
  {
    id: 'u1-q7',
    moduleId: 'umrah-basics',
    text_en: 'Travelling from Safa to Marwa counts as how many rounds?',
    text_ur: 'صفا سے مروہ تک جانے کو کتنے چکر مانا جاتا ہے؟',
    options_en: ['Half round', 'One round', 'Two rounds', 'Not a round'],
    options_ur: ['آدھا چکر', 'ایک چکر', 'دو چکر', 'چکر نہیں'],
    correctIndex: 1,
    explanation_en: 'Every single trip (Safa to Marwa OR Marwa to Safa) counts as one round.',
    explanation_ur: 'صفا سے مروہ جانا ایک، اور مروہ سے صفا واپس آنا دوسرا چکر مانا جاتا ہے۔'
  },
  {
    id: 'u1-q8',
    moduleId: 'umrah-basics',
    text_en: 'What is the best way for a man to complete Umrah?',
    text_ur: 'مرد کے لیے عمرہ مکمل کرنے کا بہترین طریقہ کیا ہے؟',
    options_en: ['Trimming hair', 'Shaving the head (Halq)', 'Reciting Dua only', 'Applying perfume'],
    options_ur: ['بال کتروانا', 'سر منڈوانا (حلق)', 'صرف دعا پڑھنا', 'خوشبو لگانا'],
    correctIndex: 1,
    explanation_en: 'Shaving the head (Halq) is more rewarding than trimming (Taqsir) for men.',
    explanation_ur: 'مردوں کے لیے سر منڈوانا (حلق) بال کتروانے سے زیادہ فضیلت رکھتا ہے۔'
  },
  {
    id: 'u1-q9',
    moduleId: 'umrah-basics',
    text_en: 'What should women do at the end of Umrah rituals?',
    text_ur: 'عمرہ کے آخر میں خواتین کو کیا کرنا چاہیے؟',
    options_en: ['Shave their heads', 'Cut a fingertip length of hair', 'Comb their hair', 'Nothing'],
    options_ur: ['سر منڈوائیں', 'ایک پورے کے برابر بال کاٹیں', 'کنگھی کریں', 'کچھ نہیں'],
    correctIndex: 1,
    explanation_en: 'Women should only trim a small amount of hair (approx a fingertip length).',
    explanation_ur: 'خواتین کو اپنے بالوں کے سروں سے صرف ایک پورے کے برابر بال کاٹنے چاہئیں۔'
  },
  {
    id: 'u1-q10',
    moduleId: 'umrah-basics',
    text_en: 'Once Niyyah is made and Talbiyah is recited, the pilgrim is called a?',
    text_ur: 'نیت کرنے اور تلبیہ پڑھنے کے بعد زائر کو کیا کہتے ہیں؟',
    options_en: ['Haji', 'Muadhin', 'Muhrim', 'Musafir'],
    options_ur: ['حاجی', 'موذن', 'محرم', 'مسافر'],
    correctIndex: 2,
    explanation_en: 'A person who has entered the state of Ihram is called a Muhrim.',
    explanation_ur: 'وہ شخص جو حالتِ احرام میں داخل ہو جائے اسے "محرم" کہا جاتا ہے۔'
  },

  // --- Quiz 2: Hajj Journey ---
  {
    id: 'h2-q1',
    moduleId: 'hajj-journey',
    text_en: 'On which Islamic date does Hajj officially begin?',
    text_ur: 'حج کا باقاعدہ آغاز کس اسلامی تاریخ کو ہوتا ہے؟',
    options_en: ['1st Dhul Hijjah', '8th Dhul Hijjah', '9th Dhul Hijjah', '10th Dhul Hijjah'],
    options_ur: ['1 ذوالحجہ', '8 ذوالحجہ', '9 ذوالحجہ', '10 ذوالحجہ'],
    correctIndex: 1,
    explanation_en: 'Hajj rituals start on the 8th of Dhul Hijjah by moving to Mina.',
    explanation_ur: 'حج کے ارکان کا آغاز 8 ذوالحجہ کو منیٰ روانگی سے ہوتا ہے۔'
  },
  {
    id: 'h2-q2',
    moduleId: 'hajj-journey',
    text_en: 'Which place is known as the "City of Tents"?',
    text_ur: 'خیموں کا شہر کس جگہ کو کہا جاتا ہے؟',
    options_en: ['Makkah', 'Madina', 'Mina', 'Arafat'],
    options_ur: ['مکہ', 'مدینہ', 'منیٰ', 'عرفات'],
    correctIndex: 2,
    explanation_en: 'Mina is famous for its vast camps and is where pilgrims stay on the 8th and after the 10th.',
    explanation_ur: 'منیٰ اپنے خیموں کے لیے مشہور ہے جہاں زائرین 8 اور 10 ذوالحجہ کے بعد قیام کرتے ہیں۔'
  },
  {
    id: 'h2-q3',
    moduleId: 'hajj-journey',
    text_en: 'What is the most important pillar (Arkan) of Hajj?',
    text_ur: 'حج کا سب سے اہم اور عظیم رکن کونسا ہے؟',
    options_en: ['Staying in Mina', 'Tawaf al-Wada', 'Wuquf-e-Arafat', 'Rami'],
    options_ur: ['منیٰ میں قیام', 'طوافِ وداع', 'وقوفِ عرفات', 'رمی'],
    correctIndex: 2,
    explanation_en: 'Without Wuquf-e-Arafat (Standing in Arafat), the Hajj is not valid.',
    explanation_ur: 'وقوفِ عرفات کے بغیر حج ادا نہیں ہوتا۔'
  },
  {
    id: 'h2-q4',
    moduleId: 'hajj-journey',
    text_en: 'Where do pilgrims spend the night of the 9th of Dhul Hijjah?',
    text_ur: '9 ذوالحجہ کی رات زائرین کہاں قیام کرتے ہیں؟',
    options_en: ['Mina', 'Arafat', 'Muzdalifah', 'Makkah'],
    options_ur: ['منیٰ', 'عرفات', 'مزدلفہ', 'مکہ'],
    correctIndex: 2,
    explanation_en: 'Pilgrims move from Arafat to Muzdalifah after sunset on the 9th.',
    explanation_ur: '9 ذوالحجہ کے غروبِ آفتاب کے بعد زائرین عرفات سے مزدلفہ منتقل ہو جاتے ہیں۔'
  },
  {
    id: 'h2-q5',
    moduleId: 'hajj-journey',
    text_en: 'Which two prayers are combined in Muzdalifah at the time of Isha?',
    text_ur: 'مزدلفہ میں عشاء کے وقت کن دو نمازوں کو ملا کر پڑھا جاتا ہے؟',
    options_en: ['Dhuhr & Asr', 'Maghrib & Isha', 'Fajr & Dhuhr', 'None'],
    options_ur: ['ظہر اور عصر', 'مغرب اور عشاء', 'فجر اور ظہر', 'کوئی نہیں'],
    correctIndex: 1,
    explanation_en: 'It is mandatory to combine Maghrib and Isha prayers in Muzdalifah during the night.',
    explanation_ur: 'مزدلفہ میں مغرب اور عشاء کو عشاء کے وقت میں ملا کر پڑھنا واجب ہے۔'
  },
  {
    id: 'h2-q6',
    moduleId: 'hajj-journey',
    text_en: 'On which date is the animal sacrifice (Qurbani) usually performed?',
    text_ur: 'قربانی عام طور پر کس تاریخ کو کی جاتی ہے؟',
    options_en: ['9th Dhul Hijjah', '10th Dhul Hijjah', '11th Dhul Hijjah', '13th Dhul Hijjah'],
    options_ur: ['9 ذوالحجہ', '10 ذوالحجہ', '11 ذوالحجہ', '13 ذوالحجہ'],
    correctIndex: 1,
    explanation_en: 'The primary day of sacrifice is the 10th of Dhul Hijjah (Eid day).',
    explanation_ur: 'قربانی کا خاص دن 10 ذوالحجہ (عید کا دن) ہوتا ہے۔'
  },
  {
    id: 'h2-q7',
    moduleId: 'hajj-journey',
    text_en: 'What is the correct sequence for 10th Dhul Hijjah rituals?',
    text_ur: '10 ذوالحجہ کے ارکان کی صحیح ترتیب کیا ہے؟',
    options_en: ['Halq-Rami-Sacrifice', 'Rami-Sacrifice-Halq', 'Sacrifice-Halq-Rami', 'Any sequence'],
    options_ur: ['حلق-رمی-قربانی', 'رمی-قربانی-حلق', 'قربانی-حلق-رمی', 'کوئی بھی ترتیب'],
    correctIndex: 1,
    explanation_en: 'The Sunnah sequence is Rami (Stoning), then Sacrifice, then Halq (Shaving).',
    explanation_ur: 'مسنون ترتیب یہ ہے: رمی، پھر قربانی، پھر سر منڈوانا (حلق)۔'
  },
  {
    id: 'h2-q8',
    moduleId: 'hajj-journey',
    text_en: 'How many times do pilgrims stone the Jamarat in total during Hajj?',
    text_ur: 'حج کے دوران زائرین مجموعی طور پر کتنے دن جمرات کی رمی کرتے ہیں؟',
    options_en: ['1 day', '2 days', '3 or 4 days', 'None'],
    options_ur: ['1 دن', '2 دن', '3 یا 4 دن', 'کچھ نہیں'],
    correctIndex: 2,
    explanation_en: 'Rami is performed on the 10th, 11th, 12th, and optionally the 13th of Dhul Hijjah.',
    explanation_ur: 'رمی 10، 11، 12 اور بعض اوقات 13 ذوالحجہ کو کی جاتی ہے۔'
  },
  {
    id: 'h2-q9',
    moduleId: 'hajj-journey',
    text_en: 'What is the mandatory Tawaf performed during Hajj called?',
    text_ur: 'حج کے دوران کیے جانے والے لازمی طواف کو کیا کہتے ہیں؟',
    options_en: ['Tawaf-e-Qudoom', 'Tawaf-e-Ziyarah/Ifadah', 'Tawaf-e-Wada', 'Nafl Tawaf'],
    options_ur: ['طوافِ قدوم', 'طوافِ زیارت/افاضہ', 'طوافِ وداع', 'نفل طواف'],
    correctIndex: 1,
    explanation_en: 'Tawaf-e-Ziyarah is one of the three pillars (Fard) of Hajj.',
    explanation_ur: 'طوافِ زیارت حج کے تین فرائض میں سے ایک ہے۔'
  },
  {
    id: 'h2-q10',
    moduleId: 'hajj-journey',
    text_en: 'What is the final ritual before leaving Makkah to go home?',
    text_ur: 'مکہ سے واپسی سے پہلے آخری رکن کونسا ہے؟',
    options_en: ['Last Rami', 'Tawaf-e-Ziyarah', 'Tawaf-e-Wada', 'Cutting hair'],
    options_ur: ['آخری رمی', 'طوافِ زیارت', 'طوافِ وداع', 'بال کٹوانا'],
    correctIndex: 2,
    explanation_en: 'The Farewell Tawaf (Tawaf-e-Wada) is the final act of Hajj for foreign pilgrims.',
    explanation_ur: 'باہر سے آنے والوں کے لیے واپسی سے پہلے طوافِ وداع کرنا واجب ہے۔'
  },

  // --- Quiz 3: Advanced Masail & Madina ---
  {
    id: 'm3-q1',
    moduleId: 'advanced-masail',
    text_en: 'What is the distance to qualify for shortening prayers (Qasr)?',
    text_ur: 'کتنا سفر کرنے پر نماز قصر (کم) کرنے کا حکم ہے؟',
    options_en: ['20 km', '48 miles (~77km)', '100 miles', '50 km'],
    options_ur: ['20 کلومیٹر', '48 میل (تقریبا 77 کلومیٹر)', '100 میل', '50 کلومیٹر'],
    correctIndex: 1,
    explanation_en: 'In Hanafi Fiqh, a journey exceeding 77.24 km makes a person a "Musafir".',
    explanation_ur: 'حنفی فقہ میں تقریبا 77.24 کلومیٹر سے زائد کے سفر پر قصر لازم ہے۔'
  },
  {
    id: 'm3-q2',
    moduleId: 'advanced-masail',
    text_en: 'If Wudu breaks during the first circuit of Tawaf, what should be done?',
    text_ur: 'اگر طواف کے پہلے چکر میں وضو ٹوٹ جائے تو کیا کریں؟',
    options_en: ['Continue without Wudu', 'Do Wudu and restart', 'Do Wudu and continue lap 2', 'Give Dam'],
    options_ur: ['بغیر وضو جاری رکھیں', 'وضو کر کے دوبارہ شروع کریں', 'وضو کر کے دوسرے چکر سے شروع کریں', 'دم دیں'],
    correctIndex: 1,
    explanation_en: 'If Wudu breaks in the early laps (1-3), it is mandatory to do Wudu and better to restart.',
    explanation_ur: 'اگر پہلے تین چکروں میں وضو ٹوٹ جائے تو وضو کر کے دوبارہ شروع کرنا بہتر ہے۔'
  },
  {
    id: 'm3-q3',
    moduleId: 'advanced-masail',
    text_en: 'Which act is prohibited for women in their periods (حيض) during Hajj?',
    text_ur: 'ایام (حیض) کی حالت میں خواتین کے لیے کونسا کام منع ہے؟',
    options_en: ['Staying in Mina', 'Staying in Arafat', 'Performing Tawaf', 'Reciting Talbiyah'],
    options_ur: ['منیٰ میں قیام', 'عرفات میں قیام', 'طواف کرنا', 'تلبیہ پڑھنا'],
    correctIndex: 2,
    explanation_en: 'Women in their periods are allowed all rituals except Tawaf and Salah.',
    explanation_ur: 'ایام کی حالت میں خواتین نماز اور طواف کے علاوہ تمام ارکان ادا کر سکتی ہیں۔'
  },
  {
    id: 'm3-q4',
    moduleId: 'advanced-masail',
    text_en: 'What is the reward for praying one Salah in Masjid an-Nabawi?',
    text_ur: 'مسجدِ نبوی ﷺ میں ایک نماز پڑھنے کا ثواب کتنا ہے؟',
    options_en: ['10,000 times', '50,000 times', '1,000 times', '100,000 times'],
    options_ur: ['10 ہزار گنا', '50 ہزار گنا', '1 ہزار گنا', '1 لاکھ گنا'],
    correctIndex: 1,
    explanation_en: 'Depending on narrations, it is 1,000 or up to 50,000 times the reward of a normal mosque.',
    explanation_ur: 'روایات کے مطابق مسجدِ نبوی میں نماز کا ثواب 1 ہزار سے 50 ہزار گنا تک ہے۔'
  },
  {
    id: 'm3-q5',
    moduleId: 'advanced-masail',
    text_en: 'Where is Riyadh-ul-Jannah located?',
    text_ur: 'ریاض الجنہ کہاں واقع ہے؟',
    options_en: ['In Mina', 'Between Prophet\'s grave and His pulpit', 'In Masjid al-Haram', 'In Arafat'],
    options_ur: ['منیٰ میں', 'قبرِ انور اور منبرِ رسول ﷺ کے درمیان', 'مسجدِ حرام میں', 'عرفات میں'],
    correctIndex: 1,
    explanation_en: 'The space between the Prophet\'s (ﷺ) grave and His pulpit is a garden from Paradise.',
    explanation_ur: 'آپ ﷺ کی قبرِ انور اور منبرِ مبارک کے درمیان کی جگہ جنت کے باغوں میں سے ایک باغ ہے۔'
  },
  {
    id: 'm3-q6',
    moduleId: 'advanced-masail',
    text_en: 'What is the virtue of performing 2 Nawafil in Masjid Quba after being in Wudu?',
    text_ur: 'باوضو ہو کر مسجدِ قبا میں 2 نفل پڑھنے کی کیا فضیلت ہے؟',
    options_en: ['Reward of Hajj', 'Reward of Umrah', 'Reward of feeding poor', 'Reward of 40 prayers'],
    options_ur: ['حج کا ثواب', 'عمرہ کا ثواب', 'غریبوں کو کھانا کھلانا', '40 نمازوں کا ثواب'],
    correctIndex: 1,
    explanation_en: 'The Prophet (ﷺ) said that praying 2 Rakahs in Quba provides the reward of one Umrah.',
    explanation_ur: 'مسجدِ قبا میں دو رکعت نفل پڑھنے کا ثواب ایک عمرہ کے برابر ہے۔'
  },
  {
    id: 'm3-q7',
    moduleId: 'advanced-masail',
    text_en: 'What is the penalty (Dam) for crossing Miqat without Ihram?',
    text_ur: 'میقات سے بغیر احرام گزرنے کا کفارہ (دم) کیا ہے؟',
    options_en: ['3 Fasts', 'Feeding 6 poor', 'Sacrificing an animal', 'Tawaf only'],
    options_ur: ['3 روزے', '6 مسکینوں کو کھانا', 'قربانی (بکری/بھیڑ)', 'صرف طواف'],
    correctIndex: 2,
    explanation_en: 'A "Dam" (sacrificing a sheep or goat in Makkah) is required for crossing Miqat without Ihram.',
    explanation_ur: 'میقات سے بغیر احرام گزرنے پر ایک بکری یا بھیڑ کی قربانی واجب ہے۔'
  },
  {
    id: 'm3-q8',
    moduleId: 'advanced-masail',
    text_en: 'Can a woman travel for Hajj without a Mahram?',
    text_ur: 'کیا عورت محرم کے بغیر حج کا سفر کر سکتی ہے؟',
    options_en: ['Yes, if she is old', 'No, it is strictly forbidden', 'Yes, with a group', 'Yes, only for Umrah'],
    options_ur: ['جی ہاں، اگر وہ بوڑھی ہو', 'نہیں، یہ شرعی طور پر منع ہے', 'جی ہاں، گروپ کے ساتھ', 'جی ہاں، صرف عمرہ کے لیے'],
    correctIndex: 1,
    explanation_en: 'In Hanafi Fiqh, a Mahram or husband must accompany a woman for any journey exceeding 77km.',
    explanation_ur: 'حنفی فقہ میں 77 کلومیٹر سے زائد سفر کے لیے محرم یا شوہر کا ہونا لازمی ہے۔'
  },
  {
    id: 'm3-q9',
    moduleId: 'advanced-masail',
    text_en: 'Which mountain is famous for the Battle of Uhud and "The Martyrs"?',
    text_ur: 'جنگِ احد اور شہداء کے لیے کونسا پہاڑ مشہور ہے؟',
    options_en: ['Mount Safa', 'Mount Uhud', 'Mount Arafat', 'Mount Noor'],
    options_ur: ['صفا پہاڑی', 'جبلِ احد', 'جبلِ عرفات', 'جبلِ نور'],
    correctIndex: 1,
    explanation_en: 'Mount Uhud is in Madina and was the site of a major battle where many Sahaba were martyred.',
    explanation_ur: 'جبلِ احد مدینہ میں ہے جہاں ایک بڑی جنگ ہوئی اور کئی صحابہ شہید ہوئے۔'
  },
  {
    id: 'm3-q10',
    moduleId: 'advanced-masail',
    text_en: 'Is Talbiyah mandatory for entering the state of Ihram?',
    text_ur: 'کیا احرام میں داخل ہونے کے لیے تلبیہ پڑھنا شرط ہے؟',
    options_en: ['Yes', 'No', 'Optional', 'Only for Hajj'],
    options_ur: ['جی ہاں', 'نہیں', 'اختیاری', 'صرف حج کے لیے'],
    correctIndex: 0,
    explanation_en: 'One must make Niyyah AND recite Talbiyah (or some Zikr) to be considered in Ihram.',
    explanation_ur: 'احرام میں داخل ہونے کے لیے نیت کرنا اور تلبیہ پڑھنا شرط ہے۔'
  }
];
