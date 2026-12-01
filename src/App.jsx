import { useMemo, useState } from 'react'
import {
  Activity, AlertTriangle, ArrowDownLeft, ArrowDownRight, ArrowLeftRight, ArrowUpRight,
  Bell, Boxes, CalendarDays, Check, ChevronDown, CircleHelp, ClipboardList, Download,
  FileBarChart, FileSpreadsheet, LayoutDashboard, LogOut, Menu, Moon, Package,
  PackageCheck, PackageMinus, PackagePlus, Plus, Search, Settings2, ShieldCheck,
  Sun, TrendingDown, TrendingUp, Users, Warehouse, X, Zap
} from 'lucide-react'
import { initialCategories, initialProducts, initialTransactions, formatRupiah, formatDate } from './data/mockData'

const navGroups = [
  { label: 'WORKSPACE', items: [
    { id: 'Dashboard', icon: LayoutDashboard },
    { id: 'Data Barang', icon: Package },
    { id: 'Kategori Barang', icon: Boxes },
  ]},
  { label: 'INVENTARIS', items: [
    { id: 'Barang Masuk', icon: PackagePlus },
    { id: 'Barang Keluar', icon: PackageMinus },
    { id: 'Monitoring Stok', icon: Activity },
  ]},
  { label: 'ANALISIS', items: [{ id: 'Laporan', icon: FileBarChart }] },
]
const cx = (...classes) => classes.filter(Boolean).join(' ')

function Brand({ compact = false }) {
  return <div className="flex items-center gap-3">
    <div className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-blue-400 via-blue-600 to-indigo-700 text-white shadow-glow">
      <Warehouse size={21} strokeWidth={2.2} />
      <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full border-2 border-white/70 bg-cyan-300" />
    </div>
    {!compact && <div><div className="font-extrabold tracking-tight text-slate-900 dark:text-white">Stock<span className="text-blue-600">Pilot</span></div><div className="text-[10px] font-bold uppercase tracking-[.19em] text-slate-400">Inventory intelligence</div></div>}
  </div>
}

function Badge({ children, tone = 'blue' }) {
  const tones = {
    blue: 'bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300',
    green: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    amber: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    red: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    slate: 'bg-slate-100 text-slate-600 dark:bg-slate-700/60 dark:text-slate-300',
  }
  return <span className={cx('inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold', tones[tone])}>{children}</span>
}

function Card({ children, className = '' }) {
  return <section className={cx('surface rounded-2xl p-5', className)}>{children}</section>
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('admin@stockpilot.id')
  const [password, setPassword] = useState('demo123')
  const [role, setRole] = useState('Admin')
  const [show, setShow] = useState(false)
  return <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f4f8ff] px-4 py-10 dark:bg-[#09111f]">
    <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-blue-300/30 blur-3xl" />
    <div className="absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-indigo-300/25 blur-3xl" />
    <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[28px] border border-white/70 bg-white/80 shadow-2xl shadow-blue-900/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/85 lg:grid-cols-2">
      <div className="relative hidden min-h-[600px] flex-col justify-between overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 p-10 text-white lg:flex">
        <div className="absolute -right-24 top-24 h-72 w-72 rounded-full border border-white/15" /><div className="absolute -right-10 top-40 h-44 w-44 rounded-full border border-white/15" />
        <Brand />
        <div className="relative z-10 max-w-md">
          <Badge tone="blue"><Zap size={12}/> SMART INVENTORY SYSTEM</Badge>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight">HD JAYA.<br/><span className="text-blue-200">MONITORING STOK</span> </h1>
          <p className="mt-4 leading-7 text-blue-100/80">Pantau pergerakan barang, jaga ketersediaan stok, dan ambil keputusan dengan data yang lebih jelas.</p>
          <div className="mt-9 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><PackageCheck size={20} className="text-cyan-200"/><div className="mt-3 text-2xl font-bold">Real-time*</div><div className="mt-1 text-xs text-blue-100/70">Konsep monitoring stok</div></div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur"><ShieldCheck size={20} className="text-cyan-200"/><div className="mt-3 text-2xl font-bold">Terstruktur</div><div className="mt-1 text-xs text-blue-100/70">Akses sesuai peran</div></div>
          </div>
        </div>
        <div className="relative text-xs text-blue-100/60">* Prototype ini menggunakan data dummy.</div>
      </div>
      <div className="flex items-center p-7 sm:p-10 lg:p-12">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 lg:hidden"><Brand/></div>
          <div className="mb-2 text-sm font-bold text-blue-600">SELAMAT DATANG KEMBALI</div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Masuk ke akun</h2>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">Gunakan akun demo untuk menjelajahi antarmuka StockPilot.</p>
          <form className="mt-8 space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin({ email, role }) }}>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">Email<input className="field mt-2" type="email" value={email} onChange={e => setEmail(e.target.value)} required /></label>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">Password<div className="relative mt-2"><input className="field pr-16" type={show ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required/><button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-blue-600" onClick={() => setShow(!show)}>{show ? 'Sembunyi' : 'Lihat'}</button></div></label>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-200">Masuk sebagai<select className="field mt-2" value={role} onChange={e => setRole(e.target.value)}><option>Admin</option><option>Petugas Gudang</option></select></label>
            <button className="btn-primary mt-2 flex w-full items-center justify-center gap-2 py-3" type="submit">Masuk ke Dashboard <ArrowUpRight size={17}/></button>
          </form>
          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/80 p-3 text-xs leading-5 text-blue-800 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200"><strong>Akun demo:</strong> admin@stockpilot.id · demo123<br/>Login hanya simulasi front-end, tanpa autentikasi server.</div>
          <p className="mt-8 text-center text-xs text-slate-400">© 2026 StockPilot · Inventory made clear.</p>
        </div>
      </div>
    </div>
  </div>
}

