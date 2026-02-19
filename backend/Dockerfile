# Dockerfile para o Backend - Multi-stage build
FROM node:20-alpine AS builder

WORKDIR /app

# Copiar arquivos de dependências
COPY package*.json ./
COPY prisma ./prisma/

# Instalar dependências
RUN npm ci --only=production && \
    npm install -D @nestjs/cli typescript @types/node

# Copiar código fonte
COPY . .

# Gerar Prisma Client
RUN npx prisma generate

# Build da aplicação
RUN npm run build

# Imagem de produção
FROM node:20-alpine AS production

# Instalar OpenSSL para Prisma
RUN apk add --no-cache openssl

WORKDIR /app

# Criar usuário não-root
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nestjs -u 1001

# Copiar dependências e build
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/package*.json ./

# Ajustar permissões
RUN chown -R nestjs:nodejs /app

USER nestjs

# Gerar Prisma Client como usuário nestjs
RUN npx prisma generate

EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s \
  CMD node -e "require('http').get('http://localhost:3001/leads', (r) => {r.statusCode === 200 ? process.exit(0) : process.exit(1)})"

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/main"]
