import { motion as Motion } from 'framer-motion'

export function IntroLoader() {
  return (
    <Motion.div
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-slate-950"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, visibility: 'hidden' }}
      transition={{ duration: 0.72, delay: 1.1, ease: 'easeInOut' }}
    >
      <Motion.div
        className="relative grid h-24 w-24 place-items-center rounded-3xl border border-cyan-300/25 bg-white/10 shadow-2xl shadow-cyan-500/25"
        initial={{ scale: 0.86, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      >
        <Motion.div
          className="absolute inset-0 rounded-3xl bg-gradient-to-br from-emerald-300 via-cyan-400 to-rose-400 opacity-25 blur-xl"
          animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.32, 0.18] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <Motion.div
          className="relative grid h-14 w-14 place-items-center rounded-2xl border border-cyan-300/30 border-t-cyan-300"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <span className="absolute text-lg font-black text-white">M</span>
      </Motion.div>
    </Motion.div>
  )
}
