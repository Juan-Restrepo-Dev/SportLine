import type { Router } from 'express';
import { OrderSequelizeRepository } from './repositories/order-sequelize.repository.js';
import { RegisterOrderUseCase } from '../application/use-cases/register-order.use-case.js';
import { ListOrdersUseCase } from '../application/use-cases/list-orders.use-case.js';
import { OrderController } from './controllers/order.controller.js';
import { buildOrderRouter } from './routes/order.routes.js';
import { HybridCryptoService } from '../../shared/infrastructure/security/hybrid-crypto.service.js';

export const buildOrdersModule = (): Router => {
  const ordersRepo = new OrderSequelizeRepository();
  const crypto = new HybridCryptoService(process.env.RSA_PUBLIC_KEY, process.env.RSA_PRIVATE_KEY);
  const registerUC = new RegisterOrderUseCase(ordersRepo, crypto);
  const listUC = new ListOrdersUseCase(ordersRepo);
  const controller = new OrderController(registerUC, listUC);
  return buildOrderRouter(controller);
};
