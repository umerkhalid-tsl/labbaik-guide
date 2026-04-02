export interface Dua {
  ar: string;
  ur: string;
  en?: string;
}

export interface Step {
  id: string;
  title_en: string;
  title_ur: string;
  description_en: string;
  description_ur: string;
  tasks?: (string | { en: string, ur: string })[];
  details_en?: string[];
  details_ur?: string[];
  duas?: Dua[];
}

export interface Module {
  id: string;
  phase: number;
  title_en: string;
  title_ur: string;
  steps: Step[];
}

export const umrahModules: Module[] = [
  {
    id: 'umrah-ihram-phase',
    phase: 1,
    title_en: 'Ihram & Miqat',
    title_ur: 'احرام اور میقات',
    steps: [
      {
        id: 'u-miqat',
        title_en: 'Reaching Miqat',
        title_ur: 'میقات پر پہچنا',
        description_en: 'Boundaries where Ihram is mandatory.',
        description_ur: 'وہ حدود جہاں سے احرام کے بغیر گزرنا جائز نہیں۔',
        details_ur: [
          'پاکستان سے جانے والوں کے لیے "یلملم" میقات ہے۔',
          'مدینہ سے مکہ جانے والوں کے لیے "ذوالحلیفہ" (بیرِ علی) میقات ہے۔',
          'ہوائی جہاز میں میقات آنے سے پہلے ہی احرام باندھ لینا چاہیے۔'
        ],
        details_en: [
          'Miqat for Pakistanis is Yalamlam.',
          'Miqat from Madina is Dhul Hulaifah.',
          'Dress in Ihram before the flight reaches these boundaries.'
        ]
      },
      {
        id: 'u-niyyah',
        title_en: 'The Intention (Niyyah)',
        title_ur: 'عمرہ کی نیت',
        description_en: 'Formalizing your spiritual intent.',
        description_ur: 'دل میں عمرہ کا پکا ارادہ کرنا۔',
        duas: [
          {
            ar: 'اللَّهُمَّ إِنِّي أُرِيدُ الْعُمْرَةَ فَيَسِّرْهَا لِي وَتَقَبَّلْهَا مِنِّي',
            ur: 'اے اللہ! میں عمرہ کی نیت کرتا ہوں، پس اسے میرے لیے آسان فرما اور اسے میری طرف سے قبول فرما۔',
            en: 'O Allah, I intend to perform Umrah, so make it easy for me and accept it from me.'
          }
        ],
        tasks: [
          { en: 'Make Niyyah after 2 Rakah Sunnah', ur: 'دو رکعت نفل کے بعد نیت کریں' },
          { en: 'Recite Talbiyah', ur: 'تلبیہ پکارنا شروع کریں' }
        ]
      },
      {
        id: 'u-talbiyah',
        title_en: 'The Talbiyah',
        title_ur: 'تلبیہ (لبیک)',
        description_en: 'The anthem of the pilgrim.',
        description_ur: 'احرام باندھنے کے بعد بلند آواز سے پکارنا۔',
        duas: [
          {
            ar: 'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لاَ شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لاَ شَرِیکَ لَكَ',
            ur: 'میں حاضر ہوں اے اللہ میں حاضر ہوں، تیرا کوئی شریک نہیں، تمام تعریفیں اور نعمتیں تیرے لیے ہیں اور بادشاہی بھی، تیرا کوئی شریک نہیں۔',
            en: 'Here I am, O Allah, here I am. Here I am, You have no partner, here I am. Verily all praise and blessings are Yours, and all sovereignty.'
          }
        ],
        details_ur: [
          'مرد بلند آواز سے اور خواتین آہستہ آواز میں پڑھیں۔',
          'نیت اور تلبیہ کے بعد احرام کی پابندیاں شروع ہو جاتی ہیں۔'
        ]
      }
    ]
  },
  {
    id: 'umrah-makkah-phase',
    phase: 2,
    title_en: 'Tawaf & Sa\'i',
    title_ur: 'طواف اور سعی',
    steps: [
      {
        id: 'u-tawaf',
        title_en: 'Tawaf al-Umrah',
        title_ur: 'طوافِ عمرہ',
        description_en: '7 circuits around the Holy Kaaba.',
        description_ur: 'حجرِ اسود سے شروع کر کے کعبہ کے 7 چکر لگانا۔',
        duas: [
          {
            ar: 'بِسْمِ اللَّهِ اللَّهُ أَكْبَرُ وَلِلَّهِ الْحَمْدُ',
            ur: 'اللہ کے نام سے، اللہ سب سے بڑا ہے اور تمام تعریفیں اللہ کے لیے ہیں۔ (حجرِ اسود پر اشارہ کرتے وقت)',
            en: 'In the name of Allah, Allah is the Greatest, and praise be to Allah.'
          },
          {
            ar: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
            ur: 'اے ہمارے رب! ہمیں دنیا میں بھی بھلائی عطا فرما اور آخرت میں بھی، اور ہمیں آگ کے عذاب سے بچا۔ (رکنِ یمانی اور حجرِ اسود کے درمیان)',
            en: 'Our Lord, give us in this world that which is good and in the Hereafter that which is good and protect us from the punishment of the Fire.'
          }
        ],
        details_ur: [
          'پہلے تین چکروں میں مردوں کے لیے "رمل" (شانہ ہلا کر تیز چلنا) سنت ہے۔',
          'طواف کے دوران داہنا کندھا کھلا رکھنا (اضطباغ) بھی سنت ہے۔'
        ]
      },
      {
        id: 'u-sai',
        title_en: 'Sa\'i (Safa & Marwa)',
        title_ur: 'سعی (صفا و مروہ)',
        description_en: 'The walk between the two hills.',
        description_ur: 'صفا اور مروہ کے درمیان 7 چکر۔',
        duas: [
          {
            ar: 'إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ',
            ur: 'بیشک صفا اور مروہ اللہ کی نشانیوں میں سے ہیں۔ (صفا پر چڑھتے وقت)',
            en: 'Indeed, as-Safa and al-Marwah are among the symbols of Allah.'
          },
          {
            ar: 'رَّبِّ اغْفِرْ وَارْحَمْ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
            ur: 'اے میرے رب! بخش دے اور رحم فرما، بیشک تو ہی سب سے زیادہ عزت والا اور کرم والا ہے۔ (سبز روشنوں کے درمیان)',
            en: 'My Lord, forgive and have mercy, for You are the Most Mighty and Most Generous.'
          }
        ]
      }
    ]
  }
];

