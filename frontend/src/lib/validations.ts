import { z } from 'zod'

export const createLeadSchema = z.object({
  nomeCompleto: z
    .string()
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(255, 'Nome não pode exceder 255 caracteres'),
  email: z
    .string()
    .email('Email inválido')
    .toLowerCase(),
  telefone: z
    .string()
    .regex(/^\d{10,11}$/, 'Telefone deve ter 10 ou 11 dígitos (apenas números)'),
})

export type CreateLeadFormData = z.infer<typeof createLeadSchema>

export const listLeadsSchema = z.object({
  nome: z.string().optional(),
  email: z.string().optional(),
  codigoDaUnidadeConsumidora: z.string().optional(),
  page: z.number().min(1).optional(),
  limit: z.number().min(1).max(100).optional(),
})

export type ListLeadsFormData = z.infer<typeof listLeadsSchema>
