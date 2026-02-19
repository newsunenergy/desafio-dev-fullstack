export class Email {
  private readonly _value: string;

  constructor(email: string) {
    this.validate(email);
    this._value = email.toLowerCase().trim();
  }

  private validate(email: string): void {
    if (!email || email.trim().length === 0) {
      throw new Error('Email é obrigatório');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      throw new Error('Email inválido');
    }

    if (email.trim().length > 255) {
      throw new Error('Email não pode exceder 255 caracteres');
    }
  }

  get value(): string {
    return this._value;
  }

  equals(other: Email): boolean {
    return this._value === other.value;
  }

  toString(): string {
    return this._value;
  }
}
