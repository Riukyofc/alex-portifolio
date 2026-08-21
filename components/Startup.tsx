'use client'

import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function Startup() {
  const { t } = useLanguage()

  const scopes = [
    t('startup.scope1'),
    t('startup.scope2'),
    t('startup.scope3'),
    t('startup.scope4'),
  ]

  return (
    <section id="startup" className="py-20 md:py-28 border-b border-[var(--edge)] bg-[var(--raised)]">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[var(--edge-heavy)] pb-3 mb-12 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--accent)] font-bold">§ 4.0 LABORATÓRIO APLICADO</span>
            <span className="text-xs text-[var(--muted)]">/ /</span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--txt)]">
              {t('startup.title')}
            </h2>
          </div>
          <span className="text-xs text-[var(--muted)] hidden sm:inline">EMPREENDEDORISMO & MERCADO</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Narrativa Principal */}
          <div className="lg:col-span-7 space-y-6 font-serif text-base sm:text-lg leading-relaxed text-[var(--txt)] text-left md:text-justify">
            <div className="font-mono text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
              // {t('startup.tag')}
            </div>
            
            <p className="text-[var(--txt)]">
              {t('startup.p1')}
            </p>
            
            <p className="text-[var(--muted)]">
              {t('startup.p2')}
            </p>

            <div className="pt-4 font-mono text-xs">
              <a
                href="https://rkystudio.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-6 py-3.5 rounded text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <span>{t('startup.cta')}</span>
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

          {/* Card de Escopo de Entregas */}
          <div className="lg:col-span-5 p-6 bg-[var(--bg)] border border-[var(--edge)] font-mono text-xs space-y-6 rounded-sm">
            <div className="pb-3 border-b border-[var(--edge)] font-bold text-[var(--txt)] uppercase tracking-wider">
              // {t('startup.scopeTitle')}
            </div>

            <ul className="space-y-3.5 text-[var(--txt)]">
              {scopes.map((scope, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-[var(--accent)] font-bold select-none text-[11px] mt-0.5">0{idx + 1}.</span>
                  <span className="leading-relaxed">{scope}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[var(--edge)] text-[10px] text-[var(--muted)] flex justify-between items-center">
              <span>PORTAL: rkystudio.vercel.app</span>
              <span className="text-emerald-500 font-bold">● EM PRODUÇÃO</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
