'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import ProjectModal from './ProjectModal'

export interface ProjectItem {
  id: string
  key: string
  year: string
  categoryKey: string
  filterTag: 'all' | 'backend' | 'frontend' | 'react'
  link: string
}

export const projectsList: ProjectItem[] = [
  {
    id: 'PRJ-01',
    key: 'project1',
    year: '2025',
    categoryKey: 'project1.category',
    filterTag: 'backend',
    link: 'https://riukyofc.github.io/escola123/',
  },
  {
    id: 'PRJ-02',
    key: 'project2',
    year: '2024',
    categoryKey: 'project2.category',
    filterTag: 'frontend',
    link: 'https://riukyofc.github.io/Coffe-aura/',
  },
  {
    id: 'PRJ-03',
    key: 'project3',
    year: '2024',
    categoryKey: 'project3.category',
    filterTag: 'react',
    link: 'https://nssaorgs.vercel.app/',
  },
]

export default function Projects() {
  const { t } = useLanguage()
  const [activeProjectIdx, setActiveProjectIdx] = useState<number | null>(null)
  const [filter, setFilter] = useState<'all' | 'backend' | 'frontend' | 'react'>('all')

  const filteredProjects = projectsList.filter((p) => {
    if (filter === 'all') return true
    return p.filterTag === filter
  })

  const filterButtons = [
    { id: 'all', label: t('projects.filterAll') },
    { id: 'backend', label: t('projects.filterBackend') },
    { id: 'frontend', label: t('projects.filterFrontend') },
    { id: 'react', label: t('projects.filterReact') },
  ]

  return (
    <section id="projetos" className="py-20 md:py-28 border-b border-[var(--edge)]">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[var(--edge-heavy)] pb-3 mb-10 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--accent)] font-bold">{t('projects.label')}</span>
            <span className="text-xs text-[var(--muted)]">/ /</span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--txt)]">
              {t('projects.title')}
            </h2>
          </div>
          <span className="text-xs text-[var(--muted)] hidden sm:inline">COUNT: {filteredProjects.length} OF 03</span>
        </div>

        <p className="font-serif text-base sm:text-lg text-[var(--muted)] max-w-3xl mb-8 leading-relaxed text-left">
          {t('projects.subtitle')}
        </p>

        {/* Barra de Filtros Interativos */}
        <div className="flex flex-wrap gap-2 mb-8 font-mono text-xs">
          {filterButtons.map((btn) => {
            const isActive = filter === btn.id
            return (
              <button
                key={btn.id}
                onClick={() => setFilter(btn.id as any)}
                className={`px-3 py-1.5 font-bold rounded-sm border transition-all ${
                  isActive
                    ? 'bg-[var(--edge-heavy)] text-[var(--bg)] border-[var(--edge-heavy)] shadow-sm'
                    : 'bg-[var(--raised)] text-[var(--txt)] border-[var(--edge)] hover:border-[var(--edge-heavy)]'
                }`}
              >
                {btn.label}
              </button>
            )
          })}
        </div>

        {/* Tabela de Publicações / Projetos */}
        <div className="border border-[var(--edge)] bg-[var(--raised)] rounded-sm overflow-hidden">
          
          {/* Header da Tabela Desktop */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3.5 border-b border-[var(--edge)] font-mono text-[11px] text-[var(--muted)] uppercase tracking-wider bg-[var(--bg)] font-semibold">
            <div className="col-span-2">REF & ANO</div>
            <div className="col-span-7">TÍTULO DO PROJETO & ESCOPO TÉCNICO</div>
            <div className="col-span-3 text-right">AÇÃO DOCUMENTAL</div>
          </div>

          {/* Linhas de Projetos com Animação */}
          <div className="divide-y divide-[var(--edge)]">
            {filteredProjects.map((project) => {
              const originalIndex = projectsList.findIndex((p) => p.id === project.id)
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  key={project.id}
                  onClick={() => setActiveProjectIdx(originalIndex)}
                  className="group p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-start cursor-pointer hover:bg-[var(--bg)] transition-colors duration-150"
                >
                  {/* Metadados / Ano */}
                  <div className="md:col-span-2 font-mono text-xs text-[var(--muted)]">
                    <div className="text-[var(--txt)] font-bold text-sm mb-1">{project.id}</div>
                    <div>ANO: {project.year}</div>
                    <div className="text-[10px] text-[var(--accent)] mt-1.5 font-bold uppercase tracking-wider">
                      {t(project.categoryKey)}
                    </div>
                  </div>

                  {/* Título & Resumo */}
                  <div className="md:col-span-7 space-y-2.5">
                    <h3 className="font-serif font-bold text-lg sm:text-xl text-[var(--txt)] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {t(`${project.key}.title`)}
                    </h3>
                    <p className="font-serif text-sm text-[var(--muted)] leading-relaxed">
                      {t(`${project.key}.desc`)}
                    </p>
                    <div className="font-mono text-xs text-[var(--txt)] flex flex-wrap items-center gap-2 pt-1">
                      <span className="text-[var(--muted)] uppercase text-[10px] font-bold">STACK:</span>
                      <span className="bg-[var(--bg)] px-2 py-0.5 border border-[var(--edge)] text-[11px] font-medium">
                        {t(`${project.key}.stack`)}
                      </span>
                    </div>
                  </div>

                  {/* Botão de Expansão */}
                  <div className="md:col-span-3 md:text-right font-mono text-xs pt-3 md:pt-1">
                    <span className="btn-secondary px-3.5 py-2 rounded text-xs">
                      {t('projects.viewCase')}
                      <span aria-hidden>→</span>
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>

        </div>

        {/* Modal do Caso */}
        <AnimatePresence>
          {activeProjectIdx !== null && (
            <ProjectModal
              project={projectsList[activeProjectIdx]}
              onClose={() => setActiveProjectIdx(null)}
            />
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}
