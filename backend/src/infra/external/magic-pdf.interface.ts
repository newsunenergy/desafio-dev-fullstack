export interface MagicPdfResponse {
  unit_key: string;
  chargingModel: string;
  phaseModel: string;
  consumption_history: {
    consumo_fp: number;
    consumo_date: string;
  }[];
}

export interface IMagicPdfService {
  decodePdf(file: Buffer, filename: string): Promise<MagicPdfResponse>;
}
