-- Schema da tabela public_usuario para Supabase
-- Execute este SQL no SQL Editor do Supabase

-- Criar a tabela public_usuario
CREATE TABLE IF NOT EXISTS public_usuario (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL,
    cpf VARCHAR(14) UNIQUE NOT NULL,
    endereco TEXT,
    telefone VARCHAR(20),
    pronome VARCHAR(20),
    senha TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    data_nascimento DATE,
    timeSTAMP TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    active BOOLEAN DEFAULT TRUE,
    deleted_at TIMESTAMP WITH TIME ZONE,
    deleted_by UUID
);

-- Criar índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_public_usuario_email ON public_usuario(email);
CREATE INDEX IF NOT EXISTS idx_public_usuario_cpf ON public_usuario(cpf);
CREATE INDEX IF NOT EXISTS idx_public_usuario_active ON public_usuario(active);
CREATE INDEX IF NOT EXISTS idx_public_usuario_deleted_at ON public_usuario(deleted_at);

-- Habilitar Row Level Security (RLS)
ALTER TABLE public_usuario ENABLE ROW LEVEL SECURITY;

-- Política para usuários poderem ver apenas seus próprios dados
CREATE POLICY "Usuários podem ver apenas seus próprios dados" ON public_usuario
    FOR SELECT USING (auth.uid()::text = id::text);

-- Política para usuários poderem atualizar apenas seus próprios dados
CREATE POLICY "Usuários podem atualizar apenas seus próprios dados" ON public_usuario
    FOR UPDATE USING (auth.uid()::text = id::text);

-- Política para permitir inserção de novos usuários
CREATE POLICY "Permitir inserção de novos usuários" ON public_usuario
    FOR INSERT WITH CHECK (true);

-- Política para permitir que usuários vejam todos os dados (para desenvolvimento)
-- REMOVER EM PRODUÇÃO se não for necessário
CREATE POLICY "Permitir leitura de todos os usuários" ON public_usuario
    FOR SELECT USING (true);

-- Comentários na tabela
COMMENT ON TABLE public_usuario IS 'Tabela de usuários do sistema';
COMMENT ON COLUMN public_usuario.id IS 'Identificador único do usuário';
COMMENT ON COLUMN public_usuario.nome IS 'Nome completo do usuário';
COMMENT ON COLUMN public_usuario.cpf IS 'CPF do usuário (formato: 000.000.000-00)';
COMMENT ON COLUMN public_usuario.endereco IS 'Endereço completo do usuário';
COMMENT ON COLUMN public_usuario.telefone IS 'Telefone do usuário (formato: (00) 00000-0000)';
COMMENT ON COLUMN public_usuario.pronome IS 'Pronome de tratamento do usuário';
COMMENT ON COLUMN public_usuario.senha IS 'Senha criptografada do usuário';
COMMENT ON COLUMN public_usuario.email IS 'Email único do usuário';
COMMENT ON COLUMN public_usuario.data_nascimento IS 'Data de nascimento do usuário';
COMMENT ON COLUMN public_usuario.timeSTAMP IS 'Timestamp de criação do registro';
COMMENT ON COLUMN public_usuario.active IS 'Indica se o usuário está ativo';
COMMENT ON COLUMN public_usuario.deleted_at IS 'Timestamp de quando o usuário foi deletado (soft delete)';
COMMENT ON COLUMN public_usuario.deleted_by IS 'ID do usuário que deletou este registro';
