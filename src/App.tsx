import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { Home as HomeIcon, BookOpen, Heart, HelpCircle, GraduationCap, Download } from 'lucide-react'
import { cn } from './lib/utils'
import { KaabaLogo } from './components/KaabaLogo'
import Home from './pages/Home'
import Guide from './pages/Guide'
import Duas from './pages/Duas'
import Masail from './pages/Masail'
import Quiz from './pages/Quiz'

// PWA Install prompt event type
interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

function AppShell() {
  const { t, i18n } = useTranslation()
  const location = useLocation()
  const isUrdu = i18n.language === 'ur'

  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [isInstalled, setIsInstalled] = useState(false)
  const [showInstallBanner, setShowInstallBanner] = useState(false)

  // Capture the beforeinstallprompt event
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e as BeforeInstallPromptEvent)
      setShowInstallBanner(true)
    }
    window.addEventListener('beforeinstallprompt', handler)

    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true)
    }

    window.addEventListener('appinstalled', () => {
      setIsInstalled(true)
      setShowInstallBanner(false)
      setInstallPrompt(null)
    })

    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstall = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    const { outcome } = await installPrompt.userChoice
    if (outcome === 'accepted') {
      setInstallPrompt(null)
      setShowInstallBanner(false)
    }
  }

  const toggleLanguage = () => {
    i18n.changeLanguage(isUrdu ? 'en' : 'ur')
  }

  const navItems = [
    { path: '/', icon: <HomeIcon size={22} strokeWidth={1.8} />, label: t('home'), exact: true },
    { path: '/guide', icon: <BookOpen size={22} strokeWidth={1.8} />, label: t('guide') },
    { path: '/duas', icon: <Heart size={22} strokeWidth={1.8} />, label: t('duas') },
    { path: '/masail', icon: <HelpCircle size={22} strokeWidth={1.8} />, label: t('masail') },
    { path: '/quiz', icon: <GraduationCap size={22} strokeWidth={1.8} />, label: t('quiz') },
  ]

  return (
    <div className={cn('min-h-screen bg-ivory flex flex-col bg-mesh', isUrdu ? 'dir-rtl' : '')} dir={isUrdu ? 'rtl' : 'ltr'}>
      {/* Top Header */}
      <header className="sticky top-0 z-50 px-5 pt-safe">
        <div className="nav-island rounded-[2rem] px-5 py-3.5 flex items-center justify-between mt-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9">
              <KaabaLogo variant="primary" />
            </div>
            <span className={cn(
              'font-black text-emerald text-xl tracking-tight',
              isUrdu ? 'font-urdu text-2xl tracking-normal' : ''
            )}>
              {t('app_name')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* PWA Install Button - shown in header when banner is dismissed */}
            {installPrompt && !showInstallBanner && !isInstalled && (
              <button
                id="install-btn-header"
                onClick={handleInstall}
                className="flex items-center gap-1.5 px-3 py-2 bg-emerald text-white rounded-xl text-xs font-black active:scale-95 transition-transform shadow-lg shadow-emerald/20"
              >
                <Download size={14} />
                <span>Install</span>
              </button>
            )}

            {/* Language Toggle */}
            <button
              id="language-toggle-btn"
              onClick={toggleLanguage}
              className={cn(
                'px-4 py-2 rounded-xl text-xs font-black border border-emerald/10 text-emerald bg-emerald/5 hover:bg-emerald/10 transition-colors active:scale-95',
                isUrdu ? 'font-urdu text-sm' : ''
              )}
            >
              {t('language_toggle')}
            </button>
          </div>
        </div>
      </header>

      {/* PWA Install Banner */}
      <AnimatePresence>
        {showInstallBanner && installPrompt && !isInstalled && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-5 mt-3 z-40"
          >
            <div className="bg-emerald text-white rounded-[1.8rem] px-6 py-4 flex items-center gap-4 shadow-xl shadow-emerald/30">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Download size={20} />
              </div>
              <div className={cn('flex-1 min-w-0', isUrdu ? 'text-right' : '')}>
                <p className={cn('font-black text-sm leading-tight', isUrdu ? 'font-urdu text-base' : '')}>
                  {isUrdu ? 'ایپ انسٹال کریں' : 'Install Labbaik App'}
                </p>
                <p className={cn('text-white/70 text-xs mt-0.5', isUrdu ? 'font-urdu text-sm' : '')}>
                  {isUrdu ? 'آف لائن استعمال کے لیے' : 'For offline access anytime'}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  id="install-banner-btn"
                  onClick={handleInstall}
                  className="px-4 py-2 bg-white text-emerald rounded-xl font-black text-xs shadow-lg active:scale-95 transition-transform"
                >
                  {isUrdu ? 'انسٹال' : 'Install'}
                </button>
                <button
                  onClick={() => setShowInstallBanner(false)}
                  className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <main className="flex-1 overflow-y-auto pb-28 pt-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/guide" element={<Guide />} />
              <Route path="/duas" element={<Duas />} />
              <Route path="/masail" element={<Masail />} />
              <Route path="/quiz" element={<Quiz />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Bottom Navigation Island */}
      <nav className="fixed bottom-0 inset-x-0 z-50 px-5 pb-safe">
        <div className="nav-island rounded-[2rem] px-3 py-3 mb-3 flex flex-col items-center gap-2">
          <div className="w-full flex items-center justify-around">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.exact}
                id={`nav-${item.path.replace('/', '') || 'home'}`}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center gap-1.5 px-3 py-2 rounded-2xl transition-all duration-300 min-w-[52px]',
                    isActive ? 'text-white bg-emerald shadow-lg shadow-emerald/20' : 'text-gray-400 hover:text-emerald hover:bg-emerald/5'
                  )
                }
              >
                {item.icon}
                <span className={cn(
                  'text-[9px] font-black uppercase tracking-widest leading-none',
                  isUrdu ? 'font-urdu text-[10px] tracking-normal' : ''
                )}>
                  {item.label}
                </span>
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-2 opacity-30 text-[7px] font-black uppercase tracking-[0.2em] text-emerald pb-1">
            <span className="w-1 h-1 rounded-full bg-gold/50" />
            <span className="font-urdu text-[9px] tracking-normal pt-0.5">طالبِ دعا عمر</span>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}
