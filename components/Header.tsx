'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '@/lib/i18n/LanguageContext'
import ThemeToggle from './ThemeToggle'
import LanguageToggle from './LanguageToggle'
import TerminalDrawer from './TerminalDrawer'

export default function Header() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Atalho de teclado Ctrl+K ou Cmd+K para abrir terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const links = [
    { href: '#sobre', label: t('nav.abstract') },
    { href: '#trajetoria', label: t('nav.trajectory') },
    { href: '#competencias', label: t('nav.competencies') },
    { href: '#arquitetura', label: t('nav.architecture') },
    { href: '#projetos', label: t('nav.projects') },
    { href: '#pesquisa', label: t('nav.research') },
    { href: '#startup', label: t('nav.startup') },
    { href: '#contato', label: t('nav.contact') },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 font-mono ${
          scrolled
            ? 'bg-blur border-b-2 border-[var(--edge-heavy)] shadow-sm'
            : 'bg-[var(--bg)]/90 border-b border-[var(--edge)]'
        }`}
      >
        {/* Barra de telemetria e status acadêmico */}
        <div className="hidden sm:flex items-center justify-between max-w-6xl mx-auto px-6 py-1.5 text-[11px] text-[var(--muted)] border-b border-[var(--edge)] font-mono">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--txt)]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {t('meta.status')}
            </span>
            <span className="opacity-40">|</span>
            <span className="text-[var(--muted)]">{t('meta.docId')}</span>
          </div>
          <div className="flex items-center gap-4 text-[10px]">
            <span>IFMA · EFREI PARIS CANDIDATE</span>
            <span className="opacity-40">|</span>
            <button
              onClick={() => setTerminalOpen(true)}
              className="text-[var(--accent)] hover:underline flex items-center gap-1"
            >
              <span>[CLI: Ctrl+K]</span>
            </button>
          </div>
        </div>

        <nav className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          {/* Identificador de terminal */}
          <a
            href="#"
            className="text-xs sm:text-sm tracking-tight select-none text-[var(--txt)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5 font-mono"
          >
            <span className="text-[var(--muted)]">~/</span>
            <span className="font-bold">alex</span>
            <span className="text-[var(--muted)]">/</span>
            <span className="text-[var(--accent)] font-semibold">dossier</span>
          </a>

          {/* Links desktop principais */}
          <div className="hidden xl:flex items-center gap-3">
            {links.slice(0, 5).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-[var(--muted)] hover:text-[var(--txt)] transition-colors py-1 px-1.5 hover:bg-[var(--raised)] border border-transparent hover:border-[var(--edge)] font-mono"
              >
                <span className="text-[var(--accent)] mr-0.5">&gt;</span>
                {link.label}
              </a>
            ))}
          </div>

          {/* Controles de tema, idioma e terminal */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Botão de Terminal CLI */}
            <button
              onClick={() => setTerminalOpen(true)}
              className="btn-secondary px-2.5 py-1 text-[11px] font-mono rounded flex items-center gap-1.5 font-bold"
              title="Abrir Terminal Interativo (Ctrl+K)"
            >
              <span>&gt;_</span>
              <span className="hidden sm:inline">CLI</span>
            </button>

            <LanguageToggle />
            <ThemeToggle />

            {/* Botão mobile */}
            <button
              className="xl:hidden px-2.5 py-1 text-xs font-mono font-bold text-[var(--txt)] border border-[var(--edge-heavy)] bg-[var(--raised)]"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
            >
              {menuOpen ? '✕ FECHAR' : '☰ MENU'}
            </button>
          </div>
        </nav>

        {/* Menu mobile expansível */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden overflow-hidden border-b-2 border-[var(--edge-heavy)] bg-[var(--bg)] shadow-xl font-mono"
            >
              <div className="px-6 py-5 flex flex-col gap-2 text-xs max-h-[70vh] overflow-y-auto">
                <div className="text-[10px] uppercase tracking-wider text-[var(--muted)] pb-2 border-b border-[var(--edge)]">
                  // ÍNDICE COMPLETO DO DOSSIÊ
                </div>
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="py-2 px-3 text-[var(--txt)] hover:bg-[var(--raised)] border border-transparent hover:border-[var(--edge)] flex items-center justify-between"
                  >
                    <span>
                      <span className="text-[var(--accent)] mr-2">&gt;_</span>
                      {link.label}
                    </span>
                    <span className="text-[var(--muted)]">↗</span>
                  </a>
                ))}

                <button
                  onClick={() => {
                    setMenuOpen(false)
                    setTerminalOpen(true)
                  }}
                  className="btn-primary mt-2 py-2 text-xs w-full"
                >
                  &gt;_ ABRIR TERMINAL INTERATIVO (CLI)
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Terminal Interativo Drawer */}
      <TerminalDrawer
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </>
  )
}
