export interface InformacaoDaFaturaDTO {
  codigoDaUnidadeConsumidora: string;
  modeloFasico: 'monofasico' | 'bifasico' | 'trifasico';
  enquadramento: 'A4' | 'B1' | 'B2' | 'B3';
  mesDeReferencia: Date;
  consumoEmReais: number;
  historicoDeConsumoEmKWH: {
    consumoForaPontaEmKWH: number;
    mesDoConsumo: Date;
  }[];
}

export interface CriarLeadInputDTO {
  nomeCompleto: string;
  email: string;
  telefone: string;
  informacoesDaFatura: InformacaoDaFaturaDTO[];
}

export interface CriarLeadOutputDTO {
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
    }[];
  }[];
  createdAt: string;
}
