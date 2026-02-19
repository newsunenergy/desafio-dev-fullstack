export interface ListarLeadsInputDTO {
  nome?: string;
  email?: string;
  codigoDaUnidadeConsumidora?: string;
  page?: number;
  limit?: number;
}

export interface ListarLeadsOutputDTO {
  leads: {
    id: string;
    nomeCompleto: string;
    email: string;
    telefone: string;
    quantidadeUnidades: number;
    consumoTotal: number;
    createdAt: string;
  }[];
}
