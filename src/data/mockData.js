export const initialProducts = [
  { id: 'BRG-001', name: 'Kertas A4 80 gsm', category: 'ATK', unit: 'Rim', stock: 42, minStock: 15, price: 58000, location: 'Rak A-01' },
  { id: 'BRG-002', name: 'Tinta Printer Hitam', category: 'Elektronik', unit: 'Botol', stock: 8, minStock: 10, price: 92000, location: 'Rak B-03' },
  { id: 'BRG-003', name: 'Pulpen Gel Biru', category: 'ATK', unit: 'Pak', stock: 64, minStock: 20, price: 32000, location: 'Rak A-02' },
  { id: 'BRG-004', name: 'Mouse Wireless', category: 'Elektronik', unit: 'Pcs', stock: 17, minStock: 8, price: 125000, location: 'Rak C-01' },
  { id: 'BRG-005', name: 'Map Folder Plastik', category: 'Perlengkapan', unit: 'Pak', stock: 5, minStock: 12, price: 27000, location: 'Rak A-04' },
  { id: 'BRG-006', name: 'Buku Catatan A5', category: 'ATK', unit: 'Pcs', stock: 31, minStock: 10, price: 18000, location: 'Rak A-03' },
  { id: 'BRG-007', name: 'Kabel HDMI 2m', category: 'Elektronik', unit: 'Pcs', stock: 12, minStock: 5, price: 45000, location: 'Rak C-02' },
  { id: 'BRG-008', name: 'Cairan Pembersih', category: 'Perlengkapan', unit: 'Botol', stock: 0, minStock: 6, price: 24000, location: 'Rak D-01' },
]
export const initialCategories = [
  { id: 'KAT-01', name: 'ATK', description: 'Alat tulis dan kebutuhan administrasi', total: 3 },
  { id: 'KAT-02', name: 'Elektronik', description: 'Perangkat dan aksesoris elektronik', total: 3 },
  { id: 'KAT-03', name: 'Perlengkapan', description: 'Perlengkapan operasional harian', total: 2 },
]
export const initialTransactions = [
  { id: 'TRX-1028', type: 'Masuk', item: 'Kertas A4 80 gsm', code: 'BRG-001', qty: 20, date: '2026-10-16', person: 'Nadia Putri', note: 'Pembelian rutin' },
  { id: 'TRX-1027', type: 'Keluar', item: 'Tinta Printer Hitam', code: 'BRG-002', qty: 4, date: '2026-10-16', person: 'Rizky Maulana', note: 'Kebutuhan divisi' },
  { id: 'TRX-1026', type: 'Masuk', item: 'Mouse Wireless', code: 'BRG-004', qty: 10, date: '2026-10-15', person: 'Nadia Putri', note: 'Restock' },
  { id: 'TRX-1025', type: 'Keluar', item: 'Map Folder Plastik', code: 'BRG-005', qty: 7, date: '2026-10-14', person: 'Dimas Pratama', note: 'Permintaan kantor' },
  { id: 'TRX-1024', type: 'Masuk', item: 'Buku Catatan A5', code: 'BRG-006', qty: 15, date: '2026-10-13', person: 'Nadia Putri', note: 'Pembelian rutin' },
]
export const formatRupiah = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)
export const formatDate = (value) => new Date(`${value}T00:00:00`).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
