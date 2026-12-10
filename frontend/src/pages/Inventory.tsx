import { useState, useEffect } from 'react'
import { Search, Filter, Package, TrendingUp, AlertTriangle, Clock } from 'lucide-react'
import api from '../api/client'

type ABCClass = 'A' | 'B' | 'C'
type StockStatus = 'ปกติ' | 'ต่ำ' | 'วิกฤต' | 'หมด'

interface Product {
  sku: string
  name: string
  nameTh: string
  category: string
  origin: string
  stock: number
  minLevel: number
  sellPrice: number
  costPrice: number
  abc: ABCClass
  expiryDate: string
  unit: string
}

const products: Product[] = [
  { sku: 'EU-FR-001', name: 'Ferrero Rocher 24pc', nameTh: 'เฟอร์เรโร โรเชร์ 24 ชิ้น', category: 'ช็อกโกแลต', origin: '🇮🇹 อิตาลี', stock: 420, minLevel: 100, sellPrice: 285, costPrice: 198, abc: 'A', expiryDate: '2025-08-15', unit: 'กล่อง' },
  { sku: 'EU-IT-002', name: 'Nutella 750g', nameTh: 'นูเทลลา 750g', category: 'สเปรดทาขนมปัง', origin: '🇮🇹 อิตาลี', stock: 310, minLevel: 80, sellPrice: 299, costPrice: 210, abc: 'A', expiryDate: '2025-11-20', unit: 'ขวด' },
  { sku: 'EU-BE-003', name: 'Lotus Biscoff 300g', nameTh: 'โลตัส บิสกอฟ 300g', category: 'บิสกิต', origin: '🇧🇪 เบลเยียม', stock: 650, minLevel: 150, sellPrice: 189, costPrice: 128, abc: 'A', expiryDate: '2026-03-10', unit: 'แพ็ค' },
  { sku: 'EU-IT-004', name: 'Kinder Bueno 43g', nameTh: 'คินเดอร์ บัวโน่ 43g', category: 'ช็อกโกแลต', origin: '🇮🇹 อิตาลี', stock: 890, minLevel: 200, sellPrice: 45, costPrice: 29, abc: 'A', expiryDate: '2025-07-30', unit: 'แท่ง' },
  { sku: 'TH-SR-005', name: 'Jasmine Rice Surin 5kg', nameTh: 'ข้าวหอมมะลิสุรินทร์ 5kg', category: 'ข้าว', origin: '🇹🇭 ไทย (สุรินทร์)', stock: 1200, minLevel: 300, sellPrice: 285, costPrice: 180, abc: 'A', expiryDate: '2026-12-01', unit: 'ถุง' },
  { sku: 'EU-FR-006', name: 'Président Butter 200g', nameTh: 'เพรซิดองต์ เนย 200g', category: 'เนยและนม', origin: '🇫🇷 ฝรั่งเศส', stock: 85, minLevel: 80, sellPrice: 185, costPrice: 130, abc: 'B', expiryDate: '2025-04-15', unit: 'แพ็ค' },
  { sku: 'EU-CH-007', name: 'Lindt 70% Dark 100g', nameTh: 'ลินดท์ ดาร์กช็อกโกแลต 70% 100g', category: 'ช็อกโกแลต', origin: '🇨🇭 สวิตเซอร์แลนด์', stock: 195, minLevel: 60, sellPrice: 195, costPrice: 138, abc: 'B', expiryDate: '2025-12-20', unit: 'แท่ง' },
  { sku: 'EU-DE-008', name: 'Haribo Goldbären 200g', nameTh: 'ฮาริโบ้ กัมมี่แบร์ 200g', category: 'ขนมหวาน', origin: '🇩🇪 เยอรมนี', stock: 42, minLevel: 100, sellPrice: 125, costPrice: 82, abc: 'B', expiryDate: '2026-01-18', unit: 'ถุง' },
  { sku: 'EU-IT-009', name: 'San Pellegrino 750ml', nameTh: 'ซาน เปลเลกรีโน่ 750ml', category: 'เครื่องดื่ม', origin: '🇮🇹 อิตาลี', stock: 360, minLevel: 120, sellPrice: 95, costPrice: 62, abc: 'B', expiryDate: '2026-06-30', unit: 'ขวด' },
  { sku: 'TH-DC-010', name: 'Doi Chang Coffee 250g', nameTh: 'กาแฟดอยช้าง 250g', category: 'กาแฟ', origin: '🇹🇭 ไทย (เชียงราย)', stock: 275, minLevel: 80, sellPrice: 350, costPrice: 240, abc: 'B', expiryDate: '2026-09-15', unit: 'ถุง' },
  { sku: 'EU-CH-011', name: 'Lindt Pralines Box 16pc', nameTh: 'ลินดท์ ช็อกโกแลตพราลีน 16 ชิ้น', category: 'ช็อกโกแลต', origin: '🇨🇭 สวิตเซอร์แลนด์', stock: 0, minLevel: 50, sellPrice: 490, costPrice: 345, abc: 'B', expiryDate: '2025-10-05', unit: 'กล่อง' },
  { sku: 'EU-DK-012', name: 'Lurpak Butter 200g', nameTh: 'เลอร์แพ็ค เนย 200g', category: 'เนยและนม', origin: '🇩🇰 เดนมาร์ก', stock: 55, minLevel: 60, sellPrice: 197, costPrice: 142, abc: 'C', expiryDate: '2025-05-20', unit: 'แพ็ค' },
  { sku: 'EU-FR-013', name: 'Evian Still Water 500ml', nameTh: 'เอเวียง น้ำแร่ 500ml', category: 'เครื่องดื่ม', origin: '🇫🇷 ฝรั่งเศส', stock: 480, minLevel: 200, sellPrice: 55, costPrice: 32, abc: 'C', expiryDate: '2027-02-28', unit: 'ขวด' },
  { sku: 'EU-FR-014', name: 'Panzani Penne 500g', nameTh: 'ปันซานี เพนเน่ 500g', category: 'พาสตา', origin: '🇫🇷 ฝรั่งเศส', stock: 220, minLevel: 100, sellPrice: 85, costPrice: 54, abc: 'C', expiryDate: '2027-04-10', unit: 'แพ็ค' },
  { sku: 'TH-PP-015', name: 'Mae Pranom Chilli Paste 200g', nameTh: 'น้ำพริกเผาแม่ประนอม 200g', category: 'เครื่องปรุง', origin: '🇹🇭 ไทย (กรุงเทพฯ)', stock: 160, minLevel: 80, sellPrice: 65, costPrice: 42, abc: 'C', expiryDate: '2026-08-25', unit: 'ขวด' },
]

