# 📋 PROJETO: Site Profissional - Empresa de T.I.

**Status:** Planejado | **Versão:** 1.0 | **Última atualização:** 2026-08-17

---

## 🎯 Objetivo do Projeto

Criar um **site profissional e otimizado** para uma mini empresa de T.I., funcionando como:
- **Ferramenta comercial** para gerar leads e facilitar orçamentos
- **Portfólio Full Stack** demonstrando boas práticas de desenvolvimento profissional

### Serviços Oferecidos
- ✅ Montagem de computadores
- ✅ Montagem de PC Gamer
- ✅ Formatação de computadores
- ✅ Backup e recuperação de dados
- ✅ Limpeza e manutenção de computadores
- ✅ Instalação e configuração de Windows
- ✅ Instalação e configuração de Microsoft Office/Microsoft 365
- ✅ Manutenção de notebooks
- ✅ Upgrades e suporte técnico

---

## 🎬 Objetivos Comerciais

O site deve:
- ✅ **Passar confiança** e profissionalismo
- ✅ **Explicar claramente** os serviços oferecidos
- ✅ **Facilitar pedidos de orçamento** com formulário intuitivo
- ✅ **Direcionar para WhatsApp** (canal principal de atendimento)
- ✅ **Otimização para buscas locais** (Google local)
- ✅ **Performance excepcional** (carregamento rápido)
- ✅ **Responsivo** e funcional em dispositivos móveis
- ✅ **Acessível** para todos os usuários

---

## 🏗️ Arquitetura e Stack Técnica

### Frontend
```
React 19 + TypeScript + Vite
├── Styling: Tailwind CSS
├── Testing: Vitest + React Testing Library
├── Forms: React Hook Form + Zod
└── Future: Playwright E2E
```

### Backend
```
ASP.NET Core 9 + C#
├── API: REST com Controllers + Swagger (Swashbuckle)
├── Database: PostgreSQL (ou SQL Server)
├── ORM: Entity Framework Core
├── Testing: xUnit
└── Validation: Data Annotations + FluentValidation
```

### DevOps & CI/CD
```
├── Versionamento: Git + GitHub
├── CI/CD: GitHub Actions
├── Hospedagem: ASP.NET Core + React compilado
└── Domínio: .com.br com HTTPS
```

### Hospedagem (Estratégia MVP)
```
https://suaempresa.com.br
├── Frontend compilado servido pelo ASP.NET Core
└── API no mesmo domínio: /api/*
```

---

## 📱 Estrutura do Site

### Páginas Principais
| Página | Rota | Objetivo |
|--------|------|----------|
| **Home** | `/` | Hero, serviços em destaque, CTA para contato |
| **Serviços** | `/servicos` | Lista de todos os serviços com cards |
| **Montagem PC Gamer** | `/montagem-pc-gamer` | Página detalhada do serviço |
| **Formatação** | `/formatacao-computador` | Página detalhada do serviço |
| **Manutenção** | `/manutencao-notebook` | Página detalhada do serviço |
| **Backup** | `/backup-recuperacao-dados` | Página detalhada do serviço |
| **Sobre** | `/sobre` | Histórico, missão, valores, equipe |
| **FAQ** | `/faq` | Perguntas frequentes por serviço |
| **Orçamento** | `/orcamento` | Formulário de solicitação de orçamento |
| **Contato** | `/contato` | Formulário + informações de contato + WhatsApp |
| **Política de Privacidade** | `/privacidade` | Requisitos LGPD |

---

## 🚀 MVP - Primeira Versão (Escopo)

### ✅ Funcionalidades Prioritárias
1. **Home** - Hero section + serviços em destaque
2. **Página de Serviços** - Grid com cards interativos
3. **Páginas Detalhadas** - 4 serviços principais com descrição completa
4. **Sobre** - Informações da empresa
5. **FAQ** - Dúvidas frequentes
6. **Formulário de Orçamento** - Integrado com backend
7. **Contato** - Informações + WhatsApp direto
8. **Responsividade** - Mobile-first
9. **SEO Básico** - Meta tags, sitemap, robots.txt
10. **LGPD** - Política de privacidade e consentimento

