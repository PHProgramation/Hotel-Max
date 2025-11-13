const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');
const { generateToken } = require('../middleware/auth');

class UsuarioController {
  // Cadastrar novo usuário
  static async create(req, res) {
    try {
      const usuarioData = req.validatedData;

      // Verificar se email já existe
      const emailExists = await Usuario.emailExists(usuarioData.email);
      if (emailExists) {
        return res.status(409).json({
          success: false,
          message: 'Email já está em uso'
        });
      }

      // Verificar se CPF já existe
      const cpfExists = await Usuario.cpfExists(usuarioData.cpf);
      if (cpfExists) {
        return res.status(409).json({
          success: false,
          message: 'CPF já está em uso'
        });
      }

      // Criptografar senha
      const saltRounds = 12;
      const hashedPassword = await bcrypt.hash(usuarioData.senha, saltRounds);

      // Preparar dados para inserção
      const newUsuarioData = {
        ...usuarioData,
        senha: hashedPassword,
        active: true
      };

      // Criar usuário
      const usuario = await Usuario.create(newUsuarioData);

      // Gerar token JWT
      const token = generateToken(usuario.id);

      res.status(201).json({
        success: true,
        message: 'Usuário criado com sucesso',
        data: {
          usuario: usuario.toJSON(),
          token
        }
      });

    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Login do usuário
  static async login(req, res) {
    try {
      const { email, senha } = req.validatedData;

      // Buscar usuário por email
      const usuario = await Usuario.findByEmail(email);
      if (!usuario) {
        return res.status(401).json({
          success: false,
          message: 'Email ou senha incorretos'
        });
      }

      // Verificar senha
      const senhaValida = await bcrypt.compare(senha, usuario.senha);
      if (!senhaValida) {
        return res.status(401).json({
          success: false,
          message: 'Email ou senha incorretos'
        });
      }

      // Gerar token JWT
      const token = generateToken(usuario.id);

      res.json({
        success: true,
        message: 'Login realizado com sucesso',
        data: {
          usuario: usuario.toJSON(),
          token
        }
      });

    } catch (error) {
      console.error('Erro no login:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Listar usuários (com paginação)
  static async list(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      // Validar parâmetros de paginação
      if (page < 1 || limit < 1 || limit > 100) {
        return res.status(400).json({
          success: false,
          message: 'Parâmetros de paginação inválidos'
        });
      }

      const result = await Usuario.findAll(page, limit);

      res.json({
        success: true,
        message: 'Usuários listados com sucesso',
        data: result
      });

    } catch (error) {
      console.error('Erro ao listar usuários:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Buscar usuário por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;

      const usuario = await Usuario.findById(id);
      if (!usuario) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
      }

      res.json({
        success: true,
        message: 'Usuário encontrado',
        data: {
          usuario: usuario.toJSON()
        }
      });

    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Atualizar usuário
  static async update(req, res) {
    try {
      const { id } = req.params;
      const updateData = req.validatedData;

      // Buscar usuário
      const usuario = await Usuario.findById(id);
      if (!usuario) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
      }

      // Verificar se email já existe (se estiver sendo alterado)
      if (updateData.email && updateData.email !== usuario.email) {
        const emailExists = await Usuario.emailExists(updateData.email, id);
        if (emailExists) {
          return res.status(409).json({
            success: false,
            message: 'Email já está em uso'
          });
        }
      }

      // Verificar se CPF já existe (se estiver sendo alterado)
      if (updateData.cpf && updateData.cpf !== usuario.cpf) {
        const cpfExists = await Usuario.cpfExists(updateData.cpf, id);
        if (cpfExists) {
          return res.status(409).json({
            success: false,
            message: 'CPF já está em uso'
          });
        }
      }

      // Atualizar usuário
      await usuario.update(updateData);

      res.json({
        success: true,
        message: 'Usuário atualizado com sucesso',
        data: {
          usuario: usuario.toJSON()
        }
      });

    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Alterar senha
  static async changePassword(req, res) {
    try {
      const { id } = req.params;
      const { senha_atual, nova_senha } = req.validatedData;

      // Buscar usuário
      const usuario = await Usuario.findById(id);
      if (!usuario) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
      }

      // Verificar senha atual
      const senhaValida = await bcrypt.compare(senha_atual, usuario.senha);
      if (!senhaValida) {
        return res.status(401).json({
          success: false,
          message: 'Senha atual incorreta'
        });
      }

      // Criptografar nova senha
      const saltRounds = 12;
      const hashedNewPassword = await bcrypt.hash(nova_senha, saltRounds);

      // Atualizar senha
      await usuario.update({ senha: hashedNewPassword });

      res.json({
        success: true,
        message: 'Senha alterada com sucesso'
      });

    } catch (error) {
      console.error('Erro ao alterar senha:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Soft delete - desativar usuário
  static async softDelete(req, res) {
    try {
      const { id } = req.params;
      const deletedBy = req.userId; // ID do usuário que está fazendo a exclusão

      // Buscar usuário
      const usuario = await Usuario.findById(id);
      if (!usuario) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
      }

      // Fazer soft delete
      await usuario.softDelete(deletedBy);

      res.json({
        success: true,
        message: 'Usuário desativado com sucesso'
      });

    } catch (error) {
      console.error('Erro ao desativar usuário:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Hard delete - remover permanentemente
  static async hardDelete(req, res) {
    try {
      const { id } = req.params;

      // Buscar usuário
      const usuario = await Usuario.findById(id);
      if (!usuario) {
        return res.status(404).json({
          success: false,
          message: 'Usuário não encontrado'
        });
      }

      // Fazer hard delete
      await usuario.hardDelete();

      res.json({
        success: true,
        message: 'Usuário removido permanentemente'
      });

    } catch (error) {
      console.error('Erro ao remover usuário:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Obter perfil do usuário logado
  static async getProfile(req, res) {
    try {
      const usuario = req.user;

      res.json({
        success: true,
        message: 'Perfil obtido com sucesso',
        data: {
          usuario: usuario.toJSON()
        }
      });

    } catch (error) {
      console.error('Erro ao obter perfil:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }

  // Atualizar perfil do usuário logado
  static async updateProfile(req, res) {
    try {
      const usuario = req.user;
      const updateData = req.validatedData;

      // Verificar se email já existe (se estiver sendo alterado)
      if (updateData.email && updateData.email !== usuario.email) {
        const emailExists = await Usuario.emailExists(updateData.email, usuario.id);
        if (emailExists) {
          return res.status(409).json({
            success: false,
            message: 'Email já está em uso'
          });
        }
      }

      // Verificar se CPF já existe (se estiver sendo alterado)
      if (updateData.cpf && updateData.cpf !== usuario.cpf) {
        const cpfExists = await Usuario.cpfExists(updateData.cpf, usuario.id);
        if (cpfExists) {
          return res.status(409).json({
            success: false,
            message: 'CPF já está em uso'
          });
        }
      }

      // Atualizar usuário
      await usuario.update(updateData);

      res.json({
        success: true,
        message: 'Perfil atualizado com sucesso',
        data: {
          usuario: usuario.toJSON()
        }
      });

    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      res.status(500).json({
        success: false,
        message: 'Erro interno do servidor',
        error: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
}

module.exports = UsuarioController;
