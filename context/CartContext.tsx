'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { getStorage, setStorage } from '@/lib/storage'

export type CartItem = {
  name: string
  price: number
  quantity: number
  category: string
}

type CartCtx = {
  items: CartItem[]
  add: (item: Omit<CartItem, 'quantity'>) => void
  remove: (name: string) => void
  update: (name: string, qty: number) => void
  clear: () => void
  total: number
  count: number
}

const CartContext = createContext<CartCtx>({} as CartCtx)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    setItems(getStorage<CartItem[]>('fb_cart', []))
  }, [])

  useEffect(() => {
    setStorage('fb_cart', items)
  }, [items])

  const add = (item: Omit<CartItem, 'quantity'>) => {
    setItems(prev => {
      const existing = prev.find(i => i.name === item.name)
      if (existing) return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i)
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const remove = (name: string) => setItems(prev => prev.filter(i => i.name !== name))

  const update = (name: string, qty: number) => {
    if (qty <= 0) { remove(name); return }
    setItems(prev => prev.map(i => i.name === name ? { ...i, quantity: qty } : i))
  }

  const clear = () => setItems([])
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0)
  const count = items.reduce((s, i) => s + i.quantity, 0)

  return <CartContext.Provider value={{ items, add, remove, update, clear, total, count }}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
