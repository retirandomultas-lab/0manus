-- ============================================================================
-- RETIRA MULTAS - SCHEMA SQL COMPLETO
-- ============================================================================
-- Banco de dados PostgreSQL
-- Versão: 1.0.0
-- Data: 2026-05-16

-- ─── Extensions ────────────────────────────────────────────────────────────────
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- ─── Tabela: Usuários ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS usuarios (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  senha_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  ativo BOOLEAN DEFAULT true,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deletado_em TIMESTAMP
);

CREATE INDEX idx_usuarios_email ON usuarios(email);
CREATE INDEX idx_usuarios_role ON usuarios(role);
CREATE INDEX idx_usuarios_ativo ON usuarios(ativo);

-- ─── Tabela: Contatos ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contatos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  telefone VARCHAR(20) NOT NULL,
  cidade VARCHAR(255) NOT NULL,
  assunto VARCHAR(255) NOT NULL,
  mensagem TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'novo' CHECK (status IN ('novo', 'respondido', 'fechado')),
  respondido_por UUID REFERENCES usuarios(id),
  resposta TEXT,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  respondido_em TIMESTAMP
);

CREATE INDEX idx_contatos_email ON contatos(email);
CREATE INDEX idx_contatos_status ON contatos(status);
CREATE INDEX idx_contatos_criado_em ON contatos(criado_em DESC);

-- ─── Tabela: Casos ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS casos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  tipo VARCHAR(50) NOT NULL CHECK (tipo IN ('multa', 'suspensao', 'cassacao')),
  descricao TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'novo' CHECK (status IN ('novo', 'em_analise', 'resolvido', 'fechado')),
  valor DECIMAL(10, 2),
  prioridade VARCHAR(50) DEFAULT 'normal' CHECK (prioridade IN ('baixa', 'normal', 'alta')),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  resolvido_em TIMESTAMP
);

CREATE INDEX idx_casos_usuario_id ON casos(usuario_id);
CREATE INDEX idx_casos_status ON casos(status);
CREATE INDEX idx_casos_tipo ON casos(tipo);

-- ─── Tabela: Atualizações de Casos ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS caso_atualizacoes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  caso_id UUID NOT NULL REFERENCES casos(id) ON DELETE CASCADE,
  usuario_id UUID NOT NULL REFERENCES usuarios(id),
  descricao TEXT NOT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_caso_atualizacoes_caso_id ON caso_atualizacoes(caso_id);

-- ─── Tabela: Logs de Auditoria ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS auditoria (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID REFERENCES usuarios(id),
  tabela VARCHAR(255) NOT NULL,
  operacao VARCHAR(50) NOT NULL CHECK (operacao IN ('INSERT', 'UPDATE', 'DELETE')),
  registro_id UUID NOT NULL,
  dados_antigos JSONB,
  dados_novos JSONB,
  ip_address VARCHAR(45),
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_auditoria_usuario_id ON auditoria(usuario_id);
CREATE INDEX idx_auditoria_tabela ON auditoria(tabela);
CREATE INDEX idx_auditoria_criado_em ON auditoria(criado_em DESC);

-- ─── Tabela: Sessões ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS sessoes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  usuario_id UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  token VARCHAR(500) NOT NULL UNIQUE,
  ip_address VARCHAR(45),
  user_agent TEXT,
  ativo BOOLEAN DEFAULT true,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expira_em TIMESTAMP NOT NULL,
  ultimo_acesso TIMESTAMP
);

CREATE INDEX idx_sessoes_usuario_id ON sessoes(usuario_id);
CREATE INDEX idx_sessoes_token ON sessoes(token);
CREATE INDEX idx_sessoes_expira_em ON sessoes(expira_em);

-- ─── Tabela: Configurações ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS configuracoes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  chave VARCHAR(255) UNIQUE NOT NULL,
  valor TEXT,
  tipo VARCHAR(50) DEFAULT 'string',
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ─── Trigger: Atualizar atualizado_em ──────────────────────────────────────────
CREATE OR REPLACE FUNCTION atualizar_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.atualizado_em = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_usuarios_timestamp
  BEFORE UPDATE ON usuarios
  FOR EACH ROW
  EXECUTE FUNCTION atualizar_timestamp();

CREATE TRIGGER trigger_contatos_timestamp
  BEFORE UPDATE ON contatos
  FOR EACH ROW
  EXECUTE FUNCTION atualizar_timestamp();

CREATE TRIGGER trigger_casos_timestamp
  BEFORE UPDATE ON casos
  FOR EACH ROW
  EXECUTE FUNCTION atualizar_timestamp();

CREATE TRIGGER trigger_configuracoes_timestamp
  BEFORE UPDATE ON configuracoes
  FOR EACH ROW
  EXECUTE FUNCTION atualizar_timestamp();

-- ─── Trigger: Auditoria ───────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION registrar_auditoria()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO auditoria (tabela, operacao, registro_id, dados_antigos, dados_novos)
  VALUES (
    TG_TABLE_NAME,
    TG_OP,
    COALESCE(NEW.id, OLD.id),
    CASE WHEN TG_OP = 'DELETE' THEN row_to_json(OLD) ELSE NULL END,
    CASE WHEN TG_OP = 'INSERT' OR TG_OP = 'UPDATE' THEN row_to_json(NEW) ELSE NULL END
  );
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_auditoria_usuarios
  AFTER INSERT OR UPDATE OR DELETE ON usuarios
  FOR EACH ROW
  EXECUTE FUNCTION registrar_auditoria();

CREATE TRIGGER trigger_auditoria_contatos
  AFTER INSERT OR UPDATE OR DELETE ON contatos
  FOR EACH ROW
  EXECUTE FUNCTION registrar_auditoria();

CREATE TRIGGER trigger_auditoria_casos
  AFTER INSERT OR UPDATE OR DELETE ON casos
  FOR EACH ROW
  EXECUTE FUNCTION registrar_auditoria();

-- ─── Inserir Configurações Padrão ─────────────────────────────────────────────
INSERT INTO configuracoes (chave, valor, tipo) VALUES
  ('app_name', 'Retira Multas', 'string'),
  ('app_version', '1.0.0', 'string'),
  ('email_notificacoes', 'contato@retiramultas.com.br', 'string'),
  ('whatsapp_numero', '5547997624005', 'string'),
  ('max_contatos_por_dia', '100', 'number'),
  ('tempo_sessao_minutos', '1440', 'number')
ON CONFLICT (chave) DO NOTHING;

-- ─── Views ────────────────────────────────────────────────────────────────────

-- View: Usuários Ativos
CREATE OR REPLACE VIEW usuarios_ativos AS
SELECT id, nome, email, telefone, role, criado_em
FROM usuarios
WHERE ativo = true AND deletado_em IS NULL;

-- View: Contatos Pendentes
CREATE OR REPLACE VIEW contatos_pendentes AS
SELECT id, nome, email, telefone, cidade, assunto, criado_em
FROM contatos
WHERE status = 'novo'
ORDER BY criado_em ASC;

-- View: Casos por Usuário
CREATE OR REPLACE VIEW casos_por_usuario AS
SELECT 
  u.id,
  u.nome,
  COUNT(c.id) as total_casos,
  COUNT(CASE WHEN c.status = 'resolvido' THEN 1 END) as casos_resolvidos,
  COUNT(CASE WHEN c.status = 'em_analise' THEN 1 END) as casos_em_analise
FROM usuarios u
LEFT JOIN casos c ON u.id = c.usuario_id
WHERE u.ativo = true
GROUP BY u.id, u.nome;

-- ============================================================================
-- FIM DO SCHEMA
-- ============================================================================
