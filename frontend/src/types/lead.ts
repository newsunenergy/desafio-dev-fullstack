export interface Lead {
  id: string
  nomeCompleto: string
  email: string
  telefone: string
  unidades: Unidade[]
  createdAt: string
  updatedAt: string
}

export interface Unidade {
  id: string
  codigoDaUnidadeConsumidora: string
  modeloFasico: 'monofasico' | 'bifasico' | 'trifasico'
  enquadramento: 'A4' | 'B1' | 'B2' | 'B3'
  historicoDeConsumo: Consumo[]
  createdAt: string
  updatedAt: string
}

export interface Consumo {
  id: string
  consumoForaPontaEmKWH: number
  mesDoConsumo: string
  createdAt: string
  updatedAt: string
}

export interface CreateLeadInput {
  nomeCompleto: string
  email: string
  telefone: string
  contasDeEnergia: File[]
}

export interface LeadFilters {
  nome?: string
  email?: string
  codigoDaUnidadeConsumidora?: string
  page?: number
  limit?: number
}
