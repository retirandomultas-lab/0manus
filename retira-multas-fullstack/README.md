# 🚀 Retira Multas - Full Stack Complete

**Landing page profissional + Backend completo + Banco de dados**

Solução completa para Retira Multas — especializada em recurso de multas de trânsito, defesa de suspensão de CNH e suporte jurídico.

---

## 📋 Índice

- [Características](#características)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Desenvolvimento](#desenvolvimento)
- [Deployment](#deployment)
- [APIs](#apis)
- [Banco de Dados](#banco-de-dados)

---

## ✨ Características

### Frontend
- ✅ React 19 + TypeScript
- ✅ 12 seções completas
- ✅ 7 CTAs estratégicos
- ✅ Responsivo (mobile/tablet/desktop)
- ✅ Dark mode (Preto + Amarelo)
- ✅ Animações suaves
- ✅ SEO otimizado

### Backend
- ✅ Node.js + Express
- ✅ Autenticação JWT
- ✅ APIs RESTful completas
- ✅ Validação de dados
- ✅ Error handling
- ✅ CORS configurado
- ✅ Logging

### Banco de Dados
- ✅ PostgreSQL
- ✅ Schema completo
- ✅ Triggers e Views
- ✅ Migrations
- ✅ Auditoria
- ✅ Relacionamentos

### Autenticação
- ✅ Registro de usuários
- ✅ Login com JWT
- ✅ Proteção de rotas
- ✅ Permissões (user/admin)
- ✅ Sessões

---

## 📁 Estrutura do Projeto

```
retira-multas-fullstack/
├── frontend/                    # React + Vite
│   ├── client/
│   │   ├── src/
│   │   │   ├── pages/          # Páginas (Home, 404)
│   │   │   ├── components/     # Componentes UI
│   │   │   ├── contexts/       # Contextos React
│   │   │   ├── hooks/          # Custom hooks
│   │   │   ├── lib/            # Utilitários
│   │   │   ├── App.tsx         # App principal
│   │   │   ├── main.tsx        # Entry point
│   │   │   └── index.css       # Estilos globais
│   │   ├── public/             # Assets estáticos
│   │   └── index.html          # HTML base
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── README.md
│
├── backend/                     # Node.js + Express
│   ├── src/
│   │   ├── routes/             # Rotas API
│   │   │   ├── auth.ts         # Autenticação
│   │   │   ├── contact.ts      # Contatos
│   │   │   ├── user.ts         # Usuários
│   │   │   └── admin.ts        # Admin
│   │   ├── middleware/         # Middleware
│   │   │   ├── auth.ts         # Auth middleware
│   │   │   └── errorHandler.ts # Error handler
│   │   ├── types/              # TypeScript types
│   │   ├── db/                 # Database
│   │   ├── config/             # Configurações
│   │   └── index.ts            # Server principal
│   ├── package.json
│   ├── tsconfig.json
│   ├── CONFIG.md               # Configuração
│   └── README.md
│
├── database/                    # PostgreSQL
│   ├── schema.sql              # Schema completo
│   ├── migrations.sql          # Migrations
│   └── README.md
│
├── docs/                        # Documentação
│   ├── API.md                  # Documentação API
│   ├── SETUP.md                # Setup completo
│   ├── DEPLOYMENT.md           # Deploy
│   └── ARCHITECTURE.md         # Arquitetura
│
└── README.md                    # Este arquivo
```

---

## ✅ Requisitos

### Global
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 ou **pnpm** >= 8.0.0
- **Git**

### Backend
- **PostgreSQL** >= 12.0
- **npm** ou **pnpm**

### Frontend
- **npm** ou **pnpm**

**Verificar versões:**
```bash
node --version
npm --version
psql --version
```

---

## 🚀 Instalação

### 1. Clonar Projeto

```bash
git clone https://seu-repositorio.git
cd retira-multas-fullstack
```

### 2. Instalar Frontend

```bash
cd frontend
npm install
```

### 3. Instalar Backend

```bash
cd ../backend
npm install
```

### 4. Configurar Banco de Dados

```bash
# Criar banco de dados
createdb retira_multas

# Executar schema
psql retira_multas < ../database/schema.sql

# Criar arquivo .env no backend
cp CONFIG.md .env
# Editar .env com suas credenciais
```

### 5. Configurar Variáveis de Ambiente

**Frontend** (`frontend/.env.local`):
```env
VITE_APP_URL=http://localhost:3000
VITE_WHATSAPP_NUMBER=5547997624005
```

**Backend** (`backend/.env`):
```env
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=retira_multas
JWT_SECRET=sua_chave_secreta_super_segura
```

---

## 💻 Desenvolvimento

### Terminal 1 - Frontend

```bash
cd frontend
npm run dev
# Acesso: http://localhost:3000
```

### Terminal 2 - Backend

```bash
cd backend
npm run dev
# Acesso: http://localhost:3001
```

### Verificar Tipos TypeScript

```bash
# Frontend
cd frontend && npm run type-check

# Backend
cd backend && npm run type-check
```

---

## 🏗️ Build & Deploy

### Build Frontend

```bash
cd frontend
npm run build
# Saída: dist/
```

### Build Backend

```bash
cd backend
npm run build
# Saída: dist/
```

### Start Produção

```bash
# Backend
cd backend
npm start

# Frontend (servir dist/)
npm install -g serve
serve dist -l 3000
```

---

## 🌐 Deployment

### Vercel (Frontend)

```bash
cd frontend
npm run build
# Fazer push para GitHub
# Conectar no Vercel
# Deploy automático
```

### Railway (Backend + Banco)

```bash
# Conectar repositório no Railway
# Configurar variáveis de ambiente
# Deploy automático
```

### Docker

```bash
# Build
docker build -t retira-multas .

# Run
docker run -p 3000:3000 -p 3001:3001 retira-multas
```

---

## 🔌 APIs

### Autenticação

**POST** `/api/auth/register`
```json
{
  "nome": "João Silva",
  "email": "joao@example.com",
  "telefone": "5547999999999",
  "senha": "senha123"
}
```

**POST** `/api/auth/login`
```json
{
  "email": "joao@example.com",
  "senha": "senha123"
}
```

### Contato

**POST** `/api/contact`
```json
{
  "nome": "João",
  "email": "joao@example.com",
  "telefone": "5547999999999",
  "cidade": "Blumenau",
  "assunto": "Multa de trânsito",
  "mensagem": "Preciso de ajuda com uma multa"
}
```

**GET** `/api/contact` (admin)
```
Headers: Authorization: Bearer {token}
```

### Usuário

**GET** `/api/user/me`
```
Headers: Authorization: Bearer {token}
```

**PUT** `/api/user/me`
```json
{
  "nome": "João Silva",
  "telefone": "5547999999999"
}
```

### Admin

**GET** `/api/admin/stats`
```
Headers: Authorization: Bearer {token}
```

**GET** `/api/admin/users`
```
Headers: Authorization: Bearer {token}
```

**PUT** `/api/admin/contacts/:id`
```json
{
  "status": "respondido"
}
```

---

## 🗄️ Banco de Dados

### Tabelas

- **usuarios** - Usuários do sistema
- **contatos** - Formulário de contato
- **casos** - Casos de multas/suspensão
- **caso_atualizacoes** - Histórico de casos
- **sessoes** - Sessões de usuários
- **auditoria** - Log de auditoria
- **configuracoes** - Configurações do sistema

### Views

- **usuarios_ativos** - Usuários ativos
- **contatos_pendentes** - Contatos novos
- **casos_por_usuario** - Estatísticas por usuário

### Triggers

- Atualizar `atualizado_em` automaticamente
- Registrar auditoria em INSERT/UPDATE/DELETE

---

## 📚 Documentação Adicional

- [API.md](./docs/API.md) - Documentação completa da API
- [SETUP.md](./docs/SETUP.md) - Setup detalhado
- [DEPLOYMENT.md](./docs/DEPLOYMENT.md) - Guias de deploy
- [ARCHITECTURE.md](./docs/ARCHITECTURE.md) - Arquitetura do projeto

---

## 🐛 Troubleshooting

### Erro: "Cannot connect to database"

```bash
# Verificar PostgreSQL
psql -U postgres -d retira_multas

# Reiniciar PostgreSQL
sudo systemctl restart postgresql
```

### Erro: "Port already in use"

```bash
# Frontend (porta 3000)
npm run dev -- --port 3001

# Backend (porta 3001)
PORT=3002 npm run dev
```

### Erro: "Module not found"

```bash
# Frontend
cd frontend && rm -rf node_modules && npm install

# Backend
cd backend && rm -rf node_modules && npm install
```

---

## 📞 Suporte

**WhatsApp:** https://wa.me/5547997624005  
**Email:** contato@retiramultas.com.br

---

## 📄 Licença

MIT License

---

**Desenvolvido com ❤️ para Retira Multas**

**Versão:** 1.0.0  
**Data:** 2026-05-16  
**Status:** ✅ Pronto para Produção
