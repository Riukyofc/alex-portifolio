'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import { useTheme } from '@/lib/theme/ThemeContext'

interface Props {
  isOpen: boolean
  onClose: () => void
}

interface CommandLog {
  id: number
  command: string
  response: React.ReactNode
}

export default function TerminalDrawer({ isOpen, onClose }: Props) {
  const { locale, setLocale, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [input, setInput] = useState('')
  const [history, setHistory] = useState<CommandLog[]>([])
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase()
    if (!trimmed) return

    let response: React.ReactNode = null

    if (trimmed === 'help') {
      response = (
        <div className="space-y-1 text-xs text-[var(--txt)]">
          <p className="text-[var(--accent)] font-bold">// COMANDOS DISPONÍVEIS:</p>
          <p><span className="font-bold text-[var(--txt)]">about</span> — Exibe resumo do autor e perfil acadêmico</p>
          <p><span className="font-bold text-[var(--txt)]">skills</span> — Lista competências de back-end, front-end e computação</p>
          <p><span className="font-bold text-[var(--txt)]">projects</span> — Lista os 3 estudos de caso com links de produção</p>
          <p><span className="font-bold text-[var(--txt)]">efrei</span> — Apresenta a motivação e foco no intercâmbio EFREI Paris</p>
          <p><span className="font-bold text-[var(--txt)]">rky</span> — Detalha a software house RKY Studio</p>
          <p><span className="font-bold text-[var(--txt)]">contact</span> — Exibe e-mail e repositório GitHub</p>
          <p><span className="font-bold text-[var(--txt)]">theme</span> — Alterna entre Paper Mode e Terminal Mode</p>
          <p><span className="font-bold text-[var(--txt)]">lang &lt;pt|en|fr&gt;</span> — Altera o idioma do dossiê</p>
          <p><span className="font-bold text-[var(--txt)]">clear</span> — Limpa o histórico do terminal</p>
        </div>
      )
    } else if (trimmed === 'about') {
      response = (
        <div className="space-y-1.5 text-xs text-[var(--txt)] leading-relaxed">
          <p className="font-bold text-[var(--accent)]">Alex Castro Cutrim Junior (Riuky)</p>
          <p>Estudante de Ciência da Computação / Engenharia no IFMA.</p>
          <p>Foco: Sistemas Distribuídos, Arquitetura Monolítica/Microsserviços, UI/UX Engineering e Pesquisa Aplicada.</p>
          <p>Objetivo: Intercâmbio Internacional de Engenharia na EFREI Paris.</p>
        </div>
      )
    } else if (trimmed === 'skills') {
      response = (
        <div className="space-y-1 text-xs text-[var(--txt)]">
          <p className="font-bold text-[var(--accent)]">// TECH STACK & COMPETÊNCIAS:</p>
          <p>▪ Back-End: Node.js, Express, TypeScript, SQL, Modelagem Relacional, RESTful APIs, JWT Auth</p>
          <p>▪ Front-End: React, Next.js 14, Tailwind CSS, Framer Motion, WCAG 2.1, Core Web Vitals</p>
          <p>▪ Ciência: Análise Assintótica O(n), Redação Científica, Metodologia IFMA, Git Flow, CI/CD</p>
        </div>
      )
    } else if (trimmed === 'projects') {
      response = (
        <div className="space-y-2 text-xs text-[var(--txt)]">
          <p className="font-bold text-[var(--accent)]">// ESTUDOS DE CASO EM PRODUÇÃO:</p>
          <p>
            1. <span className="font-bold">Sistema Escolar Full-Stack:</span> Gestão acadêmica relacional.
            <br />
            <a href="https://riukyofc.github.io/escola123/" target="_blank" rel="noreferrer" className="text-[var(--accent)] underline ml-4">
              riukyofc.github.io/escola123/ ↗
            </a>
          </p>
          <p>
            2. <span className="font-bold">Coffee Aura:</span> Landing page sensorial imersiva.
            <br />
            <a href="https://riukyofc.github.io/Coffe-aura/" target="_blank" rel="noreferrer" className="text-[var(--accent)] underline ml-4">
              riukyofc.github.io/Coffe-aura/ ↗
            </a>
          </p>
          <p>
            3. <span className="font-bold">NSSA Orgs:</span> Componentização atômica em React.
            <br />
            <a href="https://nssaorgs.vercel.app/" target="_blank" rel="noreferrer" className="text-[var(--accent)] underline ml-4">
              nssaorgs.vercel.app/ ↗
            </a>
          </p>
        </div>
      )
    } else if (trimmed === 'efrei') {
      response = (
        <div className="space-y-1.5 text-xs text-[var(--txt)] leading-relaxed">
          <p className="font-bold text-[var(--accent)]">// ALVO DE MOBILIDADE: EFREI PARIS (FRANÇA)</p>
          <p>Escola de Engenharia Generalista Digital fundada em 1936, situada em Villejuif (Paris).</p>
          <p>Candidatura direcionada para enriquecimento em Engenharia de Software e Sistemas de Informação.</p>
          <p>Preparação atual: Francês técnico, média de rendimento acadêmico no IFMA e publicações de projetos.</p>
        </div>
      )
    } else if (trimmed === 'rky') {
      response = (
        <div className="space-y-1.5 text-xs text-[var(--txt)] leading-relaxed">
          <p className="font-bold text-[var(--accent)]">// RKY STUDIO (SOFTWARE HOUSE)</p>
          <p>Laboratório de desenvolvimento full-stack ponta a ponta gerido por Alex Cutrim Jr.</p>
          <p>Entregas: Sistemas Web, Apps Mobile, Plataformas de Delivery e Consultoria de UX.</p>
          <p>
            Portal Oficial:{' '}
            <a href="https://rkystudio.vercel.app/" target="_blank" rel="noreferrer" className="text-[var(--accent)] underline">
              rkystudio.vercel.app ↗
            </a>
          </p>
        </div>
      )
    } else if (trimmed === 'contact') {
      response = (
        <div className="space-y-1.5 text-xs text-[var(--txt)]">
          <p className="font-bold text-[var(--accent)]">// CONTATO DIRETO:</p>
          <p>E-mail: <span className="font-bold">alexcastrocutrim@gmail.com</span></p>
          <p>GitHub: <a href="https://github.com/riukyofc" target="_blank" rel="noreferrer" className="text-[var(--accent)] underline">github.com/riukyofc ↗</a></p>
        </div>
      )
    } else if (trimmed === 'theme') {
      toggleTheme()
      response = <p className="text-xs text-emerald-500 font-bold">✓ Tema alterado com sucesso para {theme === 'dark' ? 'Paper (Light)' : 'Terminal (Dark)'}.</p>
    } else if (trimmed === 'lang pt') {
      setLocale('pt')
      response = <p className="text-xs text-emerald-500 font-bold">✓ Idioma alterado para Português (PT-BR).</p>
    } else if (trimmed === 'lang en') {
      setLocale('en')
      response = <p className="text-xs text-emerald-500 font-bold">✓ Language changed to English (EN).</p>
    } else if (trimmed === 'lang fr') {
      setLocale('fr')
      response = <p className="text-xs text-emerald-500 font-bold">✓ Langue changée en Français (FR).</p>
    } else if (trimmed === 'clear') {
      setHistory([])
      setInput('')
      return
    } else {
      response = (
        <p className="text-xs text-rose-500">
          Comando não reconhecido: &quot;{trimmed}&quot;. Digite <span className="font-bold text-[var(--txt)] underline cursor-pointer" onClick={() => handleCommand('help')}>help</span> para listar os comandos.
        </p>
      )
    }

    setHistory((prev) => [...prev, { id: Date.now(), command: cmdStr, response }])
    setInput('')
  }

  const quickCommands = ['help', 'about', 'skills', 'projects', 'efrei', 'rky', 'contact', 'clear']

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl h-[85vh] sm:h-[600px] bg-[var(--bg)] border-2 border-[var(--edge-heavy)] shadow-2xl flex flex-col font-mono rounded-t-lg sm:rounded-sm overflow-hidden z-10"
          >
            {/* Header da janela do Terminal */}
            <div className="bg-[var(--raised)] border-b-2 border-[var(--edge-heavy)] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
                <span className="text-xs font-bold text-[var(--txt)] ml-2">
                  riuky@ifma-efrei:~$ (Dossier Interactive CLI)
                </span>
              </div>

              <button
                onClick={onClose}
                className="text-xs font-bold text-[var(--txt)] hover:text-rose-500 px-2 py-0.5 border border-[var(--edge)] bg-[var(--bg)]"
              >
                ✕ ESC
              </button>
            </div>

            {/* Sugestões rápidas de comandos */}
            <div className="px-4 py-2 bg-[var(--bg)] border-b border-[var(--edge)] flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted)]">
              <span className="font-bold text-[var(--txt)] mr-1">Comandos rápidos:</span>
              {quickCommands.map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => handleCommand(cmd)}
                  className="px-2 py-0.5 bg-[var(--raised)] border border-[var(--edge)] hover:border-[var(--edge-heavy)] text-[var(--txt)] text-[10px] font-semibold rounded hover:bg-[var(--accent)] hover:text-white transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Corpo do Terminal (Output) */}
            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[var(--bg)] text-xs">
              <div className="text-[var(--muted)] border-b border-[var(--edge)] pb-3 whitespace-pre-line leading-relaxed">
                {t('cli.welcome')}
              </div>

              {history.map((item) => (
                <div key={item.id} className="space-y-2">
                  <div className="flex items-center gap-2 text-[var(--txt)] font-bold">
                    <span className="text-emerald-500">alex@dossier:~$</span>
                    <span>{item.command}</span>
                  </div>
                  <div className="pl-4 border-l-2 border-[var(--edge)] py-1">
                    {item.response}
                  </div>
                </div>
              ))}

              <div ref={bottomRef} />
            </div>

            {/* Linha de Prompt / Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleCommand(input)
              }}
              className="p-3 bg-[var(--raised)] border-t-2 border-[var(--edge-heavy)] flex items-center gap-2"
            >
              <span className="text-emerald-500 font-bold text-xs">alex@dossier:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t('cli.placeholder')}
                className="flex-1 bg-transparent text-[var(--txt)] font-mono text-xs focus:outline-none placeholder:text-[var(--muted)]"
              />
              <button
                type="submit"
                className="btn-primary px-3 py-1 text-xs rounded"
              >
                EXECUTAR
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
