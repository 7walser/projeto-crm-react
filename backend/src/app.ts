/**
 * App — Instância Fastify com todos os plugins e rotas registrados.
 *
 * Decisão arquitetural: Separamos a criação do app (app.ts) do start do
 * servidor (server.ts) para facilitar testes automatizados — os testes
 * podem importar o app sem iniciar o servidor HTTP.
 */

import Fastify from 'fastify';
import cors from '@fastify/cors';
import { setupSwagger } from './config/swagger.js';
import { errorHandler } from './shared/middlewares/error-handler.js';
import { authRoutes } from './modules/auth/auth.routes.js';
import { userRoutes } from './modules/user/user.routes.js';
import { logger } from './config/logger.js';

export async function buildApp() {
  const app = Fastify({
    logger: false, // Usamos nosso logger Pino customizado
  });

  // Plugins
  await app.register(cors, {
    origin: true, // Em produção, restringir ao domínio do frontend
    credentials: true,
  });

  // Swagger (documentação)
  await setupSwagger(app);

  // Error Handler global
  app.setErrorHandler(errorHandler);

  // Rota de health check
  app.get('/health', {
    schema: {
      tags: ['System'],
      summary: 'Health Check',
      response: {
        200: {
          type: 'object',
          properties: {
            status: { type: 'string' },
            timestamp: { type: 'string' },
          },
        },
      },
    },
    handler: async () => ({
      status: 'ok',
      timestamp: new Date().toISOString(),
    }),
  });

  // Rotas dos módulos
  await app.register(authRoutes);
  await app.register(userRoutes);

  logger.info('✅ App construído com sucesso');

  return app;
}
