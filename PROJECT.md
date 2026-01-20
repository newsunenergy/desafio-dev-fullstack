# Energy Simulator (React/Next + Node/Nest + MySQL)

Projeto completo do zero para o desafio:
- **Frontend**: Next.js (App Router) + TypeScript + TailwindCSS
- **Backend**: NestJS + TypeScript + validação (class-validator) + Swagger
- **DB**: MySQL + Prisma ORM
- **Docker**: docker-compose para subir tudo

## Estrutura
```
desafio-dev-fullstack/
  backend/
  frontend/
  docker-compose.yml
```

## Requisitos
- Node 18+ (recomendado Node 20)
- Docker (opcional, mas recomendado)

---

## 1) Rodar com Docker (recomendado)

```bash
docker compose up --build
```

Acesse:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:3001`
- Swagger: `http://localhost:3001/docs`
- MySQL: `localhost:3306` (user: app / pass: app / db: energy_sim)

> No container do backend, para simplificar, é usado `prisma db push` no startup.

---

## 2) Rodar local (sem docker)

### Backend
1) Configure o `.env`
```bash
cd backend
cp .env.example .env
```
2) Instale e gere o prisma client
```bash
npm install
npm run prisma:generate
```
3) Suba um MySQL local e aplique o schema
```bash
# npm run prisma:migrate

# opção B: prisma db push (mais simples)
npx prisma db push
```
4) Rodar
```bash
npm run start:dev
```

### Frontend
1) Configure o `.env`
```bash
cd frontend
cp .env.example .env
```
2) Instale e rode
```bash
npm install
npm run dev
```

---

## Endpoints (Backend)
Base URL: `http://localhost:3001`

### 1) Criar simulação
`POST /simulations`

Exemplo:
```bash
curl -X POST http://localhost:3001/simulations \
  -H "Content-Type: application/json" \
  -d '{
    "nomeCompleto": "João Silva",
    "email": "joao@email.com",
    "telefone": "+55 11 99999-0000",
    "informacoesDaFatura": [
      //sua_fatura.pdf
    ]
  }'
```

### 2) Listar simulações (com filtros)
`GET /simulations?nome=...&email=...&unidadeConsumidora=...&skip=0&take=20`

Exemplo:
```bash
curl "http://localhost:3001/simulations?unidadeConsumidora=3512&take=10"
```

### 3) Buscar por id
`GET /simulations/:id`
