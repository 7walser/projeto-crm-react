/** Papel do usuário no sistema */
export interface Role {
  id: string;
  name: 'ADMIN' | 'SALES' | 'SUPPLIES' | 'FINANCIAL' | 'PRODUCTION';
}

/** Usuário autenticado (retornado pelo backend) */
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
  updatedAt: string;
}

/** Resposta do endpoint de login */
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

/** Resposta do endpoint de refresh token */
export interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
}

/** Cliente (CNPJ/CPF) */
export interface Client {
  id: string;
  name: string;
  document: string;
  email?: string;
  phone?: string;
  address?: string;
  createdAt: string;
  updatedAt: string;
}
