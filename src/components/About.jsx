import { motion as Motion } from 'framer-motion'
import { theme } from '../theme'
import { RevealSection } from './RevealSection'

export function About({ t }) {
  return (
    <RevealSection id="about">
      <Motion.div
        className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.28 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        <Motion.div
          className={`rounded-3xl p-8 will-change-transform ${theme.glass}`}
          variants={{ hidden: { opacity: 0, x: -34, scale: 0.97 }, show: { opacity: 1, x: 0, scale: 1 } }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`text-sm font-semibold uppercase tracking-[0.32em] ${theme.accentText}`}>{t.about.label}</p>
          <h2 className={`mt-4 text-3xl font-bold sm:text-4xl ${theme.textMain}`}>{t.about.title}</h2>
        </Motion.div>

        <Motion.div
          className={`rounded-3xl p-8 will-change-transform ${theme.glassStrong}`}
          variants={{ hidden: { opacity: 0, x: 34, scale: 0.97 }, show: { opacity: 1, x: 0, scale: 1 } }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className={`text-lg leading-9 ${theme.textSoft}`}>{t.about.description}</p>

          <Motion.div
            className="mt-8 grid gap-4 sm:grid-cols-3"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          >
            {t.about.points.map((item) => (
              <Motion.div
                key={item}
                className={`rounded-2xl border p-5 ${theme.borderAccent} ${theme.accentSoft}`}
                variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <p className={`font-semibold ${theme.textMain}`}>{item}</p>
              </Motion.div>
            ))}
          </Motion.div>
        </Motion.div>
      </Motion.div>
    </RevealSection>
  )
}
