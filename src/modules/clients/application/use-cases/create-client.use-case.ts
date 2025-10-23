import type { CreateClientDto } from '../dtos/create-client.dto.js';
import type { Client } from '../../domain/entities/client.entity.js';
import type { ClientRepository } from '../../domain/ports/client.repository.port.js';

export class CreateClientUseCase {
  constructor(private readonly clients: ClientRepository) {}

  async execute(input: CreateClientDto): Promise<Client> {
    const exists = await this.clients.findByDocument(input.document);
    if (exists) throw new Error('Client document already exists');
    return this.clients.create({
      document: input.document,
      firstName: input.firstName,
      lastName: input.lastName,
      email: input.email,
      phone: input.phone,
    });
  }
}

