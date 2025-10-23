import type { Client } from '../../domain/entities/client.entity.js';
import type { ClientRepository } from '../../domain/ports/client.repository.port.js';

export interface UpdateClientDto {
  document?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

export class UpdateClientUseCase {
  constructor(private readonly clients: ClientRepository) {}

  async execute(id: string, input: UpdateClientDto): Promise<Client> {
    if (input.document) {
      const exists = await this.clients.findByDocument(input.document);
      if (exists && exists.id !== id) throw new Error('Client document already exists');
    }
    return this.clients.update(id, input);
  }
}

export class DeleteClientUseCase {
  constructor(private readonly clients: ClientRepository) {}
  async execute(id: string): Promise<void> {
    const found = await this.clients.findById(id);
    if (!found) throw new Error('Client not found');
    await this.clients.delete(id);
  }
}

