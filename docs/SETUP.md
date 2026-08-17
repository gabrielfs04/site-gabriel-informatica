# 🛠️ SETUP DETALHADO - Instruções de Ambiente

Este documento contém instruções passo a passo para configurar o ambiente de desenvolvimento.

## 📋 Pré-requisitos

### Sistema Operacional
- Windows 10+ (WSL2 recomendado)
- macOS 11+
- Linux (Ubuntu 20.04+)

### Ferramentas Necessárias

1. **Node.js** (v20 ou superior)
   - Download: https://nodejs.org
   - Verificar: `node --version`

2. **.NET SDK** (v10)
   - Download: https://dotnet.microsoft.com/download
   - Verificar: `dotnet --version`

3. **PostgreSQL** (v15 ou superior)
   - Download: https://www.postgresql.org/download
   - Verificar: `psql --version`

4. **Git**
   - Download: https://git-scm.com/download
   - Verificar: `git --version`

5. **Editor de Código** (recomendado)
   - Visual Studio Code: https://code.visualstudio.com
   - Visual Studio Community: https://visualstudio.microsoft.com/community/

---

## 🚀 Setup do Frontend

### 1. Navegar para a pasta
```bash
cd frontend
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Configurar variáveis de ambiente
Criar arquivo `.env.local` na pasta `frontend/`:
```env
VITE_API_URL=http://localhost:5001
```

### 4. Iniciar servidor de desenvolvimento
```bash
npm run dev
```

Acesse: `http://localhost:5173`

### 5. Verificar se está funcionando
- Você deve ver a home page carregando
- Console deve estar limpo (sem erros)

### Scripts Disponíveis
```bash
npm run dev       # Inicia servidor de desenvolvimento
npm run build     # Build para produção
npm run preview   # Preview da build
npm run lint      # Verifica código (ESLint)
npm run format    # Formata código (Prettier)
npm run type-check # Verifica tipos (TypeScript)
npm test          # Executa testes
```

---

## 🔌 Setup do Backend

### 1. Navegar para a pasta
```bash
cd backend
```

### 2. Restaurar dependências
```bash
dotnet restore
```

### 3. Configurar banco de dados

#### Criar banco PostgreSQL
```bash
# Linux/macOS
createdb ti-company-dev
createuser ti_user
psql -U ti_user -d ti-company-dev

# Windows (no pgAdmin)
# Criar novo database: ti-company-dev
# Criar novo usuário: ti_user
```

### 4. Configurar connection string
Editar `appsettings.Development.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=ti-company-dev;Username=ti_user;Password=sua_senha"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information"
    }
  }
}
```

### 5. Aplicar migrações do banco
```bash
dotnet ef database update
```

### 6. Iniciar servidor
```bash
dotnet run
```

Acesse:
- API: `https://localhost:5001`
- Swagger: `https://localhost:5001/swagger`

### 7. Verificar se está funcionando
- Swagger deve estar acessível
- Nenhum erro nos logs
- Banco deve estar criado

### Scripts Disponíveis
```bash
dotnet build          # Build do projeto
dotnet run           # Executa o projeto
dotnet test          # Executa testes
dotnet watch run     # Executa com hot reload
dotnet ef migrations add [Name]  # Cria migração
dotnet ef database update        # Aplica migrações
```

---

## 📦 Banco de Dados

### Verificar Conexão
```bash
# Linux/macOS
psql -U ti_user -d ti-company-dev -c "SELECT 1;"

# Windows (usando pgAdmin ou psql)
psql -U ti_user -d ti-company-dev
```

### Ferramentas GUI (Opcional)
- **pgAdmin**: https://www.pgadmin.org (web-based)
- **DBeaver**: https://dbeaver.io (desktop)
- **DataGrip**: https://www.jetbrains.com/datagrip (pago)

---

## 🔧 Variáveis de Ambiente

### Frontend (`.env.local`)
```env
VITE_API_URL=http://localhost:5001
```

### Backend (`appsettings.Development.json`)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=ti-company-dev;Username=ti_user;Password=senha"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information"
    }
  }
}
```

**NUNCA commit estas variáveis!** Elas estão no `.gitignore`.

---

## ✅ Checklist de Verificação

- [ ] Node.js instalado (`node --version` retorna v20+)
- [ ] .NET SDK instalado (`dotnet --version` retorna 10)
- [ ] PostgreSQL instalado e rodando
- [ ] Git configurado
- [ ] Frontend clonado e dependências instaladas
- [ ] Backend clonado e dependências restauradas
- [ ] Banco de dados criado
- [ ] Frontend rodando em `http://localhost:5173`
- [ ] Backend rodando em `https://localhost:5001`
- [ ] Swagger acessível em `https://localhost:5001/swagger`

---

## 🐛 Troubleshooting

### Frontend não carrega
```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Backend com erro de conexão ao banco
```bash
# Verificar se PostgreSQL está rodando
# Windows: Services → PostgreSQL
# macOS: brew services start postgresql
# Linux: sudo systemctl start postgresql
```

### Porta 5173 ou 5001 já em uso
```bash
# Mudar porta do Vite (vite.config.ts)
server: { port: 5174 }

# Mudar porta do ASP.NET (launchSettings.json)
"applicationUrl": "https://localhost:5002;http://localhost:5003"
```

### Erro de CORS
- Verificar se backend está rodando
- Verificar `VITE_API_URL` no frontend
- Verificar CORS no backend (`Program.cs`)

---

## 📚 Próximas Etapas

1. ✅ Setup completo
2. 📖 Ler [PROJETO.md](../PROJETO.md)
3. ✅ Verificar [CHECKLIST.md](../CHECKLIST.md)
4. 🚀 Começar Fase 0 do desenvolvimento

---

**Último update:** 2026-08-17
