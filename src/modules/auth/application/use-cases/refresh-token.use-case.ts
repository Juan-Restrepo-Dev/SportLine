import type { User } from '../../domain/entities/user.entity.js';
import type { UserRepository } from '../../domain/ports/user.repository.port.js';
import type { PasswordHasher } from '../ports/password-hasher.port.js';
import type { TokenService } from '../ports/token.service.js';

export interface RefreshTokenResult {
  user: Omit<User, 'passwordHash'>;
  accessToken: string;
  refreshToken: string;
}

export class RefreshTokenUseCase {
  constructor(
    private readonly users: UserRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async execute(refreshToken: string): Promise<RefreshTokenResult> {
    const payload = this.tokens.verify<any>(refreshToken);
    if (!payload?.email || !payload?.sub) throw new Error('Invalid token');

    const user = await this.users.findByEmail(payload.email);
    if (!user) throw new Error('Invalid token');

    const ok = await this.hasher.compare(refreshToken, (user as any).refreshTokenHash ?? '');
    if (!ok) throw new Error('Invalid token');

    const accessToken = this.tokens.sign({ sub: user.id, role: user.role, email: user.email, type: 'access' });
    const newRefreshToken = this.tokens.sign({ sub: user.id, role: user.role, email: user.email, type: 'refresh' });
    const refreshHash = await this.hasher.hash(newRefreshToken);
    await this.users.updateRefreshTokenHash(user.id, refreshHash);

    const { passwordHash: _ph, ...safe } = user;
    return { user: safe as Omit<User, 'passwordHash'>, accessToken, refreshToken: newRefreshToken };
  }
}
