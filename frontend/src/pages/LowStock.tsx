import { AlertTriangle, XCircle, Clock, CheckCircle, TrendingDown, Truck } from 'lucide-react'

type Severity = 'หมดสต็อก' | 'วิกฤต' | 'ต่ำ'

interface Alert {
  sku: string
  name: string
  nameTh: string
  category: string
  origin: string
  stock: number
  minLevel: number
  reorderQty: number
  leadTimeDays: number
  supplier: string
  lastOrdered: string
  avgDailyUsage: number
  abc: 'A' | 'B' | 'C'
  severity: Severity
}

const alerts: Alert[] = [
  {
    sku: 'EU-CH-011', name: 'Lindt Pralines Box 16pc', nameTh: 'ลินดท์ ช็อกโกแลตพราลีน 16 ชิ้น',
    category: 'ช็อกโกแลต', origin: '🇨🇭 สวิตเซอร์แลนด์',
    stock: 0, minLevel: 50, reorderQty: 150, leadTimeDays: 42,
    supplier: 'Lindt & Sprüngli AG', lastOrdered: '2024-10-15', avgDailyUsage: 3.2,
    abc: 'B', severity: 'หมดสต็อก',
  },
  {
    sku: 'EU-FR-006', name: 'Président Butter 200g', nameTh: 'เพรซิดองต์ เนย 200g',
    category: 'เนยและนม', origin: '🇫🇷 ฝรั่งเศส',
    stock: 85, minLevel: 80, reorderQty: 300, leadTimeDays: 35,
    supplier: 'Lactalis International', lastOrdered: '2024-11-20', avgDailyUsage: 8.5,
    abc: 'B', severity: 'ต่ำ',
  },
  {
    sku: 'EU-DE-008', name: 'Haribo Goldbären 200g', nameTh: 'ฮาริโบ้ กัมมี่แบร์ 200g',
    category: 'ขนมหวาน', origin: '🇩🇪 เยอรมนี',
    stock: 42, minLevel: 100, reorderQty: 400, leadTimeDays: 38,
    supplier: 'Haribo GmbH & Co. KG', lastOrdered: '2024-11-05', avgDailyUsage: 12.1,
    abc: 'B', severity: 'วิกฤต',
  },
  {
    sku: 'EU-DK-012', name: 'Lurpak Butter 200g', nameTh: 'เลอร์แพ็ค เนย 200g',
    category: 'เนยและนม', origin: '🇩🇰 เดนมาร์ก',
    stock: 55, minLevel: 60, reorderQty: 200, leadTimeDays: 40,
    supplier: 'Arla Foods', lastOrdered: '2024-11-18', avgDailyUsage: 4.8,
    abc: 'C', severity: 'ต่ำ',
  },
  {
    sku: 'EU-FR-001-B', name: 'Ferrero Rocher T30', nameTh: 'เฟอร์เรโร โรเชร์ 30 ชิ้น',
    category: 'ช็อกโกแลต', origin: '🇮🇹 อิตาลี',
    stock: 18, minLevel: 60, reorderQty: 200, leadTimeDays: 42,
    supplier: 'Ferrero SpA', lastOrdered: '2024-10-28', avgDailyUsage: 6.4,
    abc: 'A', severity: 'วิกฤต',
  },
  {
    sku: 'EU-IT-009-S', name: 'San Pellegrino 330ml (can)', nameTh: 'ซาน เปลเลกรีโน่ กระป๋อง 330ml',
    category: 'เครื่องดื่ม', origin: '🇮🇹 อิตาลี',
    stock: 72, minLevel: 150, reorderQty: 500, leadTimeDays: 35,
    supplier: 'Nestlé Waters Italia', lastOrdered: '2024-11-10', avgDailyUsage: 18.3,
    abc: 'B', severity: 'วิกฤต',
  },
  {
    sku: 'TH-DC-010-W', name: 'Doi Chang Whole Bean 250g', nameTh: 'กาแฟดอยช้างเมล็ดทั้งเม็ด 250g',
    category: 'กาแฟ', origin: '🇹🇭 ไทย (เชียงราย)',
    stock: 38, minLevel: 60, reorderQty: 180, leadTimeDays: 7,
    supplier: 'ดอยช้าง คอฟฟี่ ออริจินัล จำกัด', lastOrdered: '2024-12-01', avgDailyUsage: 5.1,
    abc: 'B', severity: 'ต่ำ',
  },
  {
    sku: 'EU-BE-003-M', name: 'Lotus Biscoff 50-pack', nameTh: 'โลตัส บิสกอฟ ซองมินิ 50 ซอง',
    category: 'บิสกิต', origin: '🇧🇪 เบลเยียม',
    stock: 110, minLevel: 150, reorderQty: 600, leadTimeDays: 38,
    supplier: 'Lotus Bakeries NV', lastOrdered: '2024-11-22', avgDailyUsage: 22.5,
    abc: 'A', severity: 'ต่ำ',
  },
]