function Metric({ title, value, note, icon: Icon, tint, trend, trendDown = false }) {
  return <Card className="relative overflow-hidden">
    <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-blue-500/[.035]"/>
    <div className="relative flex items-start justify-between"><div><p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{title}</p><div className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">{value}</div></div><div className={cx('grid h-11 w-11 place-items-center rounded-2xl', tint)}><Icon size={21}/></div></div>
    <div className="mt-4 flex items-center gap-2 text-xs"><span className={cx('flex items-center gap-1 font-bold', trendDown ? 'text-amber-600' : 'text-emerald-600')}>{trendDown ? <TrendingDown size={14}/> : <TrendingUp size={14}/>} {trend}</span><span className="muted">{note}</span></div>
  </Card>
}

function StockBars() {
  const data = [{ day: 'Sen', masuk: 38, keluar: 22 },{ day: 'Sel', masuk: 55, keluar: 34 },{ day: 'Rab', masuk: 42, keluar: 28 },{ day: 'Kam', masuk: 70, keluar: 43 },{ day: 'Jum', masuk: 50, keluar: 31 },{ day: 'Sab', masuk: 34, keluar: 19 },{ day: 'Min', masuk: 61, keluar: 38 }]
  return <div className="mt-6">
    <div className="flex h-44 items-end justify-between gap-3 px-1 sm:gap-5">{data.map(d => <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><div className="flex h-[145px] w-full items-end justify-center gap-1.5"><div title={`Masuk ${d.masuk}`} className="w-[38%] rounded-t-md bg-gradient-to-t from-blue-600 to-sky-400 transition-all hover:opacity-80" style={{ height: `${d.masuk}%` }}/><div title={`Keluar ${d.keluar}`} className="w-[38%] rounded-t-md bg-indigo-100 dark:bg-indigo-400/40" style={{ height: `${d.keluar}%` }}/></div><span className="text-xs font-medium text-slate-400">{d.day}</span></div>)}</div>
    <div className="mt-4 flex gap-4 text-xs text-slate-500 dark:text-slate-400"><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-blue-500"/>Barang masuk</span><span className="flex items-center gap-2"><i className="h-2.5 w-2.5 rounded-sm bg-indigo-200 dark:bg-indigo-400/50"/>Barang keluar</span></div>
  </div>
}

function Dashboard({ products, transactions, setPage }) {
  const low = products.filter(p => p.stock <= p.minStock)
  const totalValue = products.reduce((s,p) => s + p.stock * p.price, 0)
  return <div className="space-y-6">
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric title="Total Jenis Barang" value={products.length} note="item terdaftar" icon={Package} tint="bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" trend="+2 item" />
      <Metric title="Total Unit Stok" value={products.reduce((s,p)=>s+p.stock,0).toLocaleString('id-ID')} note="unit tersedia" icon={Boxes} tint="bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300" trend="+8.4%" />
      <Metric title="Stok Menipis" value={low.length} note="perlu ditinjau" icon={AlertTriangle} tint="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300" trend="Perlu tindakan" trendDown />
      <Metric title="Nilai Persediaan" value={formatRupiah(totalValue)} note="estimasi nilai stok" icon={TrendingUp} tint="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" trend="+4.2%" />
    </div>
    <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="font-extrabold text-slate-900 dark:text-white">Arus Barang</h3><p className="mt-1 text-sm muted">Ringkasan aktivitas stok selama 7 hari</p></div><button className="btn-secondary flex items-center gap-2 text-xs"><CalendarDays size={15}/> 7 hari terakhir <ChevronDown size={14}/></button></div>
        <StockBars/>
      </Card>
      <Card>
        <div className="flex items-start justify-between"><div><h3 className="font-extrabold text-slate-900 dark:text-white">Perlu Perhatian</h3><p className="mt-1 text-sm muted">Stok berada di bawah batas minimum</p></div><Badge tone="amber">{low.length} item</Badge></div>
        <div className="mt-5 space-y-4">{low.slice(0,4).map(p=><div key={p.id} className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/10"><Package size={18}/></div><div className="min-w-0 flex-1"><div className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">{p.name}</div><div className="mt-1 text-xs muted">{p.id} · Min. {p.minStock} {p.unit.toLowerCase()}</div></div><div className="text-right"><div className="font-extrabold text-amber-600">{p.stock}</div><div className="text-[10px] muted">{p.unit}</div></div></div>)}</div>
        <button onClick={() => setPage('Monitoring Stok')} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-100 py-2.5 text-sm font-bold text-blue-600 hover:bg-blue-50 dark:border-blue-900 dark:hover:bg-blue-950/40">Lihat monitoring stok <ArrowUpRight size={15}/></button>
      </Card>
    </div>
    <Card className="!p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 p-5"><div><h3 className="font-extrabold text-slate-900 dark:text-white">Transaksi Terbaru</h3><p className="mt-1 text-sm muted">Aktivitas pencatatan barang terbaru</p></div><button onClick={() => setPage('Laporan')} className="text-sm font-bold text-blue-600 hover:text-blue-700">Lihat laporan <ArrowUpRight className="ml-1 inline" size={15}/></button></div>
      <TransactionTable transactions={transactions.slice(0,4)} compact/>
    </Card>
  </div>
}