### 📝 Formulário de Orçamento

**Campos:**
```
- Nome (obrigatório)
- Telefone (obrigatório)
- E-mail (obrigatório)
- Tipo de Serviço (dropdown)
- Descrição (textarea)
- Data Preferida (opcional)
- Orçamento via WhatsApp (checkbox)
```

**Endpoint Backend:**
```
POST /api/orcamentos
Content-Type: application/json

{
  "nome": "string",
  "telefone": "string",
  "email": "string",
  "servicoId": "int",
  "descricao": "string",
  "dataPrimaria": "datetime?",
  "enviarWhatsapp": "boolean"
}

Response: 201 Created
{
  "id": "guid",
  "status": "Recebido",
  "dataCriacao": "datetime"
}
```

---

## 📂 Estrutura do Repositório

```
ti-company-site/
├── .github/
│   └── workflows/
│       ├── frontend-ci.yml
│       ├── backend-ci.yml
│       └── deploy.yml
├── docs/
│   ├── ARQUITETURA.md
│   ├── DECISOES.md
│   ├── API.md
│   ├── SETUP.md
│   └── adr/
│       ├── ADR-001-use-dotnet-10.md
│       ├── ADR-002-use-react.md
│       └── ADR-003-use-postgresql.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── public/
│   ├── tests/
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── Api/
│   │   │   └── Controllers/
│   │   ├── Application/
│   │   │   ├── Services/
│   │   │   └── DTOs/
│   │   ├── Domain/
│   │   │   └── Entities/
│   │   ├── Infrastructure/
│   │   │   └── Persistence/
│   │   └── Program.cs
│   ├── tests/
│   │   ├── Unit/
│   │   └── Integration/
│   ├── appsettings.json
│   ├── appsettings.Development.json
│   └── TiCompanyApi.csproj
├── .gitignore
├── README.md
├── LICENSE
├── docker-compose.yml
├── PROJETO.md (este arquivo)
└── CHECKLIST.md
```

---

## 🔧 Stack de Desenvolvimento

### Ferramentas Essenciais
| Ferramenta | Versão | Propósito |
|-----------|--------|-----------|
| Node.js | 20+ | Runtime frontend |
| .NET SDK | 10 | Runtime backend |
| PostgreSQL | 15+ | Banco de dados |
| Git | Latest | Versionamento |
| Docker | Latest | Containerização |

### Dependências Frontend Principais
```json
{
  "react": "^19.0.0",
  "typescript": "^5.0.0",
  "vite": "^5.0.0",
  "tailwindcss": "^4.0.0",
  "react-hook-form": "^7.51.0",
  "zod": "^3.22.0",
  "axios": "^1.6.0"
}
```

### Dependências Backend Principais
```xml
<ItemGroup>
  <PackageReference Include="Microsoft.EntityFrameworkCore" Version="9.0.0" />
  <PackageReference Include="Npgsql.EntityFrameworkCore.PostgreSQL" Version="9.0.0" />
  <PackageReference Include="FluentValidation" Version="11.0.0" />
  <PackageReference Include="xunit" Version="2.6.0" />
  <PackageReference Include="Swashbuckle.AspNetCore" Version="7.0.0" />
</ItemGroup>
```

---

## 📋 Estratégia de Branches

```
main (produção)
  ↑
  ├─ develop (staging)
  │   ↑
  │   ├─ feature/home-page
  │   ├─ feature/services-page
  │   ├─ feature/contact-form
  │   ├─ feature/api-quotes
  │   ├─ feature/database-setup
  │   └─ fix/responsive-design
  │
  └─ hotfix/critical-bug
```

### Padrão de Nomes
- `feature/nome-da-funcionalidade` - Novas features
- `fix/descricao-do-bug` - Correções de bugs
- `docs/descricao` - Documentação
- `refactor/descricao` - Refatoração de código
- `chore/descricao` - Dependências, configuração

---

## 💬 Padrão de Commits

Seguir **Conventional Commits**:

