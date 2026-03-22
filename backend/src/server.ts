/**
 * Server — Ponto de entrada da aplicação.
 * Inicia o servidor HTTP na porta definida no .env.
 */

import { env } from './config/env.js';
import { logger } from './config/logger.js';
import { buildApp } from './app.js';

async function start() {
  try {
    const app = await buildApp();

    await app.listen({ port: env.PORT, host: '0.0.0.0' });

    logger.info(`🚀 Servidor rodando em http://localhost:${env.PORT}`);
    logger.info(`📚 Swagger disponível em http://localhost:${env.PORT}/docs`);
  } catch (error) {
    logger.error(error, '❌ Falha ao iniciar o servidor');
    process.exit(1);
  }
}

start();
