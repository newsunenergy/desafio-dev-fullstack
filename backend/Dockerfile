# ---- build ----
FROM node:20-bookworm-slim AS build
WORKDIR /app

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json* ./
RUN npm ci || npm install

COPY prisma.config.ts ./
COPY prisma ./prisma

ARG DATABASE_URL="mysql://app:app@mysql:3306/energy_sim"
ENV DATABASE_URL=$DATABASE_URL
RUN npx prisma generate

COPY tsconfig.json nest-cli.json ./
COPY src ./src

RUN npm run build

# ---- runtime ----
FROM node:20-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production

RUN apt-get update \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json* ./
RUN npm ci --omit=dev || npm install --omit=dev

COPY prisma.config.ts ./
COPY prisma ./prisma

ARG DATABASE_URL="mysql://app:app@mysql:3306/energy_sim"
ENV DATABASE_URL=$DATABASE_URL
RUN npx prisma generate


COPY --from=build /app/dist ./dist

EXPOSE 3001

CMD ["sh", "-c", "until node -e \"require('net').connect({host:'mysql',port:3306}).on('connect',()=>process.exit(0)).on('error',()=>process.exit(1))\"; do echo 'Aguardando MySQL...'; sleep 2; done; npx prisma generate; npx prisma db push; node dist/main.js"]
