import { LayoutDashboard, Package, AlertTriangle, ShoppingCart, Globe, Thermometer } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, to: '/' },
  { label: 'Inventory & SKUs', icon: Package, to: '/inventory' },
  { label: 'Low Stock Alerts', icon: AlertTriangle, to: '/low-stock', badge: 27 },
  { label: 'Purchase Orders', icon: ShoppingCart, to: '/orders' },
  { label: 'EU Origins & Hubs', icon: Globe, to: '/origins' },
  { label: 'Cold-Chain Logs', icon: Thermometer, to: '/cold-chain' },
]

export default function Sidebar() {
  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-[#1a1a1a] flex flex-col z-10">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#3d6b3f] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">EG</span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">EuroGastron</p>
            <p className="text-white/50 text-xs">Wholesale Operations</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ label, icon: Icon, to, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-[#3d6b3f] text-white font-medium'
                  : 'text-white/60 hover:text-white hover:bg-white/8'
              }`
            }
          >
            <Icon size={18} />
            <span className="flex-1">{label}</span>
            {badge && (
              <span className="bg-[#e8a838] text-black text-xs font-bold px-2 py-0.5 rounded-full">
                {badge}
              </span>
            )}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#3d6b3f] rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">LW</span>
          </div>
          <div>
            <p className="text-white text-sm font-medium">Lukas Weber</p>
            <p className="text-white/50 text-xs">Cold-Chain Lead · Munich</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
