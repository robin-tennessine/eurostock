import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, LogIn } from 'lucide-react'

const demoAccounts = [
  { username: 'admin', password: 'admin123', role: 'ฝ่ายบริหาร', desc: 'เข้าถึงได้ทุกส่วน' },
  { username: 'sales', password: 'sales123', role: 'ฝ่ายขาย', desc: 'ออร์เดอร์ · ลูกค้า · สต็อก' },
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      const result = login(username, password)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.error ?? 'เกิดข้อผิดพลาด')
      }
      setLoading(false)
    }, 600)
  }

  function fillDemo(u: string, p: string) {
    setUsername(u)
    setPassword(p)
    setError('')
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #1a2e1b 0%, #2d4a2f 60%, #1a2e1b 100%)',
      fontFamily: "'Sarabun', sans-serif", padding: 20,
    }}>
      <div style={{ width: '100%', maxWidth: 420 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 64, height: 64, background: '#3d6b3f', borderRadius: 16,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
          }}>
            <span style={{ color: 'white', fontWeight: 700, fontSize: 22 }}>สร</span>
          </div>
          <h1 style={{ color: 'white', fontSize: 20, fontWeight: 700, marginBottom: 4 }}>สุรินทร์ ผ่องอินทรีย์</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>ระบบจัดการขายส่ง · เข้าสู่ระบบ</p>
        </div>

        {/* Card */}
        <div style={{ background: '#fff', borderRadius: 16, padding: 32, boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

            {/* Username */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                ชื่อผู้ใช้งาน
              </label>
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="กรอกชื่อผู้ใช้งาน"
                autoComplete="username"
                required
                style={{
                  width: '100%', padding: '10px 14px', border: `1px solid ${error ? '#fca5a5' : '#e5e7eb'}`,
                  borderRadius: 8, fontSize: 14, fontFamily: "'Sarabun', sans-serif",
                  outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s',
                }}
              />
            </div>

            {/* Password */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                รหัสผ่าน
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="กรอกรหัสผ่าน"
                  autoComplete="current-password"
                  required
                  style={{
                    width: '100%', padding: '10px 40px 10px 14px', border: `1px solid ${error ? '#fca5a5' : '#e5e7eb'}`,
                    borderRadius: 8, fontSize: 14, fontFamily: "'Sarabun', sans-serif",
                    outline: 'none', boxSizing: 'border-box',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
                >
                  {showPass ? <EyeOff size={16} color="#9ca3af" /> : <Eye size={16} color="#9ca3af" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: 8, padding: '10px 14px', fontSize: 13, color: '#b91c1c' }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 4, padding: '12px 0', background: loading ? '#6b7280' : '#2d4a2f', color: '#fff',
                border: 'none', borderRadius: 8, fontSize: 15, fontWeight: 600,
                fontFamily: "'Sarabun', sans-serif", cursor: loading ? 'default' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 0.15s',
              }}
            >
              {loading ? (
                <span>กำลังเข้าสู่ระบบ...</span>
              ) : (
                <><LogIn size={16} /> เข้าสู่ระบบ</>
              )}
            </button>
          </form>

          {/* Demo accounts */}
          <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid #f3f4f6' }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>
              Demo Accounts
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {demoAccounts.map(acc => (
                <button
                  key={acc.username}
                  type="button"
                  onClick={() => fillDemo(acc.username, acc.password)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '10px 14px', background: '#f9fafb', border: '1px solid #e5e7eb',
                    borderRadius: 8, cursor: 'pointer', textAlign: 'left', fontFamily: "'Sarabun', sans-serif",
                    transition: 'border-color 0.15s',
                  }}
                >
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#111827' }}>{acc.role}</p>
                    <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 1 }}>{acc.desc}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 12, color: '#6b7280', fontFamily: 'monospace' }}>{acc.username}</p>
                    <p style={{ fontSize: 12, color: '#9ca3af', fontFamily: 'monospace' }}>{acc.password}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.3)', fontSize: 11, marginTop: 24 }}>
          สุรินทร์ ผ่องอินทรีย์ © 2569 · Internal System
        </p>
      </div>
    </div>
  )
}
