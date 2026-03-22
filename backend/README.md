# Backend — Automação Comercial e Industrial

API REST para o sistema de gestão comercial e industrial. Desenvolvida com **Fastify**, **TypeScript**, **Prisma ORM** e **PostgreSQL**.

## Pré-requisitos

- Node.js 18+
- PostgreSQL rodando localmente (ou via Docker)
- npm ou yarn

## Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais do PostgreSQL

# 3. Gerar o Prisma Client e rodar as migrations
npx prisma generate
npx prisma migrate dev --name init

# 4. Popular o banco com dados iniciais (roles + admin)
npm run prisma:seed

# 5. Iniciar o servidor em modo desenvolvimento
npm run dev
```

## Estrutura de Pastas

```
src/
├── config/          # Configurações (env, logger, swagger, prisma)
├── shared/
│   ├── errors/      # AppError customizado
│   ├── middlewares/  # Auth, RBAC, Error handler
│   └── utils/       # JWT, Password helpers
├── modules/
│   ├── auth/        # Login, Refresh Token
│   └── user/        # Profile (rota protegida)
├── app.ts           # Instância Fastify + plugins
└── server.ts        # Entry point
```

## Endpoints

| Método | Rota            | Descrição                  | Auth |
|--------|-----------------|----------------------------|------|
| GET    | `/health`       | Health check               | ❌   |
| POST   | `/auth/login`   | Login com email e senha    | ❌   |
| POST   | `/auth/refresh` | Renovar access token       | ❌   |
| GET    | `/users/profile`| Perfil do usuário logado   | ✅   |

## Credenciais Padrão (dev)

- **Email:** admin@automacao.com
- **Senha:** admin123

## Scripts

| Script              | Descrição                           |
|---------------------|-------------------------------------|
| `npm run dev`       | Inicia em modo desenvolvimento      |
| `npm run build`     | Compila TypeScript para JavaScript  |
| `npm run start`     | Inicia a versão compilada           |
| `npm run prisma:generate` | Gera o Prisma Client         |
| `npm run prisma:migrate`  | Roda as migrations            |
| `npm run prisma:seed`     | Popula o banco com dados      |
| `npm run prisma:studio`   | Abre o Prisma Studio          |

## Documentação

Swagger UI disponível em: `http://localhost:3333/docs`
