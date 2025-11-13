const supabase = require('../config/database');

class Usuario {
  constructor(data) {
    this.id = data.id;
    this.nome = data.nome;
    this.cpf = data.cpf;
    this.endereco = data.endereco;
    this.telefone = data.telefone;
    this.pronome = data.pronome;
    this.senha = data.senha;
    this.email = data.email;
    this.data_nascimento = data.data_nascimento;
    this.timestamp = data.timestamp;
    this.active = data.active;
    this.deleted_at = data.deleted_at;
    this.deleted_by = data.deleted_by;
  }

  // Criar novo usuário
  static async create(usuarioData) {
    try {
      const { data, error } = await supabase
        .from('public_usuario')
        .insert([usuarioData])
        .select()
        .single();

      if (error) throw error;
      return new Usuario(data);
    } catch (error) {
      throw new Error(`Erro ao criar usuário: ${error.message}`);
    }
  }

  // Buscar usuário por ID
  static async findById(id) {
    try {
      const { data, error } = await supabase
        .from('public_usuario')
        .select('*')
        .eq('id', id)
        .eq('active', true)
        .is('deleted_at', null)
        .single();

      if (error) throw error;
      return data ? new Usuario(data) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar usuário: ${error.message}`);
    }
  }

  // Buscar usuário por email
  static async findByEmail(email) {
    try {
      const { data, error } = await supabase
        .from('public_usuario')
        .select('*')
        .eq('email', email)
        .eq('active', true)
        .is('deleted_at', null)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data ? new Usuario(data) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar usuário por email: ${error.message}`);
    }
  }

  // Buscar usuário por CPF
  static async findByCpf(cpf) {
    try {
      const { data, error } = await supabase
        .from('public_usuario')
        .select('*')
        .eq('cpf', cpf)
        .eq('active', true)
        .is('deleted_at', null)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      return data ? new Usuario(data) : null;
    } catch (error) {
      throw new Error(`Erro ao buscar usuário por CPF: ${error.message}`);
    }
  }

  // Listar todos os usuários (com paginação)
  static async findAll(page = 1, limit = 10) {
    try {
      const offset = (page - 1) * limit;
      
      const { data, error, count } = await supabase
        .from('public_usuario')
        .select('*', { count: 'exact' })
        .eq('active', true)
        .is('deleted_at', null)
        .order('timestamp', { ascending: false })
        .range(offset, offset + limit - 1);

      if (error) throw error;

      return {
        usuarios: data.map(usuario => new Usuario(usuario)),
        total: count,
        page,
        limit,
        totalPages: Math.ceil(count / limit)
      };
    } catch (error) {
      throw new Error(`Erro ao listar usuários: ${error.message}`);
    }
  }

  // Atualizar usuário
  async update(updateData) {
    try {
      const { data, error } = await supabase
        .from('public_usuario')
        .update(updateData)
        .eq('id', this.id)
        .select()
        .single();

      if (error) throw error;

      // Atualizar propriedades da instância
      Object.assign(this, data);
      return this;
    } catch (error) {
      throw new Error(`Erro ao atualizar usuário: ${error.message}`);
    }
  }

  // Soft delete - marcar como deletado
  async softDelete(deletedBy = null) {
    try {
      const { data, error } = await supabase
        .from('public_usuario')
        .update({
          active: false,
          deleted_at: new Date().toISOString(),
          deleted_by: deletedBy
        })
        .eq('id', this.id)
        .select()
        .single();

      if (error) throw error;

      // Atualizar propriedades da instância
      Object.assign(this, data);
      return this;
    } catch (error) {
      throw new Error(`Erro ao deletar usuário: ${error.message}`);
    }
  }

  // Hard delete - remover permanentemente
  async hardDelete() {
    try {
      const { error } = await supabase
        .from('public_usuario')
        .delete()
        .eq('id', this.id);

      if (error) throw error;
      return true;
    } catch (error) {
      throw new Error(`Erro ao deletar permanentemente usuário: ${error.message}`);
    }
  }

  // Verificar se email já existe
  static async emailExists(email, excludeId = null) {
    try {
      let query = supabase
        .from('public_usuario')
        .select('id')
        .eq('email', email)
        .eq('active', true)
        .is('deleted_at', null);

      if (excludeId) {
        query = query.neq('id', excludeId);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data && data.length > 0;
    } catch (error) {
      throw new Error(`Erro ao verificar email: ${error.message}`);
    }
  }

  // Verificar se CPF já existe
  static async cpfExists(cpf, excludeId = null) {
    try {
      let query = supabase
        .from('public_usuario')
        .select('id')
        .eq('cpf', cpf)
        .eq('active', true)
        .is('deleted_at', null);

      if (excludeId) {
        query = query.neq('id', excludeId);
      }

      const { data, error } = await query;

      if (error) throw error;
      return data && data.length > 0;
    } catch (error) {
      throw new Error(`Erro ao verificar CPF: ${error.message}`);
    }
  }

  // Converter para objeto JSON (sem senha)
  toJSON() {
    const { senha, ...usuarioSemSenha } = this;
    return usuarioSemSenha;
  }
}

module.exports = Usuario;
