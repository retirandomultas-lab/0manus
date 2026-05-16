import { Router, Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { pool } from '../index.js';
import { AppError } from '../middleware/errorHandler.js';
import { CreateContactInput } from '../types/index.js';

const router = Router();

// ─── Create Contact ───────────────────────────────────────────────────────────
router.post(
  '/',
  [
    body('nome').trim().notEmpty().withMessage('Nome é obrigatório'),
    body('email').isEmail().withMessage('Email inválido'),
    body('telefone').trim().notEmpty().withMessage('Telefone é obrigatório'),
    body('cidade').trim().notEmpty().withMessage('Cidade é obrigatória'),
    body('assunto').trim().notEmpty().withMessage('Assunto é obrigatório'),
    body('mensagem').trim().notEmpty().withMessage('Mensagem é obrigatória'),
  ],
  async (req: Request, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { nome, email, telefone, cidade, assunto, mensagem } = req.body as CreateContactInput;

      const result = await pool.query(
        `INSERT INTO contatos (nome, email, telefone, cidade, assunto, mensagem, status)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id, nome, email, telefone, cidade, assunto, mensagem, status, criado_em`,
        [nome, email, telefone, cidade, assunto, mensagem, 'novo'],
      );

      const contact = result.rows[0];

      // TODO: Enviar email de confirmação
      // TODO: Notificar administrador

      res.status(201).json({
        success: true,
        message: 'Mensagem enviada com sucesso!',
        data: contact,
      });
    } catch (error) {
      console.error('Erro ao criar contato:', error);
      res.status(500).json({ success: false, error: 'Erro ao enviar mensagem' });
    }
  },
);

// ─── Get Contacts (Admin) ──────────────────────────────────────────────────────
router.get('/', async (req: Request, res: Response) => {
  try {
    // Verificar se é admin (middleware)
    if (req.user?.role !== 'admin') {
      return res.status(403).json({ error: 'Acesso negado' });
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const result = await pool.query(
      `SELECT id, nome, email, telefone, cidade, assunto, mensagem, status, criado_em
       FROM contatos
       ORDER BY criado_em DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset],
    );

    const countResult = await pool.query('SELECT COUNT(*) FROM contatos');
    const total = parseInt(countResult.rows[0].count);

    res.json({
      success: true,
      data: result.rows,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Erro ao buscar contatos:', error);
    res.status(500).json({ success: false, error: 'Erro ao buscar contatos' });
  }
});

export default router;
