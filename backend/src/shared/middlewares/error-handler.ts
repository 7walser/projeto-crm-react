/**
 * Global Error Handler — Middleware Fastify
 * 
 * Intercepta todos os erros não tratados. Se for AppError (operacional),
 * retorna a mensagem ao cliente. Se for erro inesperado, retorna 500 genérico.
 */

import type { FastifyError, FastifyReply, FastifyRequest } from 'fastify';
import { AppError } from '../errors/AppError.js';
import { logger } from '../../config/logger.js';
import { ZodError } from 'zod';

export function errorHandler(
  error: FastifyError,
  _request: FastifyRequest,
  reply: FastifyReply,
) {
  // Erros de validação Zod
  if (error instanceof ZodError) {
    return reply.status(400).send({
      statusCode: 400,
      error: 'Validation Error',
      message: 'Dados de entrada inválidos',
      issues: error.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      })),
    });
  }

  // Erros operacionais (AppError)
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({
      statusCode: error.statusCode,
      error: 'Application Error',
      message: error.message,
    });
  }

  // Erros inesperados — logamos o stack completo, mas não expomos ao cliente
  logger.error(error, '❌ Erro inesperado');

  return reply.status(500).send({
    statusCode: 500,
    error: 'Internal Server Error',
    message: 'Erro interno do servidor',
  });
}
