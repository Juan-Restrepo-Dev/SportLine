import type { Router } from 'express';
import { BcryptPasswordHasher } from './bcrypt-password-hasher.js';
import { JwtTokenService } from './jwt-token.service.js';
import { buildAuthRouter } from './routes/auth.routes.js';
import type { UserRepository } from '../domain/ports/user.repository.port.js';
import { RegisterUserUseCase } from '../application/use-cases/register-user.use-case.js';
import { LoginUserUseCase } from '../application/use-cases/login-user.use-case.js';
import { AuthController } from './controllers/auth.controller.js';
import { RefreshTokenUseCase } from '../application/use-cases/refresh-token.use-case.js';

export const buildAuthModule = (userRepository: UserRepository): Router => {
  const hasher = new BcryptPasswordHasher(10);
  const tokens = new JwtTokenService();

  const registerUC = new RegisterUserUseCase(userRepository, hasher, tokens);
  const loginUC = new LoginUserUseCase(userRepository, hasher, tokens);
  const refreshUC = new RefreshTokenUseCase(userRepository, hasher, tokens);

  const controller = new AuthController(registerUC, loginUC, refreshUC);
  return buildAuthRouter(controller);
};
