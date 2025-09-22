const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Doc = sequelize.define('Doc', {
  jenis_doc: { type: DataTypes.STRING, allowNull: false },
  harga_kontrak: { type: DataTypes.DECIMAL(15,2), allowNull: false },
  jumlah_ekor: { type: DataTypes.INTEGER, allowNull: false },
  pembayaran: { type: DataTypes.DECIMAL(15,2), defaultValue: 0 }
}, { tableName: 'doc', timestamps: false });

module.exports = Doc;
