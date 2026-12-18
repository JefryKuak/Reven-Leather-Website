# Reven Leather

Website fashion leather Reven Leather dengan React pada sisi client dan Node.js pada sisi server.

## Menjalankan proyek

1. Gunakan Node.js 20 atau versi lebih baru.
2. Jalankan `npm install` dari folder ini.
3. Salin `.env.example` menjadi `.env`, lalu isi URL dan publishable key Supabase.
4. Jalankan seluruh migrasi pada folder `supabase/migrations/` sesuai urutan nama file.
5. Jalankan `npm run supabase:upload-media` untuk memindahkan empat foto produk ke Supabase Storage.
6. Jalankan `npm run dev`.

Client tersedia di `http://localhost:5173` dan API di `http://localhost:3001`.

## Struktur

```text
client/              React + Vite UI dan aset desain
server/              Node.js + Express API yang membaca katalog dari Supabase
scripts/dev.mjs      Menjalankan client dan server bersama-sama
supabase/            Migrasi PostgreSQL dan seed data Supabase
```

Endpoint yang tersedia:

- `GET /api/health`
- `GET /api/products`
- `POST /api/newsletter`

`GET /api/products` membaca tabel produk, kategori, varian, media, fitur, spesifikasi, dan kelengkapan dari Supabase. Pendaftaran newsletter saat ini masih disimpan di memori sebagai implementasi awal.

Panduan migrasi, konfigurasi Storage, dan kredensial server tersedia di [supabase/README.md](supabase/README.md).
