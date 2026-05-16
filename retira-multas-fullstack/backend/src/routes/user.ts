import { Router, Request, Response } from 'express';
import { pool } from '../index.js';

const router = Router();

// ─── Get Current User ─────────────────────────────────────────────────────────
router.get('/me', async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Não autenticado' });
    }

    const result = await pool.query(
      'SELECT id, nome, email, telefone, role, ativo, criado_em FROM usuarios WHERE id = $1',
      [req.user.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Erro ao buscar usuário:', error);
    res.status(500).json({ success: false, error: 'Erro ao buscar usuário' });
  }
});

// ─── Update User ──────────────────────────────────────────────────────────────
router.put('/me', async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Não autenticado' });
    }

    const { nome, telefone } = req.body;

    const result = await pool.query(
      `UPDATE usuarios 
       SET nome = COALESCE($1, nome), 
           telefone = COALESCE($2, telefone),
           atualizado_em = NOW()
       WHERE id = $3
       RETURNING id, nome, email, telefone, role, ativo, atualizado_em`,
      [nome, telefone, req.user.id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    res.json({
      success: true,
      message: 'Usuário atualizado com sucesso',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Erro ao atualizar usuário:', error);
    res.status(500).json({ success: false, error: 'Erro ao atualizar usuário' });
  }
});

export default router;
