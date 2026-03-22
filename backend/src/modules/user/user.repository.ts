/**
 * User Repository — Acesso a dados do Prisma para o módulo de usuário.
 *
 * Decisão arquitetural: Repository Pattern isola o acesso a dados dos
 * services, facilitando testes e troca futura de ORM se necessário.
 */

import { prisma } from '../../config/prisma.js';

export class UserRepository {
  async findById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      include: { role: true },
    });
  }

  async findByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email },
      include: { role: true },
    });
  }
}