export const hajjModules: Module[] = [
  {
    id: 'hajj-intro',
    phase: 1,
    title_en: 'Essentials & Niyyah',
    title_ur: 'ضروریات اور نیت',
    steps: [
      {
        id: 'h-types',
        title_en: 'Types of Hajj',
        title_ur: 'حج کی تین قسمیں',
        description_en: 'Ifrad, Qiran, and Tamattu.',
        description_ur: 'افراد، قرآن اور تمتع کی تفصیل۔',
        details_ur: [
          'حجِ افراد: صرف حج کی نیت کرنا (قربانی واجب نہیں)۔',
          'حجِ قرآن: ایک ہی احرام میں عمرہ اور حج دونوں کی نیت کرنا۔',
          'حجِ تمتع: پہلے عمرہ کرنا، پھر احرام کھول دینا اور 8 ذوالحجہ کو دوبارہ حج کا احرام باندھنا۔'
        ]
      },
      {
        id: 'h-niyyah',
        title_en: 'Hajj Intention (Tamattu)',
        title_ur: 'حج کی نیت (تمتع)',
        description_en: 'Niyyah for the Hajj pilgrimage.',
        description_ur: 'حج کی نیت کے الفاظ۔',
        duas: [
          {
            ar: 'اللَّهُمَّ إِنِّي أُرِيدُ الْحَجَّ فَيَسِّرْهُ لِي وَتَقَبَّلْهُ مِنِّي',
            ur: 'اے اللہ! میں حج کی نیت کرتا ہوں، پس اسے میرے لیے آسان فرما اور اسے میری طرف سے قبول فرما۔',
            en: 'O Allah, I intend to perform Hajj, so make it easy for me and accept it from me.'
          }
        ]
      },
      {
        id: 'h-faraid',
        title_en: 'Faraid & Wajibats',
        title_ur: 'فرائض اور واجبات',
        description_en: 'The essential pillars of Hajj.',
        description_ur: 'حج کے 3 فرائض اور 6 واجبات۔',
        details_ur: [
          'فرائض: 1. احرام 2. وقوفِ عرفات 3. طوافِ زیارت۔',
          'واجبات: 1. مزدلفہ ٹھہرنا 2. صفا مروہ سعی 3. رمی 4. قربانی 5. حلق 6. طوافِ وداع۔'
        ]
      }
    ]
  },
  {
    id: 'hajj-days',
    phase: 2,
    title_en: 'The Hajj Days',
    title_ur: 'حج کے ایام',
    steps: [
      {
        id: 'h-mina',
        title_en: '8th: Mina',
        title_ur: '8 ذوالحجہ: منیٰ',
        description_en: 'Departure to the tent city.',
        description_ur: 'مکہ سے احرام باندھ کر منیٰ روانگی۔',
        details_ur: [
          'وہاں ظہر، عصر، مغرب، عشاء اور اگلے دن کی فجر پڑھنا مسنون ہے۔'
        ]
      },
      {
        id: 'h-arafat',
        title_en: '9th: Arafat',
        title_ur: '9 ذوالحجہ: عرفات',
        description_en: 'The greatest day.',
        description_ur: 'حج کا عظیم ترین رکن۔ زوال سے مغرب تک یہاں قیام لازمی ہے۔',
        duas: [
          {
            ar: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
            ur: 'اللہ کے سوا کوئی معبود نہیں وہ اکیلا ہے، اس کا کوئی شریک نہیں، اسی کی بادشاہی ہے اور تمام تعریفیں اس کے لیے ہیں۔',
            en: 'There is no god but Allah alone, He has no partner, His is the sovereignty and His is the praise.'
          }
        ]
      },
      {
        id: 'h-muzdalifah',
        title_en: '9th Night: Muzdalifah',
        title_ur: '9 ذوالحجہ (رات): مزدلفہ',
        description_en: 'Night under the sky.',
        description_ur: 'مغرب اور عشاء ملا کر عشاء کے وقت مزدلفہ میں پڑھیں۔',
        details_ur: [
          'رمی کے لیے 49 یا 70 کنکریاں یہاں سے جمع کرنا مسنون ہے۔'
        ]
      }
    ]
  }
];

