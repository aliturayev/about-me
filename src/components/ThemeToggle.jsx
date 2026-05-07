import { motion as Motion } from 'framer-motion'

function SunIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20 14.4A7.7 7.7 0 0 1 9.6 4a8.5 8.5 0 1 0 10.4 10.4Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  )
}

export function ThemeToggle({ isDark, onToggle }) {
  return (
    <Motion.button
      type="button"
      onClick={onToggle}
      className="relative h-10 w-16 cursor-pointer overflow-hidden rounded-full border border-slate-200/80 bg-gradient-to-r from-emerald-100 via-white to-rose-100 p-1 text-slate-900 shadow-lg shadow-cyan-900/10 transition-colors duration-500 hover:border-cyan-400/60 dark:border-white/10 dark:from-slate-900 dark:via-cyan-950 dark:to-rose-950 dark:text-white dark:shadow-cyan-950/30"
      aria-label="Toggle dark and light mode"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
    >
      <Motion.span
        className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(34,211,238,0.35),transparent_34%),radial-gradient(circle_at_75%_70%,rgba(139,92,246,0.3),transparent_36%)]"
        animate={{ opacity: isDark ? 0.75 : 0.45 }}
        transition={{ duration: 0.35 }}
      />
      <Motion.span
        className="relative z-10 grid h-8 w-8 place-items-center rounded-full bg-white text-cyan-500 shadow-md shadow-cyan-900/20 dark:bg-slate-950 dark:text-cyan-200 dark:shadow-cyan-300/20"
        animate={{
          x: isDark ? 24 : 0,
          rotate: isDark ? 180 : 0,
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      >
        <Motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ opacity: 0, scale: 0.45, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.45, rotate: 90 }}
          transition={{ duration: 0.24 }}
        >
          {isDark ? <MoonIcon /> : <SunIcon />}
        </Motion.span>
      </Motion.span>
    </Motion.button>
  )
}
