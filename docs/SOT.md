# SOT — StockPilot Inventory Web

**Status:** baseline prototype · **Versi:** 0.1.0 · **Tanggal:** 16 Oktober 2026

## 1. Tujuan
Menyediakan front-end modern untuk sistem informasi pencatatan stok barang berbasis web. Tahap ini memvalidasi alur, hierarki informasi, dan tampilan menggunakan data dummy; belum mencakup backend.

## 2. Sumber kebenaran
- Kebutuhan fitur dan batasan pada dokumen ini adalah acuan produk.
- `src/data/mockData.js` adalah sumber data dummy.
- `src/App.jsx` adalah sumber implementasi UI dan interaksi prototype.
- Jika ada konflik, ikuti kebutuhan dalam SOT ini; jangan menambah fitur di luar ruang lingkup tanpa persetujuan.

## 3. Teknologi
- React 18 + Vite
- Tailwind CSS 3
- Lucide React untuk ikon
- State lokal React; tanpa API, database, autentikasi server, atau penyimpanan persisten.

## 4. Fitur dalam cakupan
1. Login dan Hak Akses — layar login demo, pilihan Admin/Petugas Gudang, logout.
2. Dashboard — KPI jenis barang, total unit, stok menipis, estimasi nilai persediaan, visual arus barang, transaksi terbaru.
3. Data Barang — daftar, pencarian, filter kategori, form tambah barang demo.
4. Kategori Barang — daftar kartu kategori dan ringkasan jumlah barang.
5. Barang Masuk — form transaksi simulasi, menambah stok, membuat riwayat.
6. Barang Keluar — form transaksi simulasi, mengurangi stok, mencegah stok negatif.
7. Monitoring Stok — status aman/menipis/habis, filter status, rekomendasi.
8. Laporan — filter tanggal dan jenis transaksi, ringkasan, ekspor CSV.

## 5. Hak akses prototype
- Admin: akses penuh pada seluruh menu.
- Petugas Gudang: untuk sementara memiliki tampilan menu yang sama. Pembatasan aksi yang sebenarnya memerlukan backend dan harus dikerjakan pada tahap berikutnya.
- Login hanya simulasi UI; kredensial tidak divalidasi oleh server.

## 6. UX/UI
- Nuansa SaaS modern, futuristik, rapi, dan profesional.
- Brand biru + putih, dengan dark mode.
- Sidebar desktop, sidebar drawer pada layar kecil, header sticky, kartu KPI, tabel responsif, label status, formulir ringkas.
- Bahasa antarmuka: Indonesia.
- Prioritas aksesibilitas: label form, kontras, fokus input, tombol dengan label/title.
- Hindari animasi berat, dekorasi berlebihan, dan fitur di luar konsep inventaris.

## 7. Model data dummy
Produk: `id`, `name`, `category`, `unit`, `stock`, `minStock`, `price`, `location`.
Kategori: `id`, `name`, `description`, `total`.
Transaksi: `id`, `type`, `item`, `code`, `qty`, `date`, `person`, `note`.

## 8. Aturan perilaku
- Stok masuk menambah stok produk terkait.
- Stok keluar mengurangi stok produk terkait dan tidak boleh menghasilkan stok negatif.
- Status stok: `Habis` jika stok 0; `Menipis` jika stok > 0 dan <= batas minimum; `Aman` jika stok > batas minimum.
- Dashboard dan monitoring harus mengikuti state produk/transaksi saat ini.
- Ekspor laporan menghasilkan CSV dari transaksi yang sedang difilter.
- Data akan kembali ke seed awal setelah refresh; ini batasan yang disengaja pada fase front-end.

## 9. Di luar cakupan
- Backend PHP/Node, REST API, database MySQL, migrasi, deployment.
- Autentikasi nyata, enkripsi password, sesi server, otorisasi aman.
- Supplier CRUD lengkap, barcode/QR, notifikasi email/WhatsApp.
- Multi-gudang, audit log, approval, pembelian, penjualan, dan integrasi akuntansi.
- Grafik analitik kompleks atau laporan PDF.

## 10. Kriteria penerimaan
- `npm install` dan `npm run dev` berjalan.
- `npm run build` sukses.
- Semua 8 area fitur dapat dibuka dari navigasi.
- Tema terang/gelap bisa diubah.
- Layout usable pada desktop dan mobile.
- Data barang dapat dicari/filter dan ditambah pada sesi aktif.
- Transaksi masuk/keluar mengubah stok; stok keluar tidak bisa melebihi stok tersedia.
- Monitoring stok menunjukkan status yang sesuai.
- Laporan bisa difilter dan diekspor sebagai CSV.
- Tidak ada klaim bahwa data tersimpan permanen atau login aman.