const categories = ['ทั้งหมด', ...Array.from(new Set(products.map(p => p.category)))]
const origins = ['ทั้งหมด', '🇮🇹 อิตาลี', '🇫🇷 ฝรั่งเศส', '🇧🇪 เบลเยียม', '🇩🇪 เยอรมนี', '🇨🇭 สวิตเซอร์แลนด์', '🇩🇰 เดนมาร์ก', '🇹🇭 ไทย']

function getStatus(stock: number, minLevel: number): StockStatus {
  if (stock === 0) return 'หมด'
  if (stock < minLevel * 0.5) return 'วิกฤต'
  if (stock < minLevel) return 'ต่ำ'
  return 'ปกติ'
}

const statusStyle: Record<StockStatus, { bg: string; color: string }> = {
  'ปกติ': { bg: '#dcfce7', color: '#15803d' },
  'ต่ำ': { bg: '#fef9c3', color: '#a16207' },
  'วิกฤต': { bg: '#fee2e2', color: '#b91c1c' },
  'หมด': { bg: '#f3f4f6', color: '#6b7280' },
}

const abcStyle: Record<ABCClass, { bg: string; color: string; border: string }> = {
  A: { bg: '#dcfce7', color: '#15803d', border: '#86efac' },
  B: { bg: '#dbeafe', color: '#1d4ed8', border: '#93c5fd' },
  C: { bg: '#f3f4f6', color: '#6b7280', border: '#d1d5db' },
}

