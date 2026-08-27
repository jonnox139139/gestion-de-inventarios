const express = require('express');
const router = express.Router();

// Ruta de prueba
router.get('/test', (req, res) => {
  res.json({
    success: true,
    message: 'API funcionando correctamente',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Ruta para verificar conexión a base de datos
router.get('/health', async (req, res) => {
  try {
    const { sequelize } = require('../config/database');

    let status = 'disconnected';
    try {
      await sequelize.authenticate();
      status = 'connected';
    } catch (dbError) {
      status = 'disconnected';
    }

    res.json({
      success: true,
      api: 'OK',
      database: status,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;
