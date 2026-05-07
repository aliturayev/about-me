import { motion as Motion } from 'framer-motion'
import { theme } from '../theme'

export function SectionHeader({ label, title, description }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <Motion.p
        className={`mb-3 text-sm font-semibold uppercase tracking-[0.32em] ${theme.accentText}`}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.5 }}
      >
        {label}
      </Motion.p>
      <Motion.h2
        className={`text-3xl font-bold sm:text-4xl lg:text-5xl ${theme.textMain}`}
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.58, delay: 0.08 }}
      >
        {title}
      </Motion.h2>
      <Motion.p
        className={`mt-5 text-base leading-8 ${theme.textSoft}`}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.7 }}
        transition={{ duration: 0.58, delay: 0.16 }}
      >
        {description}
      </Motion.p>
    </div>
  )
}
