import { motion as Motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { CursorGlow } from './components/CursorGlow'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { IntroLoader } from './components/IntroLoader'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { Skills } from './components/Skills'
import { translations } from './data/translations'
import { useActiveSection } from './hooks/useActiveSection'
import { useLanguageMode } from './hooks/useLanguageMode'
import { usePointerParallax } from './hooks/usePointerParallax'
import { useThemeMode } from './hooks/useThemeMode'
import { theme } from './theme'

const sectionIds = ['home', 'about', 'skills', 'projects', 'services', 'contact']

function App() {
  const activeSection = useActiveSection(sectionIds)
  const pointer = usePointerParallax()
  const { scrollYProgress } = useScroll()
  const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.2 })
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, -160])
  const gridY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const { language, setLanguage } = useLanguageMode()
  const { isDark, toggleTheme } = useThemeMode()
  const t = translations[language] || translations.uz
  const year = new Date().getFullYear()

  return (
    <main className={theme.page}>
      <IntroLoader />
      <CursorGlow />
      <Motion.div
        className="fixed left-0 top-0 z-[90] h-1 w-full origin-left bg-gradient-to-r from-emerald-300 via-cyan-300 to-rose-300 shadow-[0_0_24px_rgba(45,212,191,0.35)]"
        style={{ scaleX: progressScale }}
      />
      <Motion.div
        className={theme.background}
        style={{
          x: pointer.x * 14,
          y: backgroundY,
          scale: 1.04,
        }}
      />
      <Motion.div
        className="pointer-events-none fixed left-[8%] top-[18%] -z-10 h-48 w-48 rounded-full bg-emerald-300/10 blur-3xl will-change-transform dark:bg-emerald-300/8"
        style={{
          x: pointer.x * -28,
          y: pointer.y * 18,
        }}
      />
      <Motion.div
        className="pointer-events-none fixed bottom-[14%] right-[10%] -z-10 h-56 w-56 rounded-full bg-rose-300/10 blur-3xl will-change-transform dark:bg-rose-400/10"
        style={{
          x: pointer.x * 22,
          y: pointer.y * -16,
        }}
      />
      <Motion.div
        className={theme.grid}
        style={{
          x: pointer.x * -8,
          y: gridY,
        }}
      />

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        language={language}
        onChangeLanguage={setLanguage}
        onToggleTheme={toggleTheme}
        t={t}
      />
      <Hero t={t} />
      <About t={t} />
      <Skills t={t} />
      <Projects t={t} />
      <Services t={t} />
      <Contact t={t} />
      <Footer t={t} year={year} />
    </main>
  )
}

export default App
