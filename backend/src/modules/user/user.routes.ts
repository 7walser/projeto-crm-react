/**
 * User Routes — Rotas protegidas do módulo de usuário.
 */

import type { FastifyInstance } from 'fastify';
import { UserController } from './user.controller.js';
import { authMiddleware } from '../../shared/middlewares/auth.middleware.js';

const userController = new UserController();

export async function userRoutes(app: FastifyInstance) {
  // Todas as rotas deste módulo exigem autenticação
  app.addHook('preHandler', authMiddleware);

  app.get('/users/profile', {
    schema: {
      tags: ['Users'],
      summary: 'Obter perfil do usuário',
      description: 'Retorna os dados do usuário autenticado e sua role',
      security: [{ bearerAuth: [] }],
      response: {
        200: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' },
          },
        },
      },
    },
    handler: userController.profile,
  });
}
