'use client'

import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function Competencies() {
  const { t } = useLanguage()

  const columns = [
    {
      title: t('comp.col1.title'),
      desc: t('comp.col1.desc'),
      items: [
        'Node.js, Express & TypeScript Runtime',
        'Modelagem Relacional de Bancos de Dados & SQL',
        'APIs RESTful com Sanitização & Autenticação',
        'Arquitetura Monolítica Modular & MVC',
        'Controle de Sessão, JWT & Segurança de I/O',
        'Testes de Integração & Integridade Referencial',
      ],
    },
    {
      title: t('comp.col2.title'),
      desc: t('comp.col2.desc'),
      items: [
        'React & Next.js (App Router / Server Components)',
        'Componentização Atômica & Design Systems',
        'Tailwind CSS, Tokens CSS & Mobile-First',
        'Framer Motion (Micro-interações Reativas)',
        'Acessibilidade Web (Padrão WCAG 2.1 AA)',
        'Otimização Core Web Vitals (Lighthouse 100/100)',
      ],
    },
    {
      title: t('comp.col3.title'),
      desc: t('comp.col3.desc'),
      items: [
        'Análise de Complexidade de Algoritmos (Big-O)',
        'Metodologia de Iniciação Científica (IFMA)',
        'Preparação p/ Intercâmbio Internacional (EFREI Paris)',
        'Controle de Versão Git/GitHub Flow & CI/CD',
        'Gestão de Ciclo de Vida de Software (SDLC)',
        'Redação Técnica & Documentação de Arquitetura',
      ],
    },
  ]

  return (
    <section id="competencias" className="py-20 md:py-28 border-b border-[var(--edge)] bg-[var(--raised)]">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[var(--edge-heavy)] pb-3 mb-10 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--accent)] font-bold">§ 2.0 MATRIZ DE COMPETÊNCIAS</span>
            <span className="text-xs text-[var(--muted)]">/ /</span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--txt)]">
              {t('comp.title')}
            </h2>
          </div>
          <span className="text-xs text-[var(--muted)] hidden sm:inline">ENGINEERING_SPEC: 2026</span>
        </div>

        <p className="font-serif text-base sm:text-lg text-[var(--muted)] max-w-3xl mb-12 leading-relaxed text-left">
          {t('comp.subtitle')}
        </p>

        {/* Grid de 3 colunas estruturadas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col, index) => (
            <div
              key={index}
              className="p-6 bg-[var(--bg)] border border-[var(--edge)] flex flex-col justify-between"
            >
              <div>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)] mb-2 pb-2 border-b border-[var(--edge)]">
                  {col.title}
                </h3>
                <p className="font-serif text-xs text-[var(--muted)] mb-5 italic">
                  {col.desc}
                </p>

                <ul className="space-y-3 font-mono text-xs text-[var(--txt)]">
                  {col.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2.5">
                      <span className="text-[var(--accent)] select-none font-bold mt-0.5">▪</span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-[var(--edge)] font-mono text-[10px] text-[var(--muted)] flex justify-between items-center">
                <span>STATUS: CERTIFIED</span>
                <span className="text-[var(--txt)] font-bold">NÍVEL: AVANÇADO</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
