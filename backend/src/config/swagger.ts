/**
 * Configuração do Swagger (OpenAPI 3.0)
 * Documentação automática da API via @fastify/swagger
 */

import type { FastifyInstance } from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUi from '@fastify/swagger-ui';

export async function setupSwagger(app: FastifyInstance) {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'Automação Comercial e Industrial - API',
        description: 'API REST para o sistema de gestão comercial e industrial',
        version: '1.0.0',
      },
      servers: [
        { url: 'http://localhost:3333', description: 'Servidor de Desenvolvimento' },
      ],
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
          },
        },
      },
    },
  });

  await app.register(fastifySwaggerUi, {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: true,
    },
  });
}
