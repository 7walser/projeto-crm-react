/**
 * Auth Service — Lógica de negócio de autenticação.
 * 
 * Responsabilidades:
 * - Validar credenciais do usuário
 * - Gerar pares de tokens (access + refresh)
 * - Renovar tokens via refresh token
 */

import { prisma } from '../../config/prisma.js';
import { AppError } from '../../shared/errors/AppError.js';
import { comparePassword } from '../../shared/utils/password.utils.js';
import { generateTokens, verifyRefreshToken } from '../../shared/utils/jwt.utils.js';
import type { LoginInput } from './auth.schema.js';

export class AuthService {
  /**
   * Autentica um usuário e retorna tokens JWT.
   */
  async login(data: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: data.email },
      include: { role: true },
    });

    if (!user) {
      throw new AppError('Credenciais inválidas', 401);
    }

    const passwordMatch = await comparePassword(data.password, user.password);

    if (!passwordMatch) {
      throw new AppError('Credenciais inválidas', 401);
    }

    const tokens = generateTokens({
      sub: user.id,
      role: user.role.name,
    });

    // Salva o refresh token hasheado no banco
    await prisma.user.update({
      where: { id: user.id },
      data: { refreshToken: tokens.refreshToken },
    });

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role.name,
      },
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  /**
   * Renova o access token usando um refresh token válido.
   */
  async refreshToken(token: string) {
    try {
      const decoded = verifyRefreshToken(token);

      const user = await prisma.user.findUnique({
        where: { id: decoded.sub },
        include: { role: true },
      });

      if (!user || user.refreshToken !== token) {
        throw new AppError('Refresh token inválido', 401);
      }

      const tokens = generateTokens({
        sub: user.id,
        role: user.role.name,
      });

      await prisma.user.update({
        where: { id: user.id },
        data: { refreshToken: tokens.refreshToken },
      });

      return {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      };
    } catch {
      throw new AppError('Refresh token inválido ou expirado', 401);
    }
  }
}
