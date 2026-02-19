export class Consumo {
  private readonly _id: string;
  private readonly _consumoForaPontaEmKWH: number;
  private readonly _mesDoConsumo: Date;
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    id: string,
    consumoForaPontaEmKWH: number,
    mesDoConsumo: Date,
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this.validateConsumo(consumoForaPontaEmKWH);
    this.validateMesDoConsumo(mesDoConsumo);

    this._id = id;
    this._consumoForaPontaEmKWH = consumoForaPontaEmKWH;
    this._mesDoConsumo = mesDoConsumo;
    this._createdAt = createdAt || new Date();
    this._updatedAt = updatedAt || new Date();
  }

  private validateConsumo(consumo: number): void {
    if (consumo < 0) {
      throw new Error('Consumo não pode ser negativo');
    }
    if (!Number.isFinite(consumo)) {
      throw new Error('Consumo deve ser um número válido');
    }
  }

  private validateMesDoConsumo(data: Date): void {
    if (!(data instanceof Date) || isNaN(data.getTime())) {
      throw new Error('Data do consumo inválida');
    }
    if (data > new Date()) {
      throw new Error('Data do consumo não pode ser futura');
    }
  }

  get id(): string {
    return this._id;
  }

  get consumoForaPontaEmKWH(): number {
    return this._consumoForaPontaEmKWH;
  }

  get mesDoConsumo(): Date {
    return this._mesDoConsumo;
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
}