function TransactionTable({ transactions, compact = false }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-sm"><thead className="border-y border-slate-100 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-400 dark:border-slate-800 dark:bg-slate-900/50"><tr>{['ID Transaksi','Barang','Jenis','Jumlah','Tanggal',...(compact ? [] : ['Petugas'])].map(h=><th key={h} className="px-5 py-3 font-bold">{h}</th>)}</tr></thead><tbody>{transactions.map(t=><tr key={t.id} className="table-row border-b border-slate-50 last:border-0 dark:border-slate-800/70"><td className="px-5 py-4 font-bold text-slate-500">{t.id}</td><td className="px-5 py-4"><div className="font-bold text-slate-800 dark:text-slate-100">{t.item}</div><div className="mt-1 text-xs muted">{t.code}</div></td><td className="px-5 py-4"><Badge tone={t.type === 'Masuk' ? 'green' : 'blue'}>{t.type === 'Masuk' ? <ArrowDownLeft size={12}/> : <ArrowUpRight size={12}/>} {t.type}</Badge></td><td className="px-5 py-4 font-bold text-slate-700 dark:text-slate-200">{t.qty} unit</td><td className="px-5 py-4 whitespace-nowrap text-slate-500">{formatDate(t.date)}</td>{!compact && <td className="px-5 py-4 text-slate-500">{t.person}</td>}</tr>)}</tbody></table>{transactions.length === 0 && <div className="p-10 text-center text-sm muted">Belum ada transaksi pada filter ini.</div>}</div>
}

function PageHeader({ eyebrow, title, description, action }) {
  return <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mb-2 text-[11px] font-extrabold uppercase tracking-[.2em] text-blue-600">{eyebrow}</div><h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">{title}</h2><p className="mt-2 max-w-2xl text-sm leading-6 muted">{description}</p></div>{action}</div>
}

