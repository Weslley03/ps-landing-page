# ps-landing-page

<img width="1186" height="617" alt="Captura de tela de 2026-06-22 13-16-23" src="https://github.com/user-attachments/assets/016a3685-a283-4b60-a4e1-25b498ef4aa2" />
<img width="983" height="644" alt="Captura de tela de 2026-06-22 13-16-53" src="https://github.com/user-attachments/assets/6a3fdb58-b8d1-431e-8993-151cbe467730" />

Site de compra do **player-statistics** - a plataforma que transforma a
pelada de fut7 em competição de verdade (ranking, overall, copa, fantasy,
minigames e imprensa por IA).

Construída em **Vite + React + TypeScript**, seguindo rigorosamente o
`player-statistics/DESIGN_SYSTEM.md` (dark-first, cor só como semântica, cards
translúcidos, fontes do sistema).

## Stack e convenções

- Vite + React 19 + TypeScript, **CSS Modules** por componente.
- Tokens do design system em `src/index.css` (`:root`).


- Ícones via **Lucide React**.
- Lint/Prettier alinhados às regras do monorepo: aspas simples, sem ponto e
  vírgula, `trailingComma: all`, `printWidth: 180` (`.prettierrc` +
  `eslint-plugin-prettier`).

## Scripts

```bash
npm run dev      # ambiente de desenvolvimento (http://localhost:5173)
npm run build    # typecheck + build de produção
npm run lint     # ESLint + Prettier (--fix)
npm run format   # Prettier --write
npm run preview  # serve o build de produção
```

## Como as páginas são geradas

`npm run build` grava o HTML pronto de `/`, `/termos` e `/privacidade` (`scripts/prerender.mjs`),
com os planos lidos da API. No navegador, o site busca os planos de novo em `/api/plans`, então
preço, limite e recursos mudados no banco aparecem sem novo deploy.

As telas em `public/telas` são do app, com um grupo fictício. Não use nomes, fotos ou escudos reais.

## Estrutura

```
api/plans.ts                   # servidor: repassa os planos da API sem expor o token
scripts/prerender.mjs          # gera o HTML no build
src/
  data/                        # planos, textos de navegação, dados da empresa
  components/ui/               # Section, SectionHeader, PhoneScreen, Wordmark
  components/landing/          # uma seção por arquivo
  pages/                       # Landing, Terms, Privacy
```
