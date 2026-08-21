'use client'

import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function ResearchTopics() {
  const { t } = useLanguage()

  const topics = [
    {
      title: t('research.topic1.title'),
      desc: t('research.topic1.desc'),
      tag: 'ENGENHARIA DE SOFTWARE & LATÊNCIA',
    },
    {
      title: t('research.topic2.title'),
      desc: t('research.topic2.desc'),
      tag: 'INTERAÇÃO HUMANO-COMPUTADOR (IHC)',
    },
    {
      title: t('research.topic3.title'),
      desc: t('research.topic3.desc'),
      tag: 'USABILIDADE & ERGONOMIA COGNITIVA',
    },
  ]

  return (
    <section id="pesquisa" className="py-20 md:py-28 border-b border-[var(--edge)]">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[var(--edge-heavy)] pb-3 mb-10 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--accent)] font-bold">{t('research.label')}</span>
            <span className="text-xs text-[var(--muted)]">/ /</span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--txt)]">
              {t('research.title')}
            </h2>
          </div>
          <span className="text-xs text-[var(--muted)] hidden sm:inline">COOPERAÇÃO: IFMA ↔ EFREI PARIS</span>
        </div>

        <p className="font-serif text-base sm:text-lg text-[var(--muted)] max-w-3xl mb-12 leading-relaxed text-left">
          {t('research.subtitle')}
        </p>

        {/* Grade de Tópicos de Investigação */}
        <div className="space-y-6">
          {topics.map((topic, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 bg-[var(--raised)] border border-[var(--edge)] space-y-3 rounded-sm hover:border-[var(--edge-heavy)] transition-colors"
            >
              <div className="flex items-center gap-2 font-mono text-[11px] text-[var(--accent)] font-bold uppercase tracking-wider">
                <span>// {topic.tag}</span>
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-serif text-[var(--txt)]">
                {topic.title}
              </h3>

              <p className="font-serif text-sm sm:text-base text-[var(--muted)] leading-relaxed text-left md:text-justify">
                {topic.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
