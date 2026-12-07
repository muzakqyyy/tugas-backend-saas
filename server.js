const express = require('express');
const db = require('./db');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server Express berhasil dijalankan!');
});

// GET: Menampilkan seluruh data produk
app.get('/produk', (req, res) => {
  const sql = 'SELECT * FROM produk';

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal mengambil data produk',
      });
    }

    res.json(result);
  });
});

app.get('/produk/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'SELECT * FROM produk WHERE id_produk = ?';

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal mengambil data produk',
      });
    }

    if (result.length === 0) {
      return res.status(404).json({
        message: 'Data produk tidak ditemukan',
      });
    }

    res.json(result[0]);
  });
});

app.post('/produk', (req, res) => {
  const { nama_produk, kategori_produk, harga, stok } = req.body || {};

  if (!nama_produk || harga == null || stok == null) {
    return res.status(400).json({
      message: 'nama_produk, harga, dan stok wajib diisi',
    });
  }

  const sql = 'INSERT INTO produk (nama_produk, kategori_produk, harga, stok) VALUES (?, ?, ?, ?)';

  db.query(sql, [nama_produk, kategori_produk ?? null, harga, stok], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal menambahkan data produk',
      });
    }

    res.status(201).json({
      message: 'Data produk berhasil ditambahkan',
      id_produk: result.insertId,
    });
  });
});

app.put('/produk/:id', (req, res) => {
  const { id } = req.params;
  const { nama_produk, kategori_produk, harga, stok } = req.body || {};

  if (!nama_produk || harga == null || stok == null) {
    return res.status(400).json({
      message: 'nama_produk, harga, dan stok wajib diisi',
    });
  }

  const sql = `
    UPDATE produk
    SET nama_produk = ?, kategori_produk = ?, harga = ?, stok = ?
    WHERE id_produk = ?
  `;

  db.query(sql, [nama_produk, kategori_produk ?? null, harga, stok, id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal mengubah data produk',
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Data produk tidak ditemukan',
      });
    }

    res.json({
      message: 'Data produk berhasil diubah',
    });
  });
});

app.delete('/produk/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM produk WHERE id_produk = ?';

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: 'Gagal menghapus data produk',
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Data produk tidak ditemukan',
      });
    }

    res.json({
      message: 'Data produk berhasil dihapus',
    });
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server berjalan di port ${PORT}`);
});
