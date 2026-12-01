# AGENTS.md — Kontrak Kerja Agen

## Misi
Bangun dan rawat prototype front-end StockPilot sesuai `docs/SOT.md`. Fokus pada kejelasan UX, konsistensi visual, dan interaksi demo yang berfungsi.

## Wajib dibaca
Sebelum mengubah kode, baca `docs/SOT.md`, `README.md`, lalu file yang akan diedit. SOT adalah acuan kebutuhan tertinggi untuk fase ini.

## Batasan teknis
- Gunakan React + Vite + Tailwind CSS yang sudah terpasang.
- Gunakan JavaScript/JSX; jangan migrasi ke framework atau bahasa lain.
- Gunakan Lucide React untuk ikon.
- Data dummy diletakkan di `src/data/mockData.js`.
- Jangan menambahkan backend, API, database, atau dependensi baru tanpa persetujuan.
- Jangan menyimpan rahasia atau kredensial sungguhan.
- Pertahankan bahasa UI Indonesia dan brand biru/putih dengan dark mode.

## Aturan implementasi
1. Perubahan harus kecil, terarah, dan sesuai ruang lingkup.
2. Gunakan komponen yang sudah ada sebelum membuat pola baru.
3. Pastikan semua tombol memiliki perilaku yang jelas; jika aksi belum tersedia, tandai sebagai placeholder secara eksplisit.
4. Validasi input kuantitas dan cegah stok negatif.
5. Gunakan state React, bukan manipulasi DOM langsung untuk UI.
6. Jaga responsivitas, fokus keyboard, label input, dan kontras.
7. Jangan menggambarkan data dummy sebagai data real-time atau tersimpan permanen.
8. Hindari refactor besar yang tidak dibutuhkan.
9. Jangan menambahkan fitur yang tidak disebutkan di SOT.

## Alur kerja
1. Ringkas tujuan perubahan dalam 1–3 poin.
2. Periksa file relevan dan dampak perubahan.
3. Implementasikan perubahan.
4. Jalankan `npm run build`.
5. Laporkan file yang berubah, hasil pemeriksaan, batasan, dan langkah uji manual.

## Definition of Done
- Selaras dengan SOT.
- Build lulus.
- Tidak ada error console yang diketahui dari perubahan.
- Interaksi yang disentuh sudah diuji atau diberi catatan bila belum dapat diuji.
- README/SOT diperbarui jika ruang lingkup atau cara menjalankan berubah.

## Larangan
- Jangan membuat backend/API/database pada fase front-end.
- Jangan mengganti stack.
- Jangan menghapus fitur dalam cakupan tanpa persetujuan.
- Jangan mengklaim pengujian, persistence, keamanan, atau integrasi yang tidak benar-benar ada.
