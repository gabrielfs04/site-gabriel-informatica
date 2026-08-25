# MEMORY.md — Contexto de Continuidade (Fase 2: Design System + Home Page)

> Este arquivo existe para retomar o trabalho em uma sessão futura sem precisar reler todo o histórico.
> Última atualização: 2026-08-24.

## Onde estamos

**Fase 2 do CHECKLIST.md está substancialmente completa**: design system base + Home Page
funcionando, com dados de marca reais (não mais placeholders). Fases 3+ (rotas internas,
backend, formulários, testes/perf/a11y, deploy) **não foram iniciadas**.

Stack: React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (config CSS-first via `@theme` em
`index.css`, sem `tailwind.config.js`). Projeto: "Gabriel Informática", assistência técnica de
computadores/notebooks, Jundiaí/SP.

## Pendências imediatas (próximos passos)

1. **QA visual nunca foi feita.** A extensão Claude in Chrome nunca conectou nesta sessão
   (`tabs_context_mcp` retornou "not connected" em múltiplas tentativas). Ao retomar: tentar
   reconectar a extensão primeiro, ou pedir para o usuário abrir `http://localhost:5173`
   manualmente e reportar problemas visuais.
2. **Otimização de imagens (Fase 6/Performance)**: `simbolo.png` e `simbolo-mono.png` têm
   ~42KB cada em 912×912px mas são exibidos bem pequenos (36–160px). Vale converter para WebP
   ou gerar versões menores quando chegar a etapa de performance do checklist.
3. Servidor dev: pode já estar rodando em background na porta 5173 (houve conflito de porta
   "already in use" em execução anterior — checar com `curl http://localhost:5173` antes de
   subir um novo).

## Dados reais de marca e contato (fonte: `utils/DADOS-CONTATO.MD`, `utils/REFERENCIAS.MD`, `imagens/`)

- **Paleta exata** (extraída dos PNGs do logo com decodificador PNG feito à mão em Node, já
  que não havia ImageMagick/Python disponíveis):
  - Navy: `#0f1f33`
  - Azul: `#2563eb` (= Tailwind `blue-600` exato)
  - Azul claro (fundos escuros): `#3b82f6` (= `blue-500`)
  - Cinza do slogan: `#64748b` (= Tailwind `slate-500` exato)
  - WhatsApp: `#25d366` / dark `#1da851`
- **WhatsApp**: `5511930704704` (link via `https://wa.me/{numero}?text=...`)
- **E-mail**: `gabrielfs.ti04@gmail.com`
- **Instagram**: `https://www.instagram.com/gmaia.informatica/`
- **Assets reais** copiados de `imagens/` para `frontend/src/assets/brand/`:
  `simbolo.png`, `simbolo-mono.png`, `slogan-horizontal.png`, `slogan-vertical.png`,
  `slogan-fundo-escuro.png`. Também: `frontend/public/favicon.png` (= simbolo.png) e
  `frontend/public/og-image.png` (= slogan-horizontal.png).
- **Truque de recolorização**: `simbolo-mono.png` é uma silhueta sólida `#0f1f33`; para usar
  em fundos escuros aplica-se `filter: brightness(0) invert(1)` via CSS para virar branco.
- **Sites de referência** usados como inspiração de layout/animação (institutofuturos.com.br,
  websitesustentavel.com.br): inspiraram os contadores animados (stats do Hero) e a seção
  "Como funciona" com passos numerados.

## O que foi construído

### Config global
- `index.html`: `lang="pt-BR"`, meta description/keywords, Open Graph (incl. `og:image`),
  Google Fonts Inter (400–800) via preconnect, `theme-color: #0f1f33`, favicon real.
- `src/index.css`: tokens Tailwind v4 via `@theme` (`--color-primary-*` = escala blue exata,
  `--color-ink-*` = escala slate exata, `--color-navy`, `--color-navy-light`,
  `--color-whatsapp*`), fonte Inter, `--shadow-soft`/`--shadow-lifted`, bloco
  `@media (prefers-reduced-motion: reduce)` global para acessibilidade WCAG 2.2.
- `src/lib/cn.ts`: helper `cn()` (wrapper de `clsx`).
- `src/lib/constants.ts`: `COMPANY` (dados reais), `buildWhatsappLink()`, `NAV_LINKS`,
  `SERVICES` (9 serviços, 4 featured), `FEATURED_SERVICES`, `DIFFERENTIALS`,
  `HOW_IT_WORKS_STEPS`, `HOME_FAQS`. Ícones via `lucide-react`.

