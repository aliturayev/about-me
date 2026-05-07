const shared = {
  accentText: 'text-cyan-400 dark:text-cyan-300',
  accentSoft: 'bg-cyan-400/10 dark:bg-cyan-300/10',
  borderAccent: 'border-cyan-400/25 dark:border-cyan-300/25',
  buttonGradient: 'bg-gradient-to-r from-emerald-300 via-cyan-400 to-rose-400',
}

export const theme = {
  page: [
    'min-h-screen overflow-hidden scroll-smooth transition-colors duration-500',
    'bg-slate-50 text-slate-900 selection:bg-cyan-300 selection:text-slate-950',
    'dark:bg-slate-950 dark:text-slate-100',
  ].join(' '),
  background: [
    'fixed inset-0 -z-10 transition-opacity duration-500',
    'bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.16),transparent_30%),radial-gradient(circle_at_top_right,rgba(244,114,182,0.12),transparent_34%),linear-gradient(135deg,#f8fafc_0%,#eef7f8_45%,#fff7fb_100%)]',
    'dark:bg-[radial-gradient(circle_at_top_left,rgba(45,212,191,0.13),transparent_32%),radial-gradient(circle_at_top_right,rgba(251,113,133,0.12),transparent_34%),linear-gradient(135deg,#020617_0%,#07141a_48%,#180916_100%)]',
  ].join(' '),
  grid: [
    'fixed inset-0 -z-10 bg-[linear-gradient(rgba(15,23,42,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.055)_1px,transparent_1px)] bg-[size:72px_72px]',
    'dark:bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)]',
  ].join(' '),
  nav: [
    'border-slate-200/80 bg-white/82 text-slate-900 shadow-[0_18px_55px_rgba(14,116,144,0.14)] backdrop-blur-2xl backdrop-saturate-150',
    'dark:border-cyan-300/25 dark:bg-[#07111f]/92 dark:text-white dark:shadow-[0_22px_70px_rgba(34,211,238,0.18)]',
  ].join(' '),
  glass: [
    'border border-white/70 bg-white/70 shadow-2xl shadow-cyan-900/10 backdrop-blur-2xl',
    'dark:border-white/10 dark:bg-white/10 dark:shadow-slate-950/30',
  ].join(' '),
  glassStrong: [
    'border border-slate-200/80 bg-white/85 shadow-2xl shadow-blue-900/10 backdrop-blur-2xl',
    'dark:border-white/10 dark:bg-slate-950/55 dark:shadow-violet-950/30',
  ].join(' '),
  textMain: 'text-slate-950 dark:text-white',
  textSoft: 'text-slate-600 dark:text-slate-300',
  textMuted: 'text-slate-500 dark:text-slate-400',
  input: [
    'border border-slate-200/90 bg-white/80 text-slate-950 outline-none placeholder:text-slate-400 transition',
    'focus:border-cyan-400 focus:bg-white',
    'dark:border-white/10 dark:bg-white/10 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-300/70 dark:focus:bg-white/15',
  ].join(' '),
  ...shared,
}
