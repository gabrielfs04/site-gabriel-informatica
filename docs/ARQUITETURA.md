# 🏛️ ARQUITETURA DO SISTEMA

**Status:** Rascunho | **Data:** 2026-08-17 | **Revisor:** -

## 📐 Visão Geral

O sistema é uma arquitetura **cliente-servidor** com separação clara entre camadas.

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENTE (Frontend)                     │
│              React + TypeScript + Vite                      │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Pages │ Components │ Hooks │ Services │ Styles       │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   │ HTTP/HTTPS
                   │ REST API
                   ▼
┌─────────────────────────────────────────────────────────────┐
│                   SERVIDOR (Backend)                        │
│         ASP.NET Core Web API + C# + .NET 10               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ Controllers │ Services │ DTOs │ Validators │ Models  │   │
│  └──────────────────────────────────────────────────────┘   │
└──────────────────┬──────────────────────────────────────────┘
                   │
                   │ SQL/Queries
                   ▼
        ┌──────────────────────┐
        │   PostgreSQL Database │
        │  (ti-company-dev)    │
        └──────────────────────┘
```

---

## 🗂️ Estrutura de Pastas

### Frontend
```
frontend/
├── src/
│   ├── components/        # Componentes reutilizáveis
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Form/
│   │   ├── Layout/
│   │   └── ...
│   │
│   ├── pages/            # Páginas completas
│   │   ├── Home.tsx
│   │   ├── Services.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── FAQ.tsx
│   │   ├── Quote.tsx
│   │   └── [service]/
│   │
│   ├── hooks/            # Custom React hooks
│   │   ├── useApi.ts
│   │   ├── useForm.ts
│   │   └── ...
│   │
│   ├── lib/              # Utilitários
│   │   ├── api.ts        # Cliente HTTP (Axios)
│   │   ├── validators.ts # Validações com Zod
│   │   ├── constants.ts
│   │   └── helpers.ts
│   │
│   ├── types/            # Types TypeScript
│   │   ├── api.ts
│   │   ├── models.ts
│   │   └── ...
│   │
│   ├── styles/           # Estilos globais
│   │   └── globals.css
│   │
│   ├── App.tsx           # Componente raiz
│   └── main.tsx          # Entry point
│
├── public/               # Assets estáticos
├── tests/                # Testes do frontend
├── vite.config.ts        # Configuração do Vite
├── tsconfig.json         # Configuração TypeScript
└── package.json
```

### Backend
```
backend/
├── src/
│   ├── Api/
│   │   └── Controllers/
│   │       ├── OrcamentoController.cs
│   │       ├── ServicoController.cs
│   │       └── ...
│   │
│   ├── Application/
│   │   ├── Services/
│   │   │   ├── OrcamentoService.cs
│   │   │   ├── ServicoService.cs
│   │   │   └── ...
│   │   │
│   │   └── DTOs/
│   │       ├── CreateOrcamentoDto.cs
│   │       ├── OrcamentoResponseDto.cs
│   │       ├── ServicoDto.cs
│   │       └── ...
│   │
│   ├── Domain/
│   │   ├── Entities/
│   │   │   ├── Orcamento.cs
│   │   │   ├── Servico.cs
│   │   │   └── ...
│   │   │
│   │   └── Validators/
│   │       ├── CreateOrcamentoDtoValidator.cs
│   │       └── ...
│   │
│   ├── Infrastructure/
│   │   └── Persistence/
│   │       ├── AppDbContext.cs
│   │       ├── Migrations/
│   │       └── SeedData.cs
│   │
│   ├── Program.cs        # Configuração e startup
│   └── TiCompanyApi.csproj
│
├── tests/
│   ├── Unit/
│   │   ├── Services/
│   │   ├── Validators/
│   │   └── ...
│   │
│   └── Integration/
│       ├── Controllers/
│       ├── Database/
│       └── ...
│
├── appsettings.json
├── appsettings.Development.json
└── ...
```

---

## 🔄 Fluxo de Dados

### Exemplo: Solicitar Orçamento

```
1. User preenche formulário no Frontend
   ↓
2. React valida com Zod
   ↓
