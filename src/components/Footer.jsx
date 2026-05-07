import { theme } from '../theme'

export function Footer({ t, year }) {
  return (
    <footer className={`border-t border-slate-200/80 px-5 py-8 text-center text-sm dark:border-white/10 ${theme.textMuted}`}>
      © {year} Murodali. {t.footer}
    </footer>
  )
}
