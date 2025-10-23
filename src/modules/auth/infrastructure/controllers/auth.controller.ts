import type { Request, Response } from 'express';
import type { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case.js';
import type { LoginUserUseCase } from '../../application/use-cases/login-user.use-case.js';
import type { RefreshTokenUseCase } from '../../application/use-cases/refresh-token.use-case.js';

export class AuthController {
  constructor(
    private readonly registerUC: RegisterUserUseCase,
    private readonly loginUC: LoginUserUseCase,
    private readonly refreshUC: RefreshTokenUseCase,
  ) {}

  register = async (req: Request, res: Response) => {
    try {
      const result = await this.registerUC.execute(req.body);
      return res.status(201).json(result);
    } catch (err: any) {
      return res.status(400).json({ message: err?.message ?? 'Bad Request' });
    }
  };

  login = async (req: Request, res: Response) => {
    try {
      const result = await this.loginUC.execute(req.body);
      return res.status(200).json(result);
    } catch (err: any) {
      return res.status(401).json({ message: err?.message ?? 'Unauthorized' });
    }
  };

  refresh = async (req: Request, res: Response) => {
    try {
      const result = await this.refreshUC.execute(req.body.refreshToken);
      return res.status(200).json(result);
    } catch (err: any) {
      return res.status(401).json({ message: err?.message ?? 'Unauthorized' });
    }
  };
}

