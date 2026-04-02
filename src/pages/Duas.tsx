import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Heart, Play, Pause, Bookmark, Share2 } from 'lucide-react'
import { duas } from '../data/duas'
import type { Dua } from '../data/duas'
import { cn } from '../lib/utils'

const DuaCard = ({ dua, isUrdu }: { dua: Dua, isUrdu: boolean }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (dua.audio) {
      const audioObj = new Audio(dua.audio)
      audioObj.onended = () => setIsPlaying(false)
      setAudio(audioObj)
      return () => {
        audioObj.pause()
        audioObj.src = ''
      }
    }
  }, [dua.audio])

  const toggleAudio = () => {
    if (!audio) {
      // Fallback: If no audio file, we could use speech synthesis or just alert
      if ('speechSynthesis' in window && dua.arabic) {
        if (isPlaying) {
          window.speechSynthesis.cancel()
          setIsPlaying(false)
        } else {
          const utterance = new SpeechSynthesisUtterance(dua.arabic)
          utterance.lang = 'ar-SA'
          utterance.onend = () => setIsPlaying(false)
          window.speechSynthesis.speak(utterance)
          setIsPlaying(true)
        }
      }
      return
    }

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(console.error)
    }
    setIsPlaying(!isPlaying)
  }

  const handleShare = async () => {
    const shareData = {
      title: isUrdu ? dua.title_ur : dua.title_en,
      text: `${isUrdu ? dua.title_ur : dua.title_en}\n\n${dua.arabic}\n\n${isUrdu ? dua.translation_ur : dua.translation_en}`,
      url: window.location.href
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(`${shareData.text}\n\n${shareData.url}`)
        alert(isUrdu ? 'متن کاپی کر لیا گیا ہے' : 'Text copied to clipboard')
      }
    } catch (err) {
      console.error('Error sharing:', err)
    }
  }

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-[2.5rem] p-8 border border-emerald/5 shadow-sm card-shadow space-y-6"
    >
      <div className="flex justify-between items-center">
        <div className="px-4 py-1.5 bg-emerald/5 rounded-full border border-emerald/10 text-[10px] font-black text-emerald uppercase tracking-[0.2em]">
          {dua.category}
        </div>
        <button 
          onClick={() => setIsBookmarked(!isBookmarked)}
          className={cn("w-10 h-10 rounded-full flex items-center justify-center transition-all bg-gray-50 text-gray-300 hover:text-emerald hover:bg-emerald/5", isBookmarked ? "text-emerald bg-emerald/5 shadow-sm" : "")}
        >
          <Bookmark size={18} fill={isBookmarked ? "currentColor" : "none"} strokeWidth={2.5} />
        </button>
      </div>

      <h3 className={cn("text-2xl font-bold text-gray-800 leading-tight", isUrdu ? "font-urdu mb-2 text-3xl" : "tracking-tight")}>
        {isUrdu ? dua.title_ur : dua.title_en}
      </h3>

      <div className="bg-emerald/5 rounded-[2rem] p-7 border border-emerald/10 shadow-inner">
        <p className="text-2xl md:text-3xl font-arabic text-emerald text-center leading-loose" dir="rtl">
          {dua.arabic}
        </p>
      </div>

      <div className="space-y-3 px-1">
        <div className="flex gap-4">
          <div className="w-1.5 h-auto bg-gold/40 rounded-full flex-shrink-0" />
          <p className={cn("text-base text-gray-500 font-medium italic leading-relaxed", isUrdu ? "font-urdu text-lg not-italic text-gray-600" : "")}>
            {isUrdu ? dua.translation_ur : (dua.translation_en || dua.translation_ur)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <button 
          onClick={toggleAudio}
          className="flex items-center gap-3 px-8 py-3.5 bg-emerald text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl shadow-xl shadow-emerald/20 hover:scale-105 transition-all active:scale-95"
        >
          {isPlaying ? <Pause size={16} fill="white" /> : <Play size={16} fill="white" />}
          <span className={cn(isUrdu ? "font-urdu text-sm tracking-normal" : "")}>Audio</span>
        </button>
        
        <div className="flex gap-2">
           <button 
            onClick={handleShare}
            className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 hover:text-emerald hover:bg-emerald/5 transition-all flex items-center justify-center"
           >
            <Share2 size={20} strokeWidth={2} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}

const Duas = () => {
  const { t, i18n } = useTranslation()
  const [search, setSearch] = useState('')
  const isUrdu = i18n.language === 'ur'

  const filteredDuas = duas.filter(d => 
    d.title_en.toLowerCase().includes(search.toLowerCase()) || 
    d.title_ur.includes(search) ||
    d.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="px-6 pb-24 space-y-8">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 px-1 pt-6 text-center">
          <h2 className={cn("text-2xl font-bold text-emerald", isUrdu ? "font-urdu text-4xl" : "text-3xl tracking-tight")}>
            {t('duas')}
          </h2>
          <p className={cn("text-gray-400 text-sm font-medium", isUrdu ? "font-urdu text-base" : "")}>
            {isUrdu ? 'آفاقی برکات اور دعاؤں کا ذخیرہ۔' : 'Sacred invocations for your journey.'}
          </p>
        </div>

        <div className="relative max-w-sm mx-auto w-full">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder={isUrdu ? "دعا تلاش کریں..." : "Search sacred prayers..."}
            className={cn(
              "w-full pl-14 pr-6 py-4.5 bg-white border border-emerald/5 rounded-[1.5rem] shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald/10 focus:border-emerald/20 font-medium transition-all text-sm card-shadow",
              isUrdu ? "font-urdu text-base" : ""
            )}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-8">
        <AnimatePresence mode="popLayout">
          {filteredDuas.map((dua) => (
            <DuaCard key={dua.id} dua={dua} isUrdu={isUrdu} />
          ))}
        </AnimatePresence>
        
        {filteredDuas.length === 0 && (
          <div className="text-center py-24 bg-white rounded-[2.5rem] border border-emerald/5 card-shadow">
            <Heart size={56} className="mx-auto text-emerald/5 mb-6 animate-pulse" strokeWidth={1} />
            <p className={cn("text-gray-400 font-bold text-sm uppercase tracking-widest", isUrdu ? "font-urdu text-base tracking-normal" : "")}>
              {isUrdu ? "کوئی دعا نہیں ملی۔" : "No prayers found."}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Duas
