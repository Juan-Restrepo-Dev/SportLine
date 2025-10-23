import type { Client } from '../../domain/entities/client.entity.js';
import type { ClientRepository } from '../../domain/ports/client.repository.port.js';

export class GetClientUseCase {
  constructor(private readonly clients: ClientRepository) {}
  async byId(id: string): Promise<Client> {
    const found = await this.clients.findById(id);
    if (!found) throw new Error('Client not found');
    return found;
  }
}

export class ListClientsUseCase {
  constructor(private readonly clients: ClientRepository) {}
  async execute(): Promise<Client[]> {
    return this.clients.list();
  }
}

