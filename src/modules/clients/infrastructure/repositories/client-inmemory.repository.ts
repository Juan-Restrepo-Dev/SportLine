import { randomUUID } from 'node:crypto';
import type { Client } from '../../domain/entities/client.entity.js';
import type { ClientRepository, CreateClientProps, UpdateClientProps } from '../../domain/ports/client.repository.port.js';

export class InMemoryClientRepository implements ClientRepository {
  private items = new Map<string, Client>();

  async findById(id: string): Promise<Client | null> {
    return this.items.get(id) ?? null;
  }

  async findByDocument(document: string): Promise<Client | null> {
    for (const c of this.items.values()) if (c.document === document) return c;
    return null;
  }

  async list(): Promise<Client[]> {
    return [...this.items.values()];
  }

  async create(data: CreateClientProps): Promise<Client> {
    const id = randomUUID();
    const now = new Date();
    const client: Client = {
      id,
      document: data.document,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      createdAt: now,
      updatedAt: now,
    };
    this.items.set(id, client);
    return client;
  }

  async update(id: string, data: UpdateClientProps): Promise<Client> {
    const prev = await this.findById(id);
    if (!prev) throw new Error('Client not found');
    const updated: Client = {
      ...prev,
      document: data.document ?? prev.document,
      firstName: data.firstName ?? prev.firstName,
      lastName: data.lastName ?? prev.lastName,
      email: data.email ?? prev.email,
      phone: data.phone ?? prev.phone,
      updatedAt: new Date(),
    };
    this.items.set(id, updated);
    return updated;
  }

  async delete(id: string): Promise<void> {
    this.items.delete(id);
  }
}
