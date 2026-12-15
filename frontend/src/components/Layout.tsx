import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', background: '#F3F4F6' }}>
      <Sidebar />
      <main style={{
        flex: 1,
        padding: '28px 32px',
        background: '#F3F4F6',
        overflowY: 'auto',
        minWidth: 0,
      }}>
        <Outlet />
      </main>
    </div>
  )
}
