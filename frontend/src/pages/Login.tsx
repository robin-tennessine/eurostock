import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Eye, EyeOff, LogIn, Shield, BarChart2, Package } from 'lucide-react'

const demoAccounts = [
  { username: 'surin@eurofoodth.com', password: 'admin123', role: 'ฝ่ายบริหาร', desc: 'เข้าถึงได้ทุกส่วน' },
  { username: 'wipa@eurofoodth.com', password: 'sales123', role: 'ฝ่ายขาย', desc: 'ออร์เดอร์ · ลูกค้า · สต็อก' },
]

const features = [
  { icon: BarChart2, label: 'Dashboard ฝ่ายบริหาร', desc: 'KPI · พยากรณ์ · ABC Analysis' },
  { icon: Package, label: 'จัดการสินค้าคงคลัง', desc: '15 SKU · แจ้งเตือนสต็อกต่ำ · DSI' },
  { icon: Shield, label: 'ระบบรักษาความปลอดภัย', desc: 'JWT Authentication · Role-based access' },
]

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = await login(username, password)
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error ?? 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')
    }
    setLoading(false)
  }

  function fillDemo(u: string, p: string) {
    setUsername(u)
    setPassword(p)
    setError('')
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      fontFamily: "'Sarabun', sans-serif",
      background: '#F3F4F6',
    }}>
      {/* ── Left panel: branding ── */}
      <div style={{
        width: '45%',
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #1E293B 0%, #0F172A 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px 48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Background decorative circles */}
        <div style={{
          position: 'absolute', top: -80, right: -80,
          width: 300, height: 300, borderRadius: '50%',
          background: 'rgba(220,38,38,0.08)', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: -60,
          width: 240, height: 240, borderRadius: '50%',
          background: 'rgba(220,38,38,0.06)', pointerEvents: 'none',
        }} />

        {/* Top: logo + company */}
        <div>
          <img src="/logo.svg" alt="EURO" style={{ height: 44, width: 'auto', marginBottom: 24 }} />
          <h1 style={{ color: '#fff', fontSize: 22, fontWeight: 700, lineHeight: 1.4, margin: 0 }}>
            European Food<br />Public Co., Ltd.
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginTop: 8 }}>
            ระบบจัดการขายส่งภายใน · Internal Stock System
          </p>
          {/* Red accent line */}
          <div style={{ width: 48, height: 3, background: '#DC2626', borderRadius: 2, marginTop: 20 }} />
        </div>

        {/* Middle: feature list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {features.map(({ icon: Icon, label, desc }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
              <div style={{
                width: 38, height: 38, borderRadius: 10,
                background: 'rgba(220,38,38,0.15)',
                border: '1px solid rgba(220,38,38,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon size={18} color="#F87171" />
              </div>
              <div>
                <p style={{ color: '#fff', fontSize: 14, fontWeight: 600, margin: 0 }}>{label}</p>
                <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, marginTop: 2 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom: copyright */}
        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, margin: 0 }}>
          European Food Public Co., Ltd. © 2569 · Internal Use Only
        </p>
      </div>

      {/* ── Right panel: form ── */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 32px',
        background: '#fff',
      }}>
        <div style={{ width: '100%', maxWidth: 400 }}>

          {/* Heading */}
          <div style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 26, fontWeight: 700, color: '#111827', margin: 0 }}>
              เข้าสู่ระบบ
            </h2>
            <p style={{ color: '#6B7280', fontSize: 14, marginTop: 6 }}>
              กรุณากรอกข้อมูลเพื่อเข้าใช้งานระบบ
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            {/* Username */}
            <div>
              <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#374151', marginBottom: 6 }}>
                ชื่อผู้ใช้งาน (Email)
              </label>
              <input
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="example@eurofoodth.com"
                autoComplete="username"
                required
                style={{
                  width: '100%', padding: '11px 14px',
                  border: `1.5px solid ${error ? '#FCA5A5' : '#E5E7EB'}`,
                  borderRadius: 8, fontSize: 14, fontFamily: "'Sarabun', sans-serif",
                  outline: 'none', boxSizing: 'border-box',
                  color: '#111827', background: '#FAFAFA',
                  transition: 'border-color 0.15s',
                }}
                onFocus={e => { if (!error) e.target.style.borderColor = '#DC2626' }}
                onBlur={e => { if (!error) e.target.style.borderColor = '#E5E7EB' }}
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
                    width: '100%', padding: '11px 44px 11px 14px',
                    border: `1.5px solid ${error ? '#FCA5A5' : '#E5E7EB'}`,
                    borderRadius: 8, fontSize: 14, fontFamily: "'Sarabun', sans-serif",
                    outline: 'none', boxSizing: 'border-box',
                    color: '#111827', background: '#FAFAFA',
                    transition: 'border-color 0.15s',
                  }}
                  onFocus={e => { if (!error) e.target.style.borderColor = '#DC2626' }}
                  onBlur={e => { if (!error) e.target.style.borderColor = '#E5E7EB' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  style={{
                    position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                    background: 'none', border: 'none', cursor: 'pointer', padding: 4, lineHeight: 0,
                  }}
                >
                  {showPass ? <EyeOff size={16} color="#9CA3AF" /> : <Eye size={16} color="#9CA3AF" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                background: '#FEF2F2', border: '1px solid #FECACA',
                borderRadius: 8, padding: '10px 14px',
                fontSize: 13, color: '#B91C1C',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                ⚠ {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              style={{
                marginTop: 4, padding: '13px 0',
                background: loading ? '#9CA3AF' : '#DC2626',
                color: '#fff', border: 'none', borderRadius: 8,
                fontSize: 15, fontWeight: 700,
                fontFamily: "'Sarabun', sans-serif",
                cursor: loading ? 'default' : 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 0.15s', letterSpacing: '0.02em',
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
          <div style={{ marginTop: 28, paddingTop: 24, borderTop: '1px solid #F3F4F6' }}>
            <p style={{
              fontSize: 11, fontWeight: 700, color: '#9CA3AF',
              letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12,
            }}>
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
                    padding: '10px 14px',
                    background: '#F9FAFB',
                    border: '1.5px solid #E5E7EB',
                    borderRadius: 8, cursor: 'pointer', textAlign: 'left',
                    fontFamily: "'Sarabun', sans-serif",
                    transition: 'border-color 0.15s, background 0.15s',
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = '#DC2626'
                    ;(e.currentTarget as HTMLButtonElement).style.background = '#FFF5F5'
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLButtonElement).style.borderColor = '#E5E7EB'
                    ;(e.currentTarget as HTMLButtonElement).style.background = '#F9FAFB'
                  }}
                >
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 700, color: '#111827', margin: 0 }}>{acc.role}</p>
                    <p style={{ fontSize: 11, color: '#9CA3AF', marginTop: 2 }}>{acc.desc}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: 11, color: '#6B7280', fontFamily: 'monospace', margin: 0 }}>{acc.username}</p>
                    <p style={{ fontSize: 11, color: '#9CA3AF', fontFamily: 'monospace', marginTop: 2 }}>{acc.password}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
