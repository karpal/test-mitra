const express = require('express');
const router = express.Router();
const { Doc } = require('../models');

router.post('/', async (req, res) => {
  try {
    const { jenis_doc, harga_kontrak, jumlah_ekor, pembayaran } = req.body;
    const newDoc = await Doc.create({ jenis_doc, harga_kontrak, jumlah_ekor, pembayaran });
    res.json(newDoc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Gagal menambah DOC' });
  }
});

router.get('/', async (req, res) => {
  try {
    const list = await Doc.findAll({ order: [['createdAt','DESC']] }); // might not have createdAt
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: 'Gagal ambil data DOC' });
  }
});

module.exports = router;
