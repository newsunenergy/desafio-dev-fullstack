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
    unidades: {
      id: string;
      codigoDaUnidadeConsumidora: string;
      modeloFasico: string;
      enquadramento: string;
      historicoDeConsumo: {
        id: string;
        consumoForaPontaEmKWH: number;
        mesDoConsumo: string;
        createdAt: string;
        updatedAt: string;
      }[];
      createdAt: string;
      updatedAt: string;
    }[];
    createdAt: string;
    updatedAt: string;
  }[];
}
