import type { UserRole } from '../../domain/enums/user-role.enum.js';

export interface RegisterUserDto {
  email: string;
  password: string;
  role: UserRole;
}

