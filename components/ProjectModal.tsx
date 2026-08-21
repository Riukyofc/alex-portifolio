'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import type { ProjectItem } from './Projects'

interface Props {
  project: ProjectItem
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: Props) {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const { key, link, id, year } = project

  // Previne scroll do body e escuta ESC
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onEsc)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onEsc)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const bibtexCitation = `@article{cutrim_${year}_${id.toLowerCase().replace('-', '_')},
  author       = {Alex Castro Cutrim Junior (Riuky)},
  title        = {${t(`${key}.title`)}},
  year         = {${year}},
  url          = {${link}},
  institution  = {Instituto Federal do Maranh\\~ao (IFMA) / RKY Studio}
}`

  const copyBibtex = () => {
    navigator.clipboard.writeText(bibtexCitation)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8"
      onClick={onClose}
    >
      {/* Backdrop com blur escuro */}
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />

      {/* Documento do Artigo */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[var(--bg)] border-2 border-[var(--edge-heavy)] w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col rounded-sm"
      >
        
        {/* Barra Superior do Documento */}
        <div className="sticky top-0 bg-[var(--bg)] border-b-2 border-[var(--edge-heavy)] px-6 py-3.5 flex justify-between items-center z-20 font-mono text-xs shadow-sm">
          <div className="flex items-center gap-3">
            <span className="bg-[var(--edge-heavy)] text-[var(--bg)] px-2.5 py-0.5 font-bold rounded-sm">
              {id}
            </span>
            <span className="text-[var(--muted)] hidden sm:inline font-bold">
              // DOC_{key.toUpperCase()}_{year}.MD
            </span>
          </div>
          
          <button
            onClick={onClose}
            className="btn-secondary px-3 py-1 text-xs rounded font-bold"
            aria-label={t('projects.close')}
          >
            ✕ {t('projects.close')}
          </button>
        </div>

        {/* Corpo Editorial do Estudo */}
        <div className="p-6 sm:p-10 md:p-12 space-y-10">
          
          {/* Título & Metadados */}
          <div>
            <div className="font-mono text-xs text-[var(--accent)] font-bold uppercase tracking-wider mb-2">
              {t(project.categoryKey)} · {year}
            </div>
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold font-serif text-[var(--txt)] leading-tight mb-4">
              {t(`${key}.title`)}
            </h3>
            <p className="font-serif text-base sm:text-lg text-[var(--muted)] leading-relaxed italic border-l-2 border-[var(--edge-heavy)] pl-4">
              {t(`${key}.desc`)}
            </p>
          </div>

          {/* Seção 1: Contexto */}
          <section className="space-y-3">
            <h4 className="font-mono text-xs text-[var(--accent)] font-bold uppercase tracking-wider border-b border-[var(--edge)] pb-1.5">
              {t('projects.context')}
            </h4>
            <p className="font-serif text-base sm:text-lg leading-relaxed text-[var(--txt)] text-left md:text-justify">
              {t(`${key}.context`)}
            </p>
          </section>

          {/* Seção 2: Metodologia */}
          <section className="space-y-3">
            <h4 className="font-mono text-xs text-[var(--accent)] font-bold uppercase tracking-wider border-b border-[var(--edge)] pb-1.5">
              {t('projects.methodology')}
            </h4>
            <p className="font-serif text-base sm:text-lg leading-relaxed text-[var(--txt)] text-left md:text-justify">
              {t(`${key}.methodology`)}
            </p>
          </section>

          {/* Seção 3: Resultados */}
          <section className="space-y-3">
            <h4 className="font-mono text-xs text-[var(--accent)] font-bold uppercase tracking-wider border-b border-[var(--edge)] pb-1.5">
              {t('projects.outcomes')}
            </h4>
            <p className="font-serif text-base sm:text-lg leading-relaxed text-[var(--txt)] text-left md:text-justify">
              {t(`${key}.outcomes`)}
            </p>
          </section>

          {/* Especificações Técnicas de Arquitetura */}
          <section className="p-6 bg-[var(--raised)] border border-[var(--edge)] space-y-4 rounded-sm">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--txt)] pb-2 border-b border-[var(--edge)]">
              // {t('projects.specs')}
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
              <div>
                <span className="text-[var(--muted)] block text-[10px] uppercase font-bold">
                  {t('projects.frontend')}
                </span>
                <span className="font-semibold text-[var(--txt)]">
                  {t(`${key}.frontend`)}
                </span>
              </div>
              <div>
                <span className="text-[var(--muted)] block text-[10px] uppercase font-bold">
                  {t('projects.backend')}
                </span>
                <span className="font-semibold text-[var(--txt)]">
                  {t(`${key}.backend`)}
                </span>
              </div>
              <div>
                <span className="text-[var(--muted)] block text-[10px] uppercase font-bold">
                  {t('projects.data')}
                </span>
                <span className="font-semibold text-[var(--txt)]">
                  {t(`${key}.data`)}
                </span>
              </div>
              <div>
                <span className="text-[var(--muted)] block text-[10px] uppercase font-bold">
                  {t('projects.deploy')}
                </span>
                <span className="font-semibold text-[var(--txt)]">
                  {t(`${key}.deployPlatform`)}
                </span>
              </div>
            </div>
          </section>

          {/* Botões de Ação com Contraste Perfeito */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[var(--edge)] font-mono text-xs">
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-6 py-3 rounded text-xs sm:text-sm font-bold"
            >
              <span>{t('projects.visit')}</span>
              <span aria-hidden>↗</span>
            </a>

            <button
              onClick={copyBibtex}
              className="btn-secondary px-4 py-3 rounded text-xs"
            >
              <span>{copied ? '✓ CITAÇÃO COPIADA!' : `[ ${t('projects.cite')} ]`}</span>
            </button>
          </div>

          {/* Caixa de Citação BibTeX */}
          <div className="p-4 bg-[var(--bg)] border border-[var(--edge)] font-mono text-[11px] text-[var(--muted)] overflow-x-auto rounded-sm">
            <pre className="whitespace-pre">{bibtexCitation}</pre>
          </div>

        </div>

      </motion.div>
    </motion.div>
  )
}
