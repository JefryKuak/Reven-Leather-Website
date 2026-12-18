# Supabase database

Tidak perlu membuat custom PostgreSQL schema untuk storefront ini. Semua tabel aplikasi berada di `public`, agar bisa langsung dipakai oleh Supabase API; `auth` dan `storage` tetap merupakan schema bawaan Supabase.

## Migrasi

Jalankan file pada folder `migrations/` sesuai urutan namanya melalui Supabase SQL Editor, atau hubungkan Supabase CLI ke project Anda lalu jalankan:

```bash
supabase db push
```

Migrasi pertama membuat tabel dan RLS. Migrasi kedua memasukkan Osiris Backpack awal. Migrasi ketiga melengkapi katalog aktif: Osiris Backpack, Brandon Wallet, Angkara Multi Bag, dan Jason Man Wallet, termasuk kategori, varian, fitur, spesifikasi, kelengkapan, dan urutan katalog.

## Media produk

Setelah menjalankan seluruh migrasi, salin `.env.example` menjadi `.env`, isi kredensial project Supabase, lalu jalankan:

```bash
npm run supabase:upload-media
```

Perintah tersebut mengunggah empat aset dari `client/public/assets/` ke bucket `product-media` pada path yang sudah direferensikan oleh data katalog. File gambar tidak dimasukkan ke PostgreSQL agar database tetap ringan; yang disimpan adalah relasi dan path Storage-nya.

Setelah menambahkan foto warna atau sudut lain, buat variant/media baru pada `product_variants` dan `product_media`. Struktur tersebut langsung mendukung gallery serta pilihan warna di UI.

## Akses data

- Katalog aktif dapat dibaca oleh publik.
- Profil, cart, dan riwayat order hanya dapat dibaca oleh pengguna yang sedang login.
- Newsletter, stok, order baru, pembayaran, dan perubahan katalog harus dilakukan melalui Express server dengan Supabase service-role key—jangan pernah meletakkan key tersebut di client React.

## Menghubungkan server Express

Server membaca katalog dari Supabase melalui endpoint `GET /api/products`. Gunakan `SUPABASE_URL` dan `SUPABASE_PUBLISHABLE_KEY` (atau `SUPABASE_ANON_KEY` untuk project lama) pada `.env`. Key service-role tidak dipakai untuk membaca katalog dan hanya diperlukan saat menjalankan uploader media.