function ProductsPage({ products, categories, onAdd }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Semua kategori')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', category: 'ATK', unit: 'Pcs', stock: 0, minStock: 5, price: 0, location: 'Rak A-01' })
  const filtered = products.filter(p => `${p.name} ${p.id}`.toLowerCase().includes(search.toLowerCase()) && (category === 'Semua kategori' || p.category === category))
  const input = (key, value) => setForm(f => ({ ...f, [key]: value }))
  return <div><PageHeader eyebrow="MASTER DATA" title="Data Barang" description="Kelola katalog barang, satuan, lokasi penyimpanan, dan batas minimum stok." action={<button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center justify-center gap-2"><Plus size={17}/> Tambah Barang</button>}/>
    {showForm && <Card className="mb-5"><div className="mb-4 flex items-center justify-between"><h3 className="font-extrabold">Tambah barang demo</h3><button onClick={() => setShowForm(false)}><X size={18}/></button></div><form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={e=>{e.preventDefault();onAdd(form);setForm({name:'',category:'ATK',unit:'Pcs',stock:0,minStock:5,price:0,location:'Rak A-01'});setShowForm(false)}}><input className="field" placeholder="Nama barang" value={form.name} onChange={e=>input('name',e.target.value)} required/><select className="field" value={form.category} onChange={e=>input('category',e.target.value)}>{categories.map(c=><option key={c.id}>{c.name}</option>)}</select><select className="field" value={form.unit} onChange={e=>input('unit',e.target.value)}>{['Pcs','Pak','Rim','Botol','Unit','Dus'].map(x=><option key={x}>{x}</option>)}</select><input className="field" type="number" min="0" placeholder="Stok awal" value={form.stock} onChange={e=>input('stock',Number(e.target.value))}/><input className="field" type="number" min="0" placeholder="Stok minimum" value={form.minStock} onChange={e=>input('minStock',Number(e.target.value))}/><input className="field" type="number" min="0" placeholder="Harga satuan" value={form.price} onChange={e=>input('price',Number(e.target.value))}/><input className="field" placeholder="Lokasi rak" value={form.location} onChange={e=>input('location',e.target.value)}/><button className="btn-primary">Simpan data</button></form></Card>}
    <Card className="!p-0"><div className="flex flex-col gap-3 p-5 sm:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input className="field pl-10" placeholder="Cari nama atau kode barang..." value={search} onChange={e=>setSearch(e.target.value)}/></div><select className="field sm:max-w-[220px]" value={category} onChange={e=>setCategory(e.target.value)}><option>Semua kategori</option>{categories.map(c=><option key={c.id}>{c.name}</option>)}</select></div><div className="overflow-x-auto"><table className="w-full min-w-[780px] text-left text-sm"><thead className="border-y border-slate-100 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-400 dark:border-slate-800 dark:bg-slate-900/50"><tr>{['Barang','Kategori','Lokasi','Stok tersedia','Harga satuan','Status'].map(h=><th key={h} className="px-5 py-3 font-bold">{h}</th>)}</tr></thead><tbody>{filtered.map(p=><tr key={p.id} className="table-row border-b border-slate-50 last:border-0 dark:border-slate-800/70"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10"><Package size={18}/></div><div><div className="font-bold text-slate-800 dark:text-slate-100">{p.name}</div><div className="mt-1 text-xs muted">{p.id}</div></div></div></td><td className="px-5 py-4"><Badge tone="slate">{p.category}</Badge></td><td className="px-5 py-4 text-slate-500">{p.location}</td><td className="px-5 py-4"><span className="font-extrabold text-slate-800 dark:text-slate-100">{p.stock}</span><span className="ml-1 text-xs muted">{p.unit}</span><div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className={cx('h-full rounded-full',p.stock<=p.minStock?'bg-amber-400':'bg-blue-500')} style={{width:`${Math.min(100,p.stock/Math.max(p.minStock*3,1)*100)}%`}}/></div></td><td className="px-5 py-4 font-semibold text-slate-600 dark:text-slate-300">{formatRupiah(p.price)}</td><td className="px-5 py-4">{p.stock===0?<Badge tone="red">Habis</Badge>:p.stock<=p.minStock?<Badge tone="amber">Stok menipis</Badge>:<Badge tone="green">Aman</Badge>}</td></tr>)}</tbody></table>{filtered.length===0&&<div className="p-10 text-center text-sm muted">Barang tidak ditemukan.</div>}</div><div className="flex items-center justify-between p-4 text-xs muted"><span>Menampilkan {filtered.length} dari {products.length} barang</span><span>Data dummy</span></div></Card>
  </div>
}

