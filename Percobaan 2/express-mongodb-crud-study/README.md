# Express + MongoDB CRUD (Study Project)

Project latihan CRUD produk dengan:
- Backend: Node.js + Express.js + Mongoose
- Database: MongoDB (connection string kamu isi sendiri)
- Frontend: React + Vite
- API dipisah dari UI agar alur request mudah dipelajari.

## 1. Struktur folder

```text
express-mongodb-crud-study/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/product.controller.js
│   │   ├── models/product.model.js
│   │   ├── routes/product.routes.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── api/products.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── style.css
    ├── index.html
    └── package.json
```

## 2. Persiapan

Pastikan Node.js sudah terpasang. Buka dua terminal.

### Terminal 1 — backend

```bash
cd backend
npm install
```

Salin `.env.example` menjadi `.env`, lalu isi `MONGODB_URI` milikmu sendiri.
Jangan unggah file `.env` ke GitHub.

```env
PORT=5000
MONGODB_URI=ISI_CONNECTION_STRING_MONGODB_MILIKMU
```

Jalankan:

```bash
npm run dev
```

Jika koneksi berhasil, terminal menampilkan pesan MongoDB connected dan server berjalan di port 5000.

### Terminal 2 — frontend

```bash
cd frontend
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite (biasanya `http://localhost:5173`).

## 3. Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/products` | Mengambil semua produk |
| GET | `/api/products/:id` | Mengambil satu produk |
| POST | `/api/products` | Membuat produk |
| PUT | `/api/products/:id` | Memperbarui produk |
| DELETE | `/api/products/:id` | Menghapus produk |

Contoh body POST/PUT:

```json
{
  "name": "Keyboard",
  "price": 250000,
  "stock": 10
}
```

## 4. Alur kerja yang perlu dianalisis

**Read**
1. `App.jsx` memanggil `getProducts()`.
2. `api/products.js` mengirim HTTP GET ke Express.
3. `product.routes.js` mengarahkan request ke controller.
4. `product.controller.js` menjalankan `Product.find()`.
5. Mongoose mengambil data dari MongoDB.
6. Backend mengirim JSON, lalu React menampilkan daftar.

**Create**
1. Form React mengumpulkan nama, harga, dan stok.
2. `createProduct()` mengirim POST dengan JSON.
3. Controller memvalidasi input sederhana.
4. `Product.create()` menyimpan dokumen ke MongoDB.
5. React memuat ulang daftar.

**Update**
1. Tombol Edit mengisi form dengan data produk.
2. Saat disimpan, frontend mengirim PUT ke URL dengan ID.
3. Controller menjalankan `findByIdAndUpdate()`.
4. React memuat ulang daftar.

**Delete**
1. Tombol Hapus meminta konfirmasi.
2. Frontend mengirim DELETE dengan ID.
3. Controller menjalankan `findByIdAndDelete()`.
4. React memuat ulang daftar.

## 5. Eksperimen belajar

- Ubah `stock` menjadi wajib lebih dari atau sama dengan 0.
- Tambahkan field `category` pada model dan form.
- Amati bentuk dokumen yang tersimpan di MongoDB.
- Coba kirim request tanpa `name` melalui Postman dan amati respons 400.
- Buka DevTools → Network untuk melihat method, URL, request body, dan response.

Catatan: ini proyek pembelajaran. Sebelum dipakai untuk produksi, tambahkan autentikasi, otorisasi, validasi yang lebih ketat, rate limiting, logging, dan konfigurasi keamanan.
