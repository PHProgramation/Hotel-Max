const express = require('express');
const router = express.Router();
const UsuarioController = require('../controllers/usuarioController');
const { authenticateToken, authorizeUser } = require('../middleware/auth');
const { 
  validateUsuario, 
  validateLogin, 
  validateUpdateUsuario, 
  validateChangePassword 
} = require('../middleware/validation');

// Rotas públicas
router.post('/cadastro', validateUsuario, UsuarioController.create);
router.post('/login', validateLogin, UsuarioController.login);

// Rotas protegidas - requerem autenticação
router.get('/perfil', authenticateToken, UsuarioController.getProfile);
router.put('/perfil', authenticateToken, validateUpdateUsuario, UsuarioController.updateProfile);
router.put('/perfil/senha', authenticateToken, validateChangePassword, UsuarioController.changePassword);

// Rotas administrativas - listar todos os usuários
router.get('/', authenticateToken, UsuarioController.list);

// Rotas para operações em usuários específicos
router.get('/:id', authenticateToken, UsuarioController.getById);
router.put('/:id', authenticateToken, authorizeUser, validateUpdateUsuario, UsuarioController.update);
router.put('/:id/senha', authenticateToken, authorizeUser, validateChangePassword, UsuarioController.changePassword);
router.delete('/:id', authenticateToken, authorizeUser, UsuarioController.softDelete);

// Rota para hard delete (remover permanentemente) - use com cuidado
router.delete('/:id/permanent', authenticateToken, authorizeUser, UsuarioController.hardDelete);

module.exports = router;
