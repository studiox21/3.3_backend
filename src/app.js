/**
 * Configuración de la aplicación Express - Meta 3.3 (Secure)
 */

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const dotenv = require('dotenv');
const tareaRoutes = require('./routes/tarea.routes');
const authRoutes = require('./routes/auth.routes');
const { verificarToken } = require('./middleware/auth');

// Cargar variables de entorno
dotenv.config();

const app = express();

// Middleware base
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Configuración CORS para permitir credenciales (cookies)
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

// Middleware de logging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// Rutas de Autenticación (Públicas)
app.use('/api/auth', authRoutes);

// Rutas de Tareas (Protegidas con JWT y CSRF)
app.use('/api/tareas', verificarToken, tareaRoutes);

// Ruta de bienvenida / Status
app.get('/', (req, res) => {
  res.json({
    message: 'API de Tareas Segura - Meta 3.3',
    auth_mechanism: 'JWT + Cookies HTTP-Only + CSRF Protection',
    status: 'online'
  });
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Manejo de errores globales
app.use((err, req, res, next) => {
  console.error('Error no controlado:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Error interno del servidor'
  });
});

module.exports = app;
