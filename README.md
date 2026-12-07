# REST API Sistem Manajemen Produk (Katalog Barang Dagangan)

Aplikasi backend sederhana menggunakan **Node.js**, **Express**, dan **MySQL (`mysql2`)** untuk mengelola katalog barang dagangan pada tabel `produk` di database `main_database`.

## 1. Deskripsi, Tujuan, dan Manfaat Aplikasi

- **Deskripsi Aplikasi**: Layanan backend REST API sederhana menggunakan Node.js dan Express yang terhubung ke database MySQL (`main_database`) dengan library `mysql2` untuk melakukan operasi CRUD (*Create, Read, Update, Delete*) data barang dagangan dalam format JSON.
- **Tujuan Aplikasi**:
  1. Menghubungkan aplikasi Node.js & Express dengan database MySQL menggunakan `mysql2`.
  2. Menyediakan endpoint CRUD (`GET`, `GET by ID`, `POST`, `PUT`, `DELETE`) dengan HTTP Method dan status code yang tepat.
  3. Memastikan seluruh endpoint berjalan dengan baik melalui pengujian menggunakan Postman.
- **Manfaat Aplikasi**: Mempermudah pengelolaan daftar produk, kategori, harga, dan stok barang dagangan secara terpusat serta menyediakan endpoint JSON yang siap diuji atau dihubungkan ke aplikasi client.

## 2. Struktur File Project

```text
Tugas_backend_SaaS/
├── db.js                 # Koneksi MySQL (mysql2) ke database main_database
├── server.js             # Server Express dan endpoint CRUD tabel produk
├── main_database.sql     # Struktur database/tabel produk
├── package.json          # Daftar dependency (express, mysql2)
└── README.md             # Dokumentasi singkat aplikasi & endpoint
```

## 3. Cara Menjalankan Aplikasi

1. Pastikan service **MySQL** aktif (misalnya melalui XAMPP) dan database `main_database` beserta tabel `produk` sudah ada.
2. Pengaturan koneksi di [db.js](db.js) memakai konfigurasi lokal: `host: 'localhost'`, `user: 'root'`, `password: ''`, `database: 'main_database'`.
3. Jalankan server:
   ```bash
   npm start
   ```
   Server berjalan di `http://localhost:3000`.

## 4. Dokumentasi Endpoint REST API

| Method | Endpoint | Fungsi | Status Code |
|---|---|---|---|
| `GET` | `/` | Mengecek apakah server REST API berjalan. | `200` |
| `GET` | `/produk` | Menampilkan seluruh data produk dari tabel `produk`. | `200`, `500` |
| `GET` | `/produk/:id` | Menampilkan satu data produk berdasarkan `id_produk`. | `200`, `404`, `500` |
| `POST` | `/produk` | Menambahkan data produk baru ke tabel `produk`. | `201`, `400`, `500` |
| `PUT` | `/produk/:id` | Memperbarui data produk berdasarkan `id_produk`. | `200`, `400`, `404`, `500` |
| `DELETE` | `/produk/:id` | Menghapus data produk berdasarkan `id_produk`. | `200`, `404`, `500` |

### Contoh Body JSON (`POST /produk` dan `PUT /produk/:id`)

```json
{
  "nama_produk": "Beras Pandan Wangi 5kg",
  "kategori_produk": "Sembako",
  "harga": 75000,
  "stok": 30
}
```

Aturan input:
- `nama_produk`: wajib diisi.
- `kategori_produk`: opsional (boleh dikosongkan atau `null`).
- `harga`: wajib diisi.
- `stok`: wajib diisi.

## 5. Panduan Pengujian di Postman (Before-After)

1. `GET http://localhost:3000/produk` → screenshot data awal (*before*).
2. `POST http://localhost:3000/produk` dengan Body `raw -> JSON` → cek status `201` dan screenshot response JSON.
3. `GET http://localhost:3000/produk` → cek data baru sudah masuk (*after*).
4. `GET http://localhost:3000/produk/1` → cek detail produk berdasarkan ID (`200`).
5. `PUT http://localhost:3000/produk/1` dengan Body `raw -> JSON` → cek status `200`, lalu cek ulang dengan `GET http://localhost:3000/produk/1` (*after*).
6. `DELETE http://localhost:3000/produk/1` → cek status `200`, lalu cek ulang dengan `GET http://localhost:3000/produk` & `GET http://localhost:3000/produk/1` (`404`).
# Tugas_backend_saas
# tugas-backend-saas
