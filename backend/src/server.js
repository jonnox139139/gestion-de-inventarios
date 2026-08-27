const express = require('express');
const path = require('path');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
require('dotenv').config({ path: '../../config/.env' });

const app = express();

// Middleware básico
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../frontend/public')));

// Conectar a PostgreSQL
connectDB();

// Rutas esenciales
app.use('/api/auth', require('./routes/auth'));
app.use('/api/productos', require('./routes/productos'));
app.use('/api/movimientos', require('./routes/movimientos'));
app.use('/api/movimientos', require('./routes/movimientos'));

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/public', 'index.html'));
});

// Ruta catch-all para SPA
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/public', 'index.html'));
});

// Error handler middleware (debe ser el último middleware)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en puerto ${PORT}`);
});
