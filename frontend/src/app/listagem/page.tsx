'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { leadService } from '@/services/lead.service'
import { LoadingSpinner } from '@/components/LoadingSpinner'
import { Alert } from '@/components/Alert'
import type { Lead } from '@/types/lead'

export default function ListagemPage() {
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  
  const [filters, setFilters] = useState({
    nome: '',
    email: '',
    codigoDaUnidadeConsumidora: '',
  })

  const fetchLeads = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const data = await leadService.list({
        ...(filters.nome && { nome: filters.nome }),
        ...(filters.email && { email: filters.email }),
        ...(filters.codigoDaUnidadeConsumidora && { 
          codigoDaUnidadeConsumidora: filters.codigoDaUnidadeConsumidora 
        }),
      })
      
      console.log('Leads recebidos:', data)
      console.log('Total de leads:', data?.length)
      setLeads(data)
    } catch (err: any) {
      console.error('Erro ao carregar leads:', err)
      setError(err.response?.data?.message || 'Erro ao carregar leads')
    } finally {
      setIsLoading(false)
    }
  }

  const handleFilter = () => {
    fetchLeads()
  }

  const handleClearFilters = () => {
    setFilters({ nome: '', email: '', codigoDaUnidadeConsumidora: '' })
    setTimeout(() => fetchLeads(), 100)
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  const handleViewDetails = async (id: string) => {
    try {
      const lead = await leadService.getById(id)
      setSelectedLead(lead)
    } catch (err: any) {
      setError('Erro ao carregar detalhes do lead')
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR')
  }

  const formatTelefone = (tel: string) => {
    if (tel.length === 11) {
      return `(${tel.substring(0, 2)}) ${tel.substring(2, 7)}-${tel.substring(7)}`
    }
    return tel
  }

  return (
    <div className="px-4 py-6">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Listagem de Simulações
          </h2>
          <button
            onClick={() => router.push('/simular')}
            className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
          >
            + Nova Simulação
          </button>
        </div>

        {error && (
          <div className="mb-6">
            <Alert type="error" message={error} onClose={() => setError(null)} />
          </div>
        )}

        <div className="bg-gray-50 p-4 rounded-lg mb-6">
          <h3 className="font-semibold text-gray-700 mb-3">Filtros</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Filtrar por nome"
              value={filters.nome}
              onChange={(e) => setFilters({ ...filters, nome: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Filtrar por email"
              value={filters.email}
              onChange={(e) => setFilters({ ...filters, email: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Filtrar por código de unidade"
              value={filters.codigoDaUnidadeConsumidora}
              onChange={(e) => setFilters({ ...filters, codigoDaUnidadeConsumidora: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 mt-4">
            <button
              onClick={handleFilter}
              className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Aplicar Filtros
            </button>
            <button
              onClick={handleClearFilters}
              className="border-2 border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Limpar
            </button>
          </div>
        </div>

        {isLoading && (
          <div className="py-12">
            <LoadingSpinner size="lg" text="Carregando simulações..." />
          </div>
        )}

        {!isLoading && leads.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">Nenhuma simulação encontrada</p>
            <button
              onClick={() => router.push('/simular')}
              className="text-primary-600 hover:text-primary-700 font-semibold"
            >
              Criar primeira simulação
            </button>
          </div>
        )}

        {!isLoading && leads.length > 0 && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nome
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Telefone
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Unidades
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Consumo Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Data
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Ações
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{lead.nomeCompleto}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{lead.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{formatTelefone(lead.telefone)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-primary-100 text-primary-800">
                        {lead.unidades.length}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {lead.unidades
                          .reduce((total, unidade) => 
                            total + unidade.historicoDeConsumo.reduce((sum, c) => sum + c.consumoForaPontaEmKWH, 0)
                          , 0)
                          .toLocaleString('pt-BR')} kWh
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleViewDetails(lead.id)}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        Ver detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedLead && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Detalhes da Simulação</h3>
              <button
                onClick={() => setSelectedLead(null)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-700">Informações do Lead</h4>
                <div className="mt-2 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Nome:</p>
                    <p className="font-medium">{selectedLead.nomeCompleto}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Email:</p>
                    <p className="font-medium">{selectedLead.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Telefone:</p>
                    <p className="font-medium">{formatTelefone(selectedLead.telefone)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Data de Criação:</p>
                    <p className="font-medium">{formatDate(selectedLead.createdAt)}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-700 mb-3">Unidades Consumidoras</h4>
                {selectedLead.unidades.map((unidade, index) => (
                  <div key={unidade.id} className="border border-gray-200 rounded-lg p-4 mb-3">
                    <h5 className="font-semibold text-primary-600 mb-2">Unidade {index + 1}</h5>
                    <div className="grid grid-cols-2 gap-3 text-sm mb-3">
                      <div>
                        <p className="text-gray-500">Código:</p>
                        <p className="font-medium">{unidade.codigoDaUnidadeConsumidora}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Modelo Fásico:</p>
                        <p className="font-medium capitalize">{unidade.modeloFasico}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Enquadramento:</p>
                        <p className="font-medium">{unidade.enquadramento}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Histórico:</p>
                        <p className="font-medium">{unidade.historicoDeConsumo.length} meses</p>
                      </div>
                    </div>
                    
                    <div className="mt-3 border-t pt-3">
                      <h6 className="text-sm font-semibold text-gray-700 mb-2">Histórico de Consumo (kWh)</h6>
                      <div className="max-h-48 overflow-y-auto">
                        <table className="min-w-full text-xs">
                          <thead className="bg-gray-50 sticky top-0">
                            <tr>
                              <th className="px-2 py-1 text-left text-gray-600">Mês</th>
                              <th className="px-2 py-1 text-right text-gray-600">Consumo (kWh)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {unidade.historicoDeConsumo
                              .sort((a, b) => new Date(b.mesDoConsumo).getTime() - new Date(a.mesDoConsumo).getTime())
                              .map((consumo) => (
                              <tr key={consumo.id} className="hover:bg-gray-50">
                                <td className="px-2 py-1">{formatDate(consumo.mesDoConsumo)}</td>
                                <td className="px-2 py-1 text-right font-medium">
                                  {consumo.consumoForaPontaEmKWH.toLocaleString('pt-BR')}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                          <tfoot className="bg-gray-50 font-semibold">
                            <tr>
                              <td className="px-2 py-1">Total</td>
                              <td className="px-2 py-1 text-right">
                                {unidade.historicoDeConsumo
                                  .reduce((sum, c) => sum + c.consumoForaPontaEmKWH, 0)
                                  .toLocaleString('pt-BR')} kWh
                              </td>
                            </tr>
                          </tfoot>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedLead(null)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg font-semibold transition-colors"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
