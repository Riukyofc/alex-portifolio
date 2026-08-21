'use client'

import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="sobre" className="py-20 md:py-28 border-b border-[var(--edge)]">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho da seção */}
        <div className="flex items-center justify-between border-b-2 border-[var(--edge-heavy)] pb-3 mb-12 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--accent)] font-bold">{t('about.label')}</span>
            <span className="text-xs text-[var(--muted)]">/ /</span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--txt)]">
              {t('about.title')}
            </h2>
          </div>
          <span className="text-xs text-[var(--muted)] hidden sm:inline">PEER_REVIEW: APPROVED</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Coluna principal do texto (Abstract) */}
          <div className="lg:col-span-8 space-y-6 font-serif text-base sm:text-lg leading-relaxed text-[var(--txt)] text-left md:text-justify">
            <p className="first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:text-[var(--edge-heavy)]">
              {t('about.p1')}
            </p>
            <p>
              {t('about.p2')}
            </p>
            <p>
              {t('about.p3')}
            </p>

            {/* Bloco de Palavras-Chave (Keywords) */}
            <div className="pt-6 mt-8 border-t border-[var(--edge)] font-mono text-xs text-[var(--muted)] text-left">
              <span className="font-bold text-[var(--txt)] mr-2 uppercase tracking-wider">
                {t('about.keywords')}
              </span>
              <span className="text-[var(--txt)] leading-relaxed">{t('about.keywordsList')}</span>
            </div>
          </div>

          {/* Coluna lateral / Marginalia (Tufte Style) */}
          <div className="lg:col-span-4 space-y-5 font-mono text-xs border-t lg:border-t-0 lg:border-l border-[var(--edge)] pt-6 lg:pt-0 lg:pl-8">
            
            <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
              <div className="text-[10px] text-[var(--accent)] uppercase font-bold tracking-wider mb-1.5">
                // {t('side.research')}
              </div>
              <p className="text-[var(--txt)] leading-normal font-sans">
                {t('side.researchDesc')}
              </p>
            </div>

            <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
              <div className="text-[10px] text-[var(--accent)] uppercase font-bold tracking-wider mb-1.5">
                // {t('side.location')}
              </div>
              <p className="text-[var(--txt)] leading-normal font-sans">
                {t('side.locationVal')}
              </p>
            </div>

            <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
              <div className="text-[10px] text-[var(--accent)] uppercase font-bold tracking-wider mb-1.5">
                // {t('side.languages')}
              </div>
              <p className="text-[var(--txt)] leading-normal font-sans">
                {t('side.languagesVal')}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
