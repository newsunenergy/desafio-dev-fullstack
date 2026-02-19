import { Consumo } from './consumo.entity';

export type ModeloFasico = 'monofasico' | 'bifasico' | 'trifasico';
export type Enquadramento = 'A4' | 'B1' | 'B2' | 'B3';

export class Unidade {
  private readonly _id: string;
  private readonly _codigoDaUnidadeConsumidora: string;
  private readonly _modeloFasico: ModeloFasico;
  private readonly _enquadramento: Enquadramento;
  private _historicoDeConsumo: Consumo[];
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    id: string,
    codigoDaUnidadeConsumidora: string,
    modeloFasico: ModeloFasico,
    enquadramento: Enquadramento,
    historicoDeConsumo: Consumo[],
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this.validateCodigoDaUnidadeConsumidora(codigoDaUnidadeConsumidora);
    this.validateModeloFasico(modeloFasico);
    this.validateEnquadramento(enquadramento);
    this.validateHistoricoDeConsumo(historicoDeConsumo);

    this._id = id;
    this._codigoDaUnidadeConsumidora = codigoDaUnidadeConsumidora;
    this._modeloFasico = modeloFasico;
    this._enquadramento = enquadramento;
    this._historicoDeConsumo = historicoDeConsumo;
    this._createdAt = createdAt || new Date();
    this._updatedAt = updatedAt || new Date();
  }

  private validateCodigoDaUnidadeConsumidora(codigo: string): void {
    if (!codigo || codigo.trim().length === 0) {
      throw new Error('Código da unidade consumidora é obrigatório');
    }
  }

  private validateModeloFasico(modelo: ModeloFasico): void {
    const modelosValidos: ModeloFasico[] = [
      'monofasico',
      'bifasico',
      'trifasico',
    ];
    if (!modelosValidos.includes(modelo)) {
      throw new Error(
        'Modelo fásico inválido. Deve ser: monofasico, bifasico ou trifasico',
      );
    }
  }

  private validateEnquadramento(enquadramento: Enquadramento): void {
    const enquadramentosValidos: Enquadramento[] = ['A4', 'B1', 'B2', 'B3'];
    if (!enquadramentosValidos.includes(enquadramento)) {
      throw new Error('Enquadramento inválido. Deve ser: A4, B1, B2 ou B3');
    }
  }

  private validateHistoricoDeConsumo(historico: Consumo[]): void {
    if (!historico || historico.length !== 12) {
      throw new Error(
        'Histórico de consumo deve conter exatamente 12 meses de dados',
      );
    }

    // Validar se não há meses duplicados
    const meses = historico.map((c) => c.mesDoConsumo.toISOString());
    const mesesUnicos = new Set(meses);
    if (mesesUnicos.size !== 12) {
      throw new Error('Histórico de consumo contém meses duplicados');
    }
  }

  get id(): string {
    return this._id;
  }

  get codigoDaUnidadeConsumidora(): string {
    return this._codigoDaUnidadeConsumidora;
  }

  get modeloFasico(): ModeloFasico {
    return this._modeloFasico;
  }

  get enquadramento(): Enquadramento {
    return this._enquadramento;
  }

  get historicoDeConsumo(): Consumo[] {
    return [...this._historicoDeConsumo];
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  updateTimestamp(): void {
    this._updatedAt = new Date();
  }

  getConsumoMedio(): number {
    const total = this._historicoDeConsumo.reduce(
      (sum, consumo) => sum + consumo.consumoForaPontaEmKWH,
      0,
    );
    return total / this._historicoDeConsumo.length;
  }

  getConsumoTotal(): number {
    return this._historicoDeConsumo.reduce(
      (sum, consumo) => sum + consumo.consumoForaPontaEmKWH,
      0,
    );
  }
}
