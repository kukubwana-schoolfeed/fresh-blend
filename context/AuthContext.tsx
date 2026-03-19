'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { getStorage, setStorage } from '@/lib/storage'

type User = { name: string; email: string; phone: string; points: number; tier: string; birthday: string }
type AuthCtx = {
  user: User | null
  login: (u: User) => void
  logout: () => void
  addPoints: (pts: number) => void
  updateBirthday: (month: string) => void
}

const AuthContext = createContext<AuthCtx>({} as AuthCtx)

const DEFAULT_USER: User = { name: 'Guest', email: '', phone: '', points: 0, tier: 'Sipper', birthday: '' }

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const stored = getStorage<User | null>('fb_user', null)
    setUser(stored || DEFAULT_USER)
  }, [])

  const login = (u: User) => { setUser(u); setStorage('fb_user', u) }
  const logout = () => { setUser(DEFAULT_USER); setStorage('fb_user', DEFAULT_USER) }

  const addPoints = (pts: number) => {
    setUser(prev => {
      if (!prev) return prev
      const newPts = prev.points + pts
      const tier = newPts >= 300 ? 'Superfresh' : newPts >= 100 ? 'Blender' : 'Sipper'
      const updated = { ...prev, points: newPts, tier }
      setStorage('fb_user', updated)
      return updated
    })
  }

  const updateBirthday = (month: string) => {
    setUser(prev => {
      if (!prev) return prev
      const updated = { ...prev, birthday: month }
      setStorage('fb_user', updated)
      return updated
    })
  }

  return <AuthContext.Provider value={{ user, login, logout, addPoints, updateBirthday }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
