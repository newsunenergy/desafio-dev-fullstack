export default function Home() {
  return (
    <div className="text-center py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Bem-vindo ao Sistema de Compensação Energética
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Realize simulações de compensação energética de forma simples e rápida
      </p>
      <div className="flex gap-4 justify-center">
        <a
          href="/simular"
          className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Nova Simulação
        </a>
        <a
          href="/listagem"
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Ver Simulações
        </a>
      </div>
    </div>
  )
}
