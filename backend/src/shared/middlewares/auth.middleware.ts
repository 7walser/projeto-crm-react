/**
 * Middleware de Autenticação — Valida o JWT no header Authorization.
 *
 * Extrai o token do header "Authorization: Bearer <token>",
 * verifica sua validade e injeta { userId, role } no request.
 */

import type { FastifyReply, FastifyRequest } from 'fastify';
import { verifyAccessToken } from '../utils/jwt.utils.js';
import { AppError } from '../errors/AppError.js';

// Extende o tipo FastifyRequest para incluir dados do usuário autenticado
declare module 'fastify' {
  interface FastifyRequest {
    currentUser?: {
      userId: string;
      role: string;
    };
  }
}

export async function authMiddleware(
  request: FastifyRequest,
  _reply: FastifyReply,
) {
  const authHeader = request.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Token de autenticação não fornecido', 401);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyAccessToken(token);
    request.currentUser = {
      userId: decoded.sub,
      role: decoded.role,
    };
  } catch {
    throw new AppError('Token inválido ou expirado', 401);
  }
}
