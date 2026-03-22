/**
 * Auth Routes — Rotas públicas de autenticação.
 */

import type { FastifyInstance } from 'fastify';
import { AuthController } from './auth.controller.js';

const authController = new AuthController();

export async function authRoutes(app: FastifyInstance) {
  app.post('/auth/login', {
    schema: {
      tags: ['Auth'],
      summary: 'Realizar login',
      description: 'Autentica o usuário e retorna access token + refresh token',
      body: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 6 },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            user: {
              type: 'object',
              properties: {
                id: { type: 'string' },
                name: { type: 'string' },
                email: { type: 'string' },
                role: { type: 'string' },
              },
            },
            accessToken: { type: 'string' },
            refreshToken: { type: 'string' },
          },
        },
      },
    },
    handler: authController.login,
  });

  app.post('/auth/refresh', {
    schema: {
      tags: ['Auth'],
      summary: 'Renovar token',
      description: 'Gera um novo access token a partir do refresh token',
      body: {
        type: 'object',
        required: ['refreshToken'],
        properties: {
          refreshToken: { type: 'string' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            accessToken: { type: 'string' },
            refreshToken: { type: 'string' },
          },
        },
      },
    },
    handler: authController.refreshToken,
  });
}
