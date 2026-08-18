# 🎯 DECISÕES TÉCNICAS (ADRs)

**Arquivo de Decisões Arquiteturais**

---

## ADR-001: Usar .NET 9 como Runtime

**Status:** ✅ Aprovado (revisado em 2026-08-18)  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Backend, DevOps

### Contexto
Precisávamos escolher a versão do .NET para backend. Opções:
- .NET 8 (LTS)
- .NET 9 (SDK já instalado na máquina de desenvolvimento)
- .NET 10 (mais recente, exigiria instalar novo SDK)

### Decisão
**Usar .NET 9** como versão padrão, por já estar instalado no ambiente de desenvolvimento e evitar fricção desnecessária no início do projeto.

### Consequências

✅ **Positivas:**
- Nenhuma instalação adicional necessária
- Totalmente compatível com Entity Framework Core, Swashbuckle e o restante da stack planejada
- Performance e recursos modernos equivalentes ao necessário para o MVP

⚠️ **Negativas:**
- Não é a versão mais recente disponível
- Pode ser necessário migrar para .NET 10 no futuro conforme ciclo de suporte

### Alternativas Consideradas
- ❌ .NET 8: Mais antigo, sem vantagem sobre o 9 já disponível
- ❌ .NET 10: Exigiria instalar novo SDK antes de começar a codificar; decidimos priorizar velocidade de início do MVP

---

## ADR-002: Usar React 19 + TypeScript

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Frontend, DevOps

### Contexto
Precisávamos escolher framework frontend. Opções:
- React 18 (estável, maduro)
- React 19 (novo, com melhorias)
- Vue 3, Svelte (alternativas)

### Decisão
**Usar React 19 + TypeScript**.

### Consequências

✅ **Positivas:**
- Comunidade grande
- Muito conteúdo de aprendizado
- TypeScript garante type safety
- Melhor para portfólio
- Ferramentas maduras (Vite, testing)

⚠️ **Negativas:**
- React 19 é novo, pode ter bugs
- Overhead de dependências

### Alternativas Consideradas
- ❌ React 18: Funciona bem, mas React 19 é melhor
- ❌ Vue/Svelte: Comunidade menor, mais difícil contratar

---

## ADR-003: Usar PostgreSQL

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Backend, Banco de Dados

### Contexto
Banco de dados para persistência. Opções:
- PostgreSQL (open-source, poderoso)
- SQL Server (pago, integração com .NET)
- MongoDB (NoSQL, diferente)

### Decisão
**Usar PostgreSQL** como banco de dados principal.

### Consequências

✅ **Positivas:**
- Open-source (sem custos)
- Muito poderoso e confiável
- Excelente com EF Core
- JSON support nativo
- Boa performance

⚠️ **Negativas:**
- Menos integração nativa com .NET vs SQL Server
- Não é gerenciado automaticamente no Azure

### Alternativas Consideradas
- ❌ SQL Server: Custo, vendor lock-in
- ❌ MongoDB: Não é relacional, não encaixa

---

## ADR-004: Usar Vite como Build Tool

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Frontend, Performance

### Contexto
Build tool para React. Opções:
- Vite (rápido, moderno)
- Webpack (tradicional, complexo)
- Parcel (simples, menos features)

### Decisão
**Usar Vite** para build, dev server e bundling.

### Consequências

✅ **Positivas:**
- Muito rápido (ES modules nativo)
- Dev server quase instantâneo
- Configuração simples
- Build otimizado
- Melhor DX (developer experience)

⚠️ **Negativas:**
- Menos ecossistema que Webpack
- Documentação ainda em crescimento

### Alternativas Consideradas
- ❌ Webpack: Lento, complexo, configuração pesada
- ❌ Parcel: Simples mas sem features necessárias

---

## ADR-005: Separar Frontend e Backend no Mesmo Servidor

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Arquitetura, Deploy, Performance

### Contexto
Como servir frontend e backend. Opções:
- Frontend e Backend no mesmo servidor
- Frontend em CDN, Backend separado
- Frontend em servidor estático, Backend em servidor diferente

### Decisão
**MVP: Frontend e Backend no mesmo servidor**  
**Futuro: Separação em infraestrutura**

### Consequências

✅ **Positivas (MVP):**
- Deployment simplificado
- Sem problemas de CORS
- Custo menor
- Mais fácil para começar

⚠️ **Negativas:**
- Menos escalabilidade individual
- Acoplamento de deploy

✅ **Futuro:**
- Frontend em CDN (CloudFlare)
- Backend em container (Docker)
- Escalabilidade horizontal

### Alternativas Consideradas
- ❌ Separado desde início: Over-engineering para MVP
- ✅ Separação futura: Permite crescimento

---

## ADR-006: Validação em Frontend + Backend

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Frontend, Backend, Segurança

