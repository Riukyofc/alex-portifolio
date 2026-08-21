import type { Metadata, Viewport } from 'next'
import { Merriweather, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/lib/theme/ThemeContext'
import { LanguageProvider } from '@/lib/i18n/LanguageContext'

const serif = Merriweather({
  weight: ['300', '400', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-serif',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
})

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0A0A0A' },
    { media: '(prefers-color-scheme: light)', color: '#FFFFFF' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: 'Alex Castro Cutrim Jr. (Riuky) — Engineering Dossier',
  description:
    'Academic and technical dossier of Alex Castro Cutrim Junior (Riuky): Full-stack software engineering, UI/UX architecture, IFMA research, and EFREI Paris candidate.',
  keywords: [
    'Alex Castro Cutrim Junior',
    'Alex Cutrim',
    'Riuky',
    'Software Engineer',
    'UX/UI Designer',
    'Full-Stack Developer',
    'RKY Studio',
    'IFMA',
    'EFREI Paris',
    'Next.js',
    'React',
    'Research',
  ],
  authors: [{ name: 'Alex Castro Cutrim Junior (Riuky)', url: 'https://github.com/riukyofc' }],
  creator: 'Alex Castro Cutrim Junior',
  openGraph: {
    title: 'Alex Castro Cutrim Junior (Riuky) — Engineering Dossier',
    description:
      'Academic and technical dossier focusing on high-signal full-stack engineering and research.',
    url: 'https://riuky.dev',
    siteName: 'Riuky.dev — Alex Cutrim Jr.',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className="dark">
      <head>
        {/* script inline pra evitar flash de tema (FOUC) antes do paint inicial */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const saved = localStorage.getItem('riuky-theme');
                const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                if (saved === 'light' || (!saved && !prefersDark)) {
                  document.documentElement.classList.remove('dark');
                  document.documentElement.classList.add('light');
                } else {
                  document.documentElement.classList.remove('light');
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${serif.variable} ${mono.variable} font-serif antialiased min-h-screen selection:bg-[var(--accent)] selection:text-[var(--bg)]`}>
        <ThemeProvider>
          <LanguageProvider>
            {children}
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
