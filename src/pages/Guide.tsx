import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ChevronRight, Heart, GraduationCap } from 'lucide-react'
import { modules } from '../data/modules'
import type { Step, Dua } from '../data/modules'
import { useProgress } from '../hooks/useProgress'
import { cn } from '../lib/utils'

const StepCard = ({ step, isUrdu, isCompleted, onToggle }: { 
  step: Step, 
  isUrdu: boolean, 
  isCompleted: boolean,
  onToggle: () => void 
}) => {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div 
      layout
      className={cn(
        "bg-white rounded-[2.5rem] border transition-all duration-500 overflow-hidden group",
        isCompleted ? "border-emerald/20 bg-emerald/[0.01]" : "border-emerald/5 card-shadow"
      )}
    >
      <div className="p-8 flex items-start gap-6">
        <button 
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 flex-shrink-0 shadow-lg shadow-emerald/5 active:scale-90",
            isCompleted ? "bg-emerald text-white" : "bg-gray-50 text-gray-300 border border-gray-100 hover:border-emerald/20 hover:text-emerald"
          )}
        >
          <CheckCircle2 size={28} strokeWidth={isCompleted ? 2.5 : 1.5} />
        </button>

        <div className="flex-1 cursor-pointer" onClick={() => setExpanded(!expanded)}>
          <div className="flex items-center gap-2 mb-1">
             <div className="text-[10px] font-black text-gold/60 uppercase tracking-[0.2em]">Step details</div>
          </div>
          <h3 className={cn(
            "text-2xl font-bold text-gray-800 leading-tight transition-colors group-hover:text-emerald",
            isUrdu ? "font-urdu text-3xl leading-snug" : "tracking-tight"
          )}>
            {isUrdu ? step.title_ur : step.title_en}
          </h3>
          <p className={cn("text-gray-400 font-medium text-sm mt-1 max-w-[200px]", isUrdu ? "font-urdu text-base leading-tight" : "")}>
            {isUrdu ? step.description_ur : step.description_en}
          </p>
        </div>

        <button 
          onClick={() => setExpanded(!expanded)}
          className={cn("w-10 h-10 rounded-full flex items-center justify-center bg-gray-50 text-gray-300 transition-all", expanded ? "rotate-90 bg-emerald/10 text-emerald" : "")}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-50"
          >
            <div className="p-8 space-y-8 bg-gray-50/[0.02]">
              {/* Detailed Content */}
              {((isUrdu ? step.details_ur : step.details_en) || []).length > 0 && (
                <div className="space-y-4">
                  {((isUrdu ? step.details_ur : step.details_en) || []).map((detail, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-1.5 h-auto bg-emerald/30 rounded-full flex-shrink-0" />
                      <p className={cn("text-gray-600 font-medium leading-relaxed", isUrdu ? "font-urdu text-xl" : "text-base")}>
                        {detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Tasks List */}
              {step.tasks && step.tasks.length > 0 && (
                <div className="space-y-3">
                  <h4 className={cn("text-xs font-black uppercase tracking-[0.2em] text-emerald/60 px-1", isUrdu ? "font-urdu text-base tracking-normal" : "")}>
                    Action Items
                  </h4>
                  <div className="grid gap-3">
                    {step.tasks.map((task, idx) => {
                      const text = typeof task === 'string' ? task : (isUrdu ? task.ur : task.en)
                      return (
                        <div key={idx} className="p-4 bg-white border border-emerald/5 rounded-2xl flex items-center gap-4 shadow-sm">
                           <div className="w-2 h-2 rounded-full bg-gold" />
                           <p className={cn("text-sm font-bold text-gray-700", isUrdu ? "font-urdu leading-tight pt-1" : "")}>{text}</p>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Duas Section - Modern Styled */}
              {step.duas && step.duas.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 px-1">
                    <Heart className="text-rose-500" size={16} fill="currentColor" />
                    <h4 className={cn("text-xs font-black uppercase tracking-[0.2em] text-rose-500", isUrdu ? "font-urdu text-base tracking-normal" : "")}>
                      Prescribed Duas
                    </h4>
                  </div>
                  {step.duas.map((dua: Dua, idx: number) => (
                    <div key={idx} className="p-8 bg-emerald/5 border border-emerald/10 rounded-[2rem] space-y-6 shadow-inner">
                      <p className="text-3xl font-arabic text-emerald text-center leading-loose" dir="rtl">
                        {dua.ar}
                      </p>
                      <div className="flex gap-4 border-t border-emerald/10 pt-6">
                        <div className="w-1.5 h-auto bg-gold/40 rounded-full flex-shrink-0" />
                        <p className={cn("text-gray-600 font-medium italic leading-relaxed", isUrdu ? "font-urdu text-xl not-italic" : "text-base")}>
                          {isUrdu ? dua.ur : dua.en}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

const Guide = () => {
  const { t, i18n } = useTranslation()
  const [activeTab, setActiveTab] = useState<'hajj' | 'umrah' | 'madina'>('umrah')
  const { completedSteps, toggleStep } = useProgress()
  const isUrdu = i18n.language === 'ur'

  const filteredModules = modules.filter(m => {
    if (activeTab === 'umrah') return m.id.startsWith('umrah')
    if (activeTab === 'hajj') return m.id.startsWith('hajj')
    if (activeTab === 'madina') return m.id.startsWith('madina')
    return false
  })

  const tabs = [
    { id: 'umrah', label: isUrdu ? 'عمرہ' : 'Umrah', icon: <Heart size={16} /> },
    { id: 'hajj', label: isUrdu ? 'حج' : 'Hajj', icon: <GraduationCap size={16} /> },
    { id: 'madina', label: isUrdu ? 'مدینہ' : 'Madina', icon: <div className="w-2 h-2 rounded-full bg-emerald" /> }
  ]

  return (
    <div className="px-6 pb-24 space-y-10">
      <div className="flex flex-col gap-6 pt-6 sticky top-20 bg-ivory/80 backdrop-blur-md z-40 pb-4 -mx-6 px-6 border-b border-gray-100/50">
        <div className="flex flex-col gap-1 text-center">
           <h2 className={cn("text-2xl font-bold text-emerald", isUrdu ? "font-urdu text-4xl" : "text-3xl tracking-tight")}>
            {t('guide')}
           </h2>
           <p className={cn("text-gray-400 text-sm font-medium", isUrdu ? "font-urdu text-base" : "")}>
             {isUrdu ? 'مناسک کی مکمل اور آسان رہنمائی۔' : 'Step-by-step ritual guidance.'}
           </p>
        </div>

        <div className="bg-white p-1.5 rounded-[1.5rem] border border-emerald/5 shadow-sm nav-island flex gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "relative flex-1 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-500 overflow-hidden flex items-center justify-center gap-2",
                activeTab === tab.id ? "text-white shadow-lg shadow-emerald/10" : "text-gray-400 hover:bg-gray-50"
              )}
            >
              {activeTab === tab.id && (
                <motion.div 
                  layoutId="active-tab-bg"
                  className="absolute inset-0 bg-emerald"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{tab.icon}</span>
              <span className={cn("relative z-10", isUrdu ? "font-urdu text-xs tracking-normal mt-0.5" : "")}>
                {tab.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {filteredModules.map((module) => (
          <div key={module.id} className="space-y-6">
            <div className="flex items-center gap-4 px-2">
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold font-black text-xs shadow-inner">
                {module.phase}
              </div>
              <h3 className={cn("text-xl font-bold text-gray-800 leading-tight", isUrdu ? "font-urdu text-2xl" : "tracking-tight")}>
                {isUrdu ? module.title_ur : module.title_en}
              </h3>
              <div className="flex-1 h-px bg-gradient-to-r from-gray-50 up-to-transparent" />
            </div>

            <div className="space-y-6">
              {module.steps.map((step) => (
                <StepCard 
                  key={step.id} 
                  step={step} 
                  isUrdu={isUrdu} 
                  isCompleted={completedSteps.includes(step.id)}
                  onToggle={() => toggleStep(step.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Guide