const severityOrder: Severity[] = ['หมดสต็อก', 'วิกฤต', 'ต่ำ']
const sortedAlerts = [...alerts].sort(
  (a, b) => severityOrder.indexOf(a.severity) - severityOrder.indexOf(b.severity)
    || (b.abc < a.abc ? 1 : -1)
)

const severityStyle: Record<Severity, { bg: string; color: string; border: string; icon: React.ComponentType<{ size: number; color?: string }> }> = {
  'หมดสต็อก': { bg: '#fee2e2', color: '#b91c1c', border: '#fca5a5', icon: XCircle },
  'วิกฤต':    { bg: '#fff7ed', color: '#c2410c', border: '#fdba74', icon: AlertTriangle },
  'ต่ำ':      { bg: '#fef9c3', color: '#a16207', border: '#fde047', icon: TrendingDown },
}

const abcStyle: Record<string, { bg: string; color: string }> = {
  A: { bg: '#dcfce7', color: '#15803d' },
  B: { bg: '#dbeafe', color: '#1d4ed8' },
  C: { bg: '#f3f4f6', color: '#6b7280' },
}

function daysOfStock(stock: number, avgDailyUsage: number) {
  if (avgDailyUsage === 0) return '∞'
  const days = Math.floor(stock / avgDailyUsage)
  return days <= 0 ? '0 วัน' : `${days} วัน`
}

function urgencyLabel(stock: number, avgDailyUsage: number, leadTimeDays: number) {
  const dos = avgDailyUsage > 0 ? stock / avgDailyUsage : 999
  if (stock === 0) return { label: 'สั่งด่วนทันที', color: '#b91c1c' }
  if (dos < leadTimeDays) return { label: `ต้องสั่งวันนี้`, color: '#c2410c' }
  if (dos < leadTimeDays * 1.3) return { label: 'ควรสั่งเร็วๆ นี้', color: '#a16207' }
  return { label: 'ติดตาม', color: '#6b7280' }
}

