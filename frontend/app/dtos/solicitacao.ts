export interface SolicitarSimulacaoDeCompensacaoEnergeticaInput {
  nomeCompleto: string
  email: string
  telefone: string
  informacoesDaFatura: InformacaoDaFatura[]
}

export interface InformacaoDaFatura {
    codigoDaUnidadeConsumidora: string //unit_key
    modeloFasico: string //phaseModel
    enquadramento: string //chargingModel
    mesDeReferencia: Date
    consumoEmReais: number //valor
    historicoDeConsumoEmKWH: {
      consumoForaPontaEmKWH: number //consumo_fp
      mesDoConsumo: Date //consumo_date
    }[]
}