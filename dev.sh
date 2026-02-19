#!/bin/bash

# Script auxiliar para desenvolvimento

echo "🚀 Desafio Fullstack - Helper Script"
echo "===================================="
echo ""
echo "Escolha uma opção:"
echo ""
echo "1) Iniciar todos os serviços (Docker)"
echo "2) Parar todos os serviços"
echo "3) Ver logs do backend"
echo "4) Ver logs do frontend"
echo "5) Acessar MySQL CLI"
echo "6) Executar migrations do Prisma"
echo "7) Abrir Prisma Studio"
echo "8) Rebuild containers"
echo "9) Limpar tudo (cuidado!)"
echo "0) Sair"
echo ""
read -p "Opção: " option

case $option in
  1)
    echo "📦 Iniciando serviços..."
    docker-compose up -d
    echo "✅ Serviços iniciados!"
    echo "Frontend: http://localhost:3000"
    echo "Backend: http://localhost:3001"
    ;;
  2)
    echo "⏹️  Parando serviços..."
    docker-compose down
    echo "✅ Serviços parados!"
    ;;
  3)
    docker-compose logs -f backend
    ;;
  4)
    docker-compose logs -f frontend
    ;;
  5)
    docker-compose exec mysql mysql -u desafio_user -pdesafio_pass desafio_db
    ;;
  6)
    echo "🔄 Executando migrations..."
    cd backend && npx prisma migrate dev
    ;;
  7)
    echo "📊 Abrindo Prisma Studio..."
    cd backend && npx prisma studio
    ;;
  8)
    echo "🔨 Rebuilding containers..."
    docker-compose down
    docker-compose build --no-cache
    docker-compose up -d
    echo "✅ Rebuild completo!"
    ;;
  9)
    read -p "⚠️  Tem certeza? Isso vai apagar TUDO (y/N): " confirm
    if [ "$confirm" = "y" ]; then
      echo "🗑️  Limpando..."
      docker-compose down -v
      rm -rf backend/node_modules backend/dist
      rm -rf frontend/node_modules frontend/.next
      echo "✅ Limpeza completa!"
    fi
    ;;
  0)
    echo "👋 Até logo!"
    exit 0
    ;;
  *)
    echo "❌ Opção inválida"
    ;;
esac
