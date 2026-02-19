# ⚡ Desafio Fullstack - Sistema de Compensação Energética

> **Status**: ✅ Desenvolvimento Completo - Pronto para Produção

## 📋 Sobre o Projeto

Sistema fullstack completo de simulação de compensação energética desenvolvido com **Clean Architecture**, **DDD Tático** e **melhores práticas de desenvolvimento**.

O sistema permite que usuários façam upload de contas de energia em PDF, que são automaticamente processadas por uma API externa, e todas as informações são armazenadas seguindo regras de negócio rigorosas.

## 🎯 Funcionalidades

✅ Upload de múltiplas contas de energia (PDF)  
✅ Processamento automático via API externa  
✅ Validação de dados no frontend e backend  
✅ Listagem de simulações com filtros avançados  
✅ Visualização detalhada de cada simulação  
✅ Tratamento global de erros  
✅ Logging estruturado  
✅ Docker para desenvolvimento e produção  

## 🏗️ Arquitetura

### Backend - Clean Architecture + DDD

```
src/
├── domain/              # Camada de Domínio
│   ├── entities/        # Entidades com regras de negócio
│   ├── value-objects/   # Value Objects (Email, Telefone)
│   ├── repositories/    # Interfaces de repositório
│   └── exceptions/      # Exceções de domínio
├── application/         # Camada de Aplicação
│   ├── use-cases/       # Casos de uso (CriarLead, ListarLeads, etc)
│   └── dtos/            # Data Transfer Objects
├── infra/               # Camada de Infraestrutura
│   ├── database/        # Prisma + MySQL
│   ├── repositories/    # Implementações concretas
│   ├── external/        # Integrações externas (Magic PDF)
│   ├── filters/         # Filtros de exceção
│   └── interceptors/    # Interceptors (Logging)
└── presentation/        # Camada de Apresentação
    └── controllers/     # Controllers REST
```

### Frontend - Next.js 14

```
src/
├── app/                 # Pages (App Router)
│   ├── simular/         # Formulário de criação
│   └── listagem/        # Tabela com filtros
├── components/          # Componentes reutilizáveis
├── services/            # Integração com API
├── types/               # Tipos TypeScript
└── lib/                 # Utilitários e validações
```

## 🚀 Stack Tecnológica

### Backend
- **Node.js 20+** + **TypeScript**
- **NestJS** - Framework enterprise
- **Prisma ORM** - Type-safe database client
- **MySQL 8.0** - Banco de dados relacional
- **class-validator** - Validação de DTOs
- **Axios** - Cliente HTTP
- **Docker** - Containerização

### Frontend
- **Next.js 14+** - React framework com App Router
- **TypeScript** - Type safety
- **TailwindCSS** - Utility-first CSS
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Schema validation
- **Axios** - Cliente HTTP

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 20+
- Docker e Docker Compose
- Git

### Opção 1: Com Docker (Recomendado)

```bash
# Clone o repositório
git clone <url-do-repo>
cd desafio-dev-fullstack

# Inicie todos os serviços
docker-compose up -d

# Acesse:
# Frontend: http://localhost:3000
# Backend: http://localhost:3001
# MySQL: localhost:3306
```

### Opção 2: Desenvolvimento Local

#### Backend
```bash
cd backend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env

# Gerar Prisma Client
npx prisma generate

# Rodar migrations
npx prisma migrate dev

# Iniciar em modo desenvolvimento
npm run start:dev
```

#### Frontend
```bash
cd frontend

# Instalar dependências
npm install

# Configurar variáveis de ambiente
cp .env.example .env

# Iniciar em modo desenvolvimento
npm run dev
```

### Script Auxiliar

```bash
# Tornar executável
chmod +x dev.sh

# Executar
./dev.sh
```

## 📡 API Endpoints

### POST /leads
Cria uma nova simulação enviando dados e PDFs das contas

**Body (multipart/form-data):**
```
nomeCompleto: string
email: string
telefone: string (apenas números)
contasDeEnergia: File[] (PDFs)
```

### GET /leads
Lista todas as simulações com filtros opcionais

**Query Params:**
- `nome`: Filtro por nome
- `email`: Filtro por email
- `codigoDaUnidadeConsumidora`: Filtro por código
- `page`: Página (padrão: 1)
- `limit`: Itens por página (padrão: 10)

