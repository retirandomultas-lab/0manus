# Configuração do Backend

## Variáveis de Ambiente

Crie um arquivo `.env` na raiz do backend com as seguintes variáveis:

```
NODE_ENV=development
PORT=3001
FRONTEND_URL=http://localhost:3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=retira_multas
JWT_SECRET=sua_chave_secreta
JWT_EXPIRY=7d
```

## Instalação

```bash
npm install
```

## Desenvolvimento

```bash
npm run dev
```

## Build

```bash
npm run build
npm start
```

## APIs

- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/contact`
- GET `/api/contact` (admin)
- GET `/api/user/me`
- PUT `/api/user/me`
- GET `/api/admin/stats` (admin)
- GET `/api/admin/users` (admin)
- PUT `/api/admin/contacts/:id` (admin)
