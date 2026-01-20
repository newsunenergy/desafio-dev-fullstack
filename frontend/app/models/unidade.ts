import { Consumo } from "./consumo";

export interface Unidade {
  id: string;
  codigoDaUnidadeConsumidora: string;
  modeloFasico: string;
  enquadramento: string;
  historicoDeConsumoEmKWH: Consumo[];
}