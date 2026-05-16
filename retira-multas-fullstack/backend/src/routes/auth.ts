import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { pool } from '../index.js';
import { AppError } from '../middleware/errorHandler.js';
import { CreateUserInput, LoginInput, AuthResponse } from '../types/index.js';

const router = Router();

// ─── Register ─────────────────────────────────────────────────────────────────
router.post(
  '/register',
  [
    body('nome').trim().notEmpty().withMessage('Nome é obrigatório'),
    body('email').isEmail().withMessage('Email inválido'),
    body('telefone').trim().notEmpty().withMessage('Telefone é obrigatório'),
    body('senha').isLength({ min: 6 }).withMessage('Senha deve ter no mínimo 6 caracteres'),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { nome, email, telefone, senha } = req.body as CreateUserInput;

      // Verificar se email já existe
      const existingUser = await pool.query(
        'SELECT id FROM usuarios WHERE email = $1',
        [email],
      );

      if (existingUser.rows.length > 0) {
        throw new AppError(400, 'Email já cadastrado');
      }

      // Hash da senha
      const senhaHash = await bcrypt.hash(senha, 10);

      // Criar usuário
      const result = await pool.query(
        `INSERT INTO usuarios (nome, email, telefone, senha_hash, role, ativo)
         VALUES ($1, $2, $3, $4, $5, $6)
         RETURNING id, nome, email, telefone, role, criado_em`,
        [nome, email, telefone, senhaHash, 'user', true],
      );

      const user = result.rows[0];

      // Gerar token JWT
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'seu-secret-key',
        { expiresIn: '7d' },
      );

      res.status(201).json({
        success: true,
        data: {
          token,
          user,
        },
      });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ success: false, error: error.message });
      } else {
        res.status(500).json({ success: false, error: 'Erro ao registrar usuário' });
      }
    }
  },
);

// ─── Login ────────────────────────────────────────────────────────────────────
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email inválido'),
    body('senha').notEmpty().withMessage('Senha é obrigatória'),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, senha } = req.body as LoginInput;

      // Buscar usuário
      const result = await pool.query(
        'SELECT id, nome, email, telefone, senha_hash, role, ativo FROM usuarios WHERE email = $1',
        [email],
      );

      if (result.rows.length === 0) {
        throw new AppError(401, 'Email ou senha inválidos');
      }

      const user = result.rows[0];

      // Verificar se usuário está ativo
      if (!user.ativo) {
        throw new AppError(401, 'Usuário desativado');
      }

      // Verificar senha
      const senhaValida = await bcrypt.compare(senha, user.senha_hash);
      if (!senhaValida) {
        throw new AppError(401, 'Email ou senha inválidos');
      }

      // Gerar token JWT
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'seu-secret-key',
        { expiresIn: '7d' },
      );

      const { senha_hash, ...userWithoutPassword } = user;

      res.json({
        success: true,
        data: {
          token,
          user: userWithoutPassword,
        },
      });
    } catch (error) {
      if (error instanceof AppError) {
        res.status(error.statusCode).json({ success: false, error: error.message });
      } else {
        res.status(500).json({ success: false, error: 'Erro ao fazer login' });
      }
    }
  },
);

export default router;
