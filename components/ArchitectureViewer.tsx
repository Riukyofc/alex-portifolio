'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function ArchitectureViewer() {
  const { t } = useLanguage()
  const [activeTab, setActiveTab] = useState<0 | 1 | 2>(0)

  const tabs = [
    { id: 0, label: t('arch.tab1'), desc: t('arch.tab1.desc') },
    { id: 1, label: t('arch.tab2'), desc: t('arch.tab2.desc') },
    { id: 2, label: t('arch.tab3'), desc: t('arch.tab3.desc') },
  ]

  return (
    <section id="arquitetura" className="py-20 md:py-28 border-b border-[var(--edge)] bg-[var(--raised)]">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b-2 border-[var(--edge-heavy)] pb-3 mb-10 font-mono">
          <div className="flex items-center gap-3">
            <span className="text-xs text-[var(--accent)] font-bold">{t('arch.label')}</span>
            <span className="text-xs text-[var(--muted)]">/ /</span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--txt)]">
              {t('arch.title')}
            </h2>
          </div>
          <span className="text-xs text-[var(--muted)] hidden sm:inline">DIAGRAM_FLOW: INTERACTIVE</span>
        </div>

        <p className="font-serif text-base sm:text-lg text-[var(--muted)] max-w-3xl mb-10 leading-relaxed text-left">
          {t('arch.subtitle')}
        </p>

        {/* Seletor de Abas de Arquitetura */}
        <div className="flex flex-wrap gap-2 mb-8 font-mono text-xs">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 0 | 1 | 2)}
                className={`px-4 py-2.5 font-bold transition-all rounded-sm border ${
                  isActive
                    ? 'bg-[var(--edge-heavy)] text-[var(--bg)] border-[var(--edge-heavy)] shadow-sm'
                    : 'bg-[var(--bg)] text-[var(--txt)] border-[var(--edge)] hover:border-[var(--edge-heavy)]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Diagrama Visual Interativo */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-6 sm:p-8 bg-[var(--bg)] border border-[var(--edge)] space-y-6 rounded-sm"
          >
            <div className="font-serif text-base sm:text-lg text-[var(--txt)] leading-relaxed italic border-l-2 border-[var(--edge-heavy)] pl-4">
              {tabs[activeTab].desc}
            </div>

            {/* Visualização de Fluxo em Blocos */}
            {activeTab === 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs pt-4">
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">01. INGRESS</div>
                  <div className="font-bold text-[var(--txt)]">HTTP / Client Request</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Payload JSON, Headers, CORS & Rate Limiting.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">02. MIDDLEWARE</div>
                  <div className="font-bold text-[var(--txt)]">Sanitizer & Auth</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Validação de schema, JWT decoding, prevenção XSS/SQLi.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">03. DOMAIN LOGIC</div>
                  <div className="font-bold text-[var(--txt)]">Services & Rules</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Regras de negócio isoladas sem acoplamento a frameworks.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">04. PERSISTENCE</div>
                  <div className="font-bold text-[var(--txt)]">DAL & Relational DB</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Queries parametrizadas, integridade ACID e sub-50ms.</p>
                </div>
              </div>
            )}

            {activeTab === 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs pt-4">
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">LVL 01. TOKENS</div>
                  <div className="font-bold text-[var(--txt)]">Design Variables</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Cores semânticas, espaçamentos e escalas tipográficas.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">LVL 02. ATOMS</div>
                  <div className="font-bold text-[var(--txt)]">Buttons & Inputs</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Componentes puros, acessíveis (WCAG) e desacoplados.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">LVL 03. ORGANISMS</div>
                  <div className="font-bold text-[var(--txt)]">Modals & Tables</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Composições reativas com Framer Motion e estado local.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">LVL 04. VIEWS</div>
                  <div className="font-bold text-[var(--txt)]">Next.js App Pages</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Roteamento por App Router, SSR e hidratação otimizada.</p>
                </div>
              </div>
            )}

            {activeTab === 2 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs pt-4">
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">PHASE 1. SCOPE</div>
                  <div className="font-bold text-[var(--txt)]">Requirements & Figma</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Mapeamento de jornada do usuário e protótipos de alta fidelidade.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">PHASE 2. CODE</div>
                  <div className="font-bold text-[var(--txt)]">TypeScript & Modules</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Desenvolvimento limpo, tipagem estrita e testes locais.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">PHASE 3. CI/CD</div>
                  <div className="font-bold text-[var(--txt)]">Automated Edge Build</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Pipelines GitHub Actions e deploy global Vercel Edge.</p>
                </div>
                <div className="p-4 bg-[var(--raised)] border border-[var(--edge)]">
                  <div className="text-[10px] text-[var(--accent)] font-bold mb-1">PHASE 4. AUDIT</div>
                  <div className="font-bold text-[var(--txt)]">Lighthouse 100 & Metrics</div>
                  <p className="text-[11px] text-[var(--muted)] mt-2">Verificação de Core Web Vitals e monitoramento em produção.</p>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  )
}
