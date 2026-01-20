
export interface Consumo {
  id: string;
  consumoForaPontaEmKWH: number;
  mesDoConsumo: Date;
  unidade: Unidade;
}

export interface Unidade {
  id: string;
  codigoDaUnidadeConsumidora: string;
  modeloFasico: string;
  enquadramento: string;
  historicoDeConsumoEmKWH: Consumo[]
  lead: Lead;
}


export interface Lead {
  id: string;
  nomeCompleto: string;
  email: string;
  telefone: string;
  createdAt: Date;
  unidades: Unidade[];
}
