# 📋 PROJECT.md - Desafio Fullstack

## 🎯 Objetivo
Sistema de simulação de compensação energética com backend em NestJS e frontend em NextJS, seguindo Clean Architecture e DDD tático.

---

## 🏗️ Arquitetura

### Backend - Clean Architecture
```
backend/
├── src/
│   ├── domain/           # Entidades, Value Objects, Interfaces de Repositório
│   ├── application/      # Use Cases, DTOs
│   ├── infra/           # Prisma, Controllers, External APIs
│   └── presentation/    # Controllers REST, Mappers
├── prisma/
│   └── schema.prisma    # Modelo de dados
└── Dockerfile
```

### Frontend - NextJS 14
```
frontend/
├── src/
│   ├── app/             # App Router do NextJS
│   ├── components/      # Componentes reutilizáveis
│   ├── services/        # API Services (Axios)
│   ├── types/           # TypeScript types
│   └── utils/           # Helpers
└── Dockerfile
```

---

## 🛠️ Stack Tecnológica

### Backend
- **Node.js** + **TypeScript**
- **NestJS** (Framework)
- **Prisma ORM** (Database)
- **MySQL** (Database)
- **class-validator** (Validação)
- **Axios** (HTTP Client para API externa)

### Frontend
- **NextJS 14+** (React Framework)
- **TypeScript**
- **TailwindCSS** (Estilização)
- **React Hook Form** (Gerenciamento de formulários)
- **Zod** (Validação de schemas)
- **Axios** (HTTP Client)

### DevOps
- **Docker** + **Docker Compose**
- **MySQL 8.0**

---

## 🚀 Como Executar

### Pré-requisitos
- Node.js 20+
- Docker e Docker Compose
- npm ou yarn

### 1️⃣ Com Docker (Recomendado)

```bash
# Clone o repositório
git clone <repo-url>
cd desafio-dev-fullstack

# Inicie todos os serviços
docker-compose up -d

# Acesse:
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
# MySQL: localhost:3306
```

### 2️⃣ Sem Docker (Desenvolvimento Local)

#### Backend
```bash
cd backend

# Instalar dependências
npm install

# Copiar .env
cp .env.example .env

# Editar .env com as credenciais do MySQL local

# Gerar Prisma Client
npm run prisma:generate

# Executar migrations
npm run prisma:migrate

# Iniciar servidor
npm run start:dev
```

#### Frontend
```bash
cd frontend

# Instalar dependências
npm install

# Copiar .env
cp .env.example .env.local

# Iniciar servidor
npm run dev
```

---

## 📊 Modelo de Dados

### Entidades

**Lead**
- id: UUID
- nomeCompleto: string
- email: string (unique)
- telefone: string
- unidades: Unidade[]

**Unidade**
- id: UUID
- codigoDaUnidadeConsumidora: string (unique)
- modeloFasico: 'monofasico' | 'bifasico' | 'trifasico'
- enquadramento: 'AX' | 'B1' | 'B2' | 'B3'
- historicoDeConsumo: Consumo[]

**Consumo**
- id: UUID
- consumoForaPontaEmKWH: float
- mesDoConsumo: Date
- unidadeId: UUID

---

## 🔌 Endpoints da API

### POST /leads
Criar uma nova simulação

**Body:**
```json
{
  "nomeCompleto": "João Silva",
  "email": "joao@email.com",
  "telefone": "(11) 99999-9999",
  "files": [/* multipart/form-data files */]
}
```

### GET /leads
Listar todas as simulações (com filtros opcionais)

**Query Parameters:**
- `nome` (opcional)
- `email` (opcional)
- `codigoDaUnidadeConsumidora` (opcional)

### GET /leads/:id
Buscar simulação por ID

---

## 📝 Regras de Negócio

1. ✅ Email deve ser único por Lead
2. ✅ codigoDaUnidadeConsumidora deve ser único
3. ✅ Um Lead deve ter no mínimo 1 unidade
4. ✅ Cada unidade deve ter exatamente 12 meses de histórico de consumo
5. ✅ Não salvar o arquivo PDF, apenas consumir a API de decodificação

---

## 🧪 API Externa

**Magic PDF API**
- URL: `https://magic-pdf.solarium.newsun.energy/v1/magic-pdf`
- Method: POST
- Content-Type: multipart/form-data
- Field: `file` (PDF da conta de energia)

---

## 📈 Fases de Desenvolvimento

### ✅ FASE 1 — Setup (CONCLUÍDA)
- [x] Criar projeto NestJS
- [x] Instalar Prisma
- [x] Configurar MySQL
- [x] Criar docker-compose
- [x] Configurar variáveis de ambiente
- [x] Configurar ESLint + Prettier
- [x] Criar projeto NextJS
- [x] Instalar Tailwind
- [x] Configurar estrutura base
- [x] Criar layout padrão

### 🔜 FASE 2 — Modelagem de Domínio
- [ ] Criar entidade Lead
- [ ] Criar entidade Unidade
- [ ] Criar entidade Consumo
- [ ] Criar validações de domínio
- [ ] Criar interfaces de repositório

### 🔜 FASE 3 — Use Cases
- [ ] Criar use case CriarLead
- [ ] Criar use case ListarLeads
- [ ] Criar use case BuscarLeadPorId

### 🔜 FASE 4 — Infraestrutura
- [ ] Criar repositório Prisma
- [ ] Criar integração com magic-pdf
- [ ] Criar controllers

### 🔜 FASE 5 — Frontend
- [ ] Implementar formulário /simular
- [ ] Implementar tabela /listagem
- [ ] Integração com backend

### 🔜 FASE 6 — Qualidade
- [ ] Tratamento global de erros
- [ ] Validações completas
- [ ] Logs

### 🔜 FASE 7 — Docker + Deploy
- [ ] Finalizar Dockerfiles
- [ ] docker-compose completo
- [ ] Documentação final

---

## 👨‍💻 Decisões Arquiteturais

### Clean Architecture
O backend foi estruturado em camadas bem definidas:
- **Domain**: Lógica de negócio pura, sem dependências externas
- **Application**: Casos de uso e DTOs
- **Infrastructure**: Implementações concretas (Prisma, APIs externas)
- **Presentation**: Controllers HTTP

### DDD Tático
- Uso de **Entidades** para objetos com identidade
- Uso de **Value Objects** para validações
- **Aggregates** para manter consistência (Lead é o Aggregate Root)
- **Repository Pattern** para abstrair persistência

### Frontend Moderno
- **NextJS 14** com App Router
- **Server Components** onde possível
- **Client Components** apenas quando necessário
- Validação em duas camadas (Zod + Backend)

---

## 📚 Referências
- [NestJS Documentation](https://docs.nestjs.com/)
- [NextJS Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Clean Architecture by Uncle Bob](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

---

**Status Atual**: ✅ FASE 1 COMPLETA - Setup finalizado
**Próximo Passo**: Iniciar FASE 2 - Modelagem de Domínio
