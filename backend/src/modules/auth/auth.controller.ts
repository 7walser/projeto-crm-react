/**
 * Auth Controller — Handlers HTTP para autenticação.
 */

import type { FastifyReply, FastifyRequest } from 'fastify';
import { AuthService } from './auth.service.js';
import { loginSchema, refreshTokenSchema } from './auth.schema.js';

const authService = new AuthService();

export class AuthController {
  async login(request: FastifyRequest, reply: FastifyReply) {
    const data = loginSchema.parse(request.body);
    const result = await authService.login(data);

    return reply.status(200).send(result);
  }

  async refreshToken(request: FastifyRequest, reply: FastifyReply) {
    const { refreshToken } = refreshTokenSchema.parse(request.body);
    const result = await authService.refreshToken(refreshToken);

    return reply.status(200).send(result);
  }
}
