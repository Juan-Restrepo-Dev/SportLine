import { Router } from 'express';
import type { OrderController } from '../controllers/order.controller.js';
import { validateBody, validateQuery } from '../../../shared/infrastructure/middleware/validation.middleware.js';
import { CreateOrderDto } from '../../application/dtos/create-order.dto.js';
import { ListOrdersQueryDto } from '../../application/dtos/list-orders.query.dto.js';
import { verifyJWT, requireRole } from '../../../shared/infrastructure/middleware/auth.middleware.js';

export const buildOrderRouter = (controller: OrderController) => {
  const router = Router();

  router.get('/health', (req, res) => res.status(200).json({ ok: true, module: 'orders' }));

  router.post('/', verifyJWT, requireRole('SELLER','ADMIN'), validateBody(CreateOrderDto), controller.register);
  router.get('/', verifyJWT, requireRole('SELLER','ADMIN'), validateQuery(ListOrdersQueryDto), controller.list);

  return router;
};

