# NewSun Energy - Sistema de Simulação de Compensação Energética

## 📋 Sobre o Projeto

Sistema fullstack para simulação de planos de compensação energética. Permite que clientes enviem faturas de energia elétrica, extrai automaticamente os dados através da API Magic PDF e registra leads para análise posterior.

## 🚀 Tecnologias Utilizadas

**Backend:**

- NestJS 11
- TypeScript
- Prisma ORM
- PostgreSQL
- Axios (integração com API Magic PDF)

**Frontend:**

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- React Hook Form + Zod
- Sonner (notificações toast)

**Infraestrutura:**

- Docker Compose (PostgreSQL)
- Prisma Migrations

## 📦 Pré-requisitos

- Node.js 18+
- npm ou yarn
- Docker e Docker Compose
- Git

## 🔧 Configuração e Execução

### 1. Clone o repositório

```bash
git clone <url-do-repositorio>
cd desafio-dev-fullstack
```

### 2. Configure o Banco de Dados

Inicie o PostgreSQL via Docker Compose:

```bash
docker-compose up -d
```

O banco será criado com:

- **Host:** localhost
- **Porta:** 5432
- **Usuário:** admin
- **Senha:** password123
- **Database:** newsun_energy

### 3. Configure o Backend

```bash
cd backend

# Instale as dependências
npm install

# Configure a variável de ambiente
# Crie um arquivo .env na pasta backend com:
# DATABASE_URL="postgresql://admin:password123@localhost:5432/newsun_energy"

# Execute as migrations do Prisma
npx prisma migrate dev

# Inicie o servidor (modo desenvolvimento)
npm run start:dev
```

O backend estará rodando em `http://localhost:3001`

### 4. Configure o Frontend

```bash
cd frontend

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O frontend estará rodando em `http://localhost:3000`

## 📱 Uso da Aplicação

### Páginas Disponíveis

1. **Home (`/`):** Página inicial com links para simulação e listagem
2. **Simular (`/simular`):** Formulário para criar nova simulação
3. **Listagem (`/listagem`):** Lista todas as simulações com filtros

### Fluxo de Uso

1. Acesse `/simular`
2. Preencha os dados:
   - Nome completo
   - Email (único)
   - Telefone
3. Faça upload de uma ou mais faturas de energia (PDF, PNG ou JPG, até 5MB cada)
4. Clique em "Enviar para Análise"
5. O sistema processará automaticamente via API Magic PDF
6. Visualize os resultados em `/listagem`

## 🎨 Identidade Visual

