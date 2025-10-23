import type { User } from '../../domain/entities/user.entity.js';
import type { UserRepository } from '../../domain/ports/user.repository.port.js';
import { UserModel } from '../models/user.model.js';

export class UserSequelizeRepository implements UserRepository {
  constructor(private readonly model: typeof UserModel) {}

  async findByEmail(email: string): Promise<User | null> {
    const row = await this.model.findOne({ where: { email } });
    return row ? (row.toJSON() as User) : null;
  }

  async create(data: { email: string; passwordHash: string; role: any }): Promise<User> {
    const row = await this.model.create({
      email: data.email,
      passwordHash: data.passwordHash,
      role: data.role,
      refreshTokenHash: null,
    });
    return row.toJSON() as User;
  }

  async updateRefreshTokenHash(userId: string, hash: string | null): Promise<void> {
    await this.model.update({ refreshTokenHash: hash }, { where: { id: userId } });
  }
}