### GET /leads/:id
Retorna detalhes completos de uma simulação

## 🔒 Regras de Negócio Implementadas

✅ Email único por Lead  
✅ Código da unidade consumidora único  
✅ Lead deve ter pelo menos 1 unidade  
✅ Cada unidade deve ter exatamente 12 meses de histórico  
✅ Validação de arquivos PDF (tipo, tamanho, quantidade)  
✅ Processamento assíncrono de múltiplos PDFs  
✅ Tratamento de erros de API externa  

## 🎨 Interface do Usuário

### Página /simular
- Formulário responsivo e intuitivo
- Upload de múltiplos PDFs por drag & drop
- Validação em tempo real
- Preview dos arquivos selecionados
- Estados de loading durante processamento
- Feedback visual de sucesso/erro

### Página /listagem
- Tabela responsiva de simulações
- Filtros dinâmicos (nome, email, código)
- Modal de detalhes completos
- Formatação de dados (datas, telefones)
- Estados de loading e empty state

## 🧪 Validações

### Backend (class-validator)
- Validação de DTOs
- Tipos de dados
- Formatos (email, telefone)
- Regras de negócio

### Frontend (Zod)
- Schema validation
- Validação em tempo real
- Type-safe forms
- Feedback imediato

## 📝 Decisões Arquiteturais

### Clean Architecture
Separação clara entre camadas, garantindo:
- Testabilidade
- Manutenibilidade
- Independência de frameworks
- Facilidade de evolução

### Inversão de Dependência
- Domain define interfaces
- Infra implementa interfaces
- Fácil substituir Prisma/MySQL
- Fácil substituir API externa

### DDD Tático
- Entidades com comportamento
- Value Objects
- Agregados
- Repositórios
- Domain Events (preparado)

## 📚 Documentação Adicional

- **[PROJECT.md](./PROJECT.md)** - Documentação técnica detalhada
- **[backend/.env.example](./backend/.env.example)** - Variáveis de ambiente
- **[frontend/.env.example](./frontend/.env.example)** - Variáveis de ambiente

## 🐳 Docker

```yaml
# 3 serviços configurados:
- mysql: Banco de dados
- backend: API NestJS
- frontend: App Next.js
```

Volumes persistentes para dados do MySQL.

## 🔧 Scripts Úteis

```bash
# Backend
npm run start:dev       # Desenvolvimento
npm run build           # Build
npm run start:prod      # Produção
npm run lint            # Linter
npm run test            # Testes

# Frontend
npm run dev             # Desenvolvimento
npm run build           # Build
npm run start           # Produção
npm run lint            # Linter
```

## 📊 Estrutura do Banco de Dados

```sql
Lead (1:N) → Unidade (1:N) → Consumo
```

- **Lead**: Informações cadastrais (nome, email, telefone)
- **Unidade**: Unidade consumidora com código único
- **Consumo**: 12 registros mensais de consumo em kWh

## 🚀 Deploy

### Backend
- Build da imagem Docker
- Configurar variáveis de ambiente
- Rodar migrations
- Expor porta 3001

### Frontend
- Build otimizado Next.js
- Configurar API_URL
- Expor porta 3000

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'feat: adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

MIT

---

Desenvolvido com ❤️ seguindo as melhores práticas de Clean Architecture e DDD
### No backend, 3 endpoints: registrar uma nova simulação, consumir em lista, consumir por id.


# O Desafio:
Utilizando o seu smartphone ou desktop, João deve ser capaz de realizar uma simulação para um plano de compensação energética. <br/>
O processo é simples, João submete um formulário contendo o seu nome, email e telefone, junto a **uma ou mais** contas de energia (que será decodificada por nossa API interna).<br/><br/>
Uma vez submetido o formulário, o backend tem que ser capaz de criar um novo ```lead``` contendo as informações cadastrais do author, juntamente aos dados decodificados da conta de energia.
#
# Link para contas de energia [aqui](https://github.com/newsunenergy/desafio-dev-fullstack-12-2023/tree/main/contas-de-energia)

