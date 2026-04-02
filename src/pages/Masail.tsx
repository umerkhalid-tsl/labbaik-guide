import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, HelpCircle, ChevronRight, AlertCircle, Quote, CheckCircle2 } from 'lucide-react'
import { masail } from '../data/masail'
import type { Masala } from '../data/masail'
import { cn } from '../lib/utils'

const MasalaCard = ({ masala, isUrdu }: { masala: Masala, isUrdu: boolean }) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div 
      layout
      className="bg-white rounded-[2.5rem] border border-emerald/5 shadow-sm card-shadow overflow-hidden group"
    >
      <div 
        className="p-8 cursor-pointer flex items-center gap-6" 
        onClick={() => setExpanded(!expanded)}
      >
        <div className="w-14 h-14 rounded-2xl bg-emerald/5 flex items-center justify-center text-emerald flex-shrink-0 group-hover:scale-110 transition-transform">
          <HelpCircle size={24} strokeWidth={1.5} />
        </div>
        <div className="flex-1 space-y-1">
          <div className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
            {isUrdu ? masala.category_ur : masala.category_en}
          </div>
          <h3 className={cn("text-xl font-bold text-gray-800 leading-tight pt-1", isUrdu ? "font-urdu text-2xl" : "tracking-tight")}>
            {isUrdu ? masala.question_ur : masala.question_en}
          </h3>
        </div>
        <div className={cn("w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 transition-all", expanded ? "rotate-90 bg-emerald/10 text-emerald" : "")}>
          <ChevronRight size={18} />
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-50"
          >
            <div className="p-8 space-y-6">
              <div className="flex gap-4">
                 <div className="w-1.5 h-auto bg-emerald/30 rounded-full flex-shrink-0" />
                 <p className={cn("text-gray-600 font-medium leading-relaxed", isUrdu ? "font-urdu text-xl" : "text-base")}>
                   {isUrdu ? masala.answer_ur : masala.answer_en}
                 </p>
              </div>

              {masala.penalty_en && (
                <div className="p-5 bg-orange-50/50 border border-orange-100 rounded-[1.5rem] flex gap-4 shadow-inner">
                  <AlertCircle className="text-orange-500 flex-shrink-0" size={20} />
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">
                      {isUrdu ? 'کفارہ / دم' : 'Penalty (Fidya/Dam)'}
                    </span>
                    <p className={cn("text-sm text-orange-700 font-bold leading-tight", isUrdu ? "font-urdu text-base" : "")}>
                      {isUrdu ? masala.penalty_ur : masala.penalty_en}
                    </p>
                  </div>
                </div>
              )}

              {(isUrdu ? masala.detailed_ruling_ur : masala.detailed_ruling_en) && (
                <div className="p-6 bg-emerald/[0.03] border border-emerald/10 rounded-[1.5rem] space-y-2">
                  <span className="text-[10px] font-black text-emerald/60 uppercase tracking-[0.2em]">
                    {isUrdu ? 'مزید تفصیل' : 'Detailed Ruling'}
                  </span>
                  <p className={cn("text-sm text-gray-700 leading-relaxed", isUrdu ? "font-urdu text-[17px] leading-relaxed" : "")}>
                    {isUrdu ? masala.detailed_ruling_ur : masala.detailed_ruling_en}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const Masail = () => {
  const { t, i18n } = useTranslation()
  const [search, setSearch] = useState('')
  const isUrdu = i18n.language === 'ur'

  const filteredMasail = masail.filter(m => 
    m.question_en.toLowerCase().includes(search.toLowerCase()) || 
    m.question_ur.includes(search) ||
    m.category_en.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="px-6 pb-24 space-y-10">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 px-1 pt-6 text-center">
          <h2 className={cn("text-2xl font-bold text-emerald leading-tight", isUrdu ? "font-urdu text-4xl" : "text-3xl tracking-tight")}>
            {t('masail')}
          </h2>
          <p className={cn("text-gray-400 text-sm font-medium", isUrdu ? "font-urdu text-base" : "")}>
            {isUrdu ? 'عام مسائل اور ان کے مستند حل۔' : 'Common rulings and authentic solutions.'}
          </p>
        </div>

        <div className="relative max-w-sm mx-auto w-full">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder={isUrdu ? "مسئلہ تلاش کریں..." : "Search rulings..."}
            className={cn(
              "w-full pl-14 pr-6 py-4.5 bg-white border border-emerald/5 rounded-[1.5rem] shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald/10 focus:border-emerald/20 font-medium transition-all text-sm card-shadow",
              isUrdu ? "font-urdu text-base" : ""
            )}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-6">
        {filteredMasail.map((masala) => (
          <MasalaCard key={masala.id} masala={masala} isUrdu={isUrdu} />
        ))}
        
        {filteredMasail.length === 0 && (
          <div className="text-center py-24 bg-white rounded-[2.5rem] border border-emerald/5 card-shadow flex flex-col items-center">
             <HelpCircle size={56} className="text-emerald/5 mb-6 animate-pulse" strokeWidth={1} />
             <p className={cn("text-gray-500 font-bold text-sm uppercase tracking-widest px-8", isUrdu ? "font-urdu text-base tracking-normal" : "")}>
                {isUrdu ? "تلاش کے مطابق کوئی مسئلہ نہیں ملا۔" : "No rulings found matching your search."}
             </p>
          </div>
        )}
      </div>

      <div className="pt-4">
        <div className="bg-emerald/90 rounded-[2.5rem] p-10 text-white flex flex-col gap-4 relative overflow-hidden shadow-2xl shadow-emerald/20">
          <Quote className="absolute -top-6 -right-6 w-32 h-32 text-white/10 rotate-12" />
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
            <CheckCircle2 size={24} className="text-gold" />
          </div>
          <div className="space-y-2 relative z-10">
            <h4 className={cn("font-black uppercase tracking-[0.2em] text-[10px] opacity-70", isUrdu ? "font-sans" : "")}>
              Authentic Guidance
            </h4>
            <p className={cn("text-base font-medium leading-relaxed", isUrdu ? "font-urdu text-xl" : "")}>
              {isUrdu 
                ? 'تمام مسائل مستند حنفی فقہ کی کتب سے لیے گئے ہیں۔ پیچیدہ صورتحال میں کسی مستند مفتی صاحب سے رجوع کریں۔' 
                : 'All rulings are based on authentic Hanafi Fiqh sources. For complex personal situations, please consult with a qualified Mufti.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Masail
