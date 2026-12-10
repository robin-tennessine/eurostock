import { createContext, useContext, useState, useEffect } from 'react'

interface User {
  name: string
  role: 'admin' | 'sales'
  email: string
}

interface AuthContextValue {
  user: User | null
  login: (username: string, password: string) => { success: boolean; error?: string }
  logout: () => void
}

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  admin: {
    password: 'admin123',
    user: { name: 'สุรินทร์ ผ่องอินทรีย์', role: 'admin', email: 'surin@eurofoodth.com' },
  },
  sales: {
    password: 'sales123',
    user: { name: 'วิภา นิลกระจ่าง', role: 'sales', email: 'wipa@eurofoodth.com' },
  },
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('eurostock_user')
    return saved ? JSON.parse(saved) : null
  })

  useEffect(() => {
    if (user) localStorage.setItem('eurostock_user', JSON.stringify(user))
    else localStorage.removeItem('eurostock_user')
  }, [user])

  function login(username: string, password: string) {
    const match = DEMO_USERS[username.toLowerCase()]
    if (!match) return { success: false, error: 'ไม่พบชื่อผู้ใช้งาน' }
    if (match.password !== password) return { success: false, error: 'รหัสผ่านไม่ถูกต้อง' }
    setUser(match.user)
    return { success: true }
  }

  function logout() {
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
