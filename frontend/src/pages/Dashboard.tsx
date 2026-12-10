import type { ComponentType } from 'react'
import { AlertTriangle, Package, Euro, Calendar, Download, Plus, Clock } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const salesData = [
  { date: '11 พ.ย.', current: 28000, prior: 24000 },
  { date: '14 พ.ย.', current: 32000, prior: 27000 },
  { date: '18 พ.ย.', current: 29000, prior: 31000 },
  { date: '21 พ.ย.', current: 41000, prior: 28000 },
  { date: '25 พ.ย.', current: 38000, prior: 33000 },
  { date: '28 พ.ย.', current: 45000, prior: 36000 },
  { date: '2 ธ.ค.', current: 52000, prior: 40000 },
  { date: '4 ธ.ค.', current: 58420, prior: 42000 },
  { date: '7 ธ.ค.', current: 61000, prior: 44000 },
  { date: '10 ธ.ค.', current: 59000, prior: 43000 },
]

const priorityReorders = [
  { name: 'Charentes-Poitou Butter', origin: 'FRA', stock: 'เหลือ 48 ลัง', urgency: 'เหลือ 2 วัน', color: '#ef4444' },
  { name: 'Burrata Pugliese DOP', origin: 'ITA', stock: 'เหลือ 34 ถาด', urgency: 'เหลือ 2 วัน', color: '#ef4444' },
  { name: 'Saffron La Mancha 50g', origin: 'ESP', stock: 'เหลือ 19 กระป๋อง', urgency: 'เหลือ 4 วัน', color: '#f97316' },
  { name: 'Aged Gouda 18m Wheel', origin: 'NLD', stock: 'เหลือ 76 ล้อ', urgency: 'เหลือ 6 วัน', color: '#eab308' },
]

const topProducts = [
  { name: 'Parmigiano Reggiano DOP 24m', sku: 'SKU-IT-4012', origin: 'ITA', country: 'อิตาลี', category: 'ชีสบ่ม', sold: '1,420 ล้อ', stock: '310 ล้อ', revenue: '€142,800', status: 'มีสินค้า' },
  { name: 'Jamón Ibérico de Bellota', sku: 'SKU-ES-1184', origin: 'ESP', country: 'สเปน', category: 'เนื้อสัตว์แปรรูป', sold: '680 ขา', stock: '94 ขา', revenue: '€118,450', status: 'มีสินค้า' },
  { name: 'Kalamata Extra Virgin Olive Oil 5L', sku: 'SKU-GR-2091', origin: 'GRC', country: 'กรีซ', category: 'น้ำมันและเครื่องปรุง', sold: '3,840 กระป๋อง', stock: '620 กระป๋อง', revenue: '€96,000', status: 'มีสินค้า' },
  { name: 'Charentes-Poitou AOP Butter 250g', sku: 'SKU-FR-3305', origin: 'FRA', country: 'ฝรั่งเศส', category: 'ผลิตภัณฑ์นมแช่เย็น', sold: '8,920 ลัง', stock: '48 ลัง', revenue: '€89,200', status: 'วิกฤต' },
  { name: 'Aged Gouda Noord-Holland 18m', sku: 'SKU-NL-5510', origin: 'NLD', country: 'เนเธอร์แลนด์', category: 'ชีสบ่ม', sold: '1,150 ล้อ', stock: '76 ล้อ', revenue: '€74,750', status: 'สต็อกต่ำ' },
  { name: 'San Marzano DOP Tomatoes 2.5kg', sku: 'SKU-IT-4088', origin: 'ITA', country: 'อิตาลี', category: 'ผลิตภัณฑ์แปรรูป', sold: '5,200 ลัง', stock: '1,140 ลัง', revenue: '€67,600', status: 'มีสินค้า' },
  { name: 'Bavarian Smoked Weisswurst Pack', sku: 'SKU-DE-6120', origin: 'DEU', country: 'เยอรมนี', category: 'เนื้อสัตว์แช่เย็น', sold: '2,490 ถาด', stock: '410 ถาด', revenue: '€54,780', status: 'มีสินค้า' },
]

const statusStyle: Record<string, { bg: string; color: string; dot: string }> = {
  'มีสินค้า': { bg: '#f0fdf4', color: '#15803d', dot: '#22c55e' },
  'วิกฤต':    { bg: '#fef2f2', color: '#b91c1c', dot: '#ef4444' },
  'สต็อกต่ำ': { bg: '#fefce8', color: '#a16207', dot: '#eab308' },
}

const stockColor: Record<string, string> = {
  'มีสินค้า': '#111827',
  'วิกฤต':    '#dc2626',
  'สต็อกต่ำ': '#ca8a04',
}

function Badge({ text, bg, color }: { text: string; bg: string; color: string }) {
  return (
    <span style={{ background: bg, color, fontSize: 12, fontWeight: 600, padding: '2px 10px', borderRadius: 99, whiteSpace: 'nowrap' }}>
      {text}
    </span>
  )
}

function StatusBadge({ status }: { status: string }) {
  const s = statusStyle[status] ?? statusStyle['มีสินค้า']
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: s.bg, color: s.color, fontSize: 12, fontWeight: 500, padding: '3px 10px', borderRadius: 99 }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: s.dot }} />
      {status}
    </span>
  )
}

