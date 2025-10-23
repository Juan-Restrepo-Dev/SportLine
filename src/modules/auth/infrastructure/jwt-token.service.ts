import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import type { TokenService } from '../application/ports/token.service.js';
import { config } from '../../../config/config.js';

export class JwtTokenService implements TokenService {
  private readonly secret = config.jwt.secret;
  private readonly expiresIn = config.jwt.expiresIn as SignOptions['expiresIn'];

  sign(payload: object): string {
    const options: SignOptions = { expiresIn: this.expiresIn } as SignOptions;
    return jwt.sign(payload as any, this.secret, options);
  }

  verify<T = any>(token: string): T {
    return jwt.verify(token, this.secret) as T;
  }
}