```bash
# Feature
git commit -m "feat: create home hero section with CTA"

# Bug fix
git commit -m "fix: validate customer email in quote form"

# Documentation
git commit -m "docs: add API documentation"

# Refactoring
git commit -m "refactor: extract button component"

# Tests
git commit -m "test: add home page integration tests"

# Chore
git commit -m "chore: update dependencies"
```

---

## 🔍 SEO e Google Local

### Estratégia de Localização
**Região:** Jundiaí, SP

**Palavras-chave alvo:**
```
- manutenção de computador em Jundiaí
- formatação de computador Jundiaí
- montagem pc gamer Jundiaí
- manutenção notebook Jundiaí
- assistência técnica computador Jundiaí
- limpeza de computador Jundiaí
```

### Implementação SEO
- ✅ Meta tags (title, description)
- ✅ Open Graph (redes sociais)
- ✅ URLs amigáveis
- ✅ Sitemap.xml
- ✅ robots.txt
- ✅ Schema.org (LocalBusiness)
- ✅ Google Business Profile
- ✅ Google Search Console
- ✅ Headings semânticos (H1, H2, H3)
- ✅ Alt text em imagens

---

## ⚡ Performance (Web Vitals)

### Metas
- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

### Estratégias
- ✅ Imagens em WebP/AVIF
- ✅ Lazy loading de componentes
- ✅ Code splitting automático (Vite)
- ✅ Tree shaking de dependências
- ✅ Compressão GZIP
- ✅ Cache de assets estáticos
- ✅ Minificação de CSS/JS
- ✅ Otimização de fontes (subset de caracteres)

---

## ♿ Acessibilidade (WCAG 2.2)

### Requisitos
- ✅ Contraste mínimo 4.5:1 (AA)
- ✅ Navegação por teclado completa
- ✅ Labels e ARIA labels apropriados
- ✅ Alt text em todas as imagens
- ✅ HTML semântico (nav, main, section, article)
- ✅ Foco visível em elementos interativos
- ✅ Elementos clicáveis com tamanho ≥ 44x44px
- ✅ Suporte a screen readers
- ✅ Sem captura automática de foco
- ✅ Avisos antes de conteúdo dinâmico

---

## 🔐 Segurança (OWASP)

### Implementações Obrigatórias
- ✅ Validação de entrada (frontend + backend)
- ✅ HTTPS/TLS em produção
- ✅ Secrets fora do repositório (.env)
- ✅ CORS configurado corretamente
- ✅ Tratamento seguro de erros (sem stack traces)
- ✅ Proteção contra XSS (Content Security Policy)
- ✅ Proteção contra SQL Injection (Parameterized queries)
- ✅ Rate limiting em endpoints críticos
- ✅ Validação de CSRF tokens
- ✅ Logs de auditoria

### Variáveis de Ambiente
```bash
# .env.example
VITE_API_URL=https://api.suaempresa.com.br
DATABASE_URL=postgresql://user:pass@localhost:5432/ticompany
JWT_SECRET=your-secret-key-here
CORS_ORIGIN=https://suaempresa.com.br
WHATSAPP_NUMBER=5511999999999
SMTP_USER=seu-email@gmail.com
SMTP_PASSWORD=sua-app-password
```

---

## ⚖️ LGPD e Privacidade

### Requisitos
- ✅ Política de Privacidade clara
- ✅ Checkbox de consentimento no formulário
- ✅ Informar finalidade da coleta
- ✅ Armazenar dados com criptografia
- ✅ Coletar apenas dados necessários
- ✅ Direito de acesso aos dados
- ✅ Direito de exclusão (DSAR)
- ✅ Retenção de dados definida (máximo 24 meses sem contato)

### Dados Coletados
- Nome
- Telefone (armazenado de forma segura)
- E-mail (armazenado de forma segura)
- Descrição do serviço

---

## 🔄 CI/CD com GitHub Actions

### Pipeline Frontend
```yaml
Frontend CI:
├── Checkout code
├── Setup Node.js
├── Install dependencies
├── Lint (ESLint)
├── Type check (TypeScript)
├── Tests (Vitest)
└── Build (Vite)
```

### Pipeline Backend
```yaml
Backend CI:
├── Checkout code
├── Setup .NET
├── Restore dependencies
├── Build
├── Run tests (xUnit)
├── Generate OpenAPI docs
└── Security scan (optional)
```

