const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Pakan = sequelize.define('Pakan', {
  jenis_pakan: { type: DataTypes.STRING, allowNull: false },
  harga_kontrak: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  jumlah_pakan: { type: DataTypes.INTEGER, allowNull: false },
  pembayaran: { type: DataTypes.DECIMAL(15,2), defaultValue: 0 }
}, { tableName: 'pakan', timestamps: false });

module.exports = Pakan;
