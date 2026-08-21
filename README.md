# Riuky.dev — Portfólio Pessoal

Portfólio minimalista, editorial e sóbrio com Next.js 14 (App Router), Tailwind CSS v4, Framer Motion, alternador Dark/Light e suporte a i18n (PT-BR / EN).

## 🚀 Como Rodar

1. Entre na pasta do projeto:
```bash
cd riuky-portfolio
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra no navegador: [http://localhost:3000](http://localhost:3000)

## 📄 Adicionar Currículo

Coloque seu arquivo de currículo em PDF no caminho:
```
public/resume.pdf
```
O botão "Currículo" na Hero section já está configurado para abrir esse arquivo.

## 🛠️ Tecnologias

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **Framer Motion** (animações fluidas e sutis)
- **TypeScript**

## 🎨 Características de Design & UX

- **Dark / Light Mode Nativo**: Transição suave com persistência via `localStorage` e script anti-flash no `layout.tsx`.
- **i18n Nativo (PT-BR / EN)**: Alternador no cabeçalho com dicionário tipado em `lib/i18n/translations.ts`.
- **Design Editorial & Sóbrio**: Paleta muted (sem neon, sem cores berrantes), layout assimétrico, ritmo visual humano.
- **Estudos de Caso Detalhados**: Modais com problema, solução UX/UI, stack técnica e links de demonstração direta.
- **Seção RKY Studio**: Destaque para atuação empreendedora e desenvolvimento full-stack ponta a ponta.
