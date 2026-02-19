export class Telefone {
  private readonly _value: string;

  constructor(telefone: string) {
    this.validate(telefone);
    this._value = this.sanitize(telefone);
  }

  private validate(telefone: string): void {
    if (!telefone || telefone.trim().length === 0) {
      throw new Error('Telefone é obrigatório');
    }

    const numeros = telefone.replace(/\D/g, '');

    if (numeros.length < 10 || numeros.length > 11) {
      throw new Error('Telefone deve ter 10 ou 11 dígitos');
    }

    // Validar DDD (primeiros 2 dígitos devem ser válidos)
    const ddd = parseInt(numeros.substring(0, 2));
    if (ddd < 11 || ddd > 99) {
      throw new Error('DDD inválido');
    }
  }

  private sanitize(telefone: string): string {
    // Remove todos os caracteres não numéricos
    return telefone.replace(/\D/g, '');
  }

  get value(): string {
    return this._value;
  }

  getFormatted(): string {
    if (this._value.length === 11) {
      // Celular: (11) 99999-9999
      return `(${this._value.substring(0, 2)}) ${this._value.substring(2, 7)}-${this._value.substring(7)}`;
    } else {
      // Fixo: (11) 9999-9999
      return `(${this._value.substring(0, 2)}) ${this._value.substring(2, 6)}-${this._value.substring(6)}`;
    }
  }

  equals(other: Telefone): boolean {
    return this._value === other.value;
  }

  toString(): string {
    return this._value;
  }
}