export default function LowStock() {
  const outCount   = sortedAlerts.filter(a => a.severity === 'หมดสต็อก').length
  const critCount  = sortedAlerts.filter(a => a.severity === 'วิกฤต').length
  const lowCount   = sortedAlerts.filter(a => a.severity === 'ต่ำ').length
  const totalReorderValue = sortedAlerts.reduce((s, a) => s + a.reorderQty * 150, 0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, fontFamily: "'Sarabun', sans-serif" }}>

      {/* Header */}
      <div>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>แจ้งเตือนสต็อกต่ำ</h1>
        <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>
          อัปเดต 10 ธ.ค. 2567 · จัดลำดับตามความเร่งด่วน + ABC Class
        </p>
      </div>

      {/* Summary KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
        {[
          { label: 'หมดสต็อก', value: outCount, unit: 'รายการ', color: '#b91c1c', bg: '#fee2e2', Icon: XCircle },
          { label: 'ระดับวิกฤต', value: critCount, unit: 'รายการ', color: '#c2410c', bg: '#fff7ed', Icon: AlertTriangle },
          { label: 'ระดับต่ำ', value: lowCount, unit: 'รายการ', color: '#a16207', bg: '#fef9c3', Icon: TrendingDown },
          { label: 'ประมาณค่าสั่งซื้อ', value: `฿${totalReorderValue.toLocaleString()}`, unit: 'รวมทุกรายการ', color: '#1d4ed8', bg: '#dbeafe', Icon: Truck },
        ].map(({ label, value, unit, color, bg, Icon }) => (
          <div key={label} style={{ background: bg, borderRadius: 12, border: `1px solid ${bg}`, padding: '20px 24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color, letterSpacing: '0.07em', textTransform: 'uppercase' }}>{label}</span>
              <Icon size={18} color={color} />
            </div>
            <p style={{ fontSize: 28, fontWeight: 700, color, lineHeight: 1, marginBottom: 4 }}>{value}</p>
            <p style={{ fontSize: 12, color }}>{unit}</p>
          </div>
        ))}
      </div>

      {/* Alert Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {sortedAlerts.map(a => {
          const { bg, color, border, icon: SeverityIcon } = severityStyle[a.severity]
          const urgency = urgencyLabel(a.stock, a.avgDailyUsage, a.leadTimeDays)
          const stockPct = Math.min((a.stock / a.minLevel) * 100, 100)

          return (
            <div key={a.sku} style={{ background: '#fff', borderRadius: 12, border: `1px solid ${border}`, overflow: 'hidden' }}>
              {/* Severity stripe */}
              <div style={{ height: 4, background: color }} />

              <div style={{ padding: '16px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>

                  {/* Severity badge + icon */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 72 }}>
                    <div style={{ background: bg, border: `1px solid ${border}`, borderRadius: 10, padding: '8px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                      <SeverityIcon size={20} color={color} />
                      <span style={{ fontSize: 11, fontWeight: 700, color }}>{a.severity}</span>
                    </div>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '2px 8px', borderRadius: 6, background: abcStyle[a.abc].bg, color: abcStyle[a.abc].color }}>
                      Class {a.abc}
                    </span>
                  </div>

                  {/* Product info */}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                      <p style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>{a.nameTh}</p>
                      <span style={{ fontSize: 11, color: '#9ca3af' }}>{a.name}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 16, fontSize: 12, color: '#6b7280', marginBottom: 10, flexWrap: 'wrap' }}>
                      <span>{a.sku}</span>
                      <span>{a.category}</span>
                      <span>{a.origin}</span>
                      <span>Supplier: {a.supplier}</span>
                    </div>

                    {/* Stock bar */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <div style={{ background: '#f3f4f6', borderRadius: 99, height: 8, flex: 1, overflow: 'hidden' }}>
                        <div style={{ background: color, borderRadius: 99, height: 8, width: `${stockPct}%`, transition: 'width 0.3s' }} />
                      </div>
                      <span style={{ fontSize: 12, fontWeight: 600, color, minWidth: 80, textAlign: 'right' }}>
                        {a.stock === 0 ? 'หมดสต็อก' : `${a.stock.toLocaleString()} / ${a.minLevel} หน่วย`}
                      </span>
                    </div>

                    {/* Stats row */}
                    <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                      <div>
                        <p style={{ fontSize: 11, color: '#9ca3af' }}>สต็อกคงเหลือ (DSI)</p>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{daysOfStock(a.stock, a.avgDailyUsage)}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: 11, color: '#9ca3af' }}>ใช้เฉลี่ยต่อวัน</p>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{a.avgDailyUsage} หน่วย/วัน</p>
                      </div>
                      <div>
                        <p style={{ fontSize: 11, color: '#9ca3af' }}>Lead Time ผู้ผลิต</p>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{a.leadTimeDays} วัน</p>
                      </div>
                      <div>
                        <p style={{ fontSize: 11, color: '#9ca3af' }}>สั่งซื้อล่าสุด</p>
                        <p style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>
                          {new Date(a.lastOrdered).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Action panel */}
                  <div style={{ minWidth: 200, background: '#f9fafb', borderRadius: 10, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div>
                      <p style={{ fontSize: 11, color: '#9ca3af', marginBottom: 2 }}>แนะนำสั่งซื้อ</p>
                      <p style={{ fontSize: 20, fontWeight: 700, color: '#111827' }}>{a.reorderQty.toLocaleString()} <span style={{ fontSize: 13, fontWeight: 400 }}>หน่วย</span></p>
                    </div>
                    <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 8 }}>
                      <p style={{ fontSize: 11, color: '#9ca3af', marginBottom: 4 }}>ความเร่งด่วน</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <Clock size={12} color={urgency.color} />
                        <span style={{ fontSize: 12, fontWeight: 600, color: urgency.color }}>{urgency.label}</span>
                      </div>
                    </div>
                    <button style={{
                      marginTop: 2, padding: '8px 0', borderRadius: 8, border: 'none', cursor: 'pointer',
                      background: a.severity === 'หมดสต็อก' ? '#b91c1c' : '#3d6b3f',
                      color: '#fff', fontSize: 13, fontWeight: 600, fontFamily: "'Sarabun', sans-serif",
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    }}>
                      <Truck size={14} />
                      สร้างใบสั่งซื้อ
                    </button>
                  </div>

                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Footer note */}
      <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <CheckCircle size={16} color="#15803d" />
        <p style={{ fontSize: 12, color: '#15803d' }}>
          <strong>หมายเหตุ:</strong> DSI (Days of Stock on Hand) คำนวณจากยอดใช้เฉลี่ยต่อวัน · รายการที่ DSI น้อยกว่า Lead Time ต้องสั่งซื้อทันที
        </p>
      </div>
    </div>
  )
}
