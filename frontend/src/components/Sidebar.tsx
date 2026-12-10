import { LayoutDashboard, Package, AlertTriangle, ShoppingCart, Globe, Thermometer } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'ภาพรวม', icon: LayoutDashboard, to: '/' },
  { label: 'สินค้าคงคลังและ SKU', icon: Package, to: '/inventory' },
  { label: 'แจ้งเตือนสต็อกต่ำ', icon: AlertTriangle, to: '/low-stock', badge: 27 },
  { label: 'คำสั่งซื้อ', icon: ShoppingCart, to: '/orders' },
  { label: 'ต้นกำเนิด EU และศูนย์', icon: Globe, to: '/origins' },
  { label: 'บันทึกห่วงโซ่เย็น', icon: Thermometer, to: '/cold-chain' },
]

export default function Sidebar() {
  return (
    <div style={{
      width: 256,
      minWidth: 256,
      background: '#1a1a1a',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      position: 'sticky',
      top: 0,
      alignSelf: 'flex-start',
      height: '100vh',
    }}>
      {/* Brand */}
      <div style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, background: '#3d6b3f',
            borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <span style={{ color: 'white', fontWeight: 700, fontSize: 13 }}>ES</span>
          </div>
          <div>
            <p style={{ color: 'white', fontWeight: 600, fontSize: 14, lineHeight: 1.3 }}>EuroStock</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>ระบบจัดการขายส่ง</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 10px' }}>
        {navItems.map(({ label, icon: Icon, to, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 8,
              fontSize: 14,
              textDecoration: 'none',
              marginBottom: 2,
              color: isActive ? 'white' : 'rgba(255,255,255,0.6)',
              background: isActive ? '#3d6b3f' : 'transparent',
              fontWeight: isActive ? 600 : 400,
              transition: 'all 0.15s',
            })}
          >
            <Icon size={18} />
            <span style={{ flex: 1 }}>{label}</span>
            {badge && (
              <span style={{
                background: '#e8a838', color: '#000',
                fontSize: 11, fontWeight: 700,
                padding: '1px 7px', borderRadius: 99,
              }}>
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div style={{ padding: '16px 20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32, height: 32, background: '#3d6b3f',
            borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <span style={{ color: 'white', fontSize: 11, fontWeight: 700 }}>LW</span>
          </div>
          <div>
            <p style={{ color: 'white', fontSize: 13, fontWeight: 500 }}>Lukas Weber</p>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 11 }}>หัวหน้าห่วงโซ่เย็น · มิวนิค</p>
          </div>
        </div>
      </div>
    </div>
  )
}
