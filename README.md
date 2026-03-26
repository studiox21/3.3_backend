# Meta 3.3 - Backend (API de Tareas Segura)

Backend desarrollado en Node.js/Express siguiendo el patrón MVC, enfocado en la seguridad mediante JWT y Cookies.

## Seguridad Implementada
- **JWT**: Almacenado en cookies `httpOnly`.
- **CSRF**: Verificación de token cruzado en headers.
- **CORS**: Restringido al origen del frontend.

## Credenciales de Prueba
- **Email**: `usuario@ejemplo.com`
- **Password**: `12345`
- **API Key**: `mi_api_key_secreta_12345`

## Configuración
Asegúrate de tener un archivo `.env` con las siguientes variables:
- `JWT_SECRET`
- `API_KEY`
- `COOKIE_MAX_AGE`
- `CSRF_TOKEN_SECRET`
