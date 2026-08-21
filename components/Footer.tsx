'use client'

import { useState } from 'react'
import { useLanguage } from '@/lib/i18n/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('alexcastrocutrim@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer id="contato" className="py-16 bg-[var(--bg)] font-mono text-xs text-[var(--txt)] border-t-2 border-[var(--edge-heavy)]">
      <div className="max-w-5xl mx-auto px-6 space-y-12">
        
        {/* Cabeçalho de Contato */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[var(--edge)] pb-6">
          <div>
            <div className="text-[10px] text-[var(--accent)] font-bold uppercase tracking-wider mb-1">
              § 5.0 REGISTRO DE COMUNICAÇÃO & IDENTIDADE
            </div>
            <h2 className="text-base sm:text-lg font-bold text-[var(--txt)]">
              {t('footer.title')}
            </h2>
          </div>
          <div className="text-xs text-[var(--muted)]">
            STATUS: <span className="text-emerald-500 font-bold">● DISPONÍVEL P/ CONTATO</span>
          </div>
        </div>

        <p className="font-serif text-sm sm:text-base text-[var(--muted)] max-w-2xl leading-relaxed text-left">
          {t('footer.desc')}
        </p>

        {/* Grade de Contatos com Botões Claros */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Card de Email */}
          <div className="p-6 bg-[var(--raised)] border border-[var(--edge)] space-y-3 rounded-sm">
            <div className="text-[10px] text-[var(--muted)] uppercase font-bold tracking-wider">
              // {t('footer.emailLabel')}
            </div>
            <div className="text-xs font-semibold text-[var(--txt)] font-mono">
              Alex Castro Cutrim Junior (Alex)
            </div>
            <div className="text-sm sm:text-base font-bold text-[var(--accent)] break-all font-mono">
              alexcastrocutrim@gmail.com
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href="mailto:alexcastrocutrim@gmail.com"
                className="btn-primary px-4 py-2.5 rounded text-xs"
              >
                [ Enviar E-mail ]
              </a>
              <button
                onClick={copyEmail}
                className="btn-secondary px-3.5 py-2.5 rounded text-xs"
              >
                {copied ? '✓ COPIADO!' : '[ Copiar Endereço ]'}
              </button>
            </div>
          </div>

          {/* Card de GitHub / Repositório */}
          <div className="p-6 bg-[var(--raised)] border border-[var(--edge)] space-y-3 rounded-sm">
            <div className="text-[10px] text-[var(--muted)] uppercase font-bold tracking-wider">
              // {t('footer.githubLabel')}
            </div>
            <div className="text-sm sm:text-base font-bold text-[var(--txt)] font-mono">
              github.com/riukyofc
            </div>
            <div className="pt-3">
              <a
                href="https://github.com/riukyofc"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-4 py-2.5 rounded text-xs inline-flex items-center gap-1.5"
              >
                <span>[ Acessar Perfil GitHub ]</span>
                <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

        </div>

        {/* Rodapé Final & Copyright */}
        <div className="pt-8 border-t border-[var(--edge)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[11px] text-[var(--muted)]">
          <div>{t('footer.rights')}</div>
          <div>{t('footer.builtWith')}</div>
        </div>

      </div>
    </footer>
  )
}
