import { Lead } from './entities';

export interface ListFilters {
  nomeCompleto?: string;
  email?: string;
  telefone?: string;
  unidadeConsumidora?: string;
}

export interface SimulationsRepository {
  findExistingConsumerUnitCodes(codes: string[]): Promise<string[]>;
  createLeadWithAccounts(input: {
    nomeCompleto: string;
    email: string;
    telefone: string;
    informacoesDaFatura: Array<{
      codigoDaUnidadeConsumidora: string //unit_key
      modeloFasico: string //phaseModel
      enquadramento: string //chargingModel
      mesDeReferencia: Date
      consumoEmReais: number //valor
      historicoDeConsumoEmKWH: {
      consumoForaPontaEmKWH: number //consumo_fp
      mesDoConsumo: Date //consumo_date
    }[]
    }>;
  }): Promise<Lead>;

  findById(id: string): Promise<Lead | null>;
  list(filters: ListFilters): Promise<{ data: Lead[]; total: number }>;
}
