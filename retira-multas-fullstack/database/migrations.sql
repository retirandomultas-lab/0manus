-- ============================================================================
-- MIGRATIONS - RETIRA MULTAS
-- ============================================================================
-- Execute este arquivo para criar todas as tabelas e estruturas do banco

-- 1. Criar banco de dados (executar como superuser)
-- CREATE DATABASE retira_multas;

-- 2. Conectar ao banco
-- \c retira_multas

-- 3. Executar schema completo
-- \i schema.sql

-- ============================================================================
-- DADOS DE TESTE (Opcional)
-- ============================================================================

-- Inserir usuário admin de teste
INSERT INTO usuarios (nome, email, telefone, senha_hash, role, ativo)
VALUES (
  'Admin',
  'admin@retiramultas.com.br',
  '5547997624005',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/1m.', -- password: admin123
  'admin',
  true
)
ON CONFLICT (email) DO NOTHING;

-- Inserir usuário de teste
INSERT INTO usuarios (nome, email, telefone, senha_hash, role, ativo)
VALUES (
  'João Silva',
  'joao@example.com',
  '5547999999999',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36P4/1m.', -- password: admin123
  'user',
  true
)
ON CONFLICT (email) DO NOTHING;

-- ============================================================================
-- ROLLBACK (Opcional - para remover tudo)
-- ============================================================================

-- DROP TABLE IF EXISTS sessoes CASCADE;
-- DROP TABLE IF EXISTS auditoria CASCADE;
-- DROP TABLE IF EXISTS configuracoes CASCADE;
-- DROP TABLE IF EXISTS caso_atualizacoes CASCADE;
-- DROP TABLE IF EXISTS casos CASCADE;
-- DROP TABLE IF EXISTS contatos CASCADE;
-- DROP TABLE IF EXISTS usuarios CASCADE;
-- DROP FUNCTION IF EXISTS atualizar_timestamp CASCADE;
-- DROP FUNCTION IF EXISTS registrar_auditoria CASCADE;
-- DROP VIEW IF EXISTS usuarios_ativos CASCADE;
-- DROP VIEW IF EXISTS contatos_pendentes CASCADE;
-- DROP VIEW IF EXISTS casos_por_usuario CASCADE;
