/**
 * User Service — Lógica de negócio do módulo de usuário.
 */

import { UserRepository } from './user.repository.js';
import { AppError } from '../../shared/errors/AppError.js';

const userRepository = new UserRepository();

export class UserService {
  /**
   * Retorna o perfil do usuário autenticado (sem a senha).
   */
  async getProfile(userId: string) {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new AppError('Usuário não encontrado', 404);
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role.name,
      createdAt: user.createdAt,
    };
  }
}
