/**
 * User Controller — Handler HTTP para o módulo de usuário.
 */

import type { FastifyReply, FastifyRequest } from 'fastify';
import { UserService } from './user.service.js';
import { AppError } from '../../shared/errors/AppError.js';

const userService = new UserService();

export class UserController {
  async profile(request: FastifyRequest, reply: FastifyReply) {
    if (!request.currentUser) {
      throw new AppError('Usuário não autenticado', 401);
    }

    const profile = await userService.getProfile(request.currentUser.userId);
    return reply.status(200).send(profile);
  }
}
