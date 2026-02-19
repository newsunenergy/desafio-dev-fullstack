# ⚡ Sistema de Compensação Energética

Sistema fullstack para simulação de compensação energética desenvolvido com **Clean Architecture**, **DDD Tático** e **Docker**.

## 📋 Sobre o Projeto

Aplicação que permite o upload de contas de energia em PDF, processa automaticamente os dados através de uma API externa e armazena as informações seguindo regras de negócio rigorosas.

### Funcionalidades

- ✅ Upload de múltiplas contas de energia (PDF)
- ✅ Processamento automático de PDFs via API externa
- ✅ Validação de dados em frontend e backend
- ✅ Listagem de simulações com filtros avançados
- ✅ Visualização detalhada com histórico de consumo
- ✅ Cálculo automático de consumo total
- ✅ Tratamento global de erros
- ✅ Ambiente Docker completo

## 🚀 Como Executar

### Pré-requisitos

- Docker e Docker Compose instalados
- Portas 3000, 3001 e 3306 disponíveis

### Instalação

```bash
# Clone o repositório
git clone <url-do-repo>
cd desafio-dev-fullstack

# Inicie todos os serviços
docker-compose up -d

# Aguarde todos os containers ficarem healthy (cerca de 1 minuto)
docker ps
```

### Acesso

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **MySQL**: localhost:3306

### Comandos Úteis

```bash
# Ver logs
docker-compose logs -f

# Parar serviços
docker-compose down

# Rebuild completo
docker-compose down -v
docker-compose up -d --build
```

## 🏗️ Arquitetura

### Backend (NestJS + Clean Architecture)

```
src/
├── domain/              # Entidades, Value Objects, Interfaces
├── application/         # Use Cases, DTOs
├── infra/              # Prisma, Repositórios, APIs Externas
└── presentation/       # Controllers REST
```

**Stack**: Node.js 20, TypeScript, NestJS, Prisma ORM, MySQL 8.0

### Frontend (Next.js 14)

```
src/
├── app/                # Pages (App Router)
├── components/         # Componentes reutilizáveis
├── services/          # Integração com API
└── types/             # TypeScript types
```

**Stack**: Next.js 14, TypeScript, TailwindCSS, React Hook Form, Zod

## 📡 API Endpoints

### `POST /leads`
Cria nova simulação com upload de PDFs

**Body (multipart/form-data)**:
- `nomeCompleto`: string
- `email`: string (único)
- `telefone`: string (10-11 dígitos)
- `contasDeEnergia`: File[] (PDFs)

### `GET /leads`
Lista todas as simulações

**Query Params**:
- `nome`: string (opcional)
- `email`: string (opcional)
- `codigoDaUnidadeConsumidora`: string (opcional)
- `page`: number (padrão: 1)
- `limit`: number (padrão: 10)

### `GET /leads/:id`
Retorna detalhes completos de uma simulação

**Response**: Inclui todas as unidades com histórico completo de consumo (12 meses)

## 🔒 Regras de Negócio

- ✅ Email único por lead
- ✅ Código da unidade consumidora único
- ✅ Mínimo de 1 unidade por lead
- ✅ Exatamente 12 meses de histórico por unidade
- ✅ Validação de formato de telefone e email
- ✅ Processamento assíncrono de múltiplos PDFs

## 📊 Modelo de Dados

```
Lead (1:N) → Unidade (1:N) → Consumo

Lead: id, nomeCompleto, email, telefone
Unidade: id, codigoDaUnidadeConsumidora, modeloFasico, enquadramento
Consumo: id, consumoForaPontaEmKWH, mesDoConsumo
```

## 🐳 Docker

O projeto utiliza **multi-stage builds** para otimização:

```yaml
Serviços:
- mysql:    Banco de dados (porta 3306)
- backend:  API NestJS (porta 3001)
- frontend: Next.js App (porta 3000)
```

Todos os serviços possuem health checks e dependências configuradas.

## 🎨 Interface

### Página /simular
- Formulário com validação em tempo real
- Upload drag & drop de múltiplos PDFs
- Preview dos arquivos selecionados
- Feedback visual de sucesso/erro

### Página /listagem
- Tabela responsiva com:
  - Nome, email, telefone
  - Quantidade de unidades
  - **Consumo total (kWh)** de todas as unidades
  - Data de criação
- Filtros por nome, email e código
- Modal com detalhes completos:
  - Informações do lead
  - Dados de cada unidade
  - **Tabela de histórico de consumo** (12 meses)
  - Cálculo de total por unidade

## 📝 Decisões Técnicas

### Clean Architecture
- Separação clara de responsabilidades
- Independência de frameworks
- Testabilidade e manutenibilidade

### DDD Tático
- Entidades com comportamento
- Value Objects para validação
- Repository Pattern
- Agregados para consistência

### Validação em Camadas
- **Frontend**: Zod + React Hook Form
- **Backend**: class-validator + regras de domínio

## 📚 Documentação Adicional

- `PROJECT.md`: Documentação técnica detalhada
- `backend/.env.example`: Variáveis de ambiente do backend
- `frontend/.env.example`: Variáveis de ambiente do frontend

## 🤝 Desenvolvimento

Para desenvolvimento local sem Docker:

```bash
# Backend
cd backend
npm install
cp .env.example .env
npx prisma generate
npx prisma migrate dev
npm run start:dev

# Frontend  
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

---

**Desenvolvido com Clean Architecture, DDD e TypeScript**

