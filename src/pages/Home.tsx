import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { GraduationCap, ChevronRight, Sparkles, BookOpen, Heart, HelpCircle } from 'lucide-react'
import { useProgress } from '../hooks/useProgress'
import { modules } from '../data/modules'
import { cn } from '../lib/utils'
import { useNavigate } from 'react-router-dom'
import { KaabaLogo } from '../components/KaabaLogo'

const Home = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { completedSteps, getOverallProgress } = useProgress()
  
  const totalSteps = modules.reduce((acc, mod) => acc + mod.steps.length, 0)
  const progressPercent = getOverallProgress(totalSteps)
  const isUrdu = i18n.language === 'ur'

  // Find the first incomplete step
  const nextStep = modules
    .flatMap(m => m.steps)
    .find(s => !completedSteps.includes(s.id))

  const quickLinks = [
    { id: 'guide', icon: <BookOpen />, path: '/guide', color: 'bg-emerald/10 text-emerald' },
    { id: 'duas', icon: <Heart />, path: '/duas', color: 'bg-rose-50 text-rose-500' },
    { id: 'masail', icon: <HelpCircle />, path: '/masail', color: 'bg-amber-50 text-amber-600' }
  ]

  return (
    <div className="px-6 pb-12 space-y-10">
      {/* Welcome & Hero Section */}
      <section className="relative pt-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden bg-emerald text-white rounded-[2.5rem] p-8 shadow-2xl shadow-emerald/20"
        >
          <div className="relative z-10 flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-2">
               <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-md">
                 <Sparkles size={14} className="text-gold" />
               </div>
               <span className={cn("text-[10px] font-black uppercase tracking-[0.2em] opacity-70", isUrdu ? "font-sans" : "")}>
                 Current Status
               </span>
            </div>
            
            <h2 className={cn("text-3xl font-bold leading-tight", isUrdu ? "font-urdu text-4xl leading-snug" : "tracking-tight")}>
              {t('prepare_journey')}
            </h2>
            
            <p className={cn("text-emerald-100/80 text-sm max-w-[200px] mt-2", isUrdu ? "font-urdu text-base leading-relaxed" : "")}>
              {isUrdu ? 'آپ کی تربیت کے لیے مکمل رہنمائی۔' : 'Your comprehensive guide for the sacred trip.'}
            </p>
          </div>
          
          {/* Abstract elements */}
          <div className="absolute top-0 right-0 w-36 h-36 -mr-12 -mt-12 rotate-12 group-hover:rotate-0 transition-all duration-1000 opacity-[0.08]">
            <KaabaLogo variant="white" />
          </div>
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gold/30 rounded-full blur-2xl opacity-50" />
        </motion.div>
      </section>

      {/* Progress & Quick Stats */}
      <section className="space-y-4">
        <div className="bg-white rounded-[2.5rem] p-7 border border-emerald/5 card-shadow">
          <div className="flex items-end justify-between mb-6">
            <div className="space-y-1">
              <h3 className={cn("font-bold text-gray-800 text-lg", isUrdu ? "font-urdu leading-tight" : "")}>
                {t('progress')}
              </h3>
              <p className={cn("text-xs text-gray-400 font-medium", isUrdu ? "font-urdu leading-tight" : "")}>
                {completedSteps.length} of {totalSteps} modules completed
              </p>
            </div>
            <div className="text-3xl font-black text-emerald pr-1">
              {progressPercent}<span className="text-sm opacity-30">%</span>
            </div>
          </div>
          
          <div className="h-4 w-full bg-gray-50 rounded-2xl overflow-hidden p-1 shadow-inner">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              className="h-full bg-gradient-to-r from-emerald to-emerald-700 rounded-xl shadow-lg shadow-emerald/10"
              transition={{ duration: 1.2, ease: "circOut" }}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {quickLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => navigate(link.path)}
              className={cn(
                "aspect-square rounded-3xl flex flex-col items-center justify-center gap-3 transition-all active:scale-90 card-shadow border border-emerald/5 bg-white group",
              )}
            >
              <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center transition-colors group-hover:bg-white", link.color)}>
                {link.icon}
              </div>
              <span className={cn("text-[10px] font-black uppercase tracking-widest text-gray-400 group-hover:text-emerald", isUrdu ? "font-urdu text-[11px] leading-tight" : "")}>
                {t(link.id)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Next Step Section */}
      {nextStep && (
        <section className="space-y-4 pt-2">
          <div className="flex justify-between items-center px-2">
            <h3 className={cn("font-black text-gray-400 text-[10px] tracking-[0.2em] uppercase", isUrdu ? "font-urdu text-sm tracking-normal" : "")}>
              {t('next_step')}
            </h3>
            <Sparkles size={14} className="text-gold animate-pulse" />
          </div>
          
          <button 
            onClick={() => navigate('/guide')}
            className="w-full text-left bg-white rounded-[2.5rem] p-7 border border-emerald/5 shadow-sm hover:border-emerald/20 transition-all group relative overflow-hidden active:scale-[0.98]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16 blur-2xl group-hover:bg-gold/10 transition-colors" />
            
            <div className="flex items-center gap-6 relative z-10">
              <div className="w-16 h-16 rounded-[1.5rem] bg-gold/10 flex items-center justify-center text-gold shadow-lg shadow-gold/5 group-hover:scale-110 transition-transform">
                <GraduationCap size={32} strokeWidth={1.5} />
              </div>
              <div className="flex-1 space-y-1">
                <h4 className={cn("font-bold text-gray-800 text-xl leading-tight", isUrdu ? "font-urdu text-2xl leading-none" : "")}>
                  {isUrdu ? nextStep.title_ur : nextStep.title_en}
                </h4>
                <p className={cn("text-sm text-gray-400 font-medium leading-relaxed max-w-[180px]", isUrdu ? "font-urdu text-[15px] leading-tight pt-1" : "")}>
                  {isUrdu ? nextStep.description_ur : nextStep.description_en}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald text-white flex items-center justify-center shadow-lg shadow-emerald/20 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all">
                <ChevronRight size={20} />
              </div>
            </div>
          </button>
        </section>
      )}
    </div>
  )
}

export default Home
