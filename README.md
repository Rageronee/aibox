# AIBOX Frontend

Sistem kiosk photobooth frontend untuk AIBOX.

## Kebutuhan Sistem

Pastikan Node.js sudah terinstall di komputer (sangat disarankan v18 ke atas).

## Cara Menjalankan Project

1. Clone repository atau langsung masuk ke folder project.
2. Install semua dependencies yang dibutuhkan:
   ```bash
   npm install
   ```
3. Jalankan development server:
   ```bash
   npm run dev
   ```
   Buka browser dan akses alamat `http://localhost:5173`.

4. Build untuk production:
   ```bash
   npm run build
   ```
   Hasil build akan masuk ke folder `dist/`.

## Fitur Utama & Aturan UI

- Alur Kiosk Multi-step (Landing -> Idle -> Paket -> Pembayaran -> Kamera -> Filter -> Share & Print).
- Header saat scroll menggunakan background biru solid (#002c85) dengan teks/logo putih untuk kontras tinggi.
- Bagian tengah landing page menggunakan warna dasar putih (#faf8ff) dengan teks gelap dan card putih minimalis.
- Kamera mengambil 3 jepretan (shots):
  - Jepretan pertama dimulai manual dengan menekan tombol shutter.
  - Jepretan kedua dan ketiga akan terpicu otomatis setelah jeda 2 detik dari jepretan sebelumnya (masing-masing dengan countdown 3 detik).
- Animasi print progress di halaman Share berjalan dinamis dari 0% ke 100% untuk simulasi cetak fisik.