- **Azul Marinho (#0a1929):** Textos e elementos primários
- **Laranja (#ff6b35):** Botões e ações
- **Branco:** Fundos e cards

## 🔌 API Endpoints

### POST `/leads`

Cria um novo lead com upload de faturas.

**Body (multipart/form-data):**

- `nomeCompleto` (string, obrigatório)
- `email` (string, obrigatório, único)
- `telefone` (string, obrigatório)
- `files` (arquivo[], obrigatório, PDF/PNG/JPG)

**Resposta:** 201 com objeto Lead completo

### GET `/leads`

Lista todos os leads com filtros opcionais.

**Query Params:**

- `nome` (string, opcional): Filtro por nome
- `email` (string, opcional): Filtro por email
- `codigoDaUnidadeConsumidora` (string, opcional): Filtro por código

**Resposta:** 200 com array de Leads

### GET `/leads/:id`

Busca um lead específico por ID.

**Resposta:** 200 com objeto Lead ou 404 se não encontrado

## ✅ Validações e Regras de Negócio

### Regras Implementadas:

- ✅ Email deve ser único por lead
- ✅ Código da unidade consumidora deve ser único
- ✅ Lead deve ter no mínimo 1 unidade
- ✅ Cada unidade deve ter exatamente 12 meses de histórico
- ✅ Sistema aceita 12 ou 13 meses (se tiver 13, usa os últimos 12)
- ✅ Modelo fásico: monofasico, bifasico ou trifasico
- ✅ Enquadramento: AX, B1, B2 ou B3

### Validações no Frontend:

- Nome completo: mínimo 3 caracteres
- Email: formato válido
- Telefone: mínimo 10 caracteres
- Arquivos: pelo menos 1 obrigatório, máximo 5MB cada

## 🧪 Testando

### Teste Manual - Upload de Fatura

**Requisitos da Fatura:**

- Formato: PDF, PNG ou JPG
- Tamanho: até 5MB
- Deve ser uma fatura de energia válida processável pela API Magic PDF
- Deve conter pelo menos 12 meses de histórico de consumo

**Fluxo de Teste:**

1. **Upload com 12 meses (padrão):**

   - Acesse `/simular`
   - Preencha o formulário
   - Envie uma fatura com 12 meses
   - Resultado: Sucesso e redirecionamento para `/listagem`

2. **Upload com 13 meses:**

   - Sistema aceita automaticamente
   - Usa os últimos 12 meses mais recentes
   - Logs no backend indicam o processamento

3. **Upload com menos de 12 meses:**

   - Sistema rejeita com mensagem de erro
   - Simulação não é salva

4. **Múltiplos arquivos:**
   - Cada fatura cria uma unidade consumidora
   - Todas vinculadas ao mesmo lead

### Testando Filtros

1. Acesse `/listagem`
2. Use os filtros disponíveis:
   - Por nome do cliente
   - Por email
   - Por código da unidade consumidora
3. Clique em "Ver Detalhes" para visualizar informações completas

### Casos de Erro Comuns

**"Resposta inválida da API Magic PDF"**

- Verifique se o arquivo é uma fatura válida
- Confirme que o arquivo não está corrompido

**"Deve ter pelo menos 12 meses"**

- Use uma fatura com histórico completo de 12 meses

**"Modelo fásico inválido"**

- A API deve retornar: monofasico, bifasico ou trifasico

**"Enquadramento inválido"**

- A API deve retornar: AX, B1, B2 ou B3

## 📂 Estrutura do Projeto

```
desafio-dev-fullstack/
├── backend/
│   ├── src/
│   │   ├── leads/          # Módulo de leads
│   │   ├── prisma/         # Serviço Prisma
│   │   └── main.ts
│   ├── prisma/
│   │   └── schema.prisma   # Schema do banco
│   └── test/               # Testes E2E
├── frontend/
│   ├── src/
│   │   ├── app/            # Páginas Next.js
│   │   ├── components/     # Componentes React
│   │   └── lib/            # Utilitários
├── conta-de-energia/       # Faturas de exemplo
└── docker-compose.yml      # Configuração PostgreSQL
```

## 🔍 Modelo de Dados

**Lead:**

- id (UUID)
- nomeCompleto
- email (único)
- telefone
- unidades (1:N)
- createdAt, updatedAt

**Unidade:**

- id (UUID)
- codigoDaUnidadeConsumidora (único)
- modeloFasico (enum)
- enquadramento (enum)
- historicoDeConsumoEmKWH (1:N)
- leadId

**Consumo:**

- id (UUID)
- consumoForaPontaEmKWH
- mesDoConsumo
- unidadeId

## 🔧 Scripts Disponíveis

### Backend

```bash
npm run start:dev
npm run build
npm run start:prod
npm test
npm run test:e2e
```

### Frontend

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## 📝 Observações Importantes

- ⚠️ **13 meses são aceitos:** Se a API retornar 13 meses, o sistema usa os 12 mais recentes
- ✅ **Ordenação automática:** Meses ordenados cronologicamente (mais antigo primeiro)
- 🔍 **Logs detalhados:** Backend registra informações de processamento
- 📝 **Validação case-insensitive:** Modelo fásico e enquadramento são normalizados

## 🔐 Variáveis de Ambiente

**Backend (.env):**

```env
DATABASE_URL="postgresql://admin:password123@localhost:5432/newsun_energy"
PORT=3001
```

**Frontend:**

- Base URL da API configurada em `src/lib/api.ts`
- Padrão: `http://localhost:3001`

## 🐛 Troubleshooting

**Backend não conecta ao banco:**

- Verifique se Docker está rodando: `docker-compose ps`
- Confirme DATABASE_URL no .env

**Frontend não carrega dados:**

- Verifique se backend está rodando na porta 3001
- Confirme URL em `frontend/src/lib/api.ts`

**Migrações falham:**

- Execute: `npx prisma migrate reset` (cuidado: apaga dados)
- Ou: `npx prisma migrate dev`

**API Magic PDF não responde:**

- Verifique conexão com internet
- Confirme URL: `https://magic-pdf.solarium.newsun.energy/v1/magic-pdf`

## 📚 Dependências Principais

**Backend:**

- @nestjs/core: ^11.0.1
- @prisma/client: ^7.1.0
- @nestjs/axios: ^4.0.1
- class-validator: ^0.14.3

**Frontend:**

- next: 16.0.7
- react: 19.2.0
- tailwindcss: ^4
- react-hook-form: ^7.68.0
- zod: ^4.1.13

---

**Desenvolvido para NewSun Energy Brazil** 🚀
