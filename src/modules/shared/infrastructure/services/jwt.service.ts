import { JwtTokenService } from '../../../auth/infrastructure/jwt-token.service.js';

export class JwtService {
  private readonly delegate = new JwtTokenService();

  sign(payload: object): string {
    return this.delegate.sign(payload);
  }

  verify<T = any>(token: string): T {
    return this.delegate.verify<T>(token);
  }
}
