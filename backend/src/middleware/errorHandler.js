// Middleware de manejo de errores centralizado
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log del error
  console.error('❌ Error:', err);

  // Error de validación de Sequelize
  if (err.name === 'SequelizeValidationError') {
    const message = err.errors.map(e => e.message).join(', ');
    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: message
    });
  }

  // Error de duplicado (restricción única, ej. código de producto)
  if (err.name === 'SequelizeUniqueConstraintError') {
    const message = 'El valor ya existe y debe ser único';
    return res.status(400).json({
      success: false,
      message
    });
  }

  // Error de clave foránea o ID no válido
  if (err.name === 'SequelizeForeignKeyConstraintError' || err.name === 'SequelizeDatabaseError') {
    const message = 'ID de recurso no válido';
    return res.status(404).json({
      success: false,
      message
    });
  }

  // VULN-06b (CWE-209 / A05:2021-Security Misconfiguration): se devuelve el
  // stack trace completo al cliente en cualquier entorno (incluido producción),
  // filtrando rutas internas, versiones de librerías y detalles de implementación.
  // Ver docs/VULNERABILIDADES.md.
  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Error interno del servidor',
    stack: err.stack
  });
};

module.exports = errorHandler;