3. Axios POST → /api/orcamentos
   ↓
4. OrcamentoController recebe request
   ↓
5. FluentValidation valida DTOs
   ↓
6. OrcamentoService persiste no banco
   ↓
7. Retorna 201 Created com ID
   ↓
8. Frontend mostra mensagem de sucesso
```

---

## 📊 Modelos de Dados

### Orcamento
```csharp
public class Orcamento
{
    public int Id { get; set; }                    // PK
    public string Nome { get; set; }               // Obrigatório
    public string Telefone { get; set; }           // Obrigatório
    public string Email { get; set; }              // Obrigatório
    public int ServicoId { get; set; }             // FK
    public Servico Servico { get; set; }           // Navigation
    public string Descricao { get; set; }          // Obrigatório
    public DateTime? DataPreferida { get; set; }   // Opcional
    public bool EnviarWhatsapp { get; set; }       // Flag
    public DateTime DataCriacao { get; set; }      // Audit
    public string Status { get; set; }             // Enum: Recebido, Em Análise, Respondido
}
```

### Servico
```csharp
public class Servico
{
    public int Id { get; set; }                    // PK
    public string Nome { get; set; }               // Ex: "Montagem PC Gamer"
    public string Descricao { get; set; }          // Descrição breve
    public string Slug { get; set; }               // URL-friendly: "montagem-pc-gamer"
    public string Icone { get; set; }              // Classe CSS ou SVG
    public decimal PrecoIndicativo { get; set; }   // Opcional
    public DateTime DataCriacao { get; set; }      // Audit
}
```

---

## 🔌 Endpoints da API

### Orcamentos
```
POST   /api/orcamentos              # Criar novo orçamento
GET    /api/orcamentos              # Listar todos (com paginação)
GET    /api/orcamentos/{id}         # Buscar um orçamento
PATCH  /api/orcamentos/{id}         # Atualizar status (futuro)
DELETE /api/orcamentos/{id}         # Deletar (futuro)
```

### Serviços
```
GET    /api/servicos                # Listar todos
GET    /api/servicos/{id}           # Buscar um serviço
GET    /api/servicos/slug/{slug}    # Buscar por slug
```

### Health Check
```
GET    /health                      # Verificar saúde da API
```

---

## 🔐 Camadas de Segurança

1. **Frontend**
   - Validação com Zod
   - HTML sanitização
   - HTTPS obrigatório

2. **Backend**
   - Validação de entrada (FluentValidation)
   - Parametrized queries (EF Core)
   - CORS configurado
   - Rate limiting (futuro)
   - HTTPS obrigatório

3. **Banco de Dados**
   - Criptografia de dados sensíveis (futuro)
   - Backup automático (produção)
   - Isolamento de usuário

---

## 📈 Performance

### Frontend
- Code splitting automático (Vite)
- Lazy loading de rotas
- Imagens responsivas (WebP/AVIF)
- Bundle pequeno (~50KB gzipped)

### Backend
- Pagination nos endpoints de lista
- Caching de serviços (futuro)
- Query optimization com EF Core
- Connection pooling do PostgreSQL

### Banco de Dados
- Índices em colunas de busca
- Queries otimizadas
- Backup automático em produção

---

## 🚀 Deployment

### Estratégia MVP
```
Frontend (build React) + Backend (ASP.NET Core)
    ↓
Servido pelo ASP.NET Core
    ↓
PostgreSQL gerenciado
    ↓
HTTPS com certificado SSL
```

### Futuro (Escalabilidade)
```
Frontend → CDN (CloudFlare)
Backend → Container (Docker)
BD → Managed Database (Azure/AWS)
```

---

## 🔄 CI/CD Pipeline

```
GitHub Push
    ↓
GitHub Actions
    ├→ Frontend: Lint → Tests → Build
    └→ Backend: Build → Tests → Quality
    ↓
Deploy (manual em produção por enquanto)
```

---

## 📚 Decisões Arquiteturais

Para mais detalhes sobre decisões, veja [DECISOES.md](./DECISOES.md).

---

**Próxima etapa:** Começar desenvolvimento seguindo [CHECKLIST.md](../CHECKLIST.md)