export const madinaModules: Module[] = [
  {
    id: 'madina-significance',
    phase: 1,
    title_en: 'Significance & Arrival',
    title_ur: 'فضیلت اور آمد',
    steps: [
      {
        id: 'm-virtue',
        title_en: 'Virtues of the Visit',
        title_ur: 'زیارت کی فضیلت',
        description_en: 'Intercession of the Prophet (ﷺ).',
        description_ur: 'مدینہ منورہ کی حاضری کی اہمیت۔',
        details_ur: [
          'حدیث: جس نے میری قبر کی زیارت کی، اس کے لیے میری شفاعت واجب ہو گئی۔',
          'مسجدِ نبوی میں ایک نماز کا ثواب 50 ہزار نمازوں کے برابر ہے۔'
        ]
      },
      {
        id: 'm-travel',
        title_en: 'Travel Etiquette',
        title_ur: 'سفر کے آداب',
        description_en: 'Approaching the city of light.',
        description_ur: 'نہایت عاجزی اور کثرت سے درود و سلام پڑھیں۔',
        details_ur: [
          'شہر میں داخل ہونے سے پہلے غسل کرنا اور صاف لباس پہننا مستحب ہے۔'
        ]
      }
    ]
  },
  {
    id: 'madina-rituals',
    phase: 2,
    title_en: 'Masjid an-Nabawi Protocol',
    title_ur: 'مسجدِ نبوی (ﷺ) کے آداب',
    steps: [
      {
        id: 'm-entry',
        title_en: 'Entering the Mosque',
        title_ur: 'دخولِ مسجد',
        description_en: 'Dua and etiquette.',
        description_ur: 'مسجد نبوی میں داخل ہونے کی دعا۔',
        duas: [
          {
            ar: 'بِسْمِ اللَّهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللَّهِ، اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
            ur: 'اللہ کے نام سے، اور درود و سلام ہو اللہ کے رسول (ﷺ) پر۔ اے اللہ! میرے لیے اپنی رحمت کے دروازے کھول دے۔'
          }
        ]
      },
      {
        id: 'm-rawdah-salaam',
        title_en: 'Salaam at the Rawdah',
        title_ur: 'روضہ رسول ﷺ پر سلام',
        description_en: 'Presenting your greetings.',
        description_ur: 'سنہری جالیوں کے سامنے ادب سے سلام عرض کرنا۔',
        duas: [
          {
            ar: 'السَّلَامُ عَلَيْكَ يَا رَسُولَ اللَّهِ',
            ur: 'سلام ہو آپ پر اے اللہ کے رسول (ﷺ)۔',
            en: 'Peace be upon you, O Messenger of Allah.'
          },
          {
            ar: 'السَّلَامُ عَلَيْكَ يَا أَبَا بَكْرٍ الصِّدِّيقِ',
            ur: 'سلام ہو آپ پر اے ابوبکر صدیق (رضی اللہ عنہ)۔'
          },
          {
            ar: 'السَّلَامُ عَلَيْكَ يَا عُمَرَ الْفَارُوقِ',
            ur: 'سلام ہو آپ پر اے عمر فاروق (رضی اللہ عنہ)۔'
          }
        ]
      },
      {
        id: 'm-riyadh',
        title_en: 'Riyadh-ul-Jannah',
        title_ur: 'ریاض الجنہ',
        description_en: 'Garden from Paradise.',
        description_ur: 'منبر اور روضہ مبارک کے درمیان کی جگہ۔',
        details_ur: [
          'یہاں نفل نماز اور دعا کی بہت فضیلت ہے۔ اس جگہ سبز قالین بچھے ہوتے ہیں۔'
        ]
      }
    ]
  },
  {
    id: 'madina-ziyarats',
    phase: 3,
    title_en: 'Historical Sites',
    title_ur: 'دیگر زیارتیں',
    steps: [
      {
        id: 'm-quba',
        title_en: 'Masjid Quba',
        title_ur: 'مسجدِ قبا',
        description_en: 'Reward of one Umrah.',
        description_ur: 'باوضو ہو کر یہاں 2 رکعت نفل پڑھنے کا ثواب ایک عمرہ کے برابر ہے۔'
      },
      {
        id: 'm-uhud',
        title_en: 'Mount Uhud',
        title_ur: 'جبلِ احد',
        description_en: 'The martyrs of Uhud.',
        description_ur: 'سید الشہداء حضرت حمزہ (رض) اور دیگر شہداء کی زیارت۔'
      },
      {
        id: 'm-baqi',
        title_en: 'Jannat-ul-Baqi',
        title_ur: 'جنت البقیع',
        description_en: 'The sacred cemetery.',
        description_ur: 'ہزاروں صحابہ کرام اور اہل بیت کی آرام گاہ۔'
      }
    ]
  }
];

export const modules = [...umrahModules, ...hajjModules, ...madinaModules];
