const express = require('express');
const router = express.Router();
const { Penagihan } = require('../models');
const { sequelize } = require('../models');

router.get('/rekap-per-bakul', async (req, res) => {
  try {
    const query = `
      SELECT d.nama_bakul, SUM(p.total_tagihan) as total_tagihan
      FROM penagihan p
      JOIN do_order d ON p.do_id = d.id
      GROUP BY d.nama_bakul
      ORDER BY total_tagihan DESC
    `;
    const [results] = await sequelize.query(query);
    res.json(results);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal ambil rekap penagihan' });
  }
});

router.get('/', async (req, res) => {
  try {
    const list = await Penagihan.findAll({ order: [['createdAt','DESC']] });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Gagal ambil penagihan' });
  }
});

module.exports = router;
