import { LayoutDashboard, Package, AlertTriangle, ShoppingCart, Globe, Thermometer, LogOut, User } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { label: 'ภาพรวม', icon: LayoutDashboard, to: '/' },
  { label: 'สินค้าคงคลัง & SKU', icon: Package, to: '/inventory' },
  { label: 'แจ้งเตือนสต็อกต่ำ', icon: AlertTriangle, to: '/low-stock', badge: 27 },
  { label: 'คำสั่งซื้อ', icon: ShoppingCart, to: '/orders' },
  { label: 'ต้นกำเนิด EU & ศูนย์', icon: Globe, to: '/origins' },
  { label: 'บันทึกห่วงโซ่เย็น', icon: Thermometer, to: '/cold-chain' },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div style={{
      width: 240,
      minWidth: 240,
      background: '#1E293B',
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      position: 'sticky',
      top: 0,
      alignSelf: 'flex-start',
      height: '100vh',
      fontFamily: "'Sarabun', sans-serif",
    }}>

      {/* Brand */}
      <div style={{
        padding: '20px 20px 16px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <img src="/logo.svg" alt="EURO" style={{ height: 36, width: 'auto', marginBottom: 10 }} />
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 11, margin: 0, lineHeight: 1.5 }}>
          European Food Public Co., Ltd.<br />
          <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10 }}>ระบบจัดการขายส่ง</span>
        </p>
      </div>

      {/* Nav section label */}
      <div style={{ padding: '16px 20px 6px' }}>
        <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
          เมนูหลัก
        </p>
      </div>

      {/* Nav items */}
      <nav style={{ flex: 1, padding: '0 10px' }}>
        {navItems.map(({ label, icon: Icon, to, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 12px',
              borderRadius: 7,
              fontSize: 13.5,
              textDecoration: 'none',
              marginBottom: 2,
              color: isActive ? '#fff' : 'rgba(255,255,255,0.55)',
              background: isActive ? 'rgba(220,38,38,0.18)' : 'transparent',
              fontWeight: isActive ? 600 : 400,
              borderLeft: isActive ? '3px solid #DC2626' : '3px solid transparent',
              transition: 'all 0.15s',
            })}
          >
            <Icon size={17} strokeWidth={1.8} style={{ flexShrink: 0 }} />
            <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{label}</span>
            {badge && (
              <span style={{
                background: '#DC2626', color: '#fff',
                fontSize: 10, fontWeight: 700,
                padding: '2px 6px', borderRadius: 99,
                flexShrink: 0,
              }}>
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User info + logout */}
      <div style={{
        padding: '12px 10px 16px',
        borderTop: '1px solid rgba(255,255,255,0.07)',
      }}>
        {user && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '10px 12px', marginBottom: 8,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: 8, border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(220,38,38,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <User size={16} color="#F87171" />
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ color: '#fff', fontSize: 13, fontWeight: 600, margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.name}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, margin: '2px 0 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {user.role === 'admin' ? 'ฝ่ายบริหาร' : 'ฝ่ายขาย'}
              </p>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', gap: 8,
            padding: '9px 12px', background: 'transparent',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 7, cursor: 'pointer',
            color: 'rgba(255,255,255,0.4)',
            fontSize: 13, fontFamily: "'Sarabun', sans-serif",
            transition: 'all 0.15s',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget
            el.style.background = 'rgba(220,38,38,0.12)'
            el.style.borderColor = 'rgba(220,38,38,0.4)'
            el.style.color = '#F87171'
          }}
          onMouseLeave={e => {
            const el = e.currentTarget
            el.style.background = 'transparent'
            el.style.borderColor = 'rgba(255,255,255,0.1)'
            el.style.color = 'rgba(255,255,255,0.4)'
          }}
        >
          <LogOut size={15} strokeWidth={1.8} />
          ออกจากระบบ
        </button>
      </div>
    </div>
  )
}
