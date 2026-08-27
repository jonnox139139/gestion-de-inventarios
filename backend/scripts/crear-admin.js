const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../config/.env') });
const { sequelize } = require('../src/config/database');
const Usuario = require('../src/models/Usuario');

async function crearAdmin() {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        console.log('Conectado a PostgreSQL');

        // Reemplazar el usuario si ya existe para mantener el script idempotente
        await Usuario.destroy({ where: { email: 'admin@inventarios.com' } });
        console.log('Usuario anterior eliminado (si existía)');

        // Crear nuevo usuario con contraseña en texto plano; el modelo real la hashea antes de guardar
        const admin = await Usuario.create({
            nombre: 'Administrador',
            email: 'admin@inventarios.com',
            contraseña: 'admin123',
            rol: 'admin',
            activo: true
        });

        console.log('✅ Usuario admin creado exitosamente');
        console.log('Email: admin@inventarios.com');
        console.log('Password: admin123');

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await sequelize.close();
        console.log('Conexión cerrada');
    }
}

crearAdmin();
