# Koperasi Merah Putih — Web App (PWA)

Paket file siap upload ke **GitHub Pages** untuk katalog produk subsidi & retail dengan halaman admin dan sinkronisasi **Google Sheets**.

## Isi Paket
- `index.html` — Halaman utama katalog, filter Subsidi/Retail, tombol WhatsApp, dan Panel Admin.
- `manifest.json` — Konfigurasi PWA (agar bisa diinstall di HP).
- `sw.js` — Service worker untuk cache offline ringan.
- `icons/icon-192.svg` — Ikon sementara aplikasi.
- `Code.gs` — Kode Google Apps Script untuk koneksi ke Google Sheets.

## Cara Upload ke GitHub & Aktifkan GitHub Pages
1. Buat repository baru di GitHub (misal `koperasi-merah-putih`).
2. Ekstrak file zip ini, lalu upload semua isinya (kecuali `Code.gs` jika tidak ingin disimpan di repo publik).
3. Buka **Settings → Pages** di repo GitHub.
4. Pada **Source**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit, website langsung online di `https://<username>.github.io/koperasi-merah-putih/`.

## Cara Hubungkan ke Google Sheets (Opsional)
1. Buat Google Sheets baru dengan nama tab **`Products`** dan header baris 1:
   `id | name | category | unit | price | stock | quotaNote | imageUrl | updatedAt`
2. Buka **Extensions → Apps Script**, tempel isi file `Code.gs`, ganti `ADMIN_PIN`.
3. Klik **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*), lalu salin URL-nya.
4. Di website, buka **Mode Admin**, masukkan URL Web App dan PIN Admin, lalu klik **Simpan Koneksi**.
