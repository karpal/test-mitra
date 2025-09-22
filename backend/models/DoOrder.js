const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const DoOrder = sequelize.define('DoOrder', {
  harga_kontrak: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  kilo_ayam: { type: DataTypes.DECIMAL(10,2), allowNull: false },
  jumlah_ayam: { type: DataTypes.INTEGER, allowNull: false },
  nama_bakul: { type: DataTypes.STRING, allowNull: false },
  pembayaran: { type: DataTypes.DECIMAL(15,2), defaultValue: 0 }
}, { tableName: 'do_order', timestamps: false });

module.exports = DoOrder;
