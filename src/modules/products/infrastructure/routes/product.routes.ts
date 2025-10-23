import { Router } from 'express';
import type { ProductController } from '../controllers/product.controller.js';
import { validateBody } from '../../../shared/infrastructure/middleware/validation.middleware.js';
import { CreateProductDto } from '../../application/dtos/create-product.dto.js';
import { UpdateProductDto } from '../../application/dtos/update-product.dto.js';
import { verifyJWT, requireRole } from '../../../shared/infrastructure/middleware/auth.middleware.js';

export const buildProductRouter = (controller: ProductController) => {
  const router = Router();

  router.get('/health', (req, res) => res.status(200).json({ ok: true, module: 'products' }));

  router.post('/', verifyJWT, requireRole('ADMIN'), validateBody(CreateProductDto), controller.create);
  router.get('/', controller.list);
  router.get('/:id', controller.get);
  router.patch('/:id', verifyJWT, requireRole('ADMIN'), validateBody(UpdateProductDto), controller.update);
  router.delete('/:id', verifyJWT, requireRole('ADMIN'), controller.delete);

  return router;
};

