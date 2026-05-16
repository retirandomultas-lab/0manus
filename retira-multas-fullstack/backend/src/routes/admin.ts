import { Router, Request, Response } from 'express';
import { pool } from '../index.js';
import { adminMiddleware } from '../middleware/auth.js';

const router = Router();

// ─── Get Dashboard Stats ──────────────────────────────────────────────────────
router.get('/stats', adminMiddleware, async (req: Request, res: Response) => {
  try {
    const statsResult = await pool.query(`
      SELECT 
        (SELECT COUNT(*) FROM usuarios) as total_usuarios,
        (SELECT COUNT(*) FROM contatos) as total_contatos,
        (SELECT COUNT(*) FROM contatos WHERE status = 'novo') as contatos_novos,
        (SELECT COUNT(*) FROM contatos WHERE criado_em > NOW() - INTERVAL '7 days') as contatos_ultima_semana
    `);

    res.json({
      success: true,
      data: statsResult.rows[0],
    });
  } catch (error) {
    console.error('Erro ao buscar stats:', error);
    res.status(500).json({ success: false, error: 'Erro ao buscar estatísticas' });
  }
});

// ─── Get All Users ────────────────────────────────────────────────────────────
router.get('/users', adminMiddleware, async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const offset = (page - 1) * limit;

    const result = await pool.query(
      `SELECT id, nome, email, telefone, role, ativo, criado_em
       FROM usuarios
       ORDER BY criado_em DESC
       LIMIT $1 OFFSET $2`,
      [limit, offset],
    );

    const countResult = await pool.query('SELECT COUNT(*) FROM usuarios');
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
    console.error('Erro ao buscar usuários:', error);
    res.status(500).json({ success: false, error: 'Erro ao buscar usuários' });
  }
});

// ─── Update Contact Status ────────────────────────────────────────────────────
router.put('/contacts/:id', adminMiddleware, async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['novo', 'respondido', 'fechado'].includes(status)) {
      return res.status(400).json({ error: 'Status inválido' });
    }

    const result = await pool.query(
      `UPDATE contatos 
       SET status = $1, atualizado_em = NOW()
       WHERE id = $2
       RETURNING *`,
      [status, id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Contato não encontrado' });
    }

    res.json({
      success: true,
      message: 'Status atualizado com sucesso',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Erro ao atualizar contato:', error);
    res.status(500).json({ success: false, error: 'Erro ao atualizar contato' });
  }
});

export default router;
