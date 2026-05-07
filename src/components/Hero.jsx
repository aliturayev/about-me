import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { MagneticButton } from './MagneticButton'
import { theme } from '../theme'
import { scrollToSection } from '../utils/scroll'

export function Hero({ t }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const titleY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 26])

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen overflow-hidden px-5 pb-20 pt-36 sm:px-8 lg:px-12">
      <Motion.div
        className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ y: [0, -18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Motion.div
        className="absolute right-0 top-32 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"
        animate={{ y: [0, 22, 0], x: [0, -12, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <Motion.div
        className="absolute bottom-10 left-0 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl"
        animate={{ y: [0, -14, 0], x: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[calc(100vh-10rem)] lg:grid-cols-[1.08fr_0.92fr]">
        <Motion.div className="max-w-3xl will-change-transform" style={{ y: titleY }}>
          <Motion.div
            className={`mb-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-sm font-medium shadow-lg backdrop-blur-xl ${theme.borderAccent} ${theme.accentSoft} ${theme.accentText}`}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.15 }}
          >
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(103,232,249,0.9)]" />
            {t.hero.badge}
          </Motion.div>

          <Motion.h1
            className={`text-5xl font-black leading-tight sm:text-6xl lg:text-7xl ${theme.textMain}`}
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            Murodali
            <span className="block bg-gradient-to-r from-emerald-300 via-cyan-400 to-rose-400 bg-clip-text text-transparent">
              {t.hero.title}
            </span>
          </Motion.h1>

          <Motion.p
            className={`mt-7 max-w-2xl text-lg leading-9 ${theme.textSoft}`}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.64, delay: 0.42 }}
          >
            {t.hero.intro}
          </Motion.p>

          <Motion.div
            className="mt-9 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.55 }}
          >
            <MagneticButton
              type="button"
              onClick={() => scrollToSection('contact')}
              className={`cursor-pointer rounded-full px-7 py-4 text-sm font-bold text-white shadow-2xl shadow-cyan-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-400/40 ${theme.buttonGradient}`}
            >
              {t.hero.primary}
            </MagneticButton>
            <MagneticButton
              type="button"
              onClick={() => scrollToSection('projects')}
              className="cursor-pointer rounded-full border border-slate-200/80 bg-white/70 px-7 py-4 text-sm font-bold text-slate-900 shadow-xl shadow-cyan-900/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:bg-cyan-400/10 dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:border-cyan-300/60"
            >
              {t.hero.secondary}
            </MagneticButton>
          </Motion.div>
        </Motion.div>

        <Motion.div className="relative mx-auto w-full max-w-md will-change-transform" style={{ y: cardY, scale: cardScale }}>
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/40 via-blue-600/25 to-violet-600/35 blur-2xl" />
          <Motion.div
            className={`relative overflow-hidden rounded-[2rem] p-6 ${theme.glass}`}
            initial={{ opacity: 0, y: 36, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.78, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
          >
            <Motion.div
              className="absolute -right-16 -top-16 h-40 w-40 rounded-full border border-emerald-300/30"
              style={{ rotate: orbitRotate }}
            />
            <Motion.div
              className="absolute -bottom-20 left-10 h-44 w-44 rounded-full border border-rose-300/25"
              style={{ rotate: orbitRotate }}
            />
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className={`text-sm ${theme.textMuted}`}>{t.hero.cockpitLabel}</p>
                <p className={`text-xl font-bold ${theme.textMain}`}>{t.hero.cockpitTitle}</p>
              </div>
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-cyan-300 to-violet-500 shadow-lg shadow-cyan-500/30" />
            </div>

            <div className="space-y-4">
              {t.hero.metrics.map((item, index) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 transition duration-300 hover:translate-x-1 hover:border-cyan-400/40 dark:border-white/10 dark:bg-slate-950/40 dark:hover:border-cyan-300/40"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className={`font-semibold ${theme.textMain}`}>{item}</span>
                    <span className={theme.accentText}>{94 + index * 2}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-300 via-cyan-300 to-rose-300" style={{ width: `${94 + index * 2}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {['React', 'Vite', 'Tailwind'].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200/80 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                  <p className={`text-sm font-bold ${theme.accentText}`}>{item}</p>
                </div>
              ))}
            </div>
          </Motion.div>
        </Motion.div>
      </div>
    </section>
  )
}
