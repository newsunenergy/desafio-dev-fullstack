import api from '@/lib/api'
import type { Lead, CreateLeadInput, LeadFilters } from '@/types/lead'

export const leadService = {
  async create(data: CreateLeadInput): Promise<Lead> {
    const formData = new FormData()
    formData.append('nomeCompleto', data.nomeCompleto)
    formData.append('email', data.email)
    formData.append('telefone', data.telefone)
    
    data.contasDeEnergia.forEach((file) => {
      formData.append('contasDeEnergia', file)
    })

    const response = await api.post<Lead>('/leads', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  async list(filters?: LeadFilters): Promise<Lead[]> {
    const response = await api.get<{ statusCode: number; data: { leads: Lead[] } }>('/leads', { params: filters })
    return response.data.data.leads
  },

  async getById(id: string): Promise<Lead> {
    const response = await api.get<{ statusCode: number; data: Lead }>(`/leads/${id}`)
    return response.data.data
  },
}
