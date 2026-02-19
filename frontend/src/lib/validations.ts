import { z } from 'zod'

// Helper para validação de FileList que funciona no SSR
const fileListSchema = typeof FileList !== 'undefined' 
  ? z.instanceof(FileList) 
  : z.any()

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
  contasDeEnergia: fileListSchema
    .refine((files) => files?.length > 0, 'Pelo menos uma conta deve ser enviada')
    .refine((files) => files?.length <= 10, 'Máximo de 10 contas permitidas')
    .refine(
      (files) => !files || Array.from(files as any).every((file: any) => file.type === 'application/pdf'),
      'Apenas arquivos PDF são permitidos'
    )
    .refine(
      (files) => !files || Array.from(files as any).every((file: any) => file.size <= 10 * 1024 * 1024),
      'Cada arquivo deve ter no máximo 10MB'
    ),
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
