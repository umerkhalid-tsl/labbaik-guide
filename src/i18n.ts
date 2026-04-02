import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "app_name": "Labbaik",
      "home": "Home",
      "guide": "Guide",
      "duas": "Duas",
      "masail": "Masail",
      "quiz": "Quiz",
      "language_toggle": "اردو",
      "welcome": "Assalamu Alaikum",
      "prepare_journey": "Prepare for your sacred journey",
      "next_step": "Your Next Step",
      "progress": "Overall Progress",
      "start_training": "Start Training",
      "continue": "Continue",
      "completed": "Completed"
    }
  },
  ur: {
    translation: {
      "app_name": "لبیک",
      "home": "ہوم",
      "guide": "رہنما",
      "duas": "دعائیں",
      "masail": "مسائل",
      "quiz": "کوئز",
      "language_toggle": "English",
      "welcome": "اسلام علیکم",
      "prepare_journey": "اپنے مقدس سفر کی تیاری کریں",
      "next_step": "آپ کا اگلا قدم",
      "progress": "مجموعی پیش رفت",
      "start_training": "تربیت شروع کریں",
      "continue": "جاری رکھیں",
      "completed": "مکمل"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ur', // Pakistani users default to Urdu
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
