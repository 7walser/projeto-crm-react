/**
 * JWT Utilities — Geração e verificação de tokens.
 *
 * Decisão arquitetural: Usamos jsonwebtoken diretamente ao invés do
 * plugin @fastify/jwt para manter o controle sobre o fluxo de refresh token
 * e permitir reutilização fora do contexto de request Fastify (ex: testes, seeds).
 */

import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

interface TokenPayload {
  sub: string; // userId
  role: string; // nome do role
}

/**
 * Gera um access token (curta duração) e um refresh token (longa duração).
 */
export function generateTokens(payload: TokenPayload) {
  const accessToken = jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });

  const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, {
    expiresIn: env.JWT_REFRESH_EXPIRES_IN,
  });

  return { accessToken, refreshToken };
}

/**
 * Verifica e decodifica um access token.
 */
export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, env.JWT_SECRET) as TokenPayload;
}

/**
 * Verifica e decodifica um refresh token.
 */
export function verifyRefreshToken(token: string): TokenPayload {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as TokenPayload;
}
