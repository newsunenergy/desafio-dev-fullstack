import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Desafio Fullstack - Simulação de Energia',
  description: 'Sistema de simulação de compensação energética',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <div className="min-h-screen bg-gray-50">
          <header className="bg-white shadow-sm">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
              <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-primary-600">
                  ⚡ Compensação Energética
                </h1>
                <div className="flex gap-4">
                  <a
                    href="/simular"
                    className="text-gray-700 hover:text-primary-600 font-medium"
                  >
                    Simular
                  </a>
                  <a
                    href="/listagem"
                    className="text-gray-700 hover:text-primary-600 font-medium"
                  >
                    Listagem
                  </a>
                </div>
              </div>
            </nav>
          </header>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
