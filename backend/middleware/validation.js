const Joi = require('joi');

// Schema para validação de cadastro de usuário
const usuarioSchema = Joi.object({
  nome: Joi.string()
    .min(2)
    .max(255)
    .required()
    .messages({
      'string.min': 'Nome deve ter pelo menos 2 caracteres',
      'string.max': 'Nome deve ter no máximo 255 caracteres',
      'any.required': 'Nome é obrigatório'
    }),
  
  cpf: Joi.string()
    .pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)
    .required()
    .messages({
      'string.pattern.base': 'CPF deve estar no formato 000.000.000-00',
      'any.required': 'CPF é obrigatório'
    }),
  
  endereco: Joi.string()
    .max(500)
    .allow('')
    .optional()
    .messages({
      'string.max': 'Endereço deve ter no máximo 500 caracteres'
    }),
  
  telefone: Joi.string()
    .pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$/)
    .allow('')
    .optional()
    .messages({
      'string.pattern.base': 'Telefone deve estar no formato (00) 00000-0000'
    }),
  
  pronome: Joi.string()
    .max(20)
    .allow('')
    .optional()
    .messages({
      'string.max': 'Pronome deve ter no máximo 20 caracteres'
    }),
  
  senha: Joi.string()
    .min(6)
    .max(100)
    .required()
    .messages({
      'string.min': 'Senha deve ter pelo menos 6 caracteres',
      'string.max': 'Senha deve ter no máximo 100 caracteres',
      'any.required': 'Senha é obrigatória'
    }),
  
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Email deve ter um formato válido',
      'any.required': 'Email é obrigatório'
    }),
  
  data_nascimento: Joi.date()
    .max('now')
    .allow('')
    .optional()
    .messages({
      'date.max': 'Data de nascimento não pode ser futura'
    })
});

// Schema para validação de login
const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Email deve ter um formato válido',
      'any.required': 'Email é obrigatório'
    }),
  
  senha: Joi.string()
    .required()
    .messages({
      'any.required': 'Senha é obrigatória'
    })
});

// Schema para validação de atualização de usuário
const updateUsuarioSchema = Joi.object({
  nome: Joi.string()
    .min(2)
    .max(255)
    .optional()
    .messages({
      'string.min': 'Nome deve ter pelo menos 2 caracteres',
      'string.max': 'Nome deve ter no máximo 255 caracteres'
    }),
  
  cpf: Joi.string()
    .pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)
    .optional()
    .messages({
      'string.pattern.base': 'CPF deve estar no formato 000.000.000-00'
    }),
  
  endereco: Joi.string()
    .max(500)
    .allow('')
    .optional()
    .messages({
      'string.max': 'Endereço deve ter no máximo 500 caracteres'
    }),
  
  telefone: Joi.string()
    .pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$/)
    .allow('')
    .optional()
    .messages({
      'string.pattern.base': 'Telefone deve estar no formato (00) 00000-0000'
    }),
  
  pronome: Joi.string()
    .max(20)
    .allow('')
    .optional()
    .messages({
      'string.max': 'Pronome deve ter no máximo 20 caracteres'
    }),
  
  email: Joi.string()
    .email()
    .optional()
    .messages({
      'string.email': 'Email deve ter um formato válido'
    }),
  
  data_nascimento: Joi.date()
    .max('now')
    .allow('')
    .optional()
    .messages({
      'date.max': 'Data de nascimento não pode ser futura'
    })
});

// Schema para validação de mudança de senha
const changePasswordSchema = Joi.object({
  senha_atual: Joi.string()
    .required()
    .messages({
      'any.required': 'Senha atual é obrigatória'
    }),
  
  nova_senha: Joi.string()
    .min(6)
    .max(100)
    .required()
    .messages({
      'string.min': 'Nova senha deve ter pelo menos 6 caracteres',
      'string.max': 'Nova senha deve ter no máximo 100 caracteres',
      'any.required': 'Nova senha é obrigatória'
    })
});

// Middleware para validar dados de cadastro
const validateUsuario = (req, res, next) => {
  const { error, value } = usuarioSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path[0],
      message: detail.message
    }));
    
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors
    });
  }
  
  req.validatedData = value;
  next();
};

// Middleware para validar dados de login
const validateLogin = (req, res, next) => {
  const { error, value } = loginSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path[0],
      message: detail.message
    }));
    
    return res.status(400).json({
      success: false,
      message: 'Dados de login inválidos',
      errors
    });
  }
  
  req.validatedData = value;
  next();
};

// Middleware para validar dados de atualização
const validateUpdateUsuario = (req, res, next) => {
  const { error, value } = updateUsuarioSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path[0],
      message: detail.message
    }));
    
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors
    });
  }
  
  req.validatedData = value;
  next();
};

// Middleware para validar mudança de senha
const validateChangePassword = (req, res, next) => {
  const { error, value } = changePasswordSchema.validate(req.body, { abortEarly: false });
  
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path[0],
      message: detail.message
    }));
    
    return res.status(400).json({
      success: false,
      message: 'Dados inválidos',
      errors
    });
  }
  
  req.validatedData = value;
  next();
};

module.exports = {
  validateUsuario,
  validateLogin,
  validateUpdateUsuario,
  validateChangePassword,
  usuarioSchema,
  loginSchema,
  updateUsuarioSchema,
  changePasswordSchema
};
