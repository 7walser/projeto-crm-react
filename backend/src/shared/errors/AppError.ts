/**
 * AppError — Classe de erro operacional customizada.
 * 
 * Decisão arquitetural: Separamos erros operacionais (previsíveis, como
 * "email já existe") de erros de programação (bugs). Apenas AppErrors
 * retornam mensagens amigáveis ao cliente; erros inesperados retornam 500.
 */

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Object.setPrototypeOf(this, AppError.prototype);
  }
}
