import { Router } from 'express';
import type { ClientController } from '../controllers/client.controller.js';
import { validateBody } from '../../../shared/infrastructure/middleware/validation.middleware.js';
import { CreateClientDto } from '../../application/dtos/create-client.dto.js';
import { UpdateClientDto } from '../../application/dtos/update-client.dto.js';
import { verifyJWT, requireRole } from '../../../shared/infrastructure/middleware/auth.middleware.js';

export const buildClientRouter = (controller: ClientController) => {
  const router = Router();

  router.get('/health', (req, res) => res.status(200).json({ ok: true, module: 'clients' }));

  router.post('/', verifyJWT, requireRole('SELLER','ADMIN'), validateBody(CreateClientDto), controller.create);
  router.get('/', verifyJWT, requireRole('SELLER','ADMIN'), controller.list);
  router.get('/:id', verifyJWT, requireRole('SELLER','ADMIN'), controller.get);
  router.patch('/:id', verifyJWT, requireRole('SELLER','ADMIN'), validateBody(UpdateClientDto), controller.update);
  router.delete('/:id', verifyJWT, requireRole('SELLER','ADMIN'), controller.delete);

  return router;
};