function KpiCard({ label, value, sub, badge, badgeStyle, icon: Icon }: {
  label: string; value: string; sub: string; badge?: string
  badgeStyle?: { bg: string; color: string }
  icon: ComponentType<{ size: number; color?: string }>
}) {
  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>
        <Icon size={20} color="#9ca3af" />
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginBottom: 8 }}>
        <span style={{ fontSize: 36, fontWeight: 700, color: '#111827', lineHeight: 1 }}>{value}</span>
        {badge && badgeStyle && <Badge text={badge} bg={badgeStyle.bg} color={badgeStyle.color} />}
      </div>
      <p style={{ fontSize: 13, color: '#6b7280' }}>{sub}</p>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', fontFamily: "'Sarabun', sans-serif" }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>ภาพรวมสต็อกและการค้า</h1>
          <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>
            สุขภาพสินค้าคงคลังและประสิทธิภาพขายส่ง 30 วัน ใน 14 ศูนย์กระจายสินค้ายุโรป
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexShrink: 0 }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', border: '1px solid #d1d5db', borderRadius: 8, background: '#fff', fontSize: 13, color: '#374151', cursor: 'pointer' }}>
            <Calendar size={14} /> 11 พ.ย. – 10 ธ.ค. 2569
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', border: '1px solid #d1d5db', borderRadius: 8, background: '#fff', fontSize: 13, color: '#374151', cursor: 'pointer' }}>
            <Download size={14} /> ส่งออกรายการ
          </button>
          <button style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: '#2d4a2f', borderRadius: 8, border: 'none', fontSize: 13, color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
            <Plus size={14} /> คำสั่งซื้อใหม่
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, marginBottom: 20 }}>
        <KpiCard label="สินค้าทั้งหมด" value="1,842" sub="SKU ที่ใช้งานใน 14 ศูนย์กระจาย EU" badge="+4.2%" badgeStyle={{ bg: '#dcfce7', color: '#15803d' }} icon={Package} />
        <KpiCard label="แจ้งเตือนสต็อกต่ำ" value="27" sub="รายการต่ำกว่าบัฟเฟอร์ห่วงโซ่เย็น 7 วัน" badge="9 วิกฤต" badgeStyle={{ bg: '#fee2e2', color: '#b91c1c' }} icon={AlertTriangle} />
        <KpiCard label="รายได้ (30 วัน)" value="€1,284,920" sub="ปริมาณขายส่งสุทธิที่ออกใบแจ้งหนี้" badge="+8.4%" badgeStyle={{ bg: '#dcfce7', color: '#15803d' }} icon={Euro} />
      </div>

      {/* Chart + Priority */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 20 }}>

        {/* Sales Chart */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <div>
              <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>แนวโน้มยอดขาย — 30 วันล่าสุด</h2>
              <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>รายได้ขายส่งรายวันในสกุลเงิน EUR</p>
            </div>
            <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#6b7280', alignItems: 'center' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ display: 'inline-block', width: 20, borderTop: '2px solid #2d4a2f' }} /> ปัจจุบัน
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ display: 'inline-block', width: 20, borderTop: '2px dashed #d1d5db' }} /> ก่อนหน้า
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={salesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'Sarabun' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `€${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={48} />
              <Tooltip
                formatter={v => [`€${Number(v).toLocaleString()}`, '']}
                contentStyle={{ borderRadius: 8, border: '1px solid #e5e7eb', fontSize: 12, fontFamily: 'Sarabun' }}
              />
              <Line type="monotone" dataKey="current" stroke="#2d4a2f" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="prior" stroke="#d1d5db" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Reorders */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>สั่งซื้อเพิ่มเร่งด่วน</h2>
            <span style={{ background: '#e8a838', color: '#000', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99 }}>27</span>
          </div>
          <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 16 }}>ต่ำกว่าบัฟเฟอร์ห่วงโซ่เย็น 7 วัน</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {priorityReorders.map(item => (
              <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 500, color: '#111827', lineHeight: 1.3 }}>{item.name}</p>
                  <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>{item.origin} · {item.stock}</p>
                </div>
                <span style={{ background: item.color, color: '#fff', fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 99, whiteSpace: 'nowrap', flexShrink: 0 }}>
                  {item.urgency}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 12, color: '#6b7280' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={12} /> จัดส่งครั้งถัดไป: 06:00 CET
            </span>
            <button style={{ color: '#2d4a2f', fontWeight: 600, background: 'none', border: 'none', cursor: 'pointer', fontSize: 12 }}>
              ดูทั้งหมด 27
            </button>
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>สินค้าขายดีตามประเทศต้นกำเนิด</h2>
            <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>จัดอันดับตามรายได้ขายส่ง 30 วัน ในศูนย์ต้นกำเนิด EU</p>
          </div>
          <span style={{ fontSize: 12, color: '#9ca3af' }}>แสดง 7 SKU อันดับสูงสุด</span>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                {['สินค้า', 'ประเทศต้นกำเนิด', 'หมวดหมู่', 'หน่วยที่ขาย (30 วัน)', 'สต็อกคงเหลือ', 'รายได้ (30 วัน)', 'สถานะ'].map(h => (
                  <th key={h} style={{ textAlign: h === 'สินค้า' || h === 'ประเทศต้นกำเนิด' || h === 'หมวดหมู่' || h === 'สถานะ' ? 'left' : 'right', padding: '10px 16px', fontSize: 11, fontWeight: 600, color: '#6b7280', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f9fafb' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <p style={{ fontWeight: 500, color: '#111827' }}>{p.name}</p>
                    <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>{p.sku}</p>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#6b7280', background: '#f3f4f6', padding: '1px 6px', borderRadius: 4 }}>{p.origin}</span>
                      <span style={{ color: '#374151' }}>{p.country}</span>
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#4b5563' }}>{p.category}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'right', color: '#111827', fontWeight: 500 }}>{p.sold}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'right', fontWeight: 500, color: stockColor[p.status] }}>{p.stock}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'right', fontWeight: 600, color: '#111827' }}>{p.revenue}</td>
                  <td style={{ padding: '14px 16px' }}><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
