import { useState, useEffect } from 'react'
import { Package, TrendingUp, AlertTriangle, Clock } from 'lucide-react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, Legend, PieChart, Pie
} from 'recharts'
import api from '../api/client'

// Sales + 30-day forecast (moving average trend)
const salesAndForecast = [
  { date: '1 ต.ค.', actual: 182000 },
  { date: '8 ต.ค.', actual: 195000 },
  { date: '15 ต.ค.', actual: 210000 },
  { date: '22 ต.ค.', actual: 198000 },
  { date: '29 ต.ค.', actual: 225000 },
  { date: '5 พ.ย.', actual: 241000 },
  { date: '12 พ.ย.', actual: 258000 },
  { date: '19 พ.ย.', actual: 272000 },
  { date: '26 พ.ย.', actual: 289000 },
  { date: '3 ธ.ค.', actual: 310000 },
  { date: '10 ธ.ค.', actual: 328000 },
  { date: '17 ธ.ค.', forecast: 345000 },
  { date: '24 ธ.ค.', forecast: 398000 }, // คริสต์มาส spike
  { date: '31 ธ.ค.', forecast: 412000 }, // ปีใหม่ spike
  { date: '7 ม.ค.', forecast: 318000 },
]

// EU vs Thai revenue split
const categoryRevenue = [
  { name: 'ช็อกโกแลต EU', value: 1240000, color: '#3d6b3f' },
  { name: 'นม/เนย EU', value: 680000, color: '#5a9e5e' },
  { name: 'เครื่องดื่ม EU', value: 420000, color: '#82c785' },
  { name: 'ข้าว/ธัญพืช ไทย', value: 580000, color: '#e8a838' },
  { name: 'กาแฟ/ชา ไทย', value: 390000, color: '#f0c060' },
  { name: 'อื่นๆ ไทย', value: 280000, color: '#f7dd99' },
]

// ABC Analysis — top products
const abcProducts = [
  { name: 'Ferrero Rocher', origin: 'ITA 🇮🇹', revenue: 842000, class: 'A', margin: 32 },
  { name: 'Nutella 400g', origin: 'ITA 🇮🇹', revenue: 710000, class: 'A', margin: 28 },
  { name: 'Lotus Biscoff', origin: 'BEL 🇧🇪', revenue: 598000, class: 'A', margin: 35 },
  { name: 'ข้าวหอมมะลิสุรินทร์', origin: 'THA 🇹🇭', revenue: 540000, class: 'A', margin: 42 },
  { name: 'Kinder Bueno', origin: 'ITA 🇮🇹', revenue: 480000, class: 'A', margin: 29 },
  { name: 'กาแฟดอยช้าง', origin: 'THA 🇹🇭', revenue: 390000, class: 'B', margin: 44 },
  { name: 'Président Butter', origin: 'FRA 🇫🇷', revenue: 320000, class: 'B', margin: 25 },
  { name: 'Lindt 70%', origin: 'CHE 🇨🇭', revenue: 285000, class: 'B', margin: 38 },
  { name: 'San Pellegrino', origin: 'ITA 🇮🇹', revenue: 210000, class: 'B', margin: 22 },
  { name: 'Haribo Gold Bears', origin: 'DEU 🇩🇪', revenue: 180000, class: 'C', margin: 20 },
]

const classColor: Record<string, { bg: string; color: string }> = {
  A: { bg: '#dcfce7', color: '#15803d' },
  B: { bg: '#fef9c3', color: '#a16207' },
  C: { bg: '#fee2e2', color: '#b91c1c' },
}

const criticalStock = [
  { name: 'Ferrero Rocher 24ชิ้น', stock: 48, days: 2, unit: 'กล่อง' },
  { name: 'Président Butter 200g', stock: 31, days: 3, unit: 'แพ็ค' },
  { name: 'Lindt Excellence 70%', stock: 19, days: 4, unit: 'แท่ง' },
  { name: 'กาแฟดอยช้าง 250g', stock: 62, days: 5, unit: 'ถุง' },
]

const periodLabel: Record<string, string> = {
  MoM: 'เทียบเดือนก่อน (MoM)',
  YoY: 'เทียบปีที่แล้ว (YoY)',
  DoD: 'เทียบเมื่อวาน (DoD)',
  WoW: 'เทียบสัปดาห์ก่อน (WoW)',
}