### Contexto
Onde validar dados. Opções:
- Apenas frontend (rápido, mas inseguro)
- Apenas backend (seguro, mas lento)
- Frontend + Backend (melhor UX e segurança)

### Decisão
**Validar em Frontend (Zod) + Backend (FluentValidation)**.

### Consequências

✅ **Positivas:**
- Melhor UX (feedback instantâneo)
- Segurança garantida (backend valida)
- Economiza requests para dados inválidos
- Padrão da indústria

⚠️ **Negativas:**
- Código duplicado (Zod + FluentValidation)
- Mantém dois validadores

### Alternativas Consideradas
- ❌ Apenas frontend: Inseguro
- ❌ Apenas backend: Péssima UX

---

## ADR-007: Usar HTTPS em Desenvolvimento

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Segurança, Desenvolvimento, Testing

### Contexto
HTTPS local é complicado. Opções:
- HTTP local (simples)
- HTTPS local com certificados auto-assinados (seguro)

### Decisão
**Usar HTTPS mesmo em desenvolvimento**.

### Consequências

✅ **Positivas:**
- Mais próximo de produção
- Testa CORS/segurança real
- Previne bugs relacionados a HTTPS

⚠️ **Negativas:**
- Certificados auto-assinados requerem aceitação no navegador
- Setup um pouco mais complexo

### Alternativas Consideradas
- ❌ HTTP local: Pode mascarar bugs de segurança

---

## ADR-008: Git Flow com Main, Develop, Feature Branches

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Versionamento, CI/CD, Colaboração

### Contexto
Estratégia de branches. Opções:
- Main apenas (muito simples)
- Git Flow (complexo, poderoso)
- Trunk-based (moderno, CI/CD)

### Decisão
**Git Flow simplificado:**
- `main` → produção
- `develop` → staging/integração
- `feature/*` → features individuais

### Consequências

✅ **Positivas:**
- Organizado
- Fácil entender quem faz o quê
- Releases bem definidas

⚠️ **Negativas:**
- Um pouco mais complexo que trunk-based
- Pode ter branches "velhas"

### Alternativas Consideradas
- ❌ Main apenas: Sem controle
- ✅ Trunk-based: Poderia usar, mas Git Flow é mais claro

---

## ADR-009: Testes com Vitest (Frontend) + xUnit (Backend)

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Frontend, Backend, Qualidade

### Contexto
Frameworks de testes. Opções:
- Jest (padrão React) vs Vitest (moderno, rápido)
- NUnit vs xUnit (.NET)

### Decisão
**Vitest para frontend, xUnit para backend**.

### Consequências

✅ **Positivas:**
- Vitest é rápido, moderno, compatível com Jest
- xUnit é padrão .NET, simples
- Ambos têm comunidade forte

⚠️ **Negativas:**
- Vitest é mais novo que Jest
- Alguns padrões de Jest podem não funcionar

### Alternativas Consideradas
- ❌ Jest: Funciona bem, mas Vitest é mais rápido
- ❌ NUnit: Funciona bem, xUnit é padrão moderno

---

## ADR-010: Tailwind CSS para Styling

**Status:** ✅ Aprovado  
**Data:** 2026-08-17  
**Decisor:** Projeto  
**Afetados:** Frontend, Design, Produtividade

### Contexto
Solução de styling. Opções:
- Tailwind CSS (utility-first)
- CSS Modules (scoped CSS)
- Styled Components (CSS-in-JS)

### Decisão
**Usar Tailwind CSS** para todos os estilos.

### Consequências

✅ **Positivas:**
- Muito rápido de desenvolver
- Consistência garantida
- Build otimizado (purge CSS)
- Responsividade fácil
- Comunidade grande

⚠️ **Negativas:**
- Markup pode ficar verboso
- Curva de aprendizado

### Alternativas Consideradas
- ❌ CSS Modules: Mais controle mas lento
- ❌ Styled-components: Overhead, mais complexo

---

## Sumário de Decisões

| # | Decisão | Status | Impacto |
|---|---------|--------|--------|
| 1 | .NET 10 | ✅ | Alto |
| 2 | React 19 + TS | ✅ | Alto |
| 3 | PostgreSQL | ✅ | Alto |
| 4 | Vite | ✅ | Médio |
| 5 | Same server MVP | ✅ | Alto |
| 6 | Validação dupla | ✅ | Médio |
| 7 | HTTPS dev | ✅ | Baixo |
| 8 | Git Flow | ✅ | Médio |
| 9 | Vitest + xUnit | ✅ | Médio |
| 10 | Tailwind CSS | ✅ | Médio |

---

## Como Adicionar Novas Decisões

Quando uma decisão importante for tomada:

1. Crie um novo ADR seguindo o template
2. Use número sequencial (ADR-011, etc)
3. Documentar contexto, decisão, consequências
4. Adicionar à tabela de sumário
5. Commit com `docs: add ADR-XXX`

---

**Última atualização:** 2026-08-17
