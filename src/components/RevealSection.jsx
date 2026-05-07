import { motion as Motion } from 'framer-motion'

export function RevealSection({ id, className = '', children }) {
  return (
    <Motion.section
      id={id}
      className={`scroll-mt-24 px-5 py-20 will-change-transform sm:px-8 lg:px-12 ${className}`}
      initial={{ opacity: 0, y: 64, scale: 0.98, filter: 'blur(10px)' }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: false, amount: 0.18, margin: '-8% 0px -8% 0px' }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Motion.section>
  )
}
