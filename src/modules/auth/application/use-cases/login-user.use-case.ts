import type { LoginUserDto } from '../dtos/login-user.dto.js';
import type { User } from '../../domain/entities/user.entity.js';
import type { UserRepository } from '../../domain/ports/user.repository.port.js';
import type { PasswordHasher } from '../ports/password-hasher.port.js';
import type { TokenService } from '../ports/token.service.js';

export interface LoginUserResult {
  user: Omit<User, 'passwordHash'>;
  accessToken: string;
  refreshToken: string;
}

export class LoginUserUseCase {
  constructor(
    private readonly users: UserRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async execute(input: LoginUserDto): Promise<LoginUserResult> {
    const user = await this.users.findByEmail(input.email);
    if (!user) throw new Error('Invalid credentials');

    const ok = await this.hasher.compare(input.password, user.passwordHash);
    if (!ok) throw new Error('Invalid credentials');

    const accessToken = this.tokens.sign({ sub: user.id, role: user.role, email: user.email, type: 'access' });
    const refreshToken = this.tokens.sign({ sub: user.id, role: user.role, email: user.email, type: 'refresh' });
    const refreshHash = await this.hasher.hash(refreshToken);
    await this.users.updateRefreshTokenHash(user.id, refreshHash);

    const { passwordHash: _ph, ...safe } = user;
    return { user: safe as Omit<User, 'passwordHash'>, accessToken, refreshToken };
  }
}

