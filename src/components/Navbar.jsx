import { motion as Motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navItems } from '../data/portfolio'
import { languages } from '../data/translations'
import { theme } from '../theme'
import { scrollToSection } from '../utils/scroll'
import { ThemeToggle } from './ThemeToggle'

export function Navbar({ activeSection, isDark, language, onChangeLanguage, onToggleTheme, t }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const navShape = isOpen ? 'rounded-[30px]' : 'rounded-full'
  const navSurface = isScrolled
    ? theme.nav
    : 'border-slate-200/80 bg-white/78 text-slate-900 shadow-[0_18px_55px_rgba(14,116,144,0.12)] backdrop-blur-2xl backdrop-saturate-150 dark:border-cyan-300/25 dark:bg-[#07111f]/90 dark:text-white dark:shadow-[0_22px_70px_rgba(34,211,238,0.16)]'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (target) => {
    scrollToSection(target)
    setIsOpen(false)
  }

  return (
    <Motion.header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5"
      initial={{ y: -112, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 30, mass: 0.8 }}
    >
      <Motion.nav
        className={`relative mx-auto max-w-7xl overflow-hidden border px-4 py-3 transition-all duration-500 before:pointer-events-none before:absolute before:inset-x-10 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-cyan-200/90 before:to-transparent after:pointer-events-none after:absolute after:inset-x-8 after:bottom-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-cyan-300/65 after:to-transparent dark:before:via-cyan-200/45 dark:after:via-cyan-300/70 ${navSurface} ${navShape}`}
        layout
      >
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="group flex cursor-pointer items-center gap-3"
            aria-label="Go to home"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-emerald-300 via-cyan-400 to-rose-400 text-sm font-black text-slate-950 shadow-xl shadow-cyan-500/25 ring-1 ring-white/80 transition-transform duration-300 group-hover:scale-105 dark:ring-white/15">
              M
            </span>
            <span className="text-lg font-bold text-slate-950 dark:text-white">Murodali</span>
          </button>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item, index) => (
              <Motion.button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition duration-300 hover:bg-cyan-50 hover:text-cyan-700 hover:shadow-lg hover:shadow-cyan-900/8 dark:hover:bg-cyan-300/12 dark:hover:text-cyan-100 ${
                  activeSection === item.target
                    ? 'bg-cyan-100 text-cyan-700 shadow-lg shadow-cyan-900/10 ring-1 ring-cyan-200 dark:bg-cyan-300/16 dark:text-cyan-100 dark:ring-cyan-300/25'
                    : 'text-slate-600 dark:text-slate-200'
                }`}
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                {t.nav[index]}
                <Motion.span
                  className={`absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-cyan-300 to-violet-500 transition-transform duration-300 ${
                    activeSection === item.target ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  layoutId={activeSection === item.target ? 'active-nav-line' : undefined}
                />
              </Motion.button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden rounded-full border border-slate-200/80 bg-white/80 p-1 shadow-lg shadow-cyan-900/8 backdrop-blur-xl dark:border-cyan-300/20 dark:bg-slate-900/80 dark:shadow-none sm:flex">
              {languages.map((item) => (
                <Motion.button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  className={`cursor-pointer rounded-lg px-2.5 py-2 text-xs font-bold transition ${
                    language === item.code
                      ? 'bg-cyan-400 text-slate-950 dark:bg-cyan-300'
                      : 'text-slate-600 hover:bg-cyan-400/10 hover:text-cyan-600 dark:text-slate-200 dark:hover:bg-cyan-300/10 dark:hover:text-cyan-100'
                  }`}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                >
                  {item.label}
                </Motion.button>
              ))}
            </div>

            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

            <Motion.button
              type="button"
              onClick={() => setIsOpen((current) => !current)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-slate-200/80 bg-white/80 text-slate-900 shadow-lg shadow-cyan-900/10 backdrop-blur-xl transition hover:border-cyan-400/60 hover:bg-cyan-400/10 dark:border-cyan-300/20 dark:bg-slate-900/80 dark:text-white md:hidden"
              aria-label="Toggle navigation"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
            >
              <span className="text-xl leading-none">{isOpen ? 'x' : '='}</span>
            </Motion.button>
          </div>
        </div>

        {isOpen && (
          <div className="mt-4 grid gap-2 border-t border-slate-200/70 pt-4 dark:border-white/10 md:hidden">
            <div className="mb-2 grid grid-cols-3 gap-2 sm:hidden">
              {languages.map((item) => (
                <Motion.button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  className={`cursor-pointer rounded-xl px-3 py-2 text-xs font-bold transition ${
                    language === item.code
                      ? 'bg-cyan-400 text-slate-950 dark:bg-cyan-300'
                      : `${theme.textSoft} hover:bg-cyan-400/10 hover:text-cyan-500 dark:hover:text-cyan-200`
                  }`}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {item.label}
                </Motion.button>
              ))}
            </div>

            {navItems.map((item, index) => (
              <Motion.button
                key={item.target}
                type="button"
                onClick={() => handleNavClick(item.target)}
                className={`cursor-pointer rounded-xl px-4 py-3 text-left text-sm font-medium transition hover:bg-cyan-400/10 hover:text-cyan-500 dark:hover:text-cyan-200 ${
                  activeSection === item.target
                    ? 'bg-cyan-400/15 text-cyan-500 dark:text-cyan-200'
                    : theme.textSoft
                }`}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                {t.nav[index]}
              </Motion.button>
            ))}
          </div>
        )}
      </Motion.nav>
    </Motion.header>
  )
}
