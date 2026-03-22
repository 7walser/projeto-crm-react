/**
 * Middleware de Autorização (RBAC) — Verifica se o usuário possui o role necessário.
 *
 * Uso: { preHandler: [authMiddleware, rbacMiddleware('ADMIN', 'FINANCIAL')] }
 * 
 * Decisão arquitetural: RBAC simples baseado em roles fixos. Para fluxos
 * futuros mais granulares (permissões por ação), este middleware pode ser
 * substituído por um sistema de policies sem alterar os controllers.
 */

import type { FastifyReply, FastifyRequest } from 'fastify';
import { AppError } from '../errors/AppError.js';

export function rbacMiddleware(...allowedRoles: string[]) {
  return async (request: FastifyRequest, _reply: FastifyReply) => {
    const user = request.currentUser;

    if (!user) {
      throw new AppError('Usuário não autenticado', 401);
    }

    if (!allowedRoles.includes(user.role)) {
      throw new AppError(
        `Acesso negado. Roles permitidos: ${allowedRoles.join(', ')}`,
        403,
      );
    }
  };
}
