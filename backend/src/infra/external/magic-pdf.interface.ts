export interface MagicPdfInvoiceItem {
  consumo_date: string;
  consumo_fp: number;
  consumo_p: number;
}

export interface MagicPdfApiResponse {
  valor: number;
  barcode: string;
  chargingModel: string;
  phaseModel: string;
  unit_key: string;
  invoice: MagicPdfInvoiceItem[];
  energy_company_id: string;
}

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
