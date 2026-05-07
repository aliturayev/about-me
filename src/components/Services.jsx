import { motion as Motion } from 'framer-motion'
import { services } from '../data/portfolio'
import { theme } from '../theme'
import { RevealSection } from './RevealSection'
import { SectionHeader } from './SectionHeader'

export function Services({ t }) {
  return (
    <RevealSection id="services">
      <SectionHeader label={t.services.label} title={t.services.title} description={t.services.description} />

      <Motion.div
        className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.2 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11 } } }}
      >
        {services.map((service, index) => (
          <Motion.article
            key={service.id}
            className={`group rounded-3xl p-8 transition duration-500 will-change-transform hover:border-cyan-400/50 hover:shadow-cyan-500/20 dark:hover:border-cyan-300/50 ${theme.glassStrong}`}
            variants={{
              hidden: { opacity: 0, y: 32, scale: 0.96 },
              show: { opacity: 1, y: 0, scale: 1 },
            }}
            transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -12, rotate: index === 1 ? 1 : -1, scale: 1.02 }}
          >
            <div className={`mb-8 h-2 w-20 rounded-full bg-gradient-to-r ${service.accent} transition duration-300 group-hover:w-28`} />
            <h3 className={`text-2xl font-bold ${theme.textMain}`}>{t.services.cards[index].title}</h3>
            <p className={`mt-4 leading-7 ${theme.textSoft}`}>{t.services.cards[index].description}</p>
          </Motion.article>
        ))}
      </Motion.div>
    </RevealSection>
  )
}
