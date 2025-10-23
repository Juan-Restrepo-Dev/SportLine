import type { Request, Response, NextFunction } from 'express';
import { JwtService } from '../services/jwt.service.js';

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

const jwtService = new JwtService();

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return res.status(401).json({ message: 'Unauthorized' });
  try {
    const payload = jwtService.verify(token);
    req.user = payload;
    next();
  } catch {
    return res.status(401).json({ message: 'Unauthorized' });
  }
};

export const verifyJWT = authMiddleware;

export const requireRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const role = (req.user && (req.user as any).role) as string | undefined;
    if (!role || !roles.includes(role)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    next();
  };
};

