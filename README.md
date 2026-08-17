# 🖥️ Site Profissional - Empresa de T.I. (Gabriel Informática)

**Status:** Em Preparação | **Versão:** 0.1 | **Roadmap:** [PROJETO.md](./PROJETO.md)

## 📋 Descrição

Este é um projeto Full Stack para criar um site profissional de uma empresa de T.I., com foco em geração de leads e portfólio de desenvolvimento.

O site oferecerá serviços como:
- Montagem de computadores e PC Gamer
- Formatação e limpeza
- Manutenção de notebooks
- Backup e recuperação de dados
- Suporte técnico

## 🚀 Quick Start

### Pré-requisitos
- Node.js 20+
- .NET SDK 10
- PostgreSQL 15+
- Git

### Setup Rápido

```bash
# 1. Frontend
cd frontend
npm install
npm run dev

# 2. Backend (em outro terminal)
cd backend
dotnet restore
dotnet run
```

Acesse:
- Frontend: `http://localhost:5173`
- API Docs: `https://localhost:5001/swagger`

## 📁 Estrutura do Projeto

```
site-gabriel-informatica/
├── PROJETO.md              # 📖 Guia completo do projeto
├── CHECKLIST.md            # ✅ Rastreamento de tarefas
├── README.md               # Este arquivo
├── LICENSE                 # MIT License
├── .gitignore              # Git ignore rules
│
├── docs/
│   ├── ARQUITETURA.md      # Arquitetura técnica
│   ├── SETUP.md            # Instruções de setup detalhadas
│   ├── DECISOES.md         # ADRs e decisões técnicas
│   └── adr/                # Architecture Decision Records
│       ├── ADR-001-use-dotnet-10.md
│       ├── ADR-002-use-react.md
│       └── ADR-003-use-postgresql.md
│
├── frontend/               # React + TypeScript + Vite
│   ├── src/
│   ├── public/
│   ├── tests/
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── backend/                # ASP.NET Core 10
│   ├── src/
│   ├── tests/
│   ├── Program.cs
│   └── TiCompanyApi.csproj
│
└── .github/
    └── workflows/          # CI/CD (GitHub Actions)
        ├── frontend-ci.yml
        └── backend-ci.yml
```

## 📚 Documentação

- **[PROJETO.md](./PROJETO.md)** - Leia primeiro! Guia completo, stack técnica, arquitetura, roadmap
- **[CHECKLIST.md](./CHECKLIST.md)** - Rastreamento diário de tarefas e progresso
- **[docs/SETUP.md](./docs/SETUP.md)** - Instruções detalhadas de setup
- **[docs/ARQUITETURA.md](./docs/ARQUITETURA.md)** - Detalhes técnicos

## 🛠️ Stack Técnica

### Frontend
- React 19 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- React Hook Form (forms)
- Zod (validation)
- Vitest (testing)

### Backend
- ASP.NET Core 10
- C#
- Entity Framework Core
- PostgreSQL
- FluentValidation
- xUnit (testing)
- Swagger/OpenAPI

### DevOps
- Git + GitHub
- GitHub Actions (CI/CD)
- Docker (futuro)

## 📅 Fases do Desenvolvimento

1. **Fase 0** - Preparação e setup inicial
2. **Fase 1** - Setup do frontend e backend
3. **Fase 2** - Frontend base e home page
4. **Fase 3** - Páginas de serviços
5. **Fase 4** - Backend API
6. **Fase 5** - Integração frontend-backend
7. **Fase 6** - Testes e qualidade
8. **Fase 7** - Deploy
9. **Fase 8** - Pós-launch

Veja [CHECKLIST.md](./CHECKLIST.md) para detalhes.

## 🎯 Objetivos Principais

✅ Site profissional e rápido  
✅ Geração de leads (formulários)  
✅ Responsivo (mobile-first)  
✅ SEO otimizado para buscas locais  
✅ Acessível (WCAG 2.2)  
✅ Seguro (OWASP)  
✅ Conforme LGPD  
✅ Portfólio Full Stack  

## 🌍 Localização

**Empresa:** Gabriel Informática  
**Região:** Jundiaí, SP  
**Alvo de SEO:** Termos como "manutenção computador Jundiaí", "montagem PC gamer Jundiaí", etc.

## 📞 Contato

Gabriel Informática  
📱 WhatsApp: [A definir]  
📧 Email: [A definir]  
🌐 Website: [Em construção]

## 📝 Licença

MIT License - veja [LICENSE](./LICENSE)

## 🔗 Links Úteis

- [PROJETO.md - Leia primeiro!](./PROJETO.md)
- [CHECKLIST.md - Tarefas](./CHECKLIST.md)
- [Documentação completa](./docs)

---

**Próximo passo:** Leia [PROJETO.md](./PROJETO.md) para entender o contexto completo do projeto.

**Data de criação:** 2026-08-17  
**Status:** Preparação 🛠️