function CategoriesPage({ categories }) {
  const palette = ['from-blue-500 to-cyan-400','from-violet-500 to-indigo-400','from-emerald-500 to-teal-400']
  return <div><PageHeader eyebrow="MASTER DATA" title="Kategori Barang" description="Pengelompokan barang untuk memudahkan pencarian dan analisis inventaris." action={<button className="btn-primary flex items-center gap-2" onClick={()=>alert('Form kategori akan dihubungkan pada tahap berikutnya.')}><Plus size={17}/> Tambah Kategori</button>}/><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{categories.map((c,i)=><Card key={c.id} className="overflow-hidden !p-0"><div className={cx('h-2 bg-gradient-to-r',palette[i%palette.length])}/><div className="p-5"><div className="flex items-start justify-between"><div className={cx('grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white',palette[i%palette.length])}><Boxes size={23}/></div><Badge tone="slate">{c.id}</Badge></div><h3 className="mt-5 text-lg font-extrabold text-slate-900 dark:text-white">{c.name}</h3><p className="mt-2 min-h-10 text-sm leading-5 muted">{c.description}</p><div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4 dark:border-slate-800"><div><div className="text-2xl font-extrabold">{c.total}</div><div className="text-xs muted">Jenis barang</div></div><button className="rounded-xl border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800" title="Pengaturan kategori" onClick={()=>alert('Pengaturan kategori demo.')}><Settings2 size={17}/></button></div></div></Card>)}</div><div className="mt-5 rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 p-4 text-sm text-blue-800 dark:border-blue-900 dark:bg-blue-950/20 dark:text-blue-200"><CircleHelp className="mr-2 inline" size={17}/>Data kategori pada prototype ini masih dummy. Pengelolaan tambah/edit/hapus dapat diaktifkan pada tahap implementasi berikutnya.</div></div>
}

function TransactionPage({ type, products, transactions, onTransaction }) {
  const isIn = type === 'Masuk'
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ code: products[0]?.id || '', qty: 1, person: '', note: '' })
  const filtered = transactions.filter(t=>t.type===type)
  const selected = products.find(p=>p.id===form.code)
  return <div><PageHeader eyebrow="TRANSAKSI INVENTARIS" title={`Barang ${type}`} description={isIn?'Catat penerimaan barang agar jumlah stok bertambah sesuai transaksi.':'Catat pengeluaran barang dan pastikan stok tidak menjadi negatif.'} action={<button className="btn-primary flex items-center gap-2" onClick={()=>setShowForm(!showForm)}>{isIn?<PackagePlus size={17}/>:<PackageMinus size={17}/>} Catat Barang {type}</button>}/>
    <div className="mb-5 grid gap-4 sm:grid-cols-3"><Metric title={`Total transaksi ${type.toLowerCase()}`} value={filtered.length} note="riwayat tercatat" icon={ClipboardList} tint="bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" trend="Data demo"/><Metric title="Jumlah unit" value={filtered.reduce((s,t)=>s+t.qty,0)} note="akumulasi pada daftar" icon={ArrowLeftRight} tint="bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300" trend="Periode contoh"/><Metric title="Jenis transaksi" value={isIn?'Penerimaan':'Pengeluaran'} note="aliran inventaris" icon={isIn?ArrowDownLeft:ArrowDownRight} tint="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" trend="Aktif"/></div>
    {showForm&&<Card className="mb-5"><h3 className="mb-4 font-extrabold">Form barang {type.toLowerCase()}</h3><form className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" onSubmit={e=>{e.preventDefault();if(!selected)return;if(!isIn&&selected.stock<Number(form.qty)){alert('Stok tidak mencukupi untuk transaksi ini.');return}onTransaction({type,code:form.code,qty:Number(form.qty),person:form.person||'Petugas Demo',note:form.note});setForm({code:products[0]?.id||'',qty:1,person:'',note:''});setShowForm(false)}}><label className="text-xs font-bold muted">Pilih barang<select className="field mt-2" value={form.code} onChange={e=>setForm(f=>({...f,code:e.target.value}))}>{products.map(p=><option key={p.id} value={p.id}>{p.name} ({p.stock} {p.unit})</option>)}</select></label><label className="text-xs font-bold muted">Jumlah<input className="field mt-2" type="number" min="1" max={!isIn?selected?.stock:undefined} value={form.qty} onChange={e=>setForm(f=>({...f,qty:e.target.value}))} required/></label><label className="text-xs font-bold muted">{isIn?'Pemasok / Petugas':'Penerima / Petugas'}<input className="field mt-2" placeholder="Nama" value={form.person} onChange={e=>setForm(f=>({...f,person:e.target.value}))}/></label><label className="text-xs font-bold muted">Catatan<input className="field mt-2" placeholder="Keterangan transaksi" value={form.note} onChange={e=>setForm(f=>({...f,note:e.target.value}))}/></label><div className="flex items-center gap-2 sm:col-span-2 lg:col-span-4"><button className="btn-primary">Simpan transaksi</button><button type="button" className="btn-secondary" onClick={()=>setShowForm(false)}>Batal</button><span className="text-xs muted">Stok diperbarui di memori selama sesi ini.</span></div></form></Card>}
    <Card className="!p-0"><div className="p-5"><h3 className="font-extrabold text-slate-900 dark:text-white">Riwayat Barang {type}</h3><p className="mt-1 text-sm muted">Daftar transaksi {type.toLowerCase()} yang tersimpan pada prototype.</p></div><TransactionTable transactions={filtered}/></Card>
  </div>
}

function MonitoringPage({ products }) {
  const low = products.filter(p=>p.stock<=p.minStock)
  const [filter,setFilter] = useState('Semua status')
  const visible = products.filter(p=>filter==='Semua status'||(filter==='Aman'?p.stock>p.minStock:filter==='Menipis'?p.stock>0&&p.stock<=p.minStock:p.stock===0))
  return <div><PageHeader eyebrow="KONTROL INVENTARIS" title="Monitoring Stok" description="Pantau ketersediaan barang dan identifikasi item yang perlu segera diisi ulang."/><div className="grid gap-4 sm:grid-cols-3"><Metric title="Stok aman" value={products.filter(p=>p.stock>p.minStock).length} note="di atas minimum" icon={Check} tint="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" trend="Normal"/><Metric title="Stok menipis" value={low.filter(p=>p.stock>0).length} note="butuh restock" icon={AlertTriangle} tint="bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300" trend="Pantau" trendDown/><Metric title="Stok habis" value={products.filter(p=>p.stock===0).length} note="tidak tersedia" icon={PackageMinus} tint="bg-rose-50 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300" trend="Prioritas" trendDown/></div><Card className="mt-5 !p-0"><div className="flex flex-wrap items-center justify-between gap-3 p-5"><div><h3 className="font-extrabold">Status ketersediaan barang</h3><p className="mt-1 text-sm muted">Ambang batas ditentukan per barang.</p></div><select className="field sm:max-w-[190px]" value={filter} onChange={e=>setFilter(e.target.value)}>{['Semua status','Aman','Menipis','Habis'].map(x=><option key={x}>{x}</option>)}</select></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="border-y border-slate-100 bg-slate-50/70 text-[11px] uppercase tracking-wider text-slate-400 dark:border-slate-800 dark:bg-slate-900/50"><tr>{['Nama Barang','Stok saat ini','Batas minimum','Indikator','Rekomendasi'].map(h=><th key={h} className="px-5 py-3 font-bold">{h}</th>)}</tr></thead><tbody>{visible.map(p=>{const status=p.stock===0?'Habis':p.stock<=p.minStock?'Menipis':'Aman';return <tr key={p.id} className="table-row border-b border-slate-50 dark:border-slate-800/70"><td className="px-5 py-4"><div className="font-bold">{p.name}</div><div className="mt-1 text-xs muted">{p.id} · {p.location}</div></td><td className="px-5 py-4 font-extrabold">{p.stock} <span className="text-xs font-normal muted">{p.unit}</span></td><td className="px-5 py-4 text-slate-500">{p.minStock} {p.unit}</td><td className="px-5 py-4"><Badge tone={status==='Aman'?'green':status==='Menipis'?'amber':'red'}><span className={cx('h-1.5 w-1.5 rounded-full',status==='Aman'?'bg-emerald-500':status==='Menipis'?'bg-amber-500':'bg-rose-500')}/>{status}</Badge></td><td className="px-5 py-4 text-slate-500">{status==='Aman'?'Tidak perlu tindakan':status==='Menipis'?`Pertimbangkan tambah ${Math.max(0,p.minStock*2-p.stock)} ${p.unit.toLowerCase()}`:'Lakukan pengadaan segera'}</td></tr>})}</tbody></table></div></Card></div>
}

function ReportsPage({ products, transactions }) {
  const [period,setPeriod] = useState('Semua data')
  const [kind,setKind] = useState('Semua transaksi')
  const rows = transactions.filter(t=>(kind==='Semua transaksi'||t.type===kind)&&(period==='Semua data'||t.date>=period))
  const exportCsv = () => {
    const content = [['ID Transaksi','Jenis','Kode Barang','Nama Barang','Jumlah','Tanggal','Petugas','Catatan'],...rows.map(t=>[t.id,t.type,t.code,t.item,t.qty,t.date,t.person,t.note])].map(r=>r.map(v=>`"${String(v??'').replaceAll('"','""')}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob(['\ufeff'+content],{type:'text/csv;charset=utf-8;'})); const a=document.createElement('a');a.href=url;a.download='laporan-transaksi-stockpilot.csv';a.click();URL.revokeObjectURL(url)
  }
  return <div><PageHeader eyebrow="ANALISIS & EKSPOR" title="Laporan" description="Ringkasan inventaris dan riwayat transaksi untuk kebutuhan evaluasi operasional." action={<button onClick={exportCsv} className="btn-primary flex items-center gap-2"><Download size={17}/> Ekspor CSV</button>}/><div className="grid gap-4 sm:grid-cols-3"><Metric title="Total jenis barang" value={products.length} note="dalam master barang" icon={Package} tint="bg-blue-50 text-blue-600 dark:bg-blue-500/15 dark:text-blue-300" trend="Ringkasan"/><Metric title="Barang masuk" value={transactions.filter(t=>t.type==='Masuk').reduce((s,t)=>s+t.qty,0)} note="unit pada riwayat" icon={PackagePlus} tint="bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300" trend="Akumulasi"/><Metric title="Barang keluar" value={transactions.filter(t=>t.type==='Keluar').reduce((s,t)=>s+t.qty,0)} note="unit pada riwayat" icon={PackageMinus} tint="bg-violet-50 text-violet-600 dark:bg-violet-500/15 dark:text-violet-300" trend="Akumulasi"/></div><Card className="mt-5 !p-0"><div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-end"><label className="flex-1 text-xs font-bold muted">Periode<select className="field mt-2" value={period} onChange={e=>setPeriod(e.target.value)}><option>Semua data</option><option value="2026-10-15">15 Okt 2026 — sekarang</option><option value="2026-10-14">14 Okt 2026 — sekarang</option><option value="2026-10-01">Bulan ini</option></select></label><label className="flex-1 text-xs font-bold muted">Jenis transaksi<select className="field mt-2" value={kind} onChange={e=>setKind(e.target.value)}>{['Semua transaksi','Masuk','Keluar'].map(x=><option key={x}>{x}</option>)}</select></label><div className="pb-2 text-xs muted">{rows.length} transaksi ditemukan</div></div><TransactionTable transactions={rows}/></Card><Card className="mt-5"><div className="flex items-start gap-3"><div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/15"><FileSpreadsheet size={21}/></div><div><h3 className="font-extrabold">Ekspor data untuk analisis lanjutan</h3><p className="mt-1 max-w-2xl text-sm leading-6 muted">Unduh riwayat transaksi yang sedang difilter dalam format CSV. File dapat dibuka melalui Microsoft Excel atau aplikasi spreadsheet lainnya.</p><button onClick={exportCsv} className="mt-4 btn-secondary flex items-center gap-2"><Download size={15}/> Unduh laporan CSV</button></div></div></Card></div>
}

export default function App() {
  const [user,setUser] = useState(null)
  const [page,setPage] = useState('Dashboard')
  const [dark,setDark] = useState(false)
  const [mobileOpen,setMobileOpen] = useState(false)
  const [products,setProducts] = useState(initialProducts)
  const [categories] = useState(initialCategories)
  const [transactions,setTransactions] = useState(initialTransactions)
  const [search,setSearch] = useState('')
  const lowCount = useMemo(()=>products.filter(p=>p.stock<=p.minStock).length,[products])
  const addProduct = (form) => {
    const id = `BRG-${String(products.length+1).padStart(3,'0')}`
    setProducts(prev=>[{...form,id,stock:Number(form.stock),minStock:Number(form.minStock),price:Number(form.price)},...prev])
  }
  const addTransaction = (form) => {
    const product = products.find(p=>p.id===form.code)
    if (!product) return
    const qty=Number(form.qty)
    setProducts(prev=>prev.map(p=>p.id===form.code?{...p,stock:p.stock+(form.type==='Masuk'?qty:-qty)}:p))
    setTransactions(prev=>[{id:`TRX-${1030+prev.length}`,type:form.type,item:product.name,code:product.id,qty,date:new Date().toISOString().slice(0,10),person:form.person,note:form.note},...prev])
  }
  const logout = () => { setUser(null); setPage('Dashboard') }
  const go = (next) => { setPage(next); setMobileOpen(false) }
  if (!user) return <div className={dark?'dark':''}><Login onLogin={setUser}/><button className="fixed right-5 top-5 z-50 rounded-xl border border-slate-200 bg-white/80 p-2.5 text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100" onClick={()=>setDark(!dark)} title="Ganti tema">{dark?<Sun size={18}/>:<Moon size={18}/>}</button></div>
  const descriptions = {
    Dashboard: ['OVERVIEW','Dashboard','Ringkasan kondisi inventaris, arus barang, dan aktivitas terbaru.'],
    'Data Barang': ['MASTER DATA','Data Barang','Kelola katalog barang dan ketersediaan stok.'],
    'Kategori Barang': ['MASTER DATA','Kategori Barang','Kelola kelompok barang yang digunakan di inventaris.'],
    'Barang Masuk': ['TRANSAKSI','Barang Masuk','Pencatatan penerimaan barang.'],
    'Barang Keluar': ['TRANSAKSI','Barang Keluar','Pencatatan pengeluaran barang.'],
    'Monitoring Stok': ['MONITORING','Monitoring Stok','Pantau ketersediaan dan ambang minimum barang.'],
    Laporan: ['REPORTING','Laporan','Laporan transaksi dan ringkasan persediaan.'],
  }
  const [eyebrow,title,desc] = descriptions[page] || descriptions.Dashboard
  return <div className={cx(dark?'dark':'','app-shell')}>
    <div className="min-h-screen bg-[#f5f8ff] text-slate-800 transition-colors dark:bg-[#0b1220] dark:text-slate-100">
      {mobileOpen && <button className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" aria-label="Tutup menu" onClick={()=>setMobileOpen(false)}/>}
      <aside className={cx('fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-slate-200/80 bg-white/90 px-4 py-5 backdrop-blur-xl transition-transform dark:border-slate-800 dark:bg-[#0e1829]/95 lg:translate-x-0',mobileOpen?'translate-x-0':'-translate-x-full')}>
        <div className="flex items-center justify-between px-2"><Brand/><button className="rounded-lg p-1 text-slate-400 lg:hidden" onClick={()=>setMobileOpen(false)}><X size={19}/></button></div>
        <div className="mt-8 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-4 text-white shadow-glow"><div className="flex items-center gap-2 text-xs font-bold text-blue-100"><Zap size={14}/> WORKSPACE AKTIF</div><div className="mt-2 text-lg font-extrabold">Gudang Utama</div><div className="mt-1 text-xs text-blue-100/80">Persediaan operasional</div><div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs"><span className="text-blue-100">Kesehatan stok</span><span className="font-bold">{Math.round((products.filter(p=>p.stock>p.minStock).length/Math.max(products.length,1))*100)}%</span></div><div className="mt-2 h-1.5 rounded-full bg-white/20"><div className="h-full rounded-full bg-cyan-300" style={{width:`${products.filter(p=>p.stock>p.minStock).length/Math.max(products.length,1)*100}%`}}/></div></div>
        <nav className="mt-7 flex-1 space-y-6 overflow-y-auto">{navGroups.map(group=><div key={group.label}><div className="mb-2 px-3 text-[10px] font-extrabold tracking-[.18em] text-slate-400">{group.label}</div><div className="space-y-1">{group.items.map(item=>{const Icon=item.icon;return <button key={item.id} onClick={()=>go(item.id)} className={cx('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-bold transition-colors',page===item.id?'nav-active':'text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-white')}><Icon size={18}/><span>{item.id}</span>{item.id==='Monitoring Stok'&&lowCount>0&&<span className="ml-auto rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">{lowCount}</span>}</button>})}</div></div>)}</nav>
        <div className="mt-4 flex items-center gap-3 border-t border-slate-100 px-2 pt-4 dark:border-slate-800"><div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-blue-700 text-sm font-extrabold text-white">{user.role==='Admin'?'AP':'PG'}</div><div className="min-w-0 flex-1"><div className="truncate text-sm font-extrabold">{user.role==='Admin'?'Alba billy':'Petugas Gudang'}</div><div className="text-xs muted">{user.role}</div></div><button onClick={logout} title="Keluar" className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10"><LogOut size={17}/></button></div>
      </aside>
      <div className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0b1220]/85"><div className="flex h-[76px] items-center gap-4 px-4 sm:px-7"><button className="rounded-xl border border-slate-200 p-2 text-slate-600 dark:border-slate-700 dark:text-slate-200 lg:hidden" onClick={()=>setMobileOpen(true)}><Menu size={19}/></button><div className="hidden min-w-0 flex-1 sm:block"><div className="flex items-center gap-2 text-xs muted"><span>Workspace</span><span>/</span><span className="font-bold text-slate-700 dark:text-slate-200">{page}</span></div><div className="mt-1 text-xs text-slate-400">Selamat bekerja, {user.role==='Admin'?'Alba Billy':'Petugas'} 👋</div></div><div className="relative ml-auto hidden w-full max-w-[260px] md:block"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/><input className="field !rounded-xl !bg-slate-50 !py-2.5 !pl-9 text-xs dark:!bg-slate-900" placeholder="Cari menu atau barang..." value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){const found=navGroups.flatMap(g=>g.items).find(i=>i.id.toLowerCase().includes(search.toLowerCase()));if(found)go(found.id);else go('Data Barang')}}}/></div><button onClick={()=>setDark(!dark)} className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300" title="Ganti tema">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><button onClick={()=>go('Monitoring Stok')} className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300" title="Notifikasi stok"><Bell size={18}/>{lowCount>0&&<span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-rose-500 dark:border-slate-900"/>}</button><div className="hidden h-9 w-px bg-slate-200 dark:bg-slate-700 sm:block"/><div className="hidden items-center gap-2 sm:flex"><div className="text-right"><div className="text-xs font-extrabold">{user.role==='Admin'?'Alba Billy':'Petugas Gudang'}</div><div className="mt-0.5 text-[10px] muted">{user.role}</div></div><div className="grid h-9 w-9 place-items-center rounded-xl bg-blue-100 text-xs font-extrabold text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">{user.role==='Admin'?'AP':'PG'}</div></div></div></header>
        <main className="mx-auto max-w-[1600px] px-4 py-7 sm:px-7 sm:py-8">
          {page==='Dashboard'&&<><PageHeader eyebrow={eyebrow} title={title} description={desc} action={<div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-900"><CalendarDays size={15}/> Jumat, 16 Oktober 2026</div>}/><Dashboard products={products} transactions={transactions} setPage={go}/></>}
          {page==='Data Barang'&&<ProductsPage products={products} categories={categories} onAdd={addProduct}/>}
          {page==='Kategori Barang'&&<CategoriesPage categories={categories}/>}
          {page==='Barang Masuk'&&<TransactionPage type="Masuk" products={products} transactions={transactions} onTransaction={addTransaction}/>}
          {page==='Barang Keluar'&&<TransactionPage type="Keluar" products={products} transactions={transactions} onTransaction={addTransaction}/>}
          {page==='Monitoring Stok'&&<MonitoringPage products={products}/>}
          {page==='Laporan'&&<ReportsPage products={products} transactions={transactions}/>}
          <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-slate-200/70 pt-5 text-xs text-slate-400 dark:border-slate-800 sm:flex-row"><span>© 2026 StockPilot. Sistem informasi pencatatan stok barang.</span><span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"/> Prototype front-end · Data dummy</span></footer>
        </main>
      </div>
    </div>
  </div>
}