export interface BuscarLeadPorIdInputDTO {
  id: string;
}

export interface BuscarLeadPorIdOutputDTO {
  id: string;
  nomeCompleto: string;
  email: string;
  telefone: string;
  unidades: {
    id: string;
    codigoDaUnidadeConsumidora: string;
    modeloFasico: string;
    enquadramento: string;
    consumoMedio: number;
    consumoTotal: number;
    historicoDeConsumo: {
      id: string;
      consumoForaPontaEmKWH: number;
      mesDoConsumo: string;
    }[];
  }[];
  createdAt: string;
  updatedAt: string;
}
