const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Producto extends Model {}

Producto.init({
  codigo: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.STRING,
    defaultValue: ''
  },
  precio: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    validate: { min: 0 }
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    validate: { min: 0 }
  }
}, {
  sequelize,
  modelName: 'Producto',
  tableName: 'productos',
  timestamps: true
});

module.exports = Producto;
