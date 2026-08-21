'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import translations from './translations'

export type Locale = 'pt' | 'en' | 'fr'

const LanguageContext = createContext<{
  locale: Locale
  setLocale: (l: Locale) => void
  t: (key: string) => string
}>({
  locale: 'pt',
  setLocale: () => {},
  t: (key) => key,
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('pt')

  useEffect(() => {
    const saved = localStorage.getItem('riuky-lang') as Locale
    if (saved === 'pt' || saved === 'en' || saved === 'fr') {
      setLocaleState(saved)
    }
  }, [])

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l)
    localStorage.setItem('riuky-lang', l)
  }, [])

  const t = useCallback(
    (key: string) => {
      return translations[locale]?.[key] || translations['pt']?.[key] || key
    },
    [locale]
  )

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
