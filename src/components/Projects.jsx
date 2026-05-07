import { motion as Motion } from 'framer-motion'
import { projects } from '../data/portfolio'
import { theme } from '../theme'
import { MagneticButton } from './MagneticButton'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'
import { TiltCard } from './TiltCard'

export function Projects({ t }) {
  return (
    <RevealSection id="projects">
      <SectionHeader label={t.projects.label} title={t.projects.title} description={t.projects.description} />

      <Motion.div
        className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.18 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
      >
        {projects.map((project, index) => (
          <TiltCard
            key={`project-${index + 1}`}
            className={`group relative overflow-hidden rounded-3xl p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50 dark:hover:border-cyan-300/50 ${theme.glass}`}
            variants={{
              hidden: { opacity: 0, y: 34, scale: 0.96 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-300 via-cyan-300 to-rose-300 opacity-80" />
            <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-400/10 text-xl font-black text-cyan-500 shadow-lg shadow-cyan-900/10 transition duration-300 group-hover:scale-110 dark:border-cyan-300/25 dark:bg-cyan-300/10 dark:text-cyan-200">
              0{index + 1}
            </div>

            <h3 className={`text-2xl font-bold ${theme.textMain}`}>
              {t.projects.cards[index].title || t.projects.emptyTitle}
            </h3>
            <p className={`mt-4 min-h-24 text-sm leading-7 ${theme.textSoft}`}>
              {t.projects.cards[index].description || t.projects.emptyDescription}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {(project.stack.length ? project.stack : t.projects.emptyStack).map((tech) => (
                <span key={tech} className={`rounded-full border px-3 py-1 text-xs font-semibold ${theme.borderAccent} ${theme.accentSoft} ${theme.accentText}`}>
                  {tech}
                </span>
              ))}
            </div>

            <MagneticButton
              as="a"
              href={project.link}
              className="mt-7 inline-flex cursor-pointer rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition duration-300 hover:bg-cyan-400 hover:text-slate-950 dark:bg-white/10 dark:hover:bg-cyan-300"
            >
              {t.projects.live}
            </MagneticButton>
          </TiltCard>
        ))}
      </Motion.div>
    </RevealSection>
  )
}