### Pipeline de Deploy (Futuro)
```yaml
Deploy:
├── Trigger: Merge em main
├── Build Docker image
├── Push para registro
└── Deploy em produção
```

---

## 📅 Roadmap e Evolução

### V1.0 (MVP - Atual)
- Site informativo com geração de leads
- Formulário de orçamento
- SEO local básico
- Mobile-first

### V2.0 (Q4 2026 - Futuro)
- Painel administrativo
- Autenticação de clientes
- Histórico de orçamentos
- Notificações por email
- Integração com gestão de clientes

### V3.0+ (2027 - Futuro)
- App mobile (React Native)
- Pagamentos online
- Agendamento de serviços
- Chat em tempo real
- IA para recomendações

---

## ✅ Plano de Execução (Ordem Detalhada)

### Fase 0: Preparação (Dia 1)
- [ ] Criar repositório no GitHub
- [ ] Estruturar pastas conforme PROJETO.md
- [ ] Criar README.md inicial
- [ ] Configurar .gitignore
- [ ] Criar CHECKLIST.md
- [ ] Definir padrões de código (Prettier, ESLint)

### Fase 1: Setup (Dias 2-3)
- [ ] Iniciar projeto React com Vite + TypeScript
- [ ] Configurar Tailwind CSS
- [ ] Criar layout base (Header, Footer, Layout principal)
- [ ] Setup básico do ASP.NET Core 10
- [ ] Configurar PostgreSQL localmente
- [ ] Setup do Entity Framework Core

### Fase 2: Frontend Base (Dias 4-7)
- [ ] Criar Design System (componentes reutilizáveis)
- [ ] Desenvolver Home page
- [ ] Desenvolver Serviços page
- [ ] Tornar totalmente responsivo
- [ ] Implementar SEO básico

### Fase 3: Serviços Detalhados (Dias 8-10)
- [ ] Criar 4 páginas de serviços principais
- [ ] Implementar navegação entre serviços
- [ ] Criar About page
- [ ] Criar FAQ page

### Fase 4: Backend API (Dias 11-14)
- [ ] Criar entities (Orcamento, Servico, etc)
- [ ] Setup do EF Core + migrações
- [ ] Criar endpoints da API (GET, POST)
- [ ] Implementar validações com FluentValidation
- [ ] Configurar OpenAPI/Swagger

### Fase 5: Integração (Dias 15-17)
- [ ] Criar Contact form no React
- [ ] Criar Quote form no React
- [ ] Integrar React com API
- [ ] Validações frontend
- [ ] Tratamento de erros

### Fase 6: Qualidade (Dias 18-20)
- [ ] Testes unitários (Frontend + Backend)
- [ ] Testes de integração
- [ ] Revisar performance (Core Web Vitals)
- [ ] Revisar acessibilidade
- [ ] Security scan

### Fase 7: Deploy (Dias 21-22)
- [ ] Registrar domínio
- [ ] Configurar HTTPS
- [ ] Setup CI/CD (GitHub Actions)
- [ ] Fazer deploy em staging
- [ ] Testes em produção

### Fase 8: Pós-Launch (Dia 23+)
- [ ] Registrar Google Business Profile
- [ ] Configurar Google Search Console
- [ ] Monitorar performance
- [ ] Coletar feedback
- [ ] Planejar V2

---

## 📞 Contato e Próximos Passos

**Status:** Pronto para iniciar desenvolvimento

**Próxima ação:** 
1. Confirmar nome da empresa
2. Definir domínio (.com.br)
3. Preparar logo/identidade visual
4. Criar repositório no GitHub
5. Iniciar Fase 0

---

## 📎 Anexos

- `CHECKLIST.md` - Checklist de execução do projeto
- `docs/ARQUITETURA.md` - Detalhes técnicos
- `docs/API.md` - Documentação de endpoints
- `docs/DECISOES.md` - Decisões técnicas

---

**Documento criado para guiar todo o desenvolvimento do projeto.**
**Atualizar conforme progresso e decisões durante execução.**
