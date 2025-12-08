export interface HistoricoConsumo {
  id: string;
  consumoForaPontaEmKWH: number;
  mesDoConsumo: string;
}

export interface Unidade {
  id: string;
  codigoDaUnidadeConsumidora: string;
  modeloFasico: "monofasico" | "bifasico" | "trifasico";
  enquadramento: "AX" | "B1" | "B2" | "B3";
  historicoDeConsumoEmKWH: HistoricoConsumo[];
}

export interface Lead {
  id: string;
  nomeCompleto: string;
  email: string;
  telefone: string;
  createdAt: string;
  unidades: Unidade[];
}
