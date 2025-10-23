import type { Router } from 'express';
import { ClientSequelizeRepository } from './repositories/client-sequelize.repository.js';
import { ClientModel } from './models/client.model.js';
import { CreateClientUseCase } from '../application/use-cases/create-client.use-case.js';
import { GetClientUseCase, ListClientsUseCase } from '../application/use-cases/get-client.use-case.js';
import { UpdateClientUseCase, DeleteClientUseCase } from '../application/use-cases/update-client.use-case.js';
import { ClientController } from './controllers/client.controller.js';
import { buildClientRouter } from './routes/client.routes.js';
import type { ClientRepository } from '../domain/ports/client.repository.port.js';

export const buildClientsModule = (repo?: ClientRepository): Router => {
  const clients = repo ?? new ClientSequelizeRepository(ClientModel);
  const createUC = new CreateClientUseCase(clients);
  const listUC = new ListClientsUseCase(clients);
  const getUC = new GetClientUseCase(clients);
  const updateUC = new UpdateClientUseCase(clients);
  const deleteUC = new DeleteClientUseCase(clients);
  const controller = new ClientController(createUC, listUC, getUC, updateUC, deleteUC);
  return buildClientRouter(controller);
};
