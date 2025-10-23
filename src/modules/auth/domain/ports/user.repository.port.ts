import type { User } from '../entities/user.entity.js';
import type { UserRole } from '../enums/user-role.enum.js';

export interface CreateUserProps {
  email: string;
  passwordHash: string;
  role: UserRole;
}

export interface UserRepository {
  findByEmail(email: string): Promise<User | null>;
  create(data: CreateUserProps): Promise<User>;
  updateRefreshTokenHash(userId: string, hash: string | null): Promise<void>;
}

