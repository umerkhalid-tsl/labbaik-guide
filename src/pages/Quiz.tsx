import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, ChevronRight, Trophy, RefreshCw, BookOpen, Map, HelpCircle } from 'lucide-react'
import { quizzes } from '../data/quiz'
import type { Question } from '../data/quiz'
import { cn } from '../lib/utils'

const QuizCard = ({ question, onAnswer, isUrdu }: { question: Question, onAnswer: (correct: boolean) => void, isUrdu: boolean }) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null)
  const isCorrect = selectedIdx === question.correctIndex

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="bg-white rounded-[2.5rem] p-8 border border-emerald/5 shadow-sm card-shadow space-y-8"
    >
      <div className="flex flex-col gap-2">
        <h3 className={cn("text-2xl font-bold text-gray-800 leading-tight", isUrdu ? "font-urdu mb-2 text-3xl" : "tracking-tight")}>
           {isUrdu ? question.text_ur : question.text_en}
        </h3>
      </div>

      <div className="space-y-4">
        {(isUrdu ? question.options_ur : question.options_en).map((option, idx) => {
          const isSelected = selectedIdx === idx
          const isCorrectOption = idx === question.correctIndex
          
          let btnClass = "bg-gray-50 border-gray-100 text-gray-700"
          if (selectedIdx !== null) {
            if (isCorrectOption) btnClass = "bg-emerald/10 border-emerald text-emerald shadow-lg shadow-emerald/10"
            else if (isSelected) btnClass = "bg-red-50 border-red-300 text-red-500"
            else btnClass = "opacity-40 grayscale"
          } else {
            btnClass = "hover:border-emerald/30 hover:bg-emerald/5 active:scale-95 transition-all shadow-sm"
          }

          return (
            <button
              key={idx}
              disabled={selectedIdx !== null}
              onClick={() => setSelectedIdx(idx)}
              className={cn(
                "w-full p-6 rounded-2xl border text-left font-bold flex items-center justify-between",
                btnClass,
                isUrdu ? "font-urdu text-xl leading-tight" : "text-base"
              )}
            >
              <span>{option}</span>
              {selectedIdx !== null && isCorrectOption && <CheckCircle2 size={22} />}
              {selectedIdx !== null && !isCorrectOption && isSelected && <XCircle size={22} />}
            </button>
          )
        })}
      </div>

      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            className="pt-8 border-t border-gray-50 space-y-6"
          >
            <div className={cn(
              "p-5 rounded-2xl bg-emerald/5 text-emerald font-bold border border-emerald/10 shadow-inner",
              isUrdu ? "font-urdu text-lg" : "text-sm"
            )}>
               {isCorrect ? (isUrdu ? "ماشاء اللہ! درست جواب۔" : "MashaAllah! Correct.") : (isUrdu ? "دوبارہ کوشش کریں!" : "Try Again next time!")}
            </div>
            
            <p className={cn("text-base text-gray-500 leading-relaxed", isUrdu ? "font-urdu text-lg" : "")}>
               {isUrdu ? question.explanation_ur : question.explanation_en}
            </p>

            <button 
              onClick={() => onAnswer(isCorrect)}
              className="w-full py-5 bg-emerald text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl shadow-xl shadow-emerald/20 flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all"
            >
              <span className={isUrdu ? "font-urdu text-sm tracking-normal mb-1" : ""}>{isUrdu ? 'اگلا سوال' : 'Next Question'}</span>
              <ChevronRight size={18} strokeWidth={3} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const Quiz = () => {
  const { i18n } = useTranslation()
  const [selectedModule, setSelectedModule] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)
  const isUrdu = i18n.language === 'ur'

  const filteredQuizzes = quizzes.filter(q => q.moduleId === selectedModule)

  const handleAnswer = (correct: boolean) => {
    if (correct) setScore(score + 1)
    
    if (currentIndex < filteredQuizzes.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setSelectedModule(null)
    setCurrentIndex(0)
    setScore(0)
    setShowResult(false)
  }

  const startQuiz = (moduleId: string) => {
    setSelectedModule(moduleId)
    setCurrentIndex(0)
    setScore(0)
    setShowResult(false)
  }

  const quizCategories = [
    { 
      id: 'umrah-basics', 
      title_en: 'Umrah Basics', 
      title_ur: 'عمرہ کے بنیادی ارکان', 
      desc_en: 'Fundamentals of Miqat and Ihram.',
      desc_ur: 'میقات اور احرام کے بنیادی قواعد۔',
      icon: <BookOpen className="text-emerald" size={28} />
    },
    { 
      id: 'hajj-journey', 
      title_en: 'Hajj Journey', 
      title_ur: 'حج کا سفر', 
      desc_en: 'The 5 days of Hajj sequence.',
      desc_ur: 'حج کے ایام اور ان کی ترتیب۔',
      icon: <Map className="text-blue-500" size={28} />
    },
    { 
      id: 'advanced-masail', 
      title_en: 'Advanced & Madina', 
      title_ur: 'فقہی مسائل اور مدینہ منورہ', 
      desc_en: 'Penalties and Madina visits.',
      desc_ur: 'جنایات، کفارہ اور مدینہ کے آداب۔',
      icon: <HelpCircle className="text-orange-500" size={28} />
    }
  ]

  return (
    <div className="px-6 pb-24 space-y-10 max-w-2xl mx-auto">
      {!selectedModule ? (
        <div className="space-y-10">
          <div className="flex flex-col gap-2 pt-6 text-center">
            <h2 className={cn("text-2xl font-bold text-emerald leading-tight", isUrdu ? "font-urdu text-4xl" : "text-3xl tracking-tight")}>
              {isUrdu ? 'علمی آزمائش' : 'Knowledge Center'}
            </h2>
            <p className={cn("text-gray-400 text-sm font-medium px-4", isUrdu ? "font-urdu text-base" : "")}>
              {isUrdu ? 'اپنی تیاری کو جانچنے کے لیے ایک کوئز منتخب کریں۔' : 'Select a quiz to test your preparation for the journey.'}
            </p>
          </div>

          <div className="space-y-4">
            {quizCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => startQuiz(cat.id)}
                className="w-full text-left bg-white p-8 rounded-[2.5rem] border border-emerald/5 shadow-sm hover:border-emerald/10 card-shadow flex items-center gap-6 hover:scale-[1.02] active:scale-95 transition-all group"
              >
                <div className="w-16 h-16 rounded-[1.5rem] bg-gray-50 flex items-center justify-center group-hover:bg-emerald/5 transition-colors shadow-inner">
                  {cat.icon}
                </div>
                <div className="flex-1 space-y-1">
                  <h3 className={cn("text-xl font-bold text-gray-800 leading-tight", isUrdu ? "font-urdu text-2xl leading-none" : "tracking-tight")}>
                    {isUrdu ? cat.title_ur : cat.title_en}
                  </h3>
                  <p className={cn("text-xs text-gray-400 font-bold uppercase tracking-widest", isUrdu ? "font-urdu text-[13px] tracking-normal pt-1" : "")}>
                    {isUrdu ? cat.desc_ur : cat.desc_en}
                  </p>
                </div>
                <ChevronRight className="text-emerald opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" size={24} strokeWidth={3} />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center px-2 pt-6">
            <button 
              onClick={() => setSelectedModule(null)}
              className={cn("bg-emerald/5 px-4 py-2 rounded-full text-emerald font-black text-[10px] uppercase tracking-widest hover:bg-emerald/10 transition-colors", isUrdu ? "font-urdu text-xs tracking-normal" : "")}
            >
              {isUrdu ? '← واپس' : '← Back'}
            </button>
            {!showResult && (
              <span className="text-emerald font-black text-[10px] uppercase tracking-[0.2em] bg-emerald/10 px-4 py-2 rounded-full">
                {currentIndex + 1} / {filteredQuizzes.length}
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {!showResult ? (
              <QuizCard 
                key={filteredQuizzes[currentIndex].id}
                question={filteredQuizzes[currentIndex]} 
                onAnswer={handleAnswer}
                isUrdu={isUrdu}
              />
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-[2.5rem] p-12 border border-emerald/5 shadow-2xl shadow-emerald/10 text-center space-y-8"
              >
                <div className="w-28 h-28 rounded-[2.5rem] bg-gold/10 mx-auto flex items-center justify-center text-gold shadow-lg shadow-gold/5 relative">
                  <Trophy size={56} strokeWidth={1.5} />
                  <div className="absolute inset-0 bg-gold/5 rounded-[2.5rem] animate-ping opacity-20" />
                </div>
                
                <div className="space-y-2">
                  <h3 className={cn("text-4xl font-bold text-gray-800 tracking-tight", isUrdu ? "font-urdu mb-2" : "")}>
                    MashaAllah!
                  </h3>
                  <div className="flex items-center justify-center gap-2">
                     <span className="text-4xl font-black text-emerald">{score}</span>
                     <span className="text-xl text-gray-300 font-medium">/</span>
                     <span className="text-xl text-gray-400 font-bold">{filteredQuizzes.length}</span>
                  </div>
                </div>
                
                <div className="bg-emerald/5 border border-emerald/10 rounded-[2rem] p-6">
                  <p className={cn("text-base text-gray-600 font-medium leading-relaxed", isUrdu ? "font-urdu text-xl" : "")}>
                    {score === filteredQuizzes.length 
                      ? (isUrdu ? "سبحان اللہ! آپ نے مکمل نمبر حاصل کیے۔" : "Perfect Score! You are fully Hajj-ready.") 
                      : (isUrdu ? "بہت عمدہ کوشش! مزید مطالعہ کر کے دوبارہ کوشش کریں۔" : "Great effort! Review the guide to improve your score.")}
                  </p>
                </div>

                <button 
                  onClick={resetQuiz}
                  className="w-full py-5 bg-emerald text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-[1.5rem] flex items-center justify-center gap-3 hover:scale-105 shadow-xl shadow-emerald/20 transition-all active:scale-95"
                >
                  <RefreshCw size={16} strokeWidth={3} />
                  <span className={isUrdu ? "font-urdu text-sm tracking-normal mb-1" : ""}>{isUrdu ? 'دوبارہ منتخب کریں' : 'Choose Another Quiz'}</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}

export default Quiz
