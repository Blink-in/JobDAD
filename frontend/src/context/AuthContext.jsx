import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message || 'Request failed')
  return data
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    request('/auth/me').then((data) => setUser(data.user)).catch(() => setUser(null)).finally(() => setLoading(false))
  }, [])
  const value = useMemo(() => ({
    user,
    loading,
    signIn: async (credentials) => {
      const data = await request('/auth/sign-in', { method: 'POST', body: JSON.stringify(credentials) })
      setUser(data.user)
      return data.user
    },
    signUp: async (details) => {
      const data = await request('/auth/sign-up', { method: 'POST', body: JSON.stringify(details) })
      setUser(data.user)
      return data.user
    },
    signOut: async () => {
      await request('/auth/sign-out', { method: 'POST' })
      setUser(null)
    },
  }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
