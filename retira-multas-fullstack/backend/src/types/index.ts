// ─── User Types ───────────────────────────────────────────────────────────────
export interface User {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  senha_hash: string;
  role: 'user' | 'admin';
  ativo: boolean;
  criado_em: Date;
  atualizado_em: Date;
}

export interface CreateUserInput {
  nome: string;
  email: string;
  telefone: string;
  senha: string;
}

export interface LoginInput {
  email: string;
  senha: string;
}

export interface AuthResponse {
  token: string;
  user: Omit<User, 'senha_hash'>;
}

// ─── Contact Types ────────────────────────────────────────────────────────────
export interface Contact {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  assunto: string;
  mensagem: string;
  status: 'novo' | 'respondido' | 'fechado';
  criado_em: Date;
  atualizado_em: Date;
}

export interface CreateContactInput {
  nome: string;
  email: string;
  telefone: string;
  cidade: string;
  assunto: string;
  mensagem: string;
}

// ─── Case Types ───────────────────────────────────────────────────────────────
export interface Case {
  id: string;
  usuario_id: string;
  tipo: 'multa' | 'suspensao' | 'cassacao';
  descricao: string;
  status: 'novo' | 'em_analise' | 'resolvido';
  valor: number;
  criado_em: Date;
  atualizado_em: Date;
}

// ─── JWT Payload ──────────────────────────────────────────────────────────────
export interface JWTPayload {
  id: string;
  email: string;
  role: 'user' | 'admin';
}

// ─── API Response ─────────────────────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ─── Pagination ───────────────────────────────────────────────────────────────
export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}
