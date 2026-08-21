'use client'

import { useLanguage, type Locale } from '@/lib/i18n/LanguageContext'

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage()

  const languages: { id: Locale; label: string }[] = [
    { id: 'pt', label: 'PT' },
    { id: 'en', label: 'EN' },
    { id: 'fr', label: 'FR' },
  ]

  return (
    <div className="flex items-center gap-1 font-mono text-xs bg-[var(--raised)] border border-[var(--edge)] px-1 py-0.5 rounded">
      {languages.map((lang, index) => {
        const isActive = locale === lang.id
        return (
          <div key={lang.id} className="flex items-center">
            <button
              onClick={() => setLocale(lang.id)}
              className={`px-1.5 py-0.5 text-[11px] font-semibold transition-all rounded ${
                isActive
                  ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-txt)] shadow-sm'
                  : 'text-[var(--muted)] hover:text-[var(--txt)] hover:bg-[var(--edge)]/40'
              }`}
              aria-label={`Mudar idioma para ${lang.label}`}
              aria-pressed={isActive}
            >
              {lang.label}
            </button>
            {index < languages.length - 1 && (
              <span className="text-[var(--edge)] text-[10px] select-none">/</span>
            )}
          </div>
        )
      })}
    </div>
  )
}
