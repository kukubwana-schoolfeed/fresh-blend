'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Plus, Minus, ShoppingCart } from 'lucide-react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useApp } from '@/context/AppContext'

export default function CartSidebar() {
  const { items, remove, update, total, count } = useCart()
  const { cartOpen, setCartOpen } = useApp()

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50"
            onClick={() => setCartOpen(false)}
          />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-white z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-5 border-b border-[#E8F5EE]">
              <h2 className="font-clash font-bold text-lg text-[#1A1A2E]">Your Order ({count})</h2>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-[#E8F5EE] rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
                  <ShoppingCart size={48} className="text-[#1B8A3E] opacity-30" />
                  <p className="text-[#666] text-sm">Your cart is empty.<br />Add some blends!</p>
                  <button onClick={() => setCartOpen(false)}>
                    <Link href="/menu" className="btn-primary py-3 px-6 text-xs">Browse Menu</Link>
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.name} className="flex items-center gap-3 bg-[#FAFAF5] rounded-xl p-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-[#1A1A2E] truncate">{item.name}</p>
                      <p className="text-xs text-[#1B8A3E] font-bold">K{item.price}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => update(item.name, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-white border border-[#E8F5EE] flex items-center justify-center hover:bg-[#E8F5EE] transition-colors">
                        <Minus size={12} />
                      </button>
                      <span className="w-6 text-center text-sm font-bold">{item.quantity}</span>
                      <button onClick={() => update(item.name, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-[#1B8A3E] text-white flex items-center justify-center hover:bg-[#0D5C26] transition-colors">
                        <Plus size={12} />
                      </button>
                    </div>
                    <button onClick={() => remove(item.name)} className="p-1 hover:text-[#F2456A] transition-colors">
                      <X size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-5 border-t border-[#E8F5EE]">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-[#666]">Total</span>
                  <span className="font-clash font-bold text-xl text-[#1A1A2E]">K{total}</span>
                </div>
                <Link href="/order" onClick={() => setCartOpen(false)} className="btn-primary w-full justify-center block text-center">
                  Checkout →
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
