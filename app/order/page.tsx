'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, X, MapPin, Package } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { useAuth } from '@/context/AuthContext'
import PaymentModal from '@/components/PaymentModal'
import { generateOrderId, calcPoints } from '@/lib/utils'
import { fireGreenConfetti } from '@/lib/confetti'
import { getStorage, setStorage } from '@/lib/storage'

export default function OrderPage() {
  const { items, update, remove, total, clear } = useCart()
  const { user, addPoints } = useAuth()
  const router = useRouter()
  const [delivery, setDelivery] = useState<'pickup' | 'delivery'>('pickup')
  const [address, setAddress] = useState('')
  const [showPayment, setShowPayment] = useState(false)
  const [redeemPoints, setRedeemPoints] = useState(false)

  const pointsDiscount = redeemPoints && user ? Math.min(Math.floor(user.points / 10), total) : 0
  const finalTotal = Math.max(0, total - pointsDiscount + (delivery === 'delivery' ? 20 : 0))

  const handlePaySuccess = () => {
    const orderId = generateOrderId()
    const tier = user?.tier || 'Sipper'
    const earned = calcPoints(total, tier)
    addPoints(earned)

    // Save to history
    const history = getStorage<any[]>('fb_order_history', [])
    history.unshift({ id: orderId, items: [...items], total: finalTotal, earned, date: new Date().toISOString() })
    setStorage('fb_order_history', history.slice(0, 20))
    setStorage('fb_last_order', { id: orderId, items: [...items], total: finalTotal, earned })

    clear()
    fireGreenConfetti()
    router.push('/order/confirm')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#FAFAF5] flex items-center justify-center pt-20">
        <div className="text-center">
          <span className="text-7xl block mb-6">🛒</span>
          <h2 className="font-clash font-bold text-3xl text-[#1A1A2E] mb-3">Your cart is empty</h2>
          <p className="text-[#666] mb-8">Add some blends to get started!</p>
          <Link href="/menu" className="btn-primary">Browse Menu →</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAFAF5] pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-[#1B8A3E] text-xs font-bold tracking-[0.2em] uppercase mb-2">— Your Order</p>
          <h1 className="font-clash font-bold text-4xl text-[#1A1A2E] mb-8">Review & Checkout</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-clash font-semibold text-xl text-[#1A1A2E]">Items ({items.length})</h2>
            <AnimatePresence>
              {items.map(item => (
                <motion.div
                  key={item.name}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-[#1A1A2E]">{item.name}</p>
                    <p className="text-sm text-[#666]">{item.category}</p>
                    <p className="text-[#F2456A] font-bold">K{item.price} each</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => update(item.name, item.quantity - 1)}
                      className="w-8 h-8 rounded-full border-2 border-[#E8E8E8] flex items-center justify-center hover:border-[#1B8A3E] transition-colors">
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center font-bold text-lg">{item.quantity}</span>
                    <button onClick={() => update(item.name, item.quantity + 1)}
                      className="w-8 h-8 rounded-full bg-[#1B8A3E] text-white flex items-center justify-center hover:bg-[#0D5C26] transition-colors">
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="font-bold text-[#1A1A2E] w-16 text-right">K{item.price * item.quantity}</p>
                  <button onClick={() => remove(item.name)} className="p-1 text-[#999] hover:text-[#F2456A] transition-colors">
                    <X size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Delivery / Pickup */}
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-clash font-semibold text-lg text-[#1A1A2E] mb-4">How would you like your order?</h3>
              <div className="grid grid-cols-2 gap-3">
                {[{ id: 'pickup' as const, label: 'Pickup', icon: <Package size={20} />, desc: 'Pick up in-store' },
                  { id: 'delivery' as const, label: 'Delivery', icon: <MapPin size={20} />, desc: '+K20 delivery fee' }].map(opt => (
                  <button key={opt.id} onClick={() => setDelivery(opt.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${delivery === opt.id ? 'border-[#1B8A3E] bg-[#E8F5EE]' : 'border-[#E8E8E8]'}`}>
                    <span className={delivery === opt.id ? 'text-[#1B8A3E]' : 'text-[#999]'}>{opt.icon}</span>
                    <span className={`font-semibold text-sm ${delivery === opt.id ? 'text-[#1B8A3E]' : 'text-[#666]'}`}>{opt.label}</span>
                    <span className="text-xs text-[#999]">{opt.desc}</span>
                  </button>
                ))}
              </div>
              {delivery === 'delivery' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-4">
                  <input
                    type="text"
                    placeholder="Enter delivery address..."
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    className="w-full border-2 border-[#E8E8E8] rounded-xl px-4 py-3 text-sm focus:border-[#1B8A3E] outline-none"
                  />
                </motion.div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-28">
              <h2 className="font-clash font-semibold text-xl text-[#1A1A2E] mb-5">Order Summary</h2>

              <div className="space-y-3 mb-5">
                <div className="flex justify-between text-sm text-[#666]">
                  <span>Subtotal</span><span className="font-medium text-[#1A1A2E]">K{total}</span>
                </div>
                {delivery === 'delivery' && (
                  <div className="flex justify-between text-sm text-[#666]">
                    <span>Delivery</span><span className="font-medium text-[#1A1A2E]">K20</span>
                  </div>
                )}
                {pointsDiscount > 0 && (
                  <div className="flex justify-between text-sm text-[#1B8A3E]">
                    <span>Points Discount</span><span>-K{pointsDiscount}</span>
                  </div>
                )}
                <div className="border-t border-[#E8F5EE] pt-3 flex justify-between font-bold">
                  <span className="text-[#1A1A2E]">Total</span>
                  <span className="text-[#F2456A] text-xl font-clash">K{finalTotal}</span>
                </div>
              </div>

              {user && user.points > 0 && (
                <div className="bg-[#E8F5EE] rounded-xl p-3 mb-5">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={redeemPoints} onChange={e => setRedeemPoints(e.target.checked)} className="accent-[#1B8A3E]" />
                    <div>
                      <p className="text-sm font-semibold text-[#1B8A3E]">Redeem {user.points} Blend Points</p>
                      <p className="text-xs text-[#666]">Save up to K{Math.floor(user.points / 10)}</p>
                    </div>
                  </label>
                </div>
              )}

              <div className="bg-[#FAFAF5] rounded-xl p-3 mb-5 text-center">
                <p className="text-xs text-[#666]">You'll earn</p>
                <p className="font-clash font-bold text-[#1B8A3E] text-lg">{calcPoints(total, user?.tier || 'Sipper')} Blend Points</p>
              </div>

              <button onClick={() => setShowPayment(true)} className="btn-primary w-full justify-center">
                Proceed to Payment →
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showPayment && (
          <PaymentModal total={finalTotal} onSuccess={handlePaySuccess} onClose={() => setShowPayment(false)} />
        )}
      </AnimatePresence>
    </div>
  )
}
