const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Penagihan = sequelize.define('Penagihan', {
  do_id: { type: DataTypes.INTEGER, allowNull: false },
  total_tagihan: { type: DataTypes.DECIMAL(15,2), allowNull: false }
}, { tableName: 'penagihan', timestamps: false });

module.exports = Penagihan;
