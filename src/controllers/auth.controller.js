const jwt = require('jsonwebtoken');
const crypto = require('crypto');

/**
 * Generar un token CSRF seguro
 */
const generarTokenCSRF = () => {
  return crypto.randomBytes(32).toString('hex');
};

/**
 * Login - Generar tokens JWT y CSRF
 */
const login = (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña requeridos' });
    }

    // En un sistema real validaríamos contra DB. Para 3.3 usaremos datos mock.
    const usuarioId = 1; // ID fijo para el ejemplo
    
    // Generar token CSRF
    const csrfToken = generarTokenCSRF();
    
    // Crear payload para JWT
    const payload = {
      id: usuarioId,
      email: email.trim(),
      apiKey: process.env.API_KEY,
      csrfToken: csrfToken
    };
    
    // Generar token JWT
    const tokenJWT = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    
    // Configurar cookie HTTP-Only para el token JWT
    res.cookie('jwt_token', tokenJWT, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: parseInt(process.env.COOKIE_MAX_AGE)
    });
    
    // Configurar cookie para el token CSRF (no HTTP-Only para que el frontend pueda leerlo si es necesario)
    res.cookie('csrf_token', csrfToken, {
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: parseInt(process.env.COOKIE_MAX_AGE)
    });
    
    res.json({
      success: true,
      mensaje: 'Login exitoso',
      usuario: { id: usuarioId, email },
      csrfToken: csrfToken
    });
    
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error en el proceso de login' });
  }
};

/**
 * Logout - Eliminar cookies
 */
const logout = (req, res) => {
  res.clearCookie('jwt_token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  });
  
  res.clearCookie('csrf_token', {
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  });
  
  res.json({ success: true, mensaje: 'Logout exitoso' });
};

/**
 * Verificar estado de autenticación
 */
const verificarAuth = (req, res) => {
  res.json({
    autenticado: true,
    usuario: req.usuario
  });
};

module.exports = {
  login,
  logout,
  verificarAuth
};
