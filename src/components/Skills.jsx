import { motion as Motion } from 'framer-motion'
import { skills } from '../data/portfolio'
import { theme } from '../theme'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

export function Skills({ t }) {
  return (
    <RevealSection id="skills">
      <SectionHeader label={t.skills.label} title={t.skills.title} description={t.skills.description} />

      <Motion.div
        className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.18 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
      >
        {skills.map((skill, index) => (
          <Motion.article
            key={skill.name}
            className={`group rounded-3xl p-6 transition duration-500 will-change-transform hover:border-cyan-400/50 hover:bg-cyan-400/5 hover:shadow-cyan-500/20 dark:hover:border-cyan-300/50 ${theme.glass}`}
            variants={{
              hidden: { opacity: 0, y: 26, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -12, rotate: index % 2 === 0 ? 1.5 : -1.5, scale: 1.025 }}
          >
            <div
              className={`mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${skill.tone} text-lg font-black text-slate-950 shadow-lg transition duration-300 group-hover:scale-110`}
            >
              {skill.short}
            </div>
            <h3 className={`text-xl font-bold ${theme.textMain}`}>{skill.name}</h3>
            <p className={`mt-3 text-sm leading-6 ${theme.textSoft}`}>{t.skills.details[index] || skill.detail}</p>
          </Motion.article>
        ))}
      </Motion.div>
    </RevealSection>
  )
}
