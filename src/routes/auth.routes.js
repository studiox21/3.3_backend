const express = require('express');
const authController = require('../controllers/auth.controller');
const { validarApiKey, verificarToken } = require('../middleware/auth');

const router = express.Router();

/**
 * Rutas de Autenticación
 */

// Login - Requiere API Key en el header
router.post('/login', validarApiKey, authController.login);

// Logout - Requiere estar autenticado
router.post('/logout', verificarToken, authController.logout);

// Verificar estado - Útil para el frontend al cargar
router.get('/verify', verificarToken, authController.verificarAuth);

module.exports = router;
