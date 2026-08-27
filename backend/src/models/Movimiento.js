const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');
const Producto = require('./Producto');

class Movimiento extends Model {}

Movimiento.init({
  tipo: {
    type: DataTypes.ENUM('entrada', 'salida'),
    allowNull: false
  },
  productoId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Producto,
      key: 'id'
    }
  },
  cantidad: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1 }
  },
  motivo: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  sequelize,
  modelName: 'Movimiento',
  tableName: 'movimientos',
  timestamps: true
});

Producto.hasMany(Movimiento, { foreignKey: 'productoId' });
Movimiento.belongsTo(Producto, { foreignKey: 'productoId' });

module.exports = Movimiento;