> [!TIP]
> A escolha de tecnologia é livre. O único requisito é que seja feito em Typescript e que o frontend seja feito em ReactJS ou NextJS. Pode adicionar frameworks ou bibliotecas da sua escolha!<br/>

>[!NOTE]
>Endpoint utilizado para decodificação da conta de energia. <br/>
>Sem autenticação, apenas realizar um POST com `multipart/form-data`<br/> o body deve ter o campo `"file"` contendo a conta de energia <br/>
>POST https://magic-pdf.solarium.newsun.energy/v1/magic-pdf <br/><br/>
>Content-Type: multipart/form-data <br />
![image](https://github.com/newsunenergy/desafio-dev-fullstack-12-2023/assets/30875229/c2d784b6-d4f3-4009-b9c1-cbea7feac17d)


>[!CAUTION]
> Não há necessidade de salvar o arquivo da conta de energia. Não será utilizado como critério de avaliação

# Link para contas de energia [aqui](https://github.com/newsunenergy/desafio-dev-fullstack-12-2023/tree/main/contas-de-energia)

### Frontend
- [ ] Página para submissão do formulário ```/simular```
- [ ] Página de consulta ```/listagem```

### Backend
- [ ] Endpoint para registrar uma nova simulação
- [ ] Endpoint para listar todas as simulações (com opção de filtro por nome, email, codigo da unidade consumidora etc)
- [ ] Endpoint para listar uma simulação baseado no id do lead, etc...
- [ ] Modelar domínio com os agregados a seguir:

### Diferencial
- [ ] Fazer validação dos dados transitados na API.
- [ ] Configurar ambiente docker para rodar a aplicação.


      
```ts
export interface Lead {
  id: string
  nomeCompleto: string
  email: string 
  telefone: string
  unidades: Unidade[]
}

export interface Unidade {
  id: string
  codigoDaUnidadeConsumidora: string
  modeloFasico: 'monofasico' | 'bifasico' | 'trifasico'
  enquadramento: 'AX' | 'B1' | 'B2' | 'B3'
  historicoDeConsumoEmKWH: Consumo[]
}

export interface Consumo {
  consumoForaPontaEmKWH: number
  mesDoConsumo: Date
}

```
>[!NOTE]
> DICA<br/>
> ![image](https://github.com/newsunenergy/desafio-dev-fullstack-12-2023/assets/30875229/1601b2e4-f1b9-4b40-a2ae-020e342c7796)<br/>
> `unit_key` representa `codigoDaUnidadeConsumidora` no nosso domínio<br/>
> `chargingModel` representa `unit.enquadramento` no nosso domínio<br/>
> `phaseModel` representa  `unit.modeloFasico` no nosso domínio<br/>
> `consumo_fp` representa `unit.historicoDeConsumoEmKWH.consumoForaPontaEmKWH`<br/>
> `consumo_date` representa `mesDoConsumo` <br/><br/>

#

# Regras
* O email deverá ser único por `lead`
* O codigoDaUnidadeConsumidora deve ser único.
* Um lead deve ter no mínimo 1 `unidade`.
* Uma `unidade` deve ter exatamente o `historicoDeConsumoEmKWH` do `Consumo` dos últimos 12 meses. Em outras palavras, `${unit.historicoDeConsumoEmKWH}` length tem que ser 12.

```ts
export interface SolicitarSimulacaoDeCompensacaoEnergeticaInput {
  nomeCompleto: string
  email: string
  telefone: string
  informacoesDaFatura: InformacaoDaFatura[]
}

export interface InformacaoDaFatura {
    codigoDaUnidadeConsumidora: string
    modeloFasico: string
    enquadramento: string
    mesDeReferencia: Date
    consumoEmReais: number
    historicoDeConsumoEmKWH: {
      consumoForaPontaEmKWH: number
      mesDoConsumo: Date
    }[]
}
```

# Resumo
### Duas telas no frontend, uma com o formulário, outra com a listagem das simulações registradas (filtros, etc).
### No backend, 3 endpoints: registrar uma nova simulação, consumir em lista, consumir por id.

#

# Comece
O processo do desafio deve ser: <br />

+ Faça o fork do desafio.
+ Crie um PROJECT.md com a explicação de como devemos executar o projeto e com o máximo de detalhes possível do que foi feito.
+ Após concluir faça um pull request

