import type { Client } from '../../domain/entities/client.entity.js';
import type { ClientRepository, CreateClientProps, UpdateClientProps } from '../../domain/ports/client.repository.port.js';
import { ClientModel } from '../models/client.model.js';

export class ClientSequelizeRepository implements ClientRepository {
  constructor(private readonly model: typeof ClientModel) {}

  async findById(id: string): Promise<Client | null> {
    const row = await this.model.findByPk(id);
    return row ? (row.toJSON() as Client) : null;
  }

  async findByDocument(document: string): Promise<Client | null> {
    const row = await this.model.findOne({ where: { document } });
    return row ? (row.toJSON() as Client) : null;
  }

  async list(): Promise<Client[]> {
    const rows = await this.model.findAll();
    return rows.map(r => r.toJSON() as Client);
  }

  async create(data: CreateClientProps): Promise<Client> {
    const row = await this.model.create({
      document: data.document,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone ?? null,
    });
    return row.toJSON() as Client;
  }

  async update(id: string, data: UpdateClientProps): Promise<Client> {
    const row = await this.model.findByPk(id);
    if (!row) throw new Error('Client not found');
    row.set({
      document: data.document ?? row.get('document'),
      firstName: data.firstName ?? row.get('firstName'),
      lastName: data.lastName ?? row.get('lastName'),
      email: data.email ?? row.get('email'),
      phone: (data.phone ?? (row.get('phone') as any)) ?? null,
    });
    await row.save();
    return row.toJSON() as Client;
  }

  async delete(id: string): Promise<void> {
    await this.model.destroy({ where: { id } });
  }
}

