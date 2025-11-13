const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const config = require('../config/env');

// Middleware para verificar token JWT
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Token de acesso requerido'
      });
    }

    // Verificar e decodificar o token
    const decoded = jwt.verify(token, config.jwt.secret);
    
    // Buscar o usuário no banco de dados
    const usuario = await Usuario.findById(decoded.userId);
    
    if (!usuario) {
      return res.status(401).json({
        success: false,
        message: 'Token inválido - usuário não encontrado'
      });
    }

    // Adicionar informações do usuário ao request
    req.user = usuario;
    req.userId = decoded.userId;
    
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Token inválido'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: 'Token expirado'
      });
    }

    console.error('Erro na autenticação:', error);
    return res.status(500).json({
      success: false,
      message: 'Erro interno do servidor'
    });
  }
};

// Middleware opcional - não bloqueia se não houver token
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
      const decoded = jwt.verify(token, config.jwt.secret);
      const usuario = await Usuario.findById(decoded.userId);
      
      if (usuario) {
        req.user = usuario;
        req.userId = decoded.userId;
      }
    }
    
    next();
  } catch (error) {
    // Se houver erro, continua sem autenticação
    next();
  }
};

// Middleware para verificar se o usuário é o próprio ou admin
const authorizeUser = (req, res, next) => {
  const requestedUserId = req.params.id;
  const currentUserId = req.userId;

  if (requestedUserId !== currentUserId) {
    return res.status(403).json({
      success: false,
      message: 'Acesso negado - você só pode acessar seus próprios dados'
    });
  }

  next();
};

// Função para gerar token JWT
const generateToken = (userId) => {
  return jwt.sign(
    { userId },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
};

// Função para verificar se o token é válido (sem middleware)
const verifyToken = (token) => {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    return null;
  }
};

module.exports = {
  authenticateToken,
  optionalAuth,
  authorizeUser,
  generateToken,
  verifyToken
};
