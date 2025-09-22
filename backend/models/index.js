const sequelize = require('../config/db');
const Doc = require('./Doc');
const Pakan = require('./Pakan');
const DoOrder = require('./DoOrder');
const Penagihan = require('./Penagihan');
const User = require('./User');

DoOrder.hasMany(Penagihan, { foreignKey: 'do_id' });
Penagihan.belongsTo(DoOrder, { foreignKey: 'do_id' });

module.exports = { sequelize, Doc, Pakan, DoOrder, Penagihan, User };
