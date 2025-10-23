import type { RegisterUserDto } from '../dtos/register-user.dto.js';
import type { User } from '../../domain/entities/user.entity.js';
import type { UserRepository } from '../../domain/ports/user.repository.port.js';
import type { PasswordHasher } from '../ports/password-hasher.port.js';
import type { TokenService } from '../ports/token.service.js';

export interface RegisterUserResult {
  user: Omit<User, 'passwordHash'>;
  accessToken: string;
  refreshToken: string;
}

export class RegisterUserUseCase {
  constructor(
    private readonly users: UserRepository,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService,
  ) {}

  async execute(input: RegisterUserDto): Promise<RegisterUserResult> {
    const existing = await this.users.findByEmail(input.email);
    if (existing) throw new Error('Email already in use');

    const passwordHash = await this.hasher.hash(input.password);
    const created = await this.users.create({
      email: input.email,
      passwordHash,
      role: input.role,
    });
    const accessToken = this.tokens.sign({ sub: created.id, role: created.role, email: created.email, type: 'access' });
    const refreshToken = this.tokens.sign({ sub: created.id, role: created.role, email: created.email, type: 'refresh' });
    const refreshHash = await this.hasher.hash(refreshToken);
    await this.users.updateRefreshTokenHash(created.id, refreshHash);

    const { passwordHash: _ph, ...user } = created;
    return { user: user as Omit<User, 'passwordHash'>, accessToken, refreshToken };
  }
}

