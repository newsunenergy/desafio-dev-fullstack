import { Unidade } from './unidade.entity';

export class Lead {
  private readonly _id: string;
  private readonly _nomeCompleto: string;
  private readonly _email: string;
  private readonly _telefone: string;
  private _unidades: Unidade[];
  private readonly _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    id: string,
    nomeCompleto: string,
    email: string,
    telefone: string,
    unidades: Unidade[],
    createdAt?: Date,
    updatedAt?: Date,
  ) {
    this.validateNomeCompleto(nomeCompleto);
    this.validateEmail(email);
    this.validateTelefone(telefone);
    this.validateUnidades(unidades);

    this._id = id;
    this._nomeCompleto = nomeCompleto;
    this._email = email.toLowerCase().trim();
    this._telefone = telefone;
    this._unidades = unidades;
    this._createdAt = createdAt || new Date();
    this._updatedAt = updatedAt || new Date();
  }

  private validateNomeCompleto(nome: string): void {
    if (!nome || nome.trim().length < 3) {
      throw new Error('Nome completo deve ter no mínimo 3 caracteres');
    }
    if (nome.trim().length > 255) {
      throw new Error('Nome completo não pode exceder 255 caracteres');
    }
  }

  private validateEmail(email: string): void {
    if (!email || email.trim().length === 0) {
      throw new Error('Email é obrigatório');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      throw new Error('Email inválido');
    }
  }

  private validateTelefone(telefone: string): void {
    if (!telefone || telefone.trim().length === 0) {
      throw new Error('Telefone é obrigatório');
    }

    // Remove caracteres não numéricos para validação
    const numeros = telefone.replace(/\D/g, '');
    if (numeros.length < 10 || numeros.length > 11) {
      throw new Error('Telefone deve ter 10 ou 11 dígitos');
    }
  }

  private validateUnidades(unidades: Unidade[]): void {
    if (!unidades || unidades.length === 0) {
      throw new Error('Lead deve ter pelo menos uma unidade');
    }

    // Validar códigos únicos
    const codigos = unidades.map((u) => u.codigoDaUnidadeConsumidora);
    const codigosUnicos = new Set(codigos);
    if (codigosUnicos.size !== codigos.length) {
      throw new Error('Códigos de unidades consumidoras devem ser únicos');
    }
  }

  get id(): string {
    return this._id;
  }

  get nomeCompleto(): string {
    return this._nomeCompleto;
  }

  get email(): string {
    return this._email;
  }

  get telefone(): string {
    return this._telefone;
  }

  get unidades(): Unidade[] {
    return [...this._unidades];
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

  addUnidade(unidade: Unidade): void {
    // Verificar se código já existe
    const codigoExiste = this._unidades.some(
      (u) =>
        u.codigoDaUnidadeConsumidora === unidade.codigoDaUnidadeConsumidora,
    );

    if (codigoExiste) {
      throw new Error('Código da unidade consumidora já existe neste lead');
    }

    this._unidades.push(unidade);
    this.updateTimestamp();
  }

  getQuantidadeUnidades(): number {
    return this._unidades.length;
  }

  getConsumoTotalTodasUnidades(): number {
    return this._unidades.reduce((total, unidade) => {
      return total + unidade.getConsumoTotal();
    }, 0);
  }
}
