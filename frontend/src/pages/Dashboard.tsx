import { useState } from 'react'
import ManagementView from './ManagementView'
import SalesView from './SalesView'

const tabs = [
  { id: 'management', label: '📊 ฝ่ายบริหาร', desc: 'กำไร · สต็อก · พยากรณ์' },
  { id: 'sales', label: '🛒 ฝ่ายขาย', desc: 'ลูกค้า · ออร์เดอร์ · โอกาสขาย' },
]

export default function Dashboard() {
  const [active, setActive] = useState<'management' | 'sales'>('management')

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', fontFamily: "'Sarabun', sans-serif" }}>

      {/* Page Header */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#111827' }}>แดชบอร์ด · European Food Public Co., Ltd.</h1>
        <p style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>
          ผู้ผลิตและจัดจำหน่ายขนมและเบเกอรีพรีเมียม · ตลาดในประเทศไทย
        </p>
      </div>

      {/* Tab Switcher */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id as typeof active)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
              padding: '10px 20px', borderRadius: 10, border: 'none', cursor: 'pointer',
              background: active === tab.id ? '#2d4a2f' : '#fff',
              border: `1px solid ${active === tab.id ? '#2d4a2f' : '#e5e7eb'}`,
              transition: 'all 0.15s',
            }}
          >
            <span style={{ fontSize: 14, fontWeight: 600, color: active === tab.id ? '#fff' : '#111827' }}>
              {tab.label}
            </span>
            <span style={{ fontSize: 11, color: active === tab.id ? 'rgba(255,255,255,0.7)' : '#9ca3af', marginTop: 2 }}>
              {tab.desc}
            </span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {active === 'management' ? <ManagementView /> : <SalesView />}
    </div>
  )
}
