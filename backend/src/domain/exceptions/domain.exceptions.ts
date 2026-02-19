export class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainException';
  }
}

export class EntityValidationException extends DomainException {
  constructor(message: string) {
    super(message);
    this.name = 'EntityValidationException';
  }
}

export class UniqueConstraintException extends DomainException {
  constructor(field: string, value: string) {
    super(`${field} '${value}' já existe no sistema`);
    this.name = 'UniqueConstraintException';
  }
}

export class EntityNotFoundException extends DomainException {
  constructor(entityName: string, id: string) {
    super(`${entityName} com id '${id}' não encontrado`);
    this.name = 'EntityNotFoundException';
  }
}

export class BusinessRuleException extends DomainException {
  constructor(message: string) {
    super(message);
    this.name = 'BusinessRuleException';
  }
}