function getDaysToExpiry(dateStr: string): number {
  const today = new Date('2024-12-10')
  const expiry = new Date(dateStr)
  return Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
}

function StockBar({ stock, minLevel }: { stock: number; minLevel: number }) {
  const pct = minLevel === 0 ? 100 : Math.min((stock / (minLevel * 3)) * 100, 100)
  const status = getStatus(stock, minLevel)
  const color = status === 'ปกติ' ? '#3d6b3f' : status === 'ต่ำ' ? '#e8a838' : status === 'วิกฤต' ? '#ef4444' : '#d1d5db'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ background: '#f3f4f6', borderRadius: 99, height: 6, width: 80, flexShrink: 0 }}>
        <div style={{ background: color, borderRadius: 99, height: 6, width: `${pct}%`, transition: 'width 0.3s' }} />
      </div>
      <span style={{ fontSize: 12, color: '#374151', minWidth: 40 }}>{stock.toLocaleString()}</span>
    </div>
  )
}

const originFlag: Record<string, string> = {
  'อิตาลี': '🇮🇹 อิตาลี', 'ฝรั่งเศส': '🇫🇷 ฝรั่งเศส', 'เบลเยียม': '🇧🇪 เบลเยียม',
  'เยอรมนี': '🇩🇪 เยอรมนี', 'สวิตเซอร์แลนด์': '🇨🇭 สวิตเซอร์แลนด์', 'เดนมาร์ก': '🇩🇰 เดนมาร์ก',
  'ไทย': '🇹🇭 ไทย',
}

function assignABC(revenue: number, allRevenues: number[]): ABCClass {
  const sorted = [...allRevenues].sort((a, b) => b - a)
  const total = sorted.reduce((s, v) => s + v, 0)
  let cum = 0
  for (const v of sorted) {
    cum += v
    if (v === revenue) return cum / total <= 0.8 ? 'A' : cum / total <= 0.95 ? 'B' : 'C'
  }
  return 'C'
}

