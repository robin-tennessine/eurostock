import { useState, useEffect } from 'react'
import { ShoppingCart, Users, TrendingUp, Clock } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import api from '../api/client'

const topCustomers = [
  { name: 'Tops Supermarket', type: 'ซูเปอร์มาร์เก็ต', revenue: 1240000, orders: 48, pct: 27 },
  { name: 'Villa Market', type: 'ซูเปอร์มาร์เก็ต', revenue: 980000, orders: 36, pct: 21 },
  { name: 'Marriott Bangkok', type: 'โรงแรม 5 ดาว', revenue: 720000, orders: 28, pct: 16 },
  { name: 'Starbucks Thailand', type: 'คาเฟ่', revenue: 540000, orders: 22, pct: 12 },
  { name: 'Hilton Phuket', type: 'โรงแรม 5 ดาว', revenue: 390000, orders: 18, pct: 8 },
  { name: 'Makro Thailand', type: 'ค้าส่ง', revenue: 310000, orders: 14, pct: 7 },
  { name: 'อื่นๆ', type: '', revenue: 410000, orders: 55, pct: 9 },
]

const pipeline = [
  { status: 'รอยืนยัน', count: 14, value: 284500, color: '#e8a838' },
  { status: 'ยืนยันแล้ว', count: 8, value: 192000, color: '#3b82f6' },
  { status: 'จัดส่งแล้ว', count: 23, value: 548000, color: '#3d6b3f' },
  { status: 'ยกเลิก', count: 2, value: 38000, color: '#ef4444' },
]

const recentOrders = [
  { id: 'ORD-241210-001', customer: 'Tops Supermarket', product: 'Ferrero Rocher × 200 กล่อง', value: 57000, status: 'รอยืนยัน' },
  { id: 'ORD-241210-002', customer: 'Marriott Bangkok', product: 'Président Butter × 50 แพ็ค', value: 9250, status: 'ยืนยันแล้ว' },
  { id: 'ORD-241210-003', customer: 'Starbucks Thailand', product: 'Lotus Biscoff × 500 ซอง', value: 44500, status: 'จัดส่งแล้ว' },
  { id: 'ORD-241209-004', customer: 'Villa Market', product: 'ข้าวหอมมะลิสุรินทร์ × 300 kg', value: 25500, status: 'จัดส่งแล้ว' },
  { id: 'ORD-241209-005', customer: 'Hilton Phuket', product: 'Lindt 70% × 100 แท่ง', value: 19500, status: 'รอยืนยัน' },
]

const alternatives = [
  { outOfStock: 'Ferrero Rocher 24ชิ้น', suggest: 'Lindt Pralines Box', reason: 'ช็อกโกแลตพรีเมียมเหมือนกัน, margin สูงกว่า 6%' },
  { outOfStock: 'Président Butter 200g', suggest: 'Lurpak Butter 200g', reason: 'เนยยุโรปคุณภาพใกล้เคียง, ราคาต่างกัน ฿12' },
]

const statusStyle: Record<string, { bg: string; color: string }> = {
  'รอยืนยัน': { bg: '#fef9c3', color: '#a16207' },
  'ยืนยันแล้ว': { bg: '#dbeafe', color: '#1d4ed8' },
  'จัดส่งแล้ว': { bg: '#dcfce7', color: '#15803d' },
  'ยกเลิก': { bg: '#fee2e2', color: '#b91c1c' },
}

const periodLabel: Record<string, string> = {
  MoM: 'เทียบเดือนก่อน (MoM)',
  YoY: 'เทียบปีที่แล้ว (YoY)',
  DoD: 'เทียบเมื่อวาน (DoD)',
  WoW: 'เทียบสัปดาห์ก่อน (WoW)',
}

function KpiCard({ label, value, sub, badge, badgeColor, period, icon: Icon, accent }: {
  label: string; value: string; sub: string; badge?: string
  badgeColor?: 'green' | 'red' | 'yellow'; period?: 'MoM' | 'YoY' | 'DoD' | 'WoW'
  icon: React.ComponentType<{ size: number; color?: string }>; accent?: string
}) {
  const isGreen = badgeColor === 'green'
  const isYellow = badgeColor === 'yellow'
  const badgeBg = isGreen ? '#dcfce7' : isYellow ? '#fef9c3' : '#fee2e2'
  const badgeText = isGreen ? '#15803d' : isYellow ? '#a16207' : '#b91c1c'

  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', letterSpacing: '0.07em', textTransform: 'uppercase' }}>{label}</span>
        <Icon size={18} color={accent ?? '#9ca3af'} />
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 6 }}>
        <p style={{ fontSize: 28, fontWeight: 700, color: '#111827', lineHeight: 1 }}>{value}</p>
        {badge && (
          <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 99, background: badgeBg, color: badgeText }}>
            {badge}
          </span>
        )}
      </div>
      <p style={{ fontSize: 12, color: '#6b7280' }}>{sub}</p>
      {period && (
        <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 4, borderTop: '1px solid #f3f4f6', paddingTop: 6 }}>
          📅 {periodLabel[period]}
        </p>
      )}
    </div>
  )
}

