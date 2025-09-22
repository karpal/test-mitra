const express = require('express');
const router = express.Router();
const { Pakan } = require('../models');

router.post('/', async (req, res) => {
  try {
    const { jenis_pakan, harga_kontrak, jumlah_pakan, pembayaran } = req.body;
    const row = await Pakan.create({ jenis_pakan, harga_kontrak, jumlah_pakan, pembayaran });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal menambah pakan' });
  }
});

router.get('/', async (req, res) => {
  try {
    const list = await Pakan.findAll({ order: [['createdAt','DESC']] });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Gagal ambil data pakan' });
  }
});

module.exports = router;
