import { useEffect, useState } from 'react'

export function useLanguageMode() {
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language') || 'uz')

  useEffect(() => {
    localStorage.setItem('portfolio-language', language)
    document.documentElement.lang = language
  }, [language])

  return { language, setLanguage }
}