export default function Inventory() {
  const [apiProducts, setApiProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('ทั้งหมด')
  const [origin, setOrigin] = useState('ทั้งหมด')
  const [abcFilter, setAbcFilter] = useState<'ทั้งหมด' | ABCClass>('ทั้งหมด')

  useEffect(() => {
    api.get('/api/products').then(r => {
      const raw = r.data
      const revenues = raw.map((p: any) => p.sell_price * p.stock_quantity)
      const mapped: Product[] = raw.map((p: any) => ({
        sku: p.sku,
        name: p.name,
        nameTh: p.name,
        category: p.category ?? 'อื่นๆ',
        origin: originFlag[p.origin_country] ?? p.origin_country,
        stock: Math.round(p.stock_quantity),
        minLevel: Math.round(p.min_stock_level),
        sellPrice: p.sell_price,
        costPrice: p.cost_price,
        abc: assignABC(p.sell_price * p.stock_quantity, revenues),
        expiryDate: p.expiry_date ? p.expiry_date.split('T')[0] : '2099-01-01',
        unit: p.unit ?? 'หน่วย',
      }))
      setApiProducts(mapped)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const displayProducts = apiProducts.length > 0 ? apiProducts : products

  const filtered = displayProducts.filter(p => {
    const matchSearch = p.nameTh.includes(search) || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.includes(search)
    const matchCat = category === 'ทั้งหมด' || p.category === category
    const matchOrigin = origin === 'ทั้งหมด' || p.origin.includes(origin.replace(/🇮🇹|🇫🇷|🇧🇪|🇩🇪|🇨🇭|🇩🇰|🇹🇭/g, '').trim())
    const matchAbc = abcFilter === 'ทั้งหมด' || p.abc === abcFilter
    return matchSearch && matchCat && matchOrigin && matchAbc
  })

  const totalValue = filtered.reduce((s, p) => s + p.stock * p.sellPrice, 0)
  const lowCount = filtered.filter(p => getStatus(p.stock, p.minLevel) !== 'ปกติ').length
  const expiringCount = filtered.filter(p => getDaysToExpiry(p.expiryDate) <= 120).length
  const abcCounts = { A: displayProducts.filter(p => p.abc === 'A').length, B: displayProducts.filter(p => p.abc === 'B').length, C: displayProducts.filter(p => p.abc === 'C').length }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, fontFamily: "'Sarabun', sans-serif" }}>

      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>สินค้าคงคลังและ SKU</h1>
        <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>จัดการสินค้าทั้งหมด · ABC Analysis · ติดตามวันหมดอายุ</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {[
          { label: 'SKU ทั้งหมด', value: loading ? '...' : `${displayProducts.length} รายการ`, sub: `กำลังแสดง ${filtered.length} รายการ`, icon: Package, color: '#3b82f6' },
          { label: 'มูลค่าสต็อก — THB', value: `฿${totalValue.toLocaleString()}`, sub: 'ราคาขายรวมทั้งหมด', icon: TrendingUp, color: '#3d6b3f' },
          { label: 'ต้องการดูแล', value: `${lowCount} รายการ`, sub: 'ต่ำ / วิกฤต / หมดสต็อก', icon: AlertTriangle, color: '#e8a838' },
          { label: 'ใกล้หมดอายุ (120 วัน)', value: `${expiringCount} รายการ`, sub: 'ต้องวางแผนหมุนเวียน', icon: Clock, color: '#ef4444' },
        ].map(({ label, value, sub, icon: Icon, color }) => (
          <div key={label} style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: '20px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', letterSpacing: '0.07em', textTransform: 'uppercase' }}>{label}</span>
              <Icon size={18} color={color} />
            </div>
            <p style={{ fontSize: 26, fontWeight: 700, color: '#111827', lineHeight: 1, marginBottom: 6 }}>{value}</p>
            <p style={{ fontSize: 12, color: '#6b7280' }}>{sub}</p>
          </div>
        ))}
      </div>

      {/* ABC Summary */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: '16px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#6b7280', marginBottom: 6 }}>ABC ANALYSIS — PARETO CLASSIFICATION</p>
            <p style={{ fontSize: 11, color: '#9ca3af' }}>A = 80% รายได้ · B = 15% · C = 5%</p>
          </div>
          <div style={{ display: 'flex', gap: 12, marginLeft: 'auto' }}>
            {(['A', 'B', 'C'] as ABCClass[]).map(cls => (
              <button
                key={cls}
                onClick={() => setAbcFilter(abcFilter === cls ? 'ทั้งหมด' : cls)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px',
                  borderRadius: 8, border: `1px solid ${abcFilter === cls ? abcStyle[cls].border : '#e5e7eb'}`,
                  background: abcFilter === cls ? abcStyle[cls].bg : '#fff', cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: 13, fontWeight: 700, color: abcStyle[cls].color }}>Class {cls}</span>
                <span style={{ fontSize: 20, fontWeight: 700, color: abcStyle[cls].color }}>{abcCounts[cls]}</span>
                <span style={{ fontSize: 11, color: '#9ca3af' }}>SKU</span>
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: 12, height: 8, borderRadius: 99, background: '#f3f4f6', overflow: 'hidden', display: 'flex' }}>
          {(['A', 'B', 'C'] as ABCClass[]).map(cls => (
            <div key={cls} style={{ flex: abcCounts[cls], background: cls === 'A' ? '#3d6b3f' : cls === 'B' ? '#3b82f6' : '#d1d5db', transition: 'flex 0.3s' }} />
          ))}
        </div>
      </div>

      {/* Filters + Table */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb' }}>

        {/* Filter Bar */}
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #f3f4f6', display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 220 }}>
            <Search size={14} color="#9ca3af" style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="ค้นหาชื่อสินค้า, SKU..."
              style={{ width: '100%', padding: '8px 12px 8px 32px', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, fontFamily: "'Sarabun', sans-serif", outline: 'none' }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Filter size={14} color="#9ca3af" />
            <select value={category} onChange={e => setCategory(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, fontFamily: "'Sarabun', sans-serif", outline: 'none', background: '#fff' }}>
              {categories.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <select value={origin} onChange={e => setOrigin(e.target.value)} style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: 8, fontSize: 13, fontFamily: "'Sarabun', sans-serif", outline: 'none', background: '#fff' }}>
            {origins.map(o => <option key={o}>{o}</option>)}
          </select>
          <span style={{ fontSize: 12, color: '#9ca3af', marginLeft: 'auto' }}>
            แสดง {filtered.length} จาก {products.length} รายการ
          </span>
        </div>

        {/* Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #f3f4f6', background: '#fafafa' }}>
                {['SKU', 'ชื่อสินค้า', 'หมวดหมู่', 'แหล่งผลิต', 'สต็อก / ขั้นต่ำ', 'ราคาขาย', 'มูลค่าสต็อก', 'ABC', 'สถานะ', 'วันหมดอายุ'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '10px 16px', fontSize: 11, fontWeight: 600, color: '#6b7280', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const status = getStatus(p.stock, p.minLevel)
                const daysLeft = getDaysToExpiry(p.expiryDate)
                const isExpiringSoon = daysLeft <= 120
                return (
                  <tr key={p.sku} style={{ borderBottom: '1px solid #f9fafb' }}>
                    <td style={{ padding: '12px 16px', color: '#6b7280', fontSize: 11, fontFamily: 'monospace', whiteSpace: 'nowrap' }}>{p.sku}</td>
                    <td style={{ padding: '12px 16px', minWidth: 200 }}>
                      <p style={{ color: '#111827', fontWeight: 500, lineHeight: 1.3 }}>{p.nameTh}</p>
                      <p style={{ color: '#9ca3af', fontSize: 11, marginTop: 2 }}>{p.name}</p>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#374151', whiteSpace: 'nowrap' }}>{p.category}</td>
                    <td style={{ padding: '12px 16px', color: '#374151', whiteSpace: 'nowrap', fontSize: 12 }}>{p.origin}</td>
                    <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>
                      <StockBar stock={p.stock} minLevel={p.minLevel} />
                      <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>ขั้นต่ำ: {p.minLevel.toLocaleString()} {p.unit}</p>
                    </td>
                    <td style={{ padding: '12px 16px', color: '#111827', fontWeight: 600, whiteSpace: 'nowrap' }}>฿{p.sellPrice.toLocaleString()}</td>
                    <td style={{ padding: '12px 16px', color: '#374151', whiteSpace: 'nowrap' }}>฿{(p.stock * p.sellPrice).toLocaleString()}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: 12, fontWeight: 700, padding: '3px 10px', borderRadius: 6, background: abcStyle[p.abc].bg, color: abcStyle[p.abc].color, border: `1px solid ${abcStyle[p.abc].border}` }}>
                        {p.abc}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>
                      <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 10px', borderRadius: 99, background: statusStyle[status].bg, color: statusStyle[status].color }}>
                        {status}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>
                      <p style={{ fontSize: 12, color: isExpiringSoon ? '#dc2626' : '#374151', fontWeight: isExpiringSoon ? 600 : 400 }}>
                        {new Date(p.expiryDate).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                      {isExpiringSoon && <p style={{ fontSize: 11, color: '#dc2626', marginTop: 1 }}>⚠ {daysLeft} วัน</p>}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div style={{ padding: '40px 20px', textAlign: 'center', color: '#9ca3af', fontSize: 14 }}>
            ไม่พบสินค้าที่ตรงกับเงื่อนไข
          </div>
        )}
      </div>
    </div>
  )
}
