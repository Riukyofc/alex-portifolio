'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay, ease: 'easeOut' },
  })

  return (
    <section className="min-h-[94vh] flex flex-col justify-center pt-28 pb-16 border-b border-[var(--edge)] relative overflow-hidden">
      {/* Grade técnica de fundo suave */}
      <div className="absolute inset-0 tech-grid opacity-30 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 w-full relative z-10">
        
        {/* Cabeçalho de registro acadêmico */}
        <motion.div
          {...fade(0)}
          className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-8 border-b border-[var(--edge)] font-mono text-xs text-[var(--muted)]"
        >
          <span className="bg-[var(--raised)] px-2.5 py-1 border border-[var(--edge)] text-[var(--txt)] font-bold tracking-wider">
            {t('hero.badge')}
          </span>
          <span className="hidden sm:inline font-mono font-semibold">
            AUTOR: ALEX CASTRO CUTRIM JR. (RIUKY) · IFMA / EFREI CANDIDATE
          </span>
        </motion.div>

        {/* Título Principal */}
        <motion.h1
          {...fade(0.1)}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold font-serif tracking-tight leading-[1.12] mb-6 text-[var(--txt)] max-w-4xl"
        >
          {t('hero.title')}
        </motion.h1>

        {/* Subtítulo Narrativo e Explicativo */}
        <motion.p
          {...fade(0.2)}
          className="text-base sm:text-xl font-serif text-[var(--muted)] max-w-3xl leading-relaxed mb-10 text-left"
        >
          {t('hero.subtitle')}
        </motion.p>

        {/* Matriz de Metadados / Afiliação Acadêmica */}
        <motion.div
          {...fade(0.3)}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 font-mono text-xs text-[var(--txt)]"
        >
          <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
            <div className="text-[10px] text-[var(--muted)] uppercase font-bold tracking-wider mb-1">
              // AFILIAÇÃO ACADÊMICA
            </div>
            <div className="font-semibold">{t('hero.affiliation')}</div>
          </div>
          <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
            <div className="text-[10px] text-[var(--accent)] uppercase font-bold tracking-wider mb-1">
              // MOBILIDADE INTERNACIONAL
            </div>
            <div className="font-semibold text-[var(--txt)]">{t('hero.target')}</div>
          </div>
          <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
            <div className="text-[10px] text-[var(--muted)] uppercase font-bold tracking-wider mb-1">
              // ATIVIDADE DE PRODUÇÃO
            </div>
            <div className="font-semibold">{t('hero.role')}</div>
          </div>
        </motion.div>

        {/* Botões de Ação com Alto Contraste e Legibilidade 100% */}
        <motion.div
          {...fade(0.4)}
          className="flex flex-wrap items-center gap-3 sm:gap-4 font-mono text-xs sm:text-sm"
        >
          <a
            href="#projetos"
            className="btn-primary px-6 py-3.5 rounded"
          >
            <span>{t('hero.cta.projects')}</span>
            <span aria-hidden>↓</span>
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary px-6 py-3.5 rounded"
          >
            <span>{t('hero.cta.resume')}</span>
            <span aria-hidden>↗</span>
          </a>

          <a
            href="#contato"
            className="btn-outline px-5 py-3.5 rounded text-[var(--txt)] font-mono"
          >
            <span>{t('hero.cta.email')}</span>
          </a>
        </motion.div>

      </div>
    </section>
  )
}
