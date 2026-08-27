const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../config/.env') });
const { sequelize } = require('../src/config/database');
const Producto = require('../src/models/Producto');
const Movimiento = require('../src/models/Movimiento');

const categorias = [
  'Electrónica',
  'Oficina',
  'Limpieza',
  'Almacén',
  'Papelería',
  'Herramientas'
];

const nombres = [
  'Mouse inalámbrico',
  'Teclado mecánico',
  'Monitor 24 pulgadas',
  'Silla ergonómica',
  'Laptop básica',
  'Impresora láser',
  'Caja organizadora',
  'Cinta adhesiva industrial',
  'Marcadores permanentes',
  'Desinfectante multiuso',
  'Carpeta archivadora',
  'Juego de destornilladores'
];

const motivosEntrada = [
  'Compra a proveedor',
  'Reposición de inventario',
  'Ingreso inicial',
  'Ajuste por recepción'
];

const motivosSalida = [
  'Venta realizada',
  'Salida por consumo interno',
  'Ajuste por despacho',
  'Préstamo temporal'
];

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function buildCodigo(index) {
  return `PRD-${String(index + 1).padStart(3, '0')}`;
}

function buildProducto(index) {
  const nombre = nombres[index % nombres.length];
  const categoria = pickRandom(categorias);
  const precioBase = 12000 + Math.floor(Math.random() * 280000);
  const stock = 5 + Math.floor(Math.random() * 40);

  return {
    codigo: buildCodigo(index),
    nombre,
    descripcion: `${nombre} de categoría ${categoria.toLowerCase()}`,
    precio: precioBase,
    stock
  };
}

async function sembrarDatos() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('Conectado a PostgreSQL');

    await Movimiento.destroy({ where: {}, truncate: true, cascade: true });
    await Producto.destroy({ where: {}, truncate: true, cascade: true });

    const productosCreados = [];

    for (let index = 0; index < 12; index += 1) {
      const producto = await Producto.create(buildProducto(index));
      productosCreados.push(producto);

      if (producto.stock > 0) {
        await Movimiento.create({
          productoId: producto.id,
          tipo: 'entrada',
          cantidad: producto.stock,
          motivo: 'Stock inicial'
        });
      }
    }

    const movimientosExtras = 10;
    for (let index = 0; index < movimientosExtras; index += 1) {
      const producto = productosCreados[Math.floor(Math.random() * productosCreados.length)];
      const tipo = Math.random() > 0.45 ? 'entrada' : 'salida';
      const cantidad = 1 + Math.floor(Math.random() * 5);
      const motivo = tipo === 'entrada' ? pickRandom(motivosEntrada) : pickRandom(motivosSalida);

      const productoActual = await Producto.findByPk(producto.id);
      if (!productoActual) {
        continue;
      }

      if (tipo === 'salida' && productoActual.stock < cantidad) {
        continue;
      }

      productoActual.stock += tipo === 'entrada' ? cantidad : -cantidad;
      await productoActual.save();

      await Movimiento.create({
        productoId: productoActual.id,
        tipo,
        cantidad,
        motivo
      });
    }

    const totalProductos = await Producto.count();
    const totalMovimientos = await Movimiento.count();

    console.log('✅ Datos de prueba generados exitosamente');
    console.log(`Productos creados: ${totalProductos}`);
    console.log(`Movimientos creados: ${totalMovimientos}`);
  } catch (error) {
    console.error('Error sembrando datos:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
    console.log('Conexión cerrada');
  }
}

sembrarDatos();
