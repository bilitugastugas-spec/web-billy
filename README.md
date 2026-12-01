# StockPilot — Front-end Sistem Informasi Stok Barang

Prototype UI berbasis React + Vite + Tailwind CSS. Semua data masih dummy dan disimpan di memori browser selama aplikasi berjalan.

## Fitur prototype
- Login demo dan pemilihan peran Admin/Petugas
- Dashboard ringkasan stok dan aktivitas
- Data Barang: cari, filter kategori, tambah barang demo
- Kategori Barang
- Barang Masuk dan Barang Keluar: form simulasi transaksi
- Monitoring Stok dan indikator stok minimum
- Laporan dengan filter periode sederhana dan tombol ekspor CSV
- Light mode / dark mode
- Sidebar responsif untuk desktop dan mobile

## Menjalankan proyek
Pastikan Node.js versi LTS sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite, biasanya `http://localhost:5173`.

Untuk menguji hasil build:

```bash
npm run build
npm run preview
```

## Login demo
- Email: `admin@stockpilot.id`
- Password: `demo123`
- Peran dapat dipilih pada layar login.

## Struktur
```text
stok-barang-web/
├── docs/
│   ├── SOT.md
│   ├── AGENTS.md
│   └── EXECUTION_PROMPT.md
├── src/
│   ├── data/
│   │   └── mockData.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Batasan prototype
Ini hanya front-end. Login tidak terhubung ke server, perubahan data tidak persisten setelah refresh, dan tidak ada database/API. Jangan gunakan untuk menyimpan data operasional sungguhan.
