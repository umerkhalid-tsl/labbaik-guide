import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Home as HomeIcon, BookOpen, Heart, HelpCircle, GraduationCap } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from './lib/utils'

import Home from './pages/Home'
import Guide from './pages/Guide'
import Duas from './pages/Duas'
import Masail from './pages/Masail'
import Quiz from './pages/Quiz'
import { KaabaLogo } from './components/KaabaLogo'

function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const { t, i18n } = useTranslation()

  const tabs = [
    { id: 'home', path: '/', icon: HomeIcon, label: t('home') },
    { id: 'guide', path: '/guide', icon: BookOpen, label: t('guide') },
    { id: 'duas', path: '/duas', icon: Heart, label: t('duas') },
    { id: 'masail', path: '/masail', icon: HelpCircle, label: t('masail') },
    { id: 'quiz', path: '/quiz', icon: GraduationCap, label: t('quiz') },
  ]

  return (
    <nav className="fixed bottom-6 left-6 right-6 max-w-lg mx-auto nav-island rounded-3xl p-2 flex justify-between items-center z-50 shadow-2xl shadow-emerald/10">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path
        return (
          <button
            key={tab.id}
            onClick={() => navigate(tab.path)}
            className={cn(
              "relative flex flex-col items-center justify-center py-2 px-1 flex-1 transition-all duration-500 rounded-2xl overflow-hidden",
              isActive ? "text-emerald" : "text-gray-400"
            )}
          >
            {isActive && (
              <motion.div 
                layoutId="nav-pill"
                className="absolute inset-0 bg-emerald/5 rounded-2xl"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <tab.icon 
              size={18} 
              strokeWidth={isActive ? 2.5 : 2} 
              className={cn("relative z-10 transition-transform duration-300", isActive ? "scale-110" : "scale-100")} 
            />
            <span className={cn(
              "relative z-10 text-[9px] font-bold uppercase tracking-[0.1em] mt-1",
              i18n.language === 'ur' ? "font-urdu text-[11px] leading-tight mb-0.5 tracking-normal" : ""
            )}>
              {tab.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}

function Header() {
  const { i18n, t } = useTranslation()
  
  const toggleLanguage = () => {
    const nextLng = i18n.language === 'en' ? 'ur' : 'en'
    i18n.changeLanguage(nextLng)
  }

  useEffect(() => {
    document.documentElement.lang = i18n.language
    document.documentElement.dir = i18n.language === 'ur' ? 'rtl' : 'ltr'
  }, [i18n.language])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-20 bg-ivory/80 backdrop-blur-md flex items-center justify-between px-6 z-50 border-b border-gray-100/50">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 p-1 rounded-xl bg-emerald/90 flex items-center justify-center shadow-xl shadow-emerald/20 transition-transform active:scale-95">
            <KaabaLogo variant="white" />
          </div>
          <div className="flex flex-col">
            <h1 className={cn(
              "text-lg font-bold text-emerald leading-tight",
              i18n.language === 'ur' ? "font-urdu text-xl mt-1" : "font-sans tracking-tight"
            )}>
              {t('app_name')}
            </h1>
            <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-gold/60 -mt-0.5">
              Companion
            </span>
          </div>
        </div>
        <button 
          onClick={toggleLanguage}
          className={cn(
            "h-9 px-4 rounded-xl border border-emerald/10 text-[10px] font-black uppercase tracking-widest text-emerald bg-white shadow-sm hover:shadow-md transition-all active:scale-95",
            i18n.language === 'ur' ? "font-sans" : "font-urdu text-[12px] pt-1"
          )}
        >
          {t('language_toggle')}
        </button>
      </header>
      {/* Offline Mode Indicator */}
      {!navigator.onLine && (
        <div className="fixed top-20 left-0 right-0 px-4 py-1 bg-gray-900/90 text-white text-[10px] text-center font-bold uppercase tracking-[0.2em] z-[49] backdrop-blur-sm">
          Offline Mode
        </div>
      )}
    </>
  )
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation()
  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full"
    >
      {children}
    </motion.div>
  )
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-mesh font-sans selection:bg-emerald/10 overflow-x-hidden">
        <Header />
        <main className="pt-20 pb-32 max-w-lg mx-auto min-h-screen px-4">
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/guide" element={<PageWrapper><Guide /></PageWrapper>} />
            <Route path="/duas" element={<PageWrapper><Duas /></PageWrapper>} />
            <Route path="/masail" element={<PageWrapper><Masail /></PageWrapper>} />
            <Route path="/quiz" element={<PageWrapper><Quiz /></PageWrapper>} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </Router>
  )
}

export default App