export default function SalesView() {
  const [summary, setSummary] = useState<{
    total_revenue: number; pending_orders: number; total_orders: number
  } | null>(null)

  useEffect(() => {
    api.get('/api/dashboard/summary').then(r => setSummary(r.data)).catch(() => {})
  }, [])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <KpiCard label="รายได้รวม — THB" value={summary ? `฿${summary.total_revenue.toLocaleString()}` : '...'} sub="จากออร์เดอร์ที่จัดส่งแล้ว" badge="+12%" badgeColor="green" period="MoM" icon={TrendingUp} accent="#3d6b3f" />
        <KpiCard label="ออร์เดอร์รอดำเนินการ" value={summary ? `${summary.pending_orders} รายการ` : '...'} sub="รอยืนยันหรือจัดส่ง" badge="+3" badgeColor="yellow" period="WoW" icon={Clock} accent="#e8a838" />
        <KpiCard label="ออร์เดอร์ทั้งหมด" value={summary ? `${summary.total_orders} รายการ` : '...'} sub="ทุกสถานะในระบบ" badge="+8%" badgeColor="green" period="MoM" icon={ShoppingCart} accent="#3b82f6" />
        <KpiCard label="ลูกค้าทั้งหมด" value="6 ราย" sub="ลูกค้าที่ใช้งานอยู่" badge="+1" badgeColor="green" period="MoM" icon={Users} />
      </div>

      {/* Customer Pareto + Pipeline */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 16 }}>

        {/* Pareto Chart */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>Pareto ลูกค้า — 80/20</h2>
          <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 16 }}>ลูกค้า Top 6 ทำรายได้ 91% ของยอดขายทั้งหมด · หน่วย: บาท (THB) · MoM ธ.ค. 2567</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={topCustomers} margin={{ left: 0, right: 10 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#6b7280', fontFamily: 'Sarabun' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={v => `฿${(v/1000).toFixed(0)}k`} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={48} />
              <Tooltip formatter={(v) => [`฿${Number(v).toLocaleString()} บาท (THB)`, 'รายได้']} contentStyle={{ fontSize: 12, fontFamily: 'Sarabun' }} />
              <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                {topCustomers.map((_, i) => (
                  <Cell key={i} fill={i < 3 ? '#3d6b3f' : i < 6 ? '#82c785' : '#d1d5db'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pipeline */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>Pipeline คำสั่งซื้อ</h2>
          <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 16 }}>สถานะออร์เดอร์ทั้งหมดเดือนนี้</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {pipeline.map(p => (
              <div key={p.status}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 13 }}>
                  <span style={{ color: '#374151', fontWeight: 500 }}>{p.status}</span>
                  <span style={{ color: '#6b7280' }}>{p.count} รายการ · ฿{p.value.toLocaleString()}</span>
                </div>
                <div style={{ background: '#f3f4f6', borderRadius: 99, height: 8 }}>
                  <div style={{ background: p.color, borderRadius: 99, height: 8, width: `${(p.count / 47) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: '1px solid #f3f4f6', display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#6b7280' }}>
            <span>รวมทั้งหมด: 47 รายการ</span>
            <span style={{ color: '#3d6b3f', fontWeight: 600 }}>฿1,062,500</span>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb' }}>
        <div style={{ padding: '16px 24px', borderBottom: '1px solid #f3f4f6' }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>ออร์เดอร์ล่าสุด</h2>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
              {['เลขที่ออร์เดอร์', 'ลูกค้า', 'สินค้า', 'มูลค่า', 'สถานะ'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '10px 20px', fontSize: 11, fontWeight: 600, color: '#6b7280' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recentOrders.map(o => (
              <tr key={o.id} style={{ borderBottom: '1px solid #f9fafb' }}>
                <td style={{ padding: '12px 20px', color: '#6b7280', fontSize: 12 }}>{o.id}</td>
                <td style={{ padding: '12px 20px', color: '#111827', fontWeight: 500 }}>{o.customer}</td>
                <td style={{ padding: '12px 20px', color: '#374151' }}>{o.product}</td>
                <td style={{ padding: '12px 20px', color: '#111827', fontWeight: 600 }}>฿{o.value.toLocaleString()}</td>
                <td style={{ padding: '12px 20px' }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 10px', borderRadius: 99, background: statusStyle[o.status]?.bg, color: statusStyle[o.status]?.color }}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Product Alternatives */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>💡 แนะนำสินค้าทดแทน</h2>
        <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 16 }}>สินค้าหมดสต็อก — แนะนำลูกค้าให้ซื้อสินค้าทดแทนแทน</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {alternatives.map(a => (
            <div key={a.outOfStock} style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#f9fafb', borderRadius: 10, padding: '12px 16px' }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 12, color: '#dc2626', fontWeight: 600 }}>❌ {a.outOfStock}</span>
              </div>
              <span style={{ fontSize: 18, color: '#9ca3af' }}>→</span>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: 12, color: '#15803d', fontWeight: 600 }}>✅ {a.suggest}</span>
              </div>
              <div style={{ flex: 2 }}>
                <span style={{ fontSize: 12, color: '#6b7280' }}>{a.reason}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
