export function scrollToSection(target) {
  document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const nextUrl = target === 'home' ? window.location.pathname : `#${target}`
  window.history.replaceState(null, '', nextUrl)
}