function KpiCard({ label, value, sub, badge, badgeColor, period, icon: Icon }: {
  label: string; value: string; sub: string; badge?: string
  badgeColor?: 'green' | 'red' | 'yellow'; period?: 'MoM' | 'YoY' | 'DoD' | 'WoW'
  icon: React.ComponentType<{ size: number; color?: string }>
}) {
  const isGreen = badgeColor === 'green'
  const isYellow = badgeColor === 'yellow'
  const badgeBg = isGreen ? '#dcfce7' : isYellow ? '#fef9c3' : '#fee2e2'
  const badgeText = isGreen ? '#15803d' : isYellow ? '#a16207' : '#b91c1c'

  return (
    <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 600, color: '#6b7280', letterSpacing: '0.07em', textTransform: 'uppercase' }}>{label}</span>
        <Icon size={18} color="#9ca3af" />
      </div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, marginBottom: 6 }}>
        <span style={{ fontSize: 28, fontWeight: 700, color: '#111827', lineHeight: 1 }}>{value}</span>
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

const thbFormat = (v: number) => `฿${(v / 1000).toFixed(0)}k`

export default function ManagementView() {
  const [summary, setSummary] = useState<{
    total_revenue: number
    low_stock_count: number
    total_orders: number
    pending_orders: number
    total_products: number
  } | null>(null)

  useEffect(() => {
    api.get('/api/dashboard/summary').then(r => setSummary(r.data)).catch(() => {})
  }, [])

  const revenue = summary ? `฿${summary.total_revenue.toLocaleString()}` : '...'
  const lowStock = summary ? `${summary.low_stock_count} รายการ` : '...'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        <KpiCard label="รายได้รวม — THB" value={revenue} sub="ยอดขายจากออร์เดอร์ที่จัดส่งแล้ว" badge="+12.4%" badgeColor="green" period="MoM" icon={TrendingUp} />
        <KpiCard label="กำไรขั้นต้น" value="32.6%" sub="EU เฉลี่ย 29% · ไทย เฉลี่ย 42%" badge="+1.8pp" badgeColor="green" period="MoM" icon={TrendingUp} />
        <KpiCard label="สต็อกวิกฤต" value={lowStock} sub="สินค้าต่ำกว่าขั้นต่ำ" badge="▲4 รายการ" badgeColor="red" period="WoW" icon={AlertTriangle} />
        <KpiCard label="วันสต็อกคงเหลือ (DSI)" value="18 วัน" sub="เป้าหมาย 21 วัน · ต่ำกว่าเกณฑ์" badge="▼3 วัน" badgeColor="red" period="WoW" icon={Clock} />
      </div>

      {/* Forecast Chart + Pie */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>แนวโน้มยอดขาย + พยากรณ์ 30 วัน</h2>
                <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>หน่วย: บาท (THB) · รายสัปดาห์ · ต.ค. – ม.ค. 2567/68</p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, alignItems: 'flex-end', fontSize: 11, color: '#6b7280' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ display: 'inline-block', width: 20, borderTop: '2.5px solid #2d4a2f' }} /> ยอดขายจริง
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ display: 'inline-block', width: 20, borderTop: '2px dashed #e8a838' }} /> พยากรณ์ (Moving Avg)
                </span>
              </div>
            </div>
            <div style={{ marginTop: 8, padding: '6px 10px', background: '#fef9c3', borderRadius: 6, fontSize: 11, color: '#a16207' }}>
              📅 ข้อมูลจริง: 1 ต.ค. – 10 ธ.ค. 2567 &nbsp;|&nbsp; พยากรณ์: 17 ธ.ค. 2567 – 7 ม.ค. 2568 &nbsp;|&nbsp; คาดการณ์จาก Moving Average 4 สัปดาห์ · ปรับด้วย Seasonal Index ช่วงคริสต์มาส-ปีใหม่
            </div>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <LineChart data={salesAndForecast} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9ca3af', fontFamily: 'Sarabun' }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={thbFormat} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} width={52} />
              <Tooltip
                formatter={(v, name) => [`฿${Number(v).toLocaleString()} บาท`, name === 'actual' ? 'ยอดขายจริง' : 'พยากรณ์']}
                labelFormatter={label => `📅 สัปดาห์ ${label}`}
                contentStyle={{ borderRadius: 8, fontSize: 12, fontFamily: 'Sarabun' }}
              />
              <Line type="monotone" dataKey="actual" stroke="#2d4a2f" strokeWidth={2.5} dot={false} name="ยอดขายจริง" connectNulls={false} />
              <Line type="monotone" dataKey="forecast" stroke="#e8a838" strokeWidth={2} strokeDasharray="5 4" dot={false} name="พยากรณ์" connectNulls={false} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'Sarabun' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Split */}
        <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
          <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>สัดส่วนรายได้ — THB</h2>
          <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>EU vs ไทย · เดือน ธ.ค. 2567 (MoM)</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryRevenue} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} paddingAngle={2}>
                {categoryRevenue.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={v => `฿${Number(v).toLocaleString()} บาท (THB)`} contentStyle={{ fontSize: 12, fontFamily: 'Sarabun' }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 8 }}>
            {categoryRevenue.map(c => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: c.color, flexShrink: 0 }} />
                <span style={{ color: '#374151', flex: 1 }}>{c.name}</span>
                <span style={{ color: '#6b7280', fontWeight: 500 }}>฿{(c.value / 1000).toFixed(0)}k</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ABC Analysis */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>ABC Analysis — สินค้าที่ทำรายได้ (THB)</h2>
            <p style={{ fontSize: 12, color: '#6b7280', marginTop: 2 }}>หน่วย: บาท (THB) · ช่วง MoM ธ.ค. 2567 · A = 80% รายได้ · B = 15% · C = 5%</p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['A', 'B', 'C'].map(c => (
              <span key={c} style={{ fontSize: 12, fontWeight: 600, padding: '2px 10px', borderRadius: 99, background: classColor[c].bg, color: classColor[c].color }}>
                Class {c}
              </span>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={abcProducts} layout="vertical" margin={{ left: 10, right: 20 }}>
              <XAxis type="number" tickFormatter={v => `฿${(v/1000).toFixed(0)}k`} tick={{ fontSize: 10, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#374151', fontFamily: 'Sarabun' }} axisLine={false} tickLine={false} width={130} />
              <Tooltip formatter={v => [`฿${Number(v).toLocaleString()} บาท (THB)`, 'รายได้ MoM']} contentStyle={{ fontSize: 12, fontFamily: 'Sarabun' }} />
              <Bar dataKey="revenue" radius={[0, 4, 4, 0]}>
                {abcProducts.map((p, i) => (
                  <Cell key={i} fill={p.class === 'A' ? '#3d6b3f' : p.class === 'B' ? '#e8a838' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <table style={{ fontSize: 13, width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #f3f4f6' }}>
                {['สินค้า', 'ต้นกำเนิด', 'รายได้', 'Margin', 'Class'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '6px 8px', fontSize: 11, color: '#6b7280', fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {abcProducts.map((p, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #f9fafb' }}>
                  <td style={{ padding: '6px 8px', color: '#111827', fontWeight: 500, fontSize: 12 }}>{p.name}</td>
                  <td style={{ padding: '6px 8px', color: '#6b7280', fontSize: 11 }}>{p.origin}</td>
                  <td style={{ padding: '6px 8px', color: '#111827', fontSize: 12 }}>฿{(p.revenue/1000).toFixed(0)}k</td>
                  <td style={{ padding: '6px 8px', color: p.margin >= 35 ? '#15803d' : '#374151', fontSize: 12 }}>{p.margin}%</td>
                  <td style={{ padding: '6px 8px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '1px 8px', borderRadius: 99, background: classColor[p.class].bg, color: classColor[p.class].color }}>
                      {p.class}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Critical Stock */}
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e5e7eb', padding: 24 }}>
        <h2 style={{ fontSize: 15, fontWeight: 600, color: '#111827', marginBottom: 4 }}>สต็อกวิกฤต — ต้องสั่งซื้อเร่งด่วน</h2>
        <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 16 }}>สินค้าที่คาดว่าจะหมดภายใน 7 วัน จากอัตราการขายปัจจุบัน</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
          {criticalStock.map(item => (
            <div key={item.name} style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 10, padding: 16 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#111827', marginBottom: 6 }}>{item.name}</p>
              <p style={{ fontSize: 24, fontWeight: 700, color: '#dc2626' }}>{item.stock} <span style={{ fontSize: 13, fontWeight: 400 }}>{item.unit}</span></p>
              <p style={{ fontSize: 12, color: '#ef4444', marginTop: 4 }}>เหลือประมาณ {item.days} วัน</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