### Design system (`src/components/ui/`)
`Button` (polimórfico `<a>`/`<button>` via prop `href`, variants
`primary|outline|ghost|whatsapp`, sizes `sm|md|lg`, `forwardRef`), `Card`, `Badge`, `Label`,
`Input`, `Textarea`, `Select`, `Checkbox` (todos `forwardRef` para futuro React Hook Form),
`Alert`, `Reveal` (scroll-reveal via IntersectionObserver, dispara uma vez), `CountUp`
(contador animado com `requestAnimationFrame` + easing, respeita `prefers-reduced-motion`).
Barrel export em `src/components/ui/index.ts`.

### Layout (`src/components/layout/`)
`Container`, `Section` (prop `tone: default|white|primary`, header com eyebrow/title/description),
`Header` (sticky, hambúrguer mobile, logo real, CTA WhatsApp), `Footer` (logo real, nav,
contatos reais, ícone Instagram customizado, link para `/privacidade`).

### Outros componentes
- `src/components/icons/InstagramIcon.tsx`: SVG inline customizado — **`lucide-react` instalado
  não exporta `Instagram`** (ícones de marca removidos da lib), então foi criado manualmente.
- `src/components/LocalBusinessJsonLd.tsx`: injeta JSON-LD `LocalBusiness` via `useEffect`
  (name, email, sameAs Instagram, areaServed, address sem logradouro — não disponível).
- `src/hooks/useInView.ts`: hook usado pelo `Reveal`.

### Home Page (`src/components/home/` + `src/pages/Home.tsx`)
Ordem final: `Hero → ServicesGrid → HowItWorks → WhyChooseUs → QuoteCta → FaqPreview`.
- **Hero**: fundo `bg-navy`, grid decorativo + blobs de gradiente desfocados, headline,
  CTA WhatsApp + CTA outline "Ver serviços", 3 stats com `CountUp` (10 anos / 500 clientes /
  100% garantia), círculo decorativo com `simbolo-mono.png` invertido em branco, cards
  flutuantes "Serviço garantido" e "Avaliação 5 estrelas".
- **ServicesGrid**: grid dos `FEATURED_SERVICES`, `Reveal` escalonado (`delay={index*80}`),
  cada card linka pro WhatsApp com mensagem pré-preenchida.
- **HowItWorks** (nova seção, `id="como-funciona"`): 3 passos numerados com linha conectora
  (desktop), `Reveal` escalonado (`delay={index*120}`).
- **WhyChooseUs**: 3 diferenciais, tone `white`, itens em `Reveal`.
- **QuoteCta**: tone `primary`, conteúdo em `Reveal` único.
- **FaqPreview**: accordion nativo `<details>/<summary>`, tone default (`ink-50`), em `Reveal`.

`src/App.tsx` renderiza: `LocalBusinessJsonLd → Header → main(Home) → Footer`.

### Assets deletados (limpeza do scaffold Vite)
`src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`, `src/App.css`,
`public/icons.svg`, `public/favicon.svg` (substituído por `favicon.png`).

## Erros conhecidos e correções já aplicadas (não repetir)

- `h-13` não existe na escala padrão do Tailwind (pula de 12 para 14) → corrigido para `h-12`
  em `Button.tsx` (size `lg`).
- `lucide-react` não exporta `Instagram` (confirmado via inspeção do módulo) → usar o
  `InstagramIcon` customizado em `src/components/icons/`, não tentar reimportar de lucide.
- `oxlint` regra `react(set-state-in-effect)`: em `CountUp.tsx`, o `setDisplay` precisa
  acontecer **dentro** do callback `tick()` do `requestAnimationFrame`, não sincronamente no
  corpo do `useEffect` — já corrigido, manter esse padrão se mexer no componente.
- Extensão Chrome (`mcp__claude-in-chrome__*`) não conecta nesta sessão — não insistir mais
  de 2-3 tentativas; usar `WebFetch` como fallback textual para análise de sites de referência,
  e ser transparente com o usuário sobre a limitação.

## Validações já rodadas com sucesso

- `tsc -b` (type-check) limpo.
- `npm run lint` (oxlint) limpo.
- `npm run build` (vite build) limpo — bundle `index-*.js` ~219KB (gzip ~69KB).
- `curl` no dev server confirmou HTML servido corretamente com `lang="pt-BR"` e favicon real.
- **Não validado**: aparência visual real no navegador (bloqueado pela extensão desconectada).

## Roadmap restante (não iniciado)

- **Fase 3**: páginas de detalhe de Serviços, Sobre, FAQ completa — requer instalar
  `react-router-dom` (ainda não instalado).
- **Fase 4**: API backend (.NET 9 já scaffolded em `backend/`, ver `docs/ARQUITETURA.md`).
- **Fase 5**: React Hook Form + Zod, formulários de Contato/Orçamento.
- **Fase 6**: testes, performance (inclui otimização de imagens mencionada acima),
  acessibilidade, auditoria de segurança.
- **Fase 7/8**: deploy, pós-lançamento.
