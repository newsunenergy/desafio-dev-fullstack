import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "application/pdf"];

export const simulacaoSchema = z.object({
  nomeCompleto: z.string().min(3, "Nome completo é obrigatório"),
  email: z.string().email("E-mail inválido"),
  telefone: z.string().min(10, "Telefone inválido"),

  arquivos: z
    .custom<FileList>()
    .refine(
      (files) => files?.length >= 1,
      "Anexe pelo menos uma fatura de energia."
    )
    .refine((files) => {
      return Array.from(files ?? []).every(
        (file) => file.size <= MAX_FILE_SIZE
      );
    }, `O tamanho máximo por arquivo é 5MB.`)
    .refine((files) => {
      return Array.from(files ?? []).every((file) =>
        ACCEPTED_IMAGE_TYPES.includes(file.type)
      );
    }, "Apenas arquivos .jpg, .png e .pdf são aceitos."),
});

export type SimulacaoFormData = z.infer<typeof simulacaoSchema>;
