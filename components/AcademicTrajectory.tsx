'use client'

import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function AcademicTrajectory() {
  const { t } = useLanguage()

  const items = [
    {
      year: t('traj.item1.year'),
      title: t('traj.item1.title'),
      desc: t('traj.item1.desc'),
      tag: 'ACADÊMICO & INTERNACIONAL',
      status: 'EM ANDAMENTO',
    },
    {
      year: t('traj.item2.year'),
      title: t('traj.item2.title'),
      desc: t('traj.item2.desc'),
      tag: 'ENGENHARIA DE SOFTWARE',
      status: 'CONCLUÍDO',
    },
    {
      year: t('traj.item3.year'),
      title: t('traj.item3.title'),
      desc: t('traj.item3.desc'),
      tag: 'EMPREENDEDORISMO & UX',
      status: 'CONCLUÍDO',
    },
    {
      year: t('traj.item4.year'),
      title: t('traj.item4.title'),
      desc: t('traj.item4.desc'),
      tag: 'CIÊNCIA DA COMPUTAÇÃO',
      status: 'CONCLUÍDO',
    },
  ]

  return (
    <section id="trajetoria" className="py-20 md:py-28 border-b border-[var(--edge)]">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[var(--edge-heavy)] pb-3 mb-10 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--accent)] font-bold">{t('traj.label')}</span>
            <span className="text-xs text-[var(--muted)]">/ /</span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--txt)]">
              {t('traj.title')}
            </h2>
          </div>
          <span className="text-xs text-[var(--muted)] hidden sm:inline">TIMELINE: 2023 - 2026</span>
        </div>

        <p className="font-serif text-base sm:text-lg text-[var(--muted)] max-w-3xl mb-12 leading-relaxed text-left">
          {t('traj.subtitle')}
        </p>

        {/* Linha do Tempo Estruturada */}
        <div className="relative border-l-2 border-[var(--edge-heavy)] pl-6 sm:pl-8 ml-2 sm:ml-4 space-y-10">
          {items.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Ponto na linha do tempo */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 bg-[var(--bg)] border-2 border-[var(--edge-heavy)] rounded-full group-hover:bg-[var(--accent)] transition-colors" />

              <div className="p-6 bg-[var(--raised)] border border-[var(--edge)] space-y-3 rounded-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[var(--txt)] bg-[var(--bg)] px-2 py-0.5 border border-[var(--edge)]">
                      {item.year}
                    </span>
                    <span className="text-[10px] text-[var(--accent)] font-semibold uppercase">
                      // {item.tag}
                    </span>
                  </div>

                  <span className="text-[10px] text-[var(--muted)] font-bold">
                    [{item.status}]
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold font-serif text-[var(--txt)]">
                  {item.title}
                </h3>

                <p className="font-serif text-sm sm:text-base text-[var(--muted)] leading-relaxed text-left md:text-justify">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
