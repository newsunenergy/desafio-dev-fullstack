import { Lead } from '../entities/lead.entity';

export interface LeadFilters {
  nome?: string;
  email?: string;
  codigoDaUnidadeConsumidora?: string;
  page?: number;
  limit?: number;
}

export interface ILeadRepository {
  create(lead: Lead): Promise<Lead>;
  findById(id: string): Promise<Lead | null>;
  findByEmail(email: string): Promise<Lead | null>;
  findAll(filters?: LeadFilters): Promise<Lead[]>;
  existsByEmail(email: string): Promise<boolean>;
  existsByCodigoDaUnidadeConsumidora(codigo: string): Promise<boolean>;
  update(lead: Lead): Promise<Lead>;
  delete(id: string): Promise<void>;
}
