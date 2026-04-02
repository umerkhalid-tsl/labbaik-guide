export interface Masala {
  id: string;
  category_en: string;
  category_ur: string;
  question_en: string;
  question_ur: string;
  answer_en: string;
  answer_ur: string;
  detailed_ruling_en?: string;
  detailed_ruling_ur?: string;
  penalty_en?: string;
  penalty_ur?: string;
}

export const masail: Masala[] = [
  // --- Category: Ihram ---
  {
    id: 'crossing-miqat',
    category_en: 'Ihram',
    category_ur: 'احرام کے مسائل',
    question_en: 'Crossing Miqat without Ihram?',
    question_ur: 'میقات سے احرام کے بغیر گزرنا؟',
    answer_en: 'It is mandatory to enter Ihram before crossing the Miqat boundary.',
    answer_ur: 'میقات کی حدود پار کرنے سے پہلے احرام باندھنا واجب ہے۔',
    detailed_ruling_ur: 'اگر کوئی جان بوجھ کر یا بھول کر بغیر احرام کے میقات پار کر گیا، تو اس پر واجب ہے کہ واپس میقات پر جائے اور وہاں سے احرام باندھ کر آئے۔ اگر واپس نہ جائے تو ایک "دم" (قربانی) واجب ہوگی۔',
    penalty_ur: 'دم (حدودِ حرم میں بکری یا بھیڑ ذبح کرنا)۔'
  },
  {
    id: 'perfume-ihram',
    category_en: 'Ihram',
    category_ur: 'احرام کے مسائل',
    question_en: 'Using perfume in Ihram?',
    question_ur: 'احرام میں خوشبو کا استعمال؟',
    answer_en: 'Applying perfume to the body or clothes after Niyyah is prohibited.',
    answer_ur: 'نیت اور تلبیہ کے بعد جسم یا کپڑوں پر خوشبو لگانا منع ہے۔',
    detailed_ruling_ur: 'اگر کسی بڑے عضو (جیسے پورا ہاتھ، چہرہ، یا ران) پر خوشبو لگائی اور وہ کافی دیر لگی رہی، تو دم واجب ہوگا۔ اگر تھوڑی خوشبو ہو تو صدقہ واجب ہوگا۔',
    penalty_ur: 'خوشبو کی مقدار کے لحاظ سے دم یا صدقہ۔'
  },
  {
    id: 'stitched-clothes',
    category_en: 'Ihram',
    category_ur: 'احرام کے مسائل',
    question_en: 'Wearing stitched clothes (Men)?',
    question_ur: 'سلے ہوئے کپڑے (مردوں کے لیے)؟',
    answer_en: 'Men cannot wear any stitched clothing, including underwear or caps.',
    answer_ur: 'مردوں کے لیے سلے ہوئے کپڑے (قمیص، شلوار، انڈرویئر، ٹوپی) پہننا منع ہے۔',
    detailed_ruling_ur: 'اگر مرد نے ایک پورا دن یا رات سلے ہوئے کپڑے پہنے تو دم واجب ہوگا۔ اگر اس سے کم وقت (مثلاً ایک گھنٹہ) پہنے تو صدقہ واجب ہوگا۔',
    penalty_ur: 'دم (اگر 12 گھنٹے یا اس سے زائد پہنے)۔'
  },
  {
    id: 'face-covering-ihram',
    category_en: 'Ihram',
    category_ur: 'احرام کے مسائل',
    question_en: 'Covering the face or head?',
    question_ur: 'سر یا چہرہ ڈھانپنا؟',
    answer_en: 'Men cannot cover their heads. Women cannot let cloth touch their faces.',
    answer_ur: 'مردوں کے لیے سر ڈھانپنا اور خواتین کے لیے چہرے پر کپڑا لگنا منع ہے۔',
    detailed_ruling_ur: 'خواتین کو چاہیے کہ وہ ایسا نقاب یا طریقہ استعمال کریں کہ کپڑا چہرے سے الگ رہے لیکن پردہ بھی برقرار رہے۔ مردوں کے لیے پٹی یا ٹوپی سے سر ڈھانپنا منع ہے۔'
  },
  {
    id: 'hair-nail-cutting',
    category_en: 'Ihram',
    category_ur: 'احرام کے مسائل',
    question_en: 'Cutting hair or nails?',
    question_ur: 'بال یا ناخن کاٹنا؟',
    answer_en: 'Cutting nails or removing hair from any part of the body is forbidden.',
    answer_ur: 'جسم کے کسی بھی حصے سے بال کاٹنا یا ناخن تراشنا حالتِ احرام میں منع ہے۔',
    detailed_ruling_ur: 'اگر ہاتھ کے تمام ناخن ایک ساتھ کاٹے تو دم واجب ہوگا۔ اگر ایک یا دو ناخن کاٹے تو صدقہ واجب ہوگا۔'
  },

  // --- Category: Tawaf ---
  {
    id: 'wudu-tawaf',
    category_en: 'Tawaf',
    category_ur: 'طواف کے مسائل',
    question_en: 'Wudu in Tawaf?',
    question_ur: 'طواف میں وضو کی اہمیت؟',
    answer_en: 'Tawaf must be performed in a state of Wudu.',
    answer_ur: 'طواف کے لیے باوضو ہونا واجب ہے۔',
    detailed_ruling_ur: 'اگر طواف کے پہلے 3 چکروں میں وضو ٹوٹ جائے تو وضو کر کے دوبارہ شروع سے طواف کرنا افضل ہے۔ اگر 4 چکر ہو چکے ہوں تو باقی چکر پورے کر لیے جائیں۔'
  },
  {
    id: 'tawaf-direction-issue',
    category_en: 'Tawaf',
    category_ur: 'طواف کے مسائل',
    question_en: 'Looking at the Kaaba during walk?',
    question_ur: 'طواف کے دوران کعبہ کی طرف رخ کرنا؟',
    answer_en: 'One must keep the Kaaba to the left. Turning the chest is a mistake.',
    answer_ur: 'طواف کے دوران سینہ یا پیٹھ کعبہ کی طرف نہیں ہونی چاہیے، کعبہ بائیں طرف رہے۔',
    detailed_ruling_ur: 'اگر کسی نے غلطی سے سینہ کعبہ کی طرف کر کے طواف کیا تو اسے اتنے حصے کا اعادہ (دوبارہ کرنا) چاہیے، ورنہ دم واجب ہو سکتا ہے۔'
  },
  {
    id: 'tawaf-makrooh',
    category_en: 'Tawaf',
    category_ur: 'طواف کے مسائل',
    question_en: 'Disliked acts (Makroohat) in Tawaf?',
    question_ur: 'طواف میں مکروہ اعمال؟',
    answer_en: 'Talking unnecessarily, buying/selling, or loud supplications are disliked.',
    answer_ur: 'فضول گفتگو، خرید و فروخت کا سودا کرنا، اور بہت بلند آواز میں دعا کرنا مکروہ ہے۔',
    detailed_ruling_ur: 'طواف ایک عبادت ہے، اس لیے اس میں خاموشی یا ذکر و اذکار اور آہستگی سے دعا کرنا مسنون اور پسندیدہ ہے۔'
  },

  // --- Category: Hajj Peak ---
  {
    id: 'hajj-sequence-error',
    category_en: 'Hajj Rituals',
    category_ur: 'حج کے ارکان',
    question_en: 'Mistake in ritual sequence?',
    question_ur: 'ارکان کی ترتیب میں غلطی؟',
    answer_en: 'Hanafi Fiqh requires a specific sequence on the 10th of Dhul Hijjah.',
    answer_ur: 'حنفی مسلک کے مطابق 10 ذوالحجہ کے ارکان کی ترتیب واجب ہے۔',
    detailed_ruling_ur: 'ترتیب یہ ہے: 1۔ رمی، 2۔ قربانی، 3۔ حلق (بال کٹوانا)۔ اگر کسی نے قربانی سے پہلے بال کٹوا دیے تو اس پر دم واجب ہو سکتا ہے (مفتیانِ کرام سے رجوع کریں)۔'
  },
  {
    id: 'muzdalifah-stay',
    category_en: 'Hajj Rituals',
    category_ur: 'حج کے ارکان',
    question_en: 'Stay in Muzdalifah?',
    question_ur: 'مزدلفہ میں قیام کی کیا حیثیت ہے؟',
    answer_en: 'Staying in Muzdalifah after Fajr is Wajib.',
    answer_ur: 'مزدلفہ میں رات گزارنا اور فجر کے بعد ٹھہرنا واجب ہے۔',
    detailed_ruling_ur: 'مزدلفہ میں مغرب اور عشاء کی نمازیں ملا کر عشاء کے وقت میں پڑھی جاتی ہیں۔ بیمار اور کمزور افراد کے لیے رات ہی میں نکلنے کی گنجائش ہے۔'
  },
  {
    id: 'rami-timing',
    category_en: 'Hajj Rituals',
    category_ur: 'حج کے ارکان',
    question_en: 'Timing for Stoning (Rami)?',
    question_ur: 'رمی (کنکریاں مارنے) کا وقت؟',
    answer_en: 'Specific timings apply for each day of Rami.',
    answer_ur: 'رمی کے لیے ہر دن کا ایک مخصوص وقت مقرر ہے۔',
    detailed_ruling_ur: '10 ذوالحجہ کو سورج نکلنے کے بعد رمی شروع ہوتی ہے۔ 11 اور 12 ذوالحجہ کو زوال (دوپہر) کے بعد سے رمی شروع ہوتی ہے۔ زوال سے پہلے کی گئی رمی معتبر نہیں ہوتی۔'
  },

  // --- Category: Prayers ---
  {
    id: 'musafir-namaz',
    category_en: 'Prayers',
    category_ur: 'مسافر کی نماز',
    question_en: 'Shortening (Qasr) rules?',
    question_ur: 'نماز قصر کرنے کا طریقہ؟',
    answer_en: 'Shorten 4-rakah Fard to 2-rakahs during the journey.',
    answer_ur: 'سفر کے دوران 4 رکعت والی فرض نماز کی جگہ 2 رکعت پڑھنا واجب ہے۔',
    detailed_ruling_ur: 'عمرہ یا حج کے سفر میں جب تک مکہ یا مدینہ میں 15 دن قیام کی پکی نیت نہ ہو، تب تک مسافر مانا جائے گا اور نماز قصر پڑھی جائے گی۔'
  },
  {
    id: 'jama-namaz',
    category_en: 'Prayers',
    category_ur: 'نمازیں جمع کرنا',
    question_en: 'Combining two prayers?',
    question_ur: 'دو نمازوں کو ملا کر پڑھنا؟',
    answer_en: 'Hanafi school only allows real combining in Arafat and Muzdalifah.',
    answer_ur: 'درحقیقت دو نمازوں کو ایک وقت میں جمع کرنا صرف عرفات اور مزدلفہ میں جائز ہے۔',
    detailed_ruling_ur: 'عرفات میں ظہر و عصر، اور مزدلفہ میں مغرب و عشاء ملا کر پڑھی جاتی ہیں۔ اس کے علاوہ تمام نمازیں ان کے اپنے وقت پر پڑھنا واجب ہے۔'
  },

  // --- Category: Women ---
  {
    id: 'women-period-hajj',
    category_en: 'Women Rules',
    category_ur: 'خواتین کے مسائل',
    question_en: 'Periods during Hajj?',
    question_ur: 'ایام (حیض) کی حالت میں حج؟',
    answer_en: 'Perform all rituals except Tawaf and prayers.',
    answer_ur: 'خواتین ایام کی حالت میں نماز اور طواف کے علاوہ تمام حج کے کام کر سکتی ہیں۔',
    detailed_ruling_ur: 'اگر طوافِ زیارت کے دوران ایام آ جائیں تو پاک ہونے تک انتظار کرنا واجب ہے۔ اگر واپسی کی فلائٹ ہو اور بالکل ممکن نہ ہو تو خاص مفتی صاحب سے مسئلہ دریافت کریں۔'
  },
  {
    id: 'women-ihram-diff',
    category_en: 'Women Rules',
    category_ur: 'خواتین کا احرام',
    question_en: 'How is it different from men?',
    question_ur: 'خواتین اور مردوں کے احرام میں کیا فرق ہے؟',
    answer_en: 'Women wear their regular clothes. Men wear two unstitched sheets.',
    answer_ur: 'عورت کا احرام اس کے عام سلے ہوئے کپڑے ہیں۔ مرد صرف دو بغیر سلی چادریں استعمال کرتے ہیں۔',
    detailed_ruling_ur: 'خواتین کے لیے سر ڈھانپنا واجب ہے، لیکن چہرہ کھلا رہنا چاہیے۔ مردوں کے لیے سر ڈھانپنا منع ہے۔'
  },

  // --- Category: Penalties ---
  {
    id: 'fidya-fasting',
    category_en: 'Penalties',
    category_ur: 'جنایات اور دم',
    question_en: 'Alternatives to Dam?',
    question_ur: 'دم کے بدلے روزے؟',
    answer_en: 'Some minor mistakes can be atoned for with 3 fasts or Sadaqah.',
    answer_ur: 'کچھ چھوٹے مسائل میں دم کے بدلے 3 روزے رکھنے یا صدقہ دینے کی اجازت ہوتی ہے۔',
    detailed_ruling_ur: 'یہ مسئلہ پیچیدہ ہے، اس لیے کسی بڑی کوتاہی کی صورت میں مفتی صاحب سے اپنی صورتحال بتا کر مشورہ کرنا ضروری ہے۔'
  }
];
