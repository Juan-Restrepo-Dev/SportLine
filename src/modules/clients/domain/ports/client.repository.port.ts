import type { Client } from '../entities/client.entity.js';

export interface CreateClientProps {
  document: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | undefined;
}

export interface UpdateClientProps {
  document?: string | undefined;
  firstName?: string | undefined;
  lastName?: string | undefined;
  email?: string | undefined;
  phone?: string | undefined;
}

export interface ClientRepository {
  findById(id: string): Promise<Client | null>;
  findByDocument(document: string): Promise<Client | null>;
  list(): Promise<Client[]>;
  create(data: CreateClientProps): Promise<Client>;
  update(id: string, data: UpdateClientProps): Promise<Client>;
  delete(id: string): Promise<void>;
}

