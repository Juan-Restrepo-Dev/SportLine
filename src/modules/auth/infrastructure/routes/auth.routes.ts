import { Router } from 'express';
import type { AuthController } from '../controllers/auth.controller.js';
import { validateBody } from '../../../shared/infrastructure/middleware/validation.middleware.js';
import { RefreshTokenDto } from '../../application/dtos/refresh-token.dto.js';

export const buildAuthRouter = (controller: AuthController) => {
  const router = Router();

  router.get('/health', (req, res) => {
    res.status(200).json({ ok: true, module: 'auth' });
  });

  router.post('/register', controller.register);
  router.post('/login', controller.login);
  router.post('/refresh', validateBody(RefreshTokenDto), controller.refresh);

  return router;
};

