const { Sequelize } = require('sequelize');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../../config/.env') });

const databaseUrl = process.env.DATABASE_URL || 'postgres://postgres:postgres@localhost:5432/inventario_db';

const sequelize = new Sequelize(databaseUrl, {
  dialect: 'postgres',
  logging: false
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    console.log(`✅ PostgreSQL conectado exitosamente: ${sequelize.config.host}/${sequelize.config.database}`);
  } catch (error) {
    console.error('❌ Error conectando a PostgreSQL:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
module.exports.sequelize = sequelize;
