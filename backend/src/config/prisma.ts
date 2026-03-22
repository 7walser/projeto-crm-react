/**
 * Instância singleton do PrismaClient.
 * Reutiliza a conexão em toda a aplicação.
 */

import { PrismaClient } from '@prisma/client';

export const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'warn', 'error'] : ['error'],
});
