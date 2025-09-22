const express = require('express');
const router = express.Router();
const { DoOrder, Penagihan } = require('../models');

router.post('/', async (req, res) => {
  try {
    const { harga_kontrak, kilo_ayam, jumlah_ayam, nama_bakul, pembayaran } = req.body;
    const row = await DoOrder.create({ harga_kontrak, kilo_ayam, jumlah_ayam, nama_bakul, pembayaran });
    const total_tagihan = parseFloat(harga_kontrak) * parseFloat(kilo_ayam);
    await Penagihan.create({ do_id: row.id, total_tagihan });
    res.json({ do: row, penagihan: { do_id: row.id, total_tagihan } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal menambah DO' });
  }
});

router.get('/', async (req, res) => {
  try {
    const list = await DoOrder.findAll({ order: [['createdAt','DESC']] });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Gagal ambil data DO' });
  }
});

module.exports = router;
