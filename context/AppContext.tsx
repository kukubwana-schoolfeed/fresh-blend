'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

type AppCtx = { cartOpen: boolean; setCartOpen: (v: boolean) => void }
const AppContext = createContext<AppCtx>({} as AppCtx)

export function AppProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false)
  return <AppContext.Provider value={{ cartOpen, setCartOpen }}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
